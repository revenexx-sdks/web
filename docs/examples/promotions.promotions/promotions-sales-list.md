```javascript
import { Client, PromotionsPromotions, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotionsPromotions = new PromotionsPromotions(client);

const result = await promotionsPromotions.promotionsSalesList({
    state: 'running', // optional
    organizationId: '', // optional
    lang: Lang.De // optional
});

console.log(result);
```
