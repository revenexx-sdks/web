```javascript
import { Client, Pages, PageSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesMenusUpsert({
    label: 'Main navigation',
    menuKey: 'main',
    actor: {}, // optional
    items: [], // optional
    site: PageSite.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
