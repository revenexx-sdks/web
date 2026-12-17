```javascript
import { Client, PipelineVocabularyValues } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineVocabularyValues = new PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesUpdate({
    id: '',
    active: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
