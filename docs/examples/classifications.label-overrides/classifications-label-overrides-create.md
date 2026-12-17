```javascript
import { Client, ClassificationsLabelOverrides, ClassificationsHiddenListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsLabelOverrides = new ClassificationsLabelOverrides(client);

const result = await classificationsLabelOverrides.classificationsLabelOverridesCreate({
    code: 'EC000062',
    kind: ClassificationsHiddenListKind.Class,
    labels: {
        "de": "Leuchte",
        "en": "Luminaire"
    },
    system: 'ETIM',
    note: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
