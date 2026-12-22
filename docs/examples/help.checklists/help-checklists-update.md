```javascript
import { Client, HelpChecklists, HelpChecklistChangeSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsUpdate({
    id: '',
    key: '', // optional
    surface: HelpChecklistChangeSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
