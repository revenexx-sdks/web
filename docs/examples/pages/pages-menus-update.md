```javascript
import { Client, Pages, MenuUpdateRequestSite } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pages = new Pages(client);

const result = await pages.pagesMenusUpdate({
    id: '',
    actor: {}, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    createdBy: '', // optional
    deletedAt: '2026-01-01T12:00:00Z', // optional
    idBody: '', // optional
    items: [], // optional
    label: 'Main navigation', // optional
    menuKey: 'main', // optional
    metadata: {}, // optional
    purgeAt: '2026-01-01T12:00:00Z', // optional
    purgeBlockedReason: 'this record is still referenced by other records', // optional
    tenantId: '', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    site: MenuUpdateRequestSite.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
