```javascript
import { Client, PromotionsRedemptions, PromotionReleaseRequestReason } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotionsRedemptions = new PromotionsRedemptions(client);

const result = await promotionsRedemptions.promotionsRedemptionsRelease({
    cartId: '', // optional
    orderId: '', // optional
    reason: PromotionReleaseRequestReason.CartReleased, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
