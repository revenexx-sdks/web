# pipeline.vocabulary-values

## pipeline-vocabulary-values-list

The values of the lists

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

## pipeline-vocabulary-values-create

Add a value

```javascript
import { Client, PipelineVocabularyValues, ValueCreateVocabulary } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineVocabularyValues = new PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesCreate({
    code: '',
    labels: {},
    vocabulary: ValueCreateVocabulary.LostReasons,
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-vocabulary-values-delete

Delete an unused value

```javascript
import { Client, PipelineVocabularyValues } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineVocabularyValues = new PipelineVocabularyValues(client);

const result = await pipelineVocabularyValues.pipelineVocabularyValuesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-vocabulary-values-update

Rename, reorder or switch off a value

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
