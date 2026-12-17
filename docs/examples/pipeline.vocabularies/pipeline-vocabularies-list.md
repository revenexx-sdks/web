```javascript
import { Client, PipelineVocabularies } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineVocabularies = new PipelineVocabularies(client);

const result = await pipelineVocabularies.pipelineVocabulariesList();

console.log(result);
```
