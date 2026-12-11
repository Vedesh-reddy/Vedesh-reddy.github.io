---
title: Shipping a storefront revamp in two weeks with AI coding tools
slug: storefront-revamp-two-weeks-ai
date: 2026-12-11
summary: How I used GitHub Copilot and Claude Code to rebuild PLP, PDP, cart, checkout, login and header on SFCC in two weeks, without cutting corners on quality or security.
tags: SFCC, AI, Claude Code, GitHub Copilot
draft: true
---

On the beYon by Titan storefront I was asked to revamp most of the shopping journey: the **product listing page, product detail page, cart, checkout, login and header**. The deadline was **two weeks**.

We shipped on time, and the work passed review by the architects and tech leads. AI tools were a big reason that was possible, but not in the "let the AI write the site" way people imagine. Here's what actually worked.

## Plan by module, not by file

Before touching code I split the revamp into the six modules and listed, for each one, what was changing in the design, which base templates and controllers it touched, and what could break (checkout and login get extra care).

That list became the plan I worked through every day, and it doubled as context I could hand to the AI tools. A tool that knows *"we're changing the PDP price block and the variation swatches, and must not touch the add-to-cart logic"* gives far better help than one asked to "redesign the PDP".

## What I used each tool for

**GitHub Copilot** lived in my editor for the small, constant stuff: finishing ISML markup, repetitive SCSS, client-side JavaScript for swatches and quantity controls, and test data. It's fastest when you already know exactly what you're writing.

**Claude Code** handled the bigger, multi-file work: reading the existing cartridge structure before suggesting changes, extending base controllers instead of copying them, refactoring a template into smaller includes, and explaining unfamiliar parts of the codebase. I gave it our project conventions up front: extend with `module.superModule`, Bootstrap utilities before custom CSS, kebab-case selectors, and no business logic in templates.

## The rules that kept quality and security intact

Speed only counts if what you ship is solid. These are the rules I didn't bend:

- **I read every diff.** Nothing generated went in unreviewed. If I couldn't explain a line, it didn't ship.
- **Extend, don't fork.** Base cartridges stayed untouched. Overriding a whole controller to change one thing is the classic shortcut that makes future upgrades painful.
- **Security stays server-side.** Prices, totals and promotions are calculated on the server, forms keep CSRF protection, and login and checkout changes were tested for both the happy path and the failure paths.
- **No secrets in prompts.** Credentials, customer data and client-internal details never went into an AI tool.
- **Linting and accessibility on every change.** ESLint, stylelint and the ISML linter ran before every commit, and I checked keyboard navigation and labels on the new header, forms and checkout steps.
- **Test on a real sandbox.** Each module was tested on an on-demand sandbox with realistic catalog data before review, including variations, out-of-stock items and promotions.

## What the two weeks looked like

The first two days went to planning and a working skeleton of every page, so design questions came up early. The middle of the project was module-by-module: build, self-review, test on the sandbox, then share for feedback. The last days were for cross-page testing (does the header work on every page, does the cart update correctly from PLP and PDP), fixing what review found, and handover.

Keeping each module shippable on its own meant reviewers saw progress every couple of days instead of one huge change at the end.

## What I learned

AI tools didn't replace knowing SFCC. They made me faster at the parts I already understood, and that's exactly why the review rules matter. The speed came from **clear plans, good context and fast feedback loops**. The quality came from not skipping the reviews, tests and security checks just because the code arrived quickly.

If you're trying this on your own project, start small: let the tool scaffold one template or one controller extension, review it as carefully as a teammate's pull request, and build trust from there.
