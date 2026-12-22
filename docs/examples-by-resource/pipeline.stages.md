# pipeline.stages

## pipeline-stages-create

Add an open stage

```javascript
import { Client, PipelineStages, StageCreateReachedBy } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineStages = new PipelineStages(client);

const result = await pipelineStages.pipelineStagesCreate({
    id: '',
    name: '',
    probability: 1,
    labels: {}, // optional
    position: 1, // optional
    reachedBy: StageCreateReachedBy.QuoteSent, // optional
    staleAfterDays: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-stages-order

Reorder the open stages

```javascript
import { Client, PipelineStages } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineStages = new PipelineStages(client);

const result = await pipelineStages.pipelineStagesOrder({
    id: '',
    stageIds: [],
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-stages-delete

Delete an unused open stage

```javascript
import { Client, PipelineStages } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineStages = new PipelineStages(client);

const result = await pipelineStages.pipelineStagesDelete({
    id: '',
    stageId: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-stages-update

Change a stage

```javascript
import { Client, PipelineStages, StageUpdateReachedBy } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineStages = new PipelineStages(client);

const result = await pipelineStages.pipelineStagesUpdate({
    id: '',
    stageId: '',
    active: true, // optional
    labels: {}, // optional
    name: '', // optional
    probability: 1, // optional
    reachedBy: StageUpdateReachedBy.QuoteSent, // optional
    staleAfterDays: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
