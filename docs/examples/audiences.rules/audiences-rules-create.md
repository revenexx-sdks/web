```javascript
import { Client, AudiencesRules, AudienceRuleWriteChannel, AudienceRuleWriteKind, AudienceRuleWriteMatchMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiencesRules = new AudiencesRules(client);

const result = await audiencesRules.audiencesRulesCreate({
    audienceId: '',
    channel: AudienceRuleWriteChannel.Email, // optional
    field: '', // optional
    kind: AudienceRuleWriteKind.Group, // optional
    matchMode: AudienceRuleWriteMatchMode.All, // optional
    negate: true, // optional
    operator: '', // optional
    parentId: '', // optional
    position: 1, // optional
    subject: '', // optional
    value: null, // optional
    valueTo: null, // optional
    windowDays: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
