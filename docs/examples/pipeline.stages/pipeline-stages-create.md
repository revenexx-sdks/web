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
