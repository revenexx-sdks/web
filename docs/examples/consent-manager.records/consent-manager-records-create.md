```javascript
import { Client, ConsentManagerRecords, ConsentRecordCreateRequestAction, ConsentRecordCreateRequestSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const consentManagerRecords = new ConsentManagerRecords(client);

const result = await consentManagerRecords.consentManagerRecordsCreate({
    action: ConsentRecordCreateRequestAction.AcceptAll,
    consentId: '',
    locale: 'de',
    policyVersionId: '',
    surface: ConsentRecordCreateRequestSurface.FirstLayer,
    clientTs: '2026-01-01T12:00:00Z', // optional
    decisions: {}, // optional
    pagePath: '/produkte/schrauben', // optional
    userAgentClass: 'Firefox 131', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
