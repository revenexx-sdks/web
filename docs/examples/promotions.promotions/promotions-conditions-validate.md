```javascript
import { Client, PromotionsPromotions, AudiencesRulesCreateKind, MatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotionsPromotions = new PromotionsPromotions(client);

const result = await promotionsPromotions.promotionsConditionsValidate({
    compareValue: null, // optional
    compareValueTo: null, // optional
    comparison: '', // optional
    depth: 1, // optional
    kind: AudiencesRulesCreateKind.Group, // optional
    matchMode: MatchMode.All, // optional
    rightSubject: '', // optional
    subject: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
