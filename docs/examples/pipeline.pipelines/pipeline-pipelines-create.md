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
