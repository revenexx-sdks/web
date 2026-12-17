```javascript
import { Client, DocumentsCatalogs, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsLink({
    id: '',
    audience: Audience.Customer, // optional
    versionId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
