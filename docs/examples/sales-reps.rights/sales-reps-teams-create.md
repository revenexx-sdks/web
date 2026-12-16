```javascript
import { Client, SalesRepsRights } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsRights = new SalesRepsRights(client);

const result = await salesRepsRights.salesRepsTeamsCreate({
    code: 'NORD',
    name: 'Sales North',
    description: 'Field and inside sales for the northern postcodes.', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
