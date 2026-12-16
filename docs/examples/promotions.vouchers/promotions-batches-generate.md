```javascript
import { Client, PromotionsVouchers } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotionsVouchers = new PromotionsVouchers(client);

const result = await promotionsVouchers.promotionsBatchesGenerate({
    id: '',
    count: 1,
    alphabet: '', // optional
    pattern: '', // optional
    requestRef: '', // optional
    usageLimit: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
