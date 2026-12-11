---
title: Building a store locator in SFRA, from search to store pages
slug: store-locator-sfra
date: 2026-12-11
summary: How I structure the three pages behind a store locator on Salesforce Commerce Cloud: search, store listing and store detail.
tags: SFCC, SFRA, Store Locator
draft: true
---

Jewellery is still a visit-the-store business. People browse online, then walk in to try a piece on, check the gold rate or collect an order. That makes the store locator one of the most used parts of a jewellery storefront, and I've built it on more than one project.

A complete store experience is usually three pages:

1. **Store locator:** search by city, PIN code or "near me", with results on a list and a map.
2. **Store listing:** every store, grouped by state and city, for people who just want to browse.
3. **Store detail:** one page per store with address, hours, phone, directions and services.

Here's how I put them together on SFRA.

## Start from what SFRA already gives you

SFRA's base cartridge already ships a store locator: a `Stores` controller, a search form and a helper that returns stores near a postal code or coordinates. The first rule is not to copy it. I extend the base controller in the brand cartridge and add only what's missing:

```javascript
'use strict';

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

    res.render('storeLocator/storeDetails', { store: require('*/cartridge/models/store')(store) });
    return next();
});

module.exports = server.exports();
```

That keeps upgrades to the base cartridge painless, and the change stays easy to review.

## The data lives on the Store object

Business Manager's Stores module holds the basics: name, address, coordinates, phone. Everything else a jewellery customer cares about goes into **custom attributes** on the system `Store` object, such as opening hours per day, store images, services (gold exchange, custom orders, try-on), and a store manager's contact. The business team can then update a store without a code release.

I map stores into a small view model (`models/store`) so templates never read raw attributes. If an attribute is renamed later, there's one place to change.

## Search: postal code, city and "near me"

`dw.catalog.StoreMgr` does the geographic search:

- `searchStoresByPostalCode(countryCode, postalCode, distanceUnit, maxDistance)` for PIN-code search, and
- `searchStoresByCoordinates(latitude, longitude, distanceUnit, maxDistance)` for "near me", using the browser's location only after the shopper allows it.

Two details made a visible difference:

- **Sensible fallbacks.** If a PIN code finds nothing within the radius, show the nearest stores anyway, with distances, instead of an empty page.
- **Accessible results.** The result list is the main content and the map is an enhancement. Every store in the list has its address, hours and a "Get directions" link, so the page works for keyboard and screen-reader users and when the map script is slow.

## The listing page: every store, grouped

The listing page queries all stores for the site with `SystemObjectMgr.querySystemObjects('Store', ...)`, sorted by state and city, and groups them in the controller. It's a plain, crawlable page of links, which is good for SEO and great for people who type "jewellery store in Coimbatore" into Google.

## Store detail pages that earn search traffic

Each store gets its own page, and that page is where search traffic lands. I make sure it has:

- a clear title and meta description with the store name and city,
- the full address, hours and phone in the HTML (not only on a map),
- `LocalBusiness` structured data, so search engines understand the address and opening hours, and
- links back to the listing and to nearby stores.

## Performance and caching

Store pages aren't personalised, so they can be cached. I apply SFRA's cache middleware to the listing and detail routes, and load the map script only when the map scrolls into view. The parts that do depend on the shopper, like their location, run in the browser after the cached page loads.

## What I'd do again

Extend instead of copy, keep store data in Business Manager, treat the list as the real content and the map as a bonus, and give every store a page worth landing on. A store locator looks like a small feature, but on a jewellery site it's often the bridge between browsing online and buying in person.
