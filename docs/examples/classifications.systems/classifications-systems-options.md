```javascript
import { Client, ClassificationsSystems, ClassificationsSystemsOptionsKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsSystems = new ClassificationsSystems(client);

const result = await classificationsSystems.classificationsSystemsOptions({
    system: 'ETIM',
    kind: ClassificationsSystemsOptionsKind.Class, // optional
    q: 'leuchte', // optional
    class: 'EC000062', // optional
    feature: 'EF000007', // optional
    limit: 1, // optional
    lang: 'de,en' // optional
});

console.log(result);
```
