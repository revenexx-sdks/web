```javascript
import { Client, DocumentsRegister } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsRegister = new DocumentsRegister(client);

const result = await documentsRegister.documentsDocumentsEmptyTrash({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
