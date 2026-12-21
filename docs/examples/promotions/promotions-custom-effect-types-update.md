```javascript
import { Client, Promotions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsCustomEffectTypesUpdate({
    id: '',
    active: true, // optional
    carriesAmount: true, // optional
    description: null, // optional
    metadata: null, // optional
    name: '', // optional
    payloadShape: null, // optional
    title: null, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
