```javascript
import { Client, Pages, PageStatus, PageUpdateRequestSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesUpdate({
    id: '',
    actor: {}, // optional
    analyzeIgnored: [], // optional
    bundle: 'standard', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    createdBy: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    hostOptions: {}, // optional
    idBody: '', // optional
    meta: {}, // optional
    publishedRevisionId: '', // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: 'this record is still referenced by other records', // optional
    route: '/cart', // optional
    searchText: 'About us\nabout-us', // optional
    slug: 'about-us', // optional
    sourceLanguage: 'de', // optional
    status: PageStatus.Draft, // optional
    tenantId: '', // optional
    title: 'About us', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    updatedBy: '', // optional
    site: PageUpdateRequestSite.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
