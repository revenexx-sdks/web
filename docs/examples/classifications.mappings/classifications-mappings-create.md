```javascript
import { Client, ClassificationsMappings, ClassificationsHiddenListKind, Relation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsCreate({
    fromCode: 'EC000062',
    fromSystem: 'ETIM',
    toCode: '39111800',
    toSystem: 'UNSPSC',
    kind: ClassificationsHiddenListKind.Class, // optional
    note: '', // optional
    relation: Relation.Exact, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
