```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesUpdate({
    id: '',
    definitions: {}, // optional
    kind: '', // optional
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    }, // optional
    parentCode: '', // optional
    synonyms: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
