```javascript
import { Client, PipelineVocabularyValues, PipelineVocabularyValuesListVocabulary } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineVocabularyValues = new PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesList({
    vocabulary: PipelineVocabularyValuesListVocabulary.LostReasons // optional
});

console.log(result);
```
