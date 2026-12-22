```javascript
import { Client, Promotions, PromotionCopyRequestParts } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCopy({
    id: '',
    code: '',
    parts: [PromotionCopyRequestParts.Conditions], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
