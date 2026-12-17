```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsValues({
    system: 'ETIM',
    classCode: 'EC000062',
    featureCode: 'EF000007',
    q: 'rot', // optional
    limit: 1, // optional
    offset: 1, // optional
    release: '10.0', // optional
    lang: 'de,en', // optional
    includeHidden: true // optional
});

console.log(result);
```
