```javascript
import { Client, Pages, PageSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesPagesCreate({
    title: 'About us',
    actor: {}, // optional
    bundle: 'standard', // optional
    hostOptions: {}, // optional
    meta: {}, // optional
    route: '/cart', // optional
    slug: 'about-us', // optional
    sourceLanguage: 'de', // optional
    templateId: '', // optional
    site: PageSite.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
