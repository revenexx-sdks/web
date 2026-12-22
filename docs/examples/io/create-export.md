```javascript
import { Client, Io, CreateExportFormat } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.createExport({
    app: '',
    entity: '',
    vendor: '',
    format: CreateExportFormat.Csv, // optional
    profileId: '' // optional
});

console.log(result);
```
