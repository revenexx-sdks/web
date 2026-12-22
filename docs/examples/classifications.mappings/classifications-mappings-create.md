```javascript
import { Client, ClassificationsMappings, ClassificationsMappingsCreateKind, ClassificationsMappingsCreateRelation } from "@revenexx/sdk";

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
    kind: ClassificationsMappingsCreateKind.Class, // optional
    note: '', // optional
    relation: ClassificationsMappingsCreateRelation.Exact, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
