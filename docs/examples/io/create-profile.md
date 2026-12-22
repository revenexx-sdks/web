```javascript
import { Client, Io, CreateProfileDirection, CreateProfileFormat, CreateProfileApplyMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.createProfile({
    app: '',
    direction: CreateProfileDirection.Import,
    entity: '',
    format: CreateProfileFormat.Csv,
    name: '',
    vendor: '',
    applyMode: CreateProfileApplyMode.Upsert, // optional
    mapping: {}, // optional
    markets: [], // optional
    options: {} // optional
});

console.log(result);
```
