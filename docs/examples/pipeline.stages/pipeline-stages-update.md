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
