```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsCreate({
    code: 'ACME_GROUPS',
    hasFeatures: true,
    name: 'ACME product groups',
    description: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
