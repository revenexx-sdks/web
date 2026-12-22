```javascript
import { Client, ClassificationsMappings, ClassificationsMappingsListKind, ClassificationsMappingsListRelation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsList({
    id: '', // optional
    kind: ClassificationsMappingsListKind.Class, // optional
    fromSystem: '', // optional
    fromCode: '', // optional
    toSystem: '', // optional
    toCode: '', // optional
    relation: ClassificationsMappingsListRelation.Exact, // optional
    note: '', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```
