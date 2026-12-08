# page-stats-client

A cookie-free page-visit beacon for static pages, under 2 KB, with no dependencies.
It is served from GitHub Pages, so the analytics server never serves code to the pages that use it.

## Use

```html
<script defer src="https://k-xzy.github.io/page-stats-client/t.js" data-site="decent-vla"></script>
```

- `data-site` (required): a short name for the site, lowercase letters, digits and `-`, at most 40 characters.
- `data-endpoint` (optional): where to send beacons. Defaults to `https://xzy-ubuntu.tailb405ab.ts.net/hit`.

To count clicks on a button or link, give it a name with `data-track`
(letters, digits, space, `_ . : / -`, at most 64 characters):

```html
<a href="paper.pdf" data-track="paper-pdf">PDF</a>
```

Clicks on links to other hosts are counted automatically, as host and path only.

## What it sends

One beacon on load (path, `#section`, title, referrer, `utm_*` parameters, screen and window size,
language, time zone), one per section change (`hashchange`), one per tracked or outbound click, and an
engagement beacon (visible time on page and maximum scroll depth) whenever the page is hidden or closed.
Each beacon carries a random page-view id that exists only in memory for that page load.

It sets no cookies, uses no localStorage or sessionStorage, and does no fingerprinting. It sends nothing
when the browser signals Do Not Track or Global Privacy Control. The server derives browser, OS and
location from the request, then discards the IP address and User-Agent.

## Vendoring instead of linking

To remove even the dependency on this GitHub Pages site, copy `t.js` into the page's own repository and
point the tag at the copy:

```html
<script defer src="/assets/t.js" data-site="decent-vla"></script>
```

Pin it by commit when you copy it (`curl -o assets/t.js https://raw.githubusercontent.com/K-XZY/page-stats-client/<commit>/t.js`)
and review any diff before updating. The page then runs only code from its own repository.

To check the linked copy has not changed, you can add Subresource Integrity:
`integrity="sha384-..." crossorigin="anonymous"`, with the hash from
`openssl dgst -sha384 -binary t.js | openssl base64 -A`. The hash must be updated whenever `t.js` changes.
