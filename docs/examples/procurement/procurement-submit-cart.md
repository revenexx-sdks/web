```javascript
import { Client, Procurement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementSubmitCart({
    cartId: '', // optional
    costCenterId: '', // optional
    customerOrderNumber: '', // optional
    idempotencyKey: '', // optional
    calculationId: '', // optional
    metadata: {}, // optional
    placedByRep: '', // optional
    userData: {} // optional
});

console.log(result);
```
