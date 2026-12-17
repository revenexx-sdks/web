```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesLose({
    id: '',
    baseVersion: 1, // optional
    lostNote: '', // optional
    lostReason: '', // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
