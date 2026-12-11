---
title: "SFCC and OMS integration: a practical guide to job services"
slug: ocapi-job-services-oms
date: 2026-12-11
summary: How to move orders and status updates between Salesforce B2C Commerce and an order management system without slowing checkout or losing orders.
tags: SFCC, OCAPI, OMS, Jobs
draft: true
---

On two jewellery storefronts, **C. Krishniah Chetty** and **Khazana**, a large part of my work has been the link between Salesforce B2C Commerce (SFCC) and the order management system (OMS): building custom job services, OCAPI-based integrations, and supporting them in production.

This post is the guide I'd give someone starting on the same kind of work.

## The shape of an OMS integration

Two flows run in opposite directions:

<div class="flow">
  <div><b>Storefront</b><span>Order placed, marked ready</span></div>
  <i>→</i>
  <div><b>SFCC job</b><span>Sends ready orders</span></div>
  <i>→</i>
  <div><b>OMS</b><span>Fulfils the order</span></div>
  <i>→</i>
  <div><b>OCAPI</b><span>Status comes back</span></div>
</div>

- **Outbound:** new orders go from SFCC to the OMS.
- **Inbound:** the OMS sends status, shipping and sometimes inventory updates back to SFCC.

The golden rule for both: **checkout must never wait on the OMS.**

## Outbound: let a job do the sending

If checkout called the OMS directly, every OMS slowdown would become a checkout slowdown, and every outage would put orders at risk. Instead:

1. Checkout places the order in SFCC as normal. Its export status is `READY`.
2. A scheduled **custom job step** finds `READY` orders and sends them through the Service Framework.
3. Only when the OMS confirms is the order marked `EXPORTED`. Anything that failed stays `READY`, so the next run retries it automatically.

A chunk-oriented step suits this well: it processes orders in small batches and shows progress in Business Manager.

```javascript
exports.write = function (items) {
    for (var i = 0; i < items.size(); i++) {
        var item = items.get(i);
        // Call the OMS outside any transaction; only the status update is transactional.
        var result = omsService.sendOrder(item.payload);

        if (result.ok) {
            Transaction.wrap(function () {
                item.order.setExportStatus(Order.EXPORT_STATUS_EXPORTED);
            });
        }
    }
};
```

Three details in those few lines do most of the work:

- **No service call inside a transaction.** A slow call would hold a database transaction open.
- **Success is recorded only after confirmation.** Failures stay retryable without extra code.
- **Duplicates are expected.** If the OMS saved an order but the confirmation timed out, the order will be sent again. The OMS should use the order number as a unique key and ignore repeats.

## Inbound: OCAPI for updates from the OMS

For updates coming back, the OMS talks to SFCC through **OCAPI**:

- Give the OMS **its own API client** with only the resources and methods it needs. Never share credentials between systems.
- The OMS can update data directly, or trigger an SFCC job through the Data API's job executions resource, so heavy processing still runs as a job inside SFCC.
- **Never move an order backwards.** A late "processing" message must not overwrite "shipped". Compare before you update.

## Use the Service Framework for every call

Each OMS call goes through `LocalServiceRegistry` with a service configured in Business Manager. That gives you timeouts, a circuit breaker (so a failing OMS isn't hammered on every run), and communication logs, without writing any of it yourself.

Two habits that pay off:

- Keep **credentials in the service credential**, never in code.
- Mask customer data in logs with `filterLogMessage`. Order payloads contain names, addresses and phone numbers; logs only need the order number and status.

## Where production issues usually come from

| Symptom | Usual cause | What helps |
|---|---|---|
| Orders stuck in `READY` | The OMS service failing quietly | Alerts on job failures and service errors |
| OMS rejects an order | Data it didn't expect, like an empty address line or an unknown SKU | Validate the payload before sending, log the order number |
| Wrong status on My Account | Updates arriving out of order | Only allow forward status changes |
| Same order twice in the OMS | Retry after a timeout | Order number as an idempotency key |

## Takeaways

- Keep checkout independent of the OMS. Push integration work into jobs.
- Mark success only after the other system confirms, so failures retry on their own.
- Make every message safe to send twice.
- Give each integration its own credentials and least-privilege permissions.

Integrations rarely fail because of hard code. They fail when two systems disagree about the state of an order, and these patterns keep them in agreement.
