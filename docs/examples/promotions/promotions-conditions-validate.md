```javascript
import { Client, Promotions, ConditionValidateRequestKind, ConditionValidateRequestMatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsValidate({
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    depth: 1, // optional
    kind: ConditionValidateRequestKind.Group, // optional
    matchMode: ConditionValidateRequestMatchMode.All, // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
