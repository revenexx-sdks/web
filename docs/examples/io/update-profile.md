```javascript
import { Client, Io, UpdateProfileDirection, UpdateProfileFormat, UpdateProfileApplyMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.updateProfile({
    id: '',
    app: '',
    direction: UpdateProfileDirection.Import,
    entity: '',
    format: UpdateProfileFormat.Csv,
    name: '',
    vendor: '',
    applyMode: UpdateProfileApplyMode.Upsert, // optional
    mapping: {}, // optional
    markets: [], // optional
    options: {} // optional
});

console.log(result);
```
