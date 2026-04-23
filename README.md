# Sushi Order Hub

## WooCommerce integration

The storefront can load categories and products directly from WooCommerce Store API.
If Woo API is unavailable, local demo data is used as fallback.

Create `.env` with:

```bash
VITE_WOO_BASE_URL=https://your-domain.com
```

Then manage catalog in WooCommerce admin:
- prices
- products create/edit/delete
- product cards (title, image, description)
- weight/pieces via product weight and attributes
- categories

## Cart and delivery

Cart supports:
- delivery method: pickup or delivery
- delivery zones with separate delivery fee
- final total preview in cart before checkout
