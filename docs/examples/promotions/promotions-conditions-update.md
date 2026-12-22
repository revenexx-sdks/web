```javascript
import { Client, Promotions, PromotionConditionPatchKind, PromotionConditionPatchMatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotions = new Promotions(client);

const result = await promotions.promotionsConditionsUpdate({
    id: '',
    addend: 9.99, // optional
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    factor: 9.99, // optional
    kind: PromotionConditionPatchKind.Group, // optional
    matchMode: PromotionConditionPatchMatchMode.All, // optional
    negate: true, // optional
    parentId: '', // optional
    position: 1, // optional
    promotionId: '', // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
