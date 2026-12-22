```javascript
import { Client, Audiences, AudiencePreviewRequestRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesPreview({
    id: '',
    ruleMatch: AudiencePreviewRequestRuleMatch.All, // optional
    rules: [], // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
