## Description

Discussion forums are among the most visited sites on the web. A reader
scrolls a feed of posts from many communities, opens a busy thread, reads
down a deep comment tree, collapses some threads and expands others, changes
how the comments are sorted, and goes back to the feed.

This workload is an original, self-contained Lit app built to reproduce the
kind of work a large production forum does. It was modeled on profiles and
DOM measurements of such a site, taken from the outside, and is **not**
derived from any existing product's source code. It ships no third-party
assets: all names, text and pictures are generated for it.

## What are we testing

-   Server-rendered HTML partials: pages, feed pages, comment pages, replies
    and menus arrive as HTML strings full of custom elements with many
    attributes and slotted light DOM. They are parsed through a `<template>`
    and `document.importNode`, so every custom element upgrades on import
    and renders its shadow root once connected
-   Many small Lit components: about 30 shadow roots and 115 elements per
    feed post (vote buttons, numbers, relative times, trackers, hovercards,
    poppers, tooltips, screen reader text, menus, image load observers,
    feature flag gates, moderator and partner tags, and lazily loaded
    partials), each adopting shared constructable stylesheets. Most posts
    render nothing in their tags, but every post pays for the elements
-   `@lit/context`: services, locale, session and experiments are provided
    by the app shell, so every consumer dispatches a `context-request` event
    that bubbles through the shadow trees on connect
-   ICU-style message formatting and `Intl` number, relative time and date
    formatting at render time
-   Lazy hydration: comment action rows render an empty placeholder until
    they scroll near the viewport, and lazy partials load the next feed or
    comment page as the end comes into range. Both are driven by the scroll
    event and measured with `getBoundingClientRect`
-   Forced layout from batched measurements (clamped post bodies decide
    whether they need "Read more"), viewport checks and menu positioning
-   Collapsible threads built on `<details>`/`<summary>` in the light DOM,
    with the thread line drawn in the comment's shadow root
-   Swapping large subtrees: opening a post detaches the feed and keeps it
    alive, changing the comment sort replaces the whole tree, and going back
    reattaches the feed and restores its scroll position
-   Telemetry: click and impression events are enriched from the composed
    path, batched, serialized and checksummed
-   A design system's worth of CSS, most of it unused by any one page, as on
    a large site: about 1,150 utility rules for the light DOM (Tailwind with a
    safelist) and a shared sheet of about 650 utility rules that every shadow
    root adopts next to its own styles
-   Web Animations for vote feedback (one celebration at a time: a new vote
    cancels the last)

## How are we testing

All content is generated deterministically at load time from fixed seeds (no
`Math.random`, no `Date.now`). An in-page server answers partial-HTML
requests one `MessageChannel` task apiece. The responses the benchmark can
ask for are rendered while the page loads, so the steps only pay for
receiving and parsing them. The router is memory-only and never touches the
History API, so no navigation rate limit applies.

The app fires a window event once the result of an interaction has
rendered (`forum-route-ready`, `forum-feed-page-loaded`,
`forum-comments-loaded`, …), and the steps wait on those instead of on
timers.

-   `LoadHomeFeed`: clicks the logo, which loads the home page partial with
    the first 25 posts.
-   `LoadMorePosts`: scrolls to the end of the feed to load more pages of 25
    posts.
-   `OpenPostWithComments`: opens a busy text post, which swaps the feed for
    the post and its first page of comments.
-   `ScrollThroughComments`: reads down the thread a screen at a time,
    hydrating action rows as they come into range, until the next page of
    comments loads.
-   `CollapseAndExpandThreads`: collapses ten threads, expands five of them
    again, and loads "more replies" for three threads.
-   `ChangeCommentSort`: opens the sort menu and switches to "New", which
    replaces the comment tree.
-   `BackToFeed`: goes back to the feed, which was kept alive while the post
    was open and returns at its old scroll position.

## Developer Documentation

The app is built with Lit, `@lit/context`, Tailwind CSS and Vite. The light
DOM markup lives in the server templates under `src/server/`; the components
are under `src/client/`.

It can be previewed during development with `npm run dev`. To update the
files run in the harness you have to run `npm run build`, which regenerates
the committed `dist/` directory.

The built workload can be loaded within the harness at e.g.
`http://localhost:8080/?developerMode&suites=DiscussionForum-Lit`, or directly
at `http://localhost:8080/suites-experimental/discussion-forum/dist/index.html`,
which shows the feed on its own.
