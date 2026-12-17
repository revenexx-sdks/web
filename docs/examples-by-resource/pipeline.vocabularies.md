# pipeline.vocabularies

## pipeline-vocabularies-list

The value lists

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

## pipeline-vocabularies-get

One value list

```javascript
import { Client, PipelineVocabularies, PipelineVocabulariesGetName } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineVocabularies = new PipelineVocabularies(client);

const result = await pipelineVocabularies.pipelineVocabulariesGet({
    name: PipelineVocabulariesGetName.LostReasons
});

console.log(result);
```
