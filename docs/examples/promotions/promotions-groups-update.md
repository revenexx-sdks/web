```javascript
import { Client, Promotions, PromotionsGroupsCreateMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsGroupsUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: null, // optional
    metadata: null, // optional
    mode: PromotionsGroupsCreateMode.Stack, // optional
    name: '', // optional
    parentId: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
