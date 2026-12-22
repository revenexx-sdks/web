```javascript
import { Client, Audiences, AudienceWriteKind, AudienceWriteRuleMatch } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const audiences = new Audiences(client);

const result = await audiences.audiencesCreate({
    active: true, // optional
    code: '', // optional
    description: '', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    kind: AudienceWriteKind.Active, // optional
    labels: null, // optional
    metadata: null, // optional
    ruleMatch: AudienceWriteRuleMatch.All, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
