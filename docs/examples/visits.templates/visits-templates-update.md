```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    fields: [], // optional
    isDefault: true, // optional
    labels: {}, // optional
    name: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
