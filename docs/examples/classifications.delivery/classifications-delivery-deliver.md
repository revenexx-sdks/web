```javascript
import { Client, ClassificationsDelivery } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsDelivery = new ClassificationsDelivery(client);

const result = await classificationsDelivery.classificationsDeliveryDeliver({
    productIds: [],
    features: true, // optional
    locale: 'de-DE', // optional
    target: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
