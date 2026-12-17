```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsClassesBatch({
    system: 'ETIM',
    codes: [], // optional
    includeHidden: true, // optional
    languages: [], // optional
    release: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
