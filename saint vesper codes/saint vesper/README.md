# Saint Vesper

A responsive, static storefront using the existing Fallen Angel product images. Pirata One is loaded from Google Fonts for headings and the wordmark. A serif fallback is used if the font cannot load.

## Run locally

From this folder, run

```powershell
python -m http.server 8000
```

Open [the storefront](http://localhost:8000/). Serving the pages from one origin allows the shopping bag to persist reliably across pages.

## Features

- Home, searchable and filterable catalog, individual product pages and shopping bag
- Size selection, quantity changes, removal and persistent local storage
- Responsive navigation and keyboard-accessible menu
- Demo checkout that clears the bag without collecting payment or placing an order

## Editing products

Update the `products` array in `storefront.js` to change names, prices, descriptions and images. Each product needs a unique ID and a matching HTML page with that ID in its `data-page` attribute.

## Going live

The site can be hosted as static files. Real orders require a server-side checkout and payment provider, inventory management, shipping and tax configuration, and appropriate customer policies. The current checkout is a demonstration only.
