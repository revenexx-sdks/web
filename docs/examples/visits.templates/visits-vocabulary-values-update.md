```javascript
import { Client, VisitsTemplates, VocabularyValueUpdateVocabulary } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: {}, // optional
    position: 1, // optional
    vocabulary: VocabularyValueUpdateVocabulary.Purpose, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
