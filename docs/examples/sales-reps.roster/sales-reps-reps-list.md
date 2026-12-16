```javascript
import { Client, SalesRepsRoster } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsRoster = new SalesRepsRoster(client);

const result = await salesRepsRoster.salesRepsRepsList({
    id: '', // optional
    code: 'VK-04711', // optional
    name: 'Sabine Vogt', // optional
    email: 's.vogt@example.test', // optional
    phone: '+49 921 897 214', // optional
    territory: 'Nordbayern', // optional
    active: true, // optional
    teamCode: 'NORD', // optional
    showsEmail: true, // optional
    showsPhone: true, // optional
    platformUserId: 'usr_7c19f4a2e0', // optional
    hasLogin: true, // optional
    customerCount: 12, // optional
    primaryCount: 4, // optional
    externalId: 'BC-SALESPERSON-0007', // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    photoPath: '/cdn/sales-user-3f9a0c41d2b7e8a915c06d4e.jpg', // optional
    photoAssetId: 'ast_01JF2Q8V4M3N7K5T9W2X6Y8Z0A' // optional
});

console.log(result);
```
