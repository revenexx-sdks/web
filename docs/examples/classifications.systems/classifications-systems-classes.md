```javascript
import { Client, ClassificationsSystems } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsClasses({
    system: 'ETIM',
    q: 'leuchte', // optional
    parent: 'EG000017', // optional
    kind: 'class', // optional
    release: '10.0', // optional
    lang: 'de,en', // optional
    page: 1, // optional
    perPage: 1, // optional
    includeHidden: true // optional
});

console.log(result);
```
