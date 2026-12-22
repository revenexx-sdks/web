# pipeline.pipelines

## pipeline-pipelines-seed

Seed the default pipeline and the loss reasons

```javascript
import { Client, PipelinePipelines } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesSeed({
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-pipelines-list

List pipelines with their stages

```javascript
import { Client, PipelinePipelines } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesList({
    active: true // optional
});

console.log(result);
```

## pipeline-pipelines-create

Create a pipeline

```javascript
import { Client, PipelinePipelines, PipelineCreateValueBasis, PipelineCreateWonRule } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesCreate({
    name: '',
    code: '', // optional
    defaultCurrency: '', // optional
    description: '', // optional
    isDefault: true, // optional
    labels: {}, // optional
    position: 1, // optional
    stages: [], // optional
    staleAfterDays: 1, // optional
    valueBasis: PipelineCreateValueBasis.GoodsNet, // optional
    wonRule: PipelineCreateWonRule.QuoteAccepted, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-pipelines-delete

Delete an unused pipeline

```javascript
import { Client, PipelinePipelines } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-pipelines-get

Read one pipeline

```javascript
import { Client, PipelinePipelines } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesGet({
    id: ''
});

console.log(result);
```

## pipeline-pipelines-update

Change a pipeline

```javascript
import { Client, PipelinePipelines, PipelineUpdateValueBasis, PipelineUpdateWonRule } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesUpdate({
    id: '',
    active: true, // optional
    defaultCurrency: '', // optional
    description: '', // optional
    isDefault: true, // optional
    labels: {}, // optional
    name: '', // optional
    position: 1, // optional
    staleAfterDays: 1, // optional
    valueBasis: PipelineUpdateValueBasis.GoodsNet, // optional
    wonRule: PipelineUpdateWonRule.QuoteAccepted, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## pipeline-pipelines-board

The board of one pipeline

```javascript
import { Client, PipelinePipelines } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelinePipelines = new PipelinePipelines(client);

const result = await pipelinePipelines.pipelinePipelinesBoard({
    id: '',
    closed: true, // optional
    owner: '', // optional
    closeFrom: '2026-01-01', // optional
    closeTo: '2026-01-01', // optional
    stageId: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    flat: true // optional
});

console.log(result);
```
