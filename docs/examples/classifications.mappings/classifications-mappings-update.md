```javascript
import { Client, ClassificationsMappings, ClassificationsMappingsUpdateRelation } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsMappings = new ClassificationsMappings(client);

const result = await classificationsMappings.classificationsMappingsUpdate({
    id: '',
    note: '', // optional
    relation: ClassificationsMappingsUpdateRelation.Exact, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
