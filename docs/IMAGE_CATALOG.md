# Product Image Catalog

The catalog contains 30 products with a dedicated image URL for every product.

The image URLs are stored in `db.json` under `products[].image`, so images are data-driven rather than hard-coded in individual React components.

If a production deployment needs guaranteed long-term image availability, move these assets to the application's CDN/object storage instead of relying on third-party image URLs.
