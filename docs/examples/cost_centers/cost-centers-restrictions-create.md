```javascript
import { Client, CostCenters, CostCentersRestrictionsCreateType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const costCenters = new CostCenters(client);

const result = await costCenters.costCentersRestrictionsCreate({
    costCenterId: '',
    parameters: {},
    type: CostCentersRestrictionsCreateType.Contact,
    active: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
