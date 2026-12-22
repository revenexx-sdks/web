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
