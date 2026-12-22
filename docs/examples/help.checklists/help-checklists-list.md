```javascript
import { Client, HelpChecklists, HelpSurface, HelpStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsList({
    surface: HelpSurface.Shop, // optional
    status: HelpStatus.Draft, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```
