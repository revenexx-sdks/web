```javascript
import { Client, Pages, Deleted, PageSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesPagesBundles({
    limit: 1, // optional
    offset: 1, // optional
    deleted: Deleted.Only, // optional
    site: PageSite.Shop // optional
});

console.log(result);
```
