```javascript
import { Client, ClassificationsHidden, ClassificationsHiddenCreateKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsHidden = new ClassificationsHidden(client);

const result = await classificationsHidden.classificationsHiddenCreate({
    code: 'EV000081',
    kind: ClassificationsHiddenCreateKind.Class,
    system: 'ETIM',
    classCode: '', // optional
    featureCode: '', // optional
    note: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
