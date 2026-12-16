```javascript
import { Client, ProductsBadges } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsBadges = new ProductsBadges(client);

const result = await productsBadges.productsBadgesUnassign({
    id: '',
    productIds: [], // optional
    skus: [], // optional
    source: 'promotions', // optional
    sourceRef: 'PROMO-2026-XMAS', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
