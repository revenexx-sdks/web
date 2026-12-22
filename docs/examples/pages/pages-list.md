```javascript
import { Client, Pages, PageStatus, PagesDeleted, PageSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    bundle: 'standard', // optional
    status: PageStatus.Draft, // optional
    q: 'contact', // optional
    deleted: PagesDeleted.Only, // optional
    site: PageSite.Shop // optional
});

console.log(result);
```
