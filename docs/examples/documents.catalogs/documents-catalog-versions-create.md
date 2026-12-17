```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsCreate({
    id: '',
    storageAssetId: 'ast_01K7Q2M4X8V6',
    idempotencyKey: '' // optional
});

console.log(result);
```
