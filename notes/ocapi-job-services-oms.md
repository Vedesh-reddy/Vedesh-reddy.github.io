---
title: How I build OMS integrations with job services on SFCC
slug: ocapi-job-services-oms
date: 2026-12-11
summary: Why order sync with an OMS belongs in jobs, not in checkout, and the patterns I rely on to keep it reliable on Salesforce B2C Commerce.
tags: SFCC, OCAPI, OMS, Jobs
draft: true
---

On two of the storefronts I work on, a big part of my job has been the connection between Salesforce B2C Commerce and the client's **order management system (OMS)**. Orders placed on the storefront have to reach the OMS, and status changes coming back from the OMS have to land on the order the customer sees in their account.

Here is how I approach that work and the rules I follow to keep it reliable.

## Keep the OMS out of checkout

The tempting option is to call the OMS straight from the order-placement flow. I avoid that. If the OMS is slow or down, the shopper's checkout becomes slow or broken, and a temporary outage turns into lost orders.

Instead, checkout only places the order in SFCC and marks it ready for export. A **job** picks it up afterwards and does the integration work. That gives you:

- a checkout that does not depend on another system being up,
- a natural place for retries, and
- a clear log of what was sent and when.

## Two directions, two patterns

**SFCC to OMS (outbound).** A custom job step finds orders that are ready, sends each one to the OMS through the Service Framework, and marks it as exported only after the OMS confirms.

**OMS to SFCC (inbound).** The OMS needs to update order and shipping status. This is where **OCAPI** comes in: the OMS calls SFCC's Data API with its own API client and only the permissions it needs. A common setup is letting the OMS trigger a specific SFCC job through the Data API's job executions endpoint, so the heavy lifting still happens inside a job on the SFCC side.

## The outbound job, step by step

I use a **chunk-oriented** job step for order export: it reads orders one at a time, prepares each payload, and writes in small chunks, with progress you can see in Business Manager.

```javascript
'use strict';

var OrderMgr = require('dw/order/OrderMgr');
var Order = require('dw/order/Order');
var Transaction = require('dw/system/Transaction');
var Logger = require('dw/system/Logger');
var omsService = require('*/cartridge/scripts/services/omsService');

var log = Logger.getLogger('oms-order-export', 'oms');
var orders;

exports.beforeStep = function () {
    orders = OrderMgr.searchOrders('exportStatus = {0}', 'creationDate asc', Order.EXPORT_STATUS_READY);
};

exports.getTotalCount = function () {
    return orders.count;
};

exports.read = function () {
    return orders.hasNext() ? orders.next() : undefined;
};

exports.process = function (order) {
    return { order: order, payload: omsService.buildPayload(order) };
};

exports.write = function (items) {
    for (var i = 0; i < items.size(); i++) {
        var item = items.get(i);
        // The OMS call stays outside the transaction; only the status update is transactional.
        var result = omsService.sendOrder(item.payload);

        if (result.ok) {
            Transaction.wrap(function () {
                item.order.setExportStatus(Order.EXPORT_STATUS_EXPORTED);
            });
        } else {
            log.warn('OMS export failed for order {0}: {1}', item.order.orderNo, result.errorMessage);
        }
    }
};

exports.afterStep = function () {
    if (orders) {
        orders.close();
    }
};
```

A few details matter more than the code itself:

- **Never call a service inside a transaction.** If the call hangs, you hold a database transaction open. Call first, then update the order in its own short transaction.
- **Only mark success after the OMS confirms.** Failed orders stay `READY` and are picked up again on the next run. That is the retry, for free.
- **Make the receiving side idempotent.** If a timeout happens after the OMS saved the order but before SFCC marked it exported, the same order will be sent again. Sending the order number as the unique key lets the OMS ignore duplicates.
- **Close what you open.** The order iterator is closed in `afterStep`, and anything else that can leak gets closed on failure too.

## Services, not raw HTTP

Every OMS call goes through `LocalServiceRegistry` with a service defined in Business Manager. That gives you timeouts, a circuit breaker so a dead OMS doesn't get hammered, and communication logs, without writing any of it yourself. Credentials live in the service credential, never in code.

Logs need care: order payloads contain customer names, addresses and phone numbers. I use `filterLogMessage` to mask personal data, and keep log messages to order numbers and statuses.

## Debugging in production

Most integration bugs I've fixed came down to one of three things:

1. **Data the OMS didn't expect,** like an empty address line or a product the OMS didn't know about. Validating the payload in `process` and logging the order number makes these quick to find.
2. **Orders stuck in `READY`.** Usually a service that started failing quietly. A Business Manager alert on job failures, plus the service's own logs, catches this early.
3. **Status updates arriving out of order.** The inbound side should never move an order *backwards* (for example, from shipped to processing). A simple check before updating saves a lot of confused customers.

## What I'd tell someone starting out

Keep checkout simple, push integration work into jobs, let failures stay retryable, and make every message safe to send twice. OMS integrations are rarely hard because of the code. They're hard because two systems have to agree on the state of every order, and these habits are what keep them in agreement.
