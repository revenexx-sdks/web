```javascript
import { Client, DocumentsCatalogs, Audience, CatalogTrashedMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsList({
    slug: 'sortimentskatalog', // optional
    section: 'Hauptkataloge', // optional
    audience: Audience.Customer, // optional
    trashed: CatalogTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```
