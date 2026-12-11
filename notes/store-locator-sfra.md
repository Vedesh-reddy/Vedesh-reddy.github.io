---
title: "Store locator in SFRA: locator, listing and detail pages"
slug: store-locator-sfra
date: 2026-12-11
summary: How to structure the three pages behind a store locator on Salesforce Commerce Cloud, and how to extend SFRA instead of copying it.
tags: SFCC, SFRA, Store Locator
draft: true
---

For **Pothys Swarna Mahal** and **Khazana Jewellery** I built the store experience on Salesforce Commerce Cloud: the **store locator, store listing and store detail pages**. On Pothys I also built the L1 and L2 **mega menu**.

Jewellery is still a visit-the-store business. People browse online, then walk in to try a piece on or check the gold rate. That makes these pages some of the most used on the site. Here's how to structure them on SFRA.

## Three pages, three jobs

<div class="flow">
  <div><b>Locator</b><span>Find stores near me</span></div>
  <i>·</i>
  <div><b>Listing</b><span>Browse every store</span></div>
  <i>·</i>
  <div><b>Detail</b><span>One page per store</span></div>
</div>

- **Locator:** search by PIN code, city or current location, with results as a list (and a map).
- **Listing:** every store, grouped by state and city. Plain links, great for browsing and for search engines.
- **Detail:** address, hours, phone, directions and services for a single store. This is the page people land on from Google.

## Extend SFRA, don't copy it

SFRA's base cartridge already includes a store locator: a `Stores` controller, a search form and helpers for finding nearby stores. Copying that controller into your brand cartridge makes every future base upgrade harder. Extend it and add only the routes you need:

```javascript
var server = require('server');
server.extend(module.superModule);

var cache = require('*/cartridge/scripts/middleware/cache');

server.get('Details', cache.applyDefaultCache, function (req, res, next) {
    var StoreMgr = require('dw/catalog/StoreMgr');
    var store = StoreMgr.getStore(req.querystring.storeID);

    if (!store) {
        res.setStatusCode(404);
        res.render('error/notFound');
        return next();
    }

    res.render('storeLocator/storeDetails', { store: new StoreModel(store) });
    return next();
});

module.exports = server.exports();
```

The same goes for templates: override only the ISML files that actually change.

## Searching for stores

`dw.catalog.StoreMgr` handles the geography:

- `searchStoresByPostalCode(countryCode, postalCode, distanceUnit, maxDistance)` for PIN-code search
- `searchStoresByCoordinates(latitude, longitude, distanceUnit, maxDistance)` for "near me", once the shopper allows location access

Two touches make search feel much better:

- **Never show an empty page.** If nothing is within range, show the nearest stores with their distance.
- **The list is the content, the map is a bonus.** Every result should have its address, hours and a directions link in plain HTML, so it works for keyboard and screen-reader users and while the map is still loading.

## The listing and detail pages

The **listing page** queries all stores with `SystemObjectMgr.querySystemObjects('Store', ...)`, sorts by state and city, and groups them in the controller. It's one crawlable page of links.

Each **detail page** should give search engines and shoppers everything in the HTML:

- a title and meta description with the store name and city,
- full address, phone and opening hours as text (not only inside a map),
- links back to the listing and to nearby stores.

Store data such as hours and services is best kept in **custom attributes on the Store object**, so the business team can update a store in Business Manager without a code release. A small view model keeps templates from reading raw attributes.

## Caching

Store pages aren't personalised, so they're ideal for caching. Apply SFRA's cache middleware to the listing and detail routes, and keep anything shopper-specific, such as their location, in the browser.

## A note on mega menus

A two-level (L1/L2) mega menu follows the same principles: build it from the **catalog's category tree** so merchandisers control it, keep it a cacheable include, and make it fully keyboard-accessible, with focusable top-level items, proper ARIA attributes and Escape to close.

## Takeaways

- Split the experience into locator, listing and detail pages, each with one clear job.
- Extend the base `Stores` controller and override only what changes.
- Put the real content in HTML, and treat the map as an enhancement.
- Keep store data in Business Manager, and cache the pages.
