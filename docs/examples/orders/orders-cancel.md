```javascript
import { Client, Orders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const orders = new Orders(client);

const result = await orders.ordersCancel({
    id: '',
    cancelledBy: 'service-desk', // optional
    cancelledByOther: 'Außendienst Süd', // optional
    reason: 'Customer withdrew the order', // optional
    dryRun: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
