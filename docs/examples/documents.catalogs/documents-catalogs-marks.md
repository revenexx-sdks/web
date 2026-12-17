```javascript
import { Client, DocumentsCatalogs, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsMarks({
    id: '',
    pages: '50-51',
    audience: Audience.Customer // optional
});

console.log(result);
```
