```javascript
import { Client, Pages, SeedRequestMode, PageSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesSeed({
    actor: {}, // optional
    library: [], // optional
    menus: [], // optional
    mode: SeedRequestMode.Fill, // optional
    pages: [], // optional
    settings: {}, // optional
    site: PageSite.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
