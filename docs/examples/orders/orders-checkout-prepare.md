```javascript
import { Client, Orders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const orders = new Orders(client);

const result = await orders.ordersCheckoutPrepare({
    calculationId: '',
    costCenter: '4711', // optional
    customerOrderNumber: 'PO-2026-0042', // optional
    metadata: {
        "erp_batch": "2026-W32"
    }, // optional
    placedByRep: 'VK-04711', // optional
    userData: {
        "campaign": "spring-catalogue",
        "requested_date": "2026-03-17",
        "source": "webshop"
    }, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
