```javascript
import { Client, DocumentsMaterials, MaterialTrashedMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsList({
    q: 'preisliste', // optional
    category: 'price_lists', // optional
    tag: 'industry', // optional
    language: 'de', // optional
    changedSince: '2027-01-01T00:00:00Z', // optional
    trashed: MaterialTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});

console.log(result);
```
