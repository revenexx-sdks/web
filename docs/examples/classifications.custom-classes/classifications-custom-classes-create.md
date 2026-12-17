```javascript
import { Client, ClassificationsCustomClasses } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsCustomClasses = new ClassificationsCustomClasses(client);

const result = await classificationsCustomClasses.classificationsCustomClassesCreate({
    code: 'X-LAMP-01',
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    },
    parentCode: 'EG000017',
    system: 'ETIM',
    definitions: {}, // optional
    kind: 'class', // optional
    synonyms: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
