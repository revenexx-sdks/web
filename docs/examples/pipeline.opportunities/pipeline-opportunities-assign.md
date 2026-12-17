```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesAssign({
    id: '',
    owner: '',
    baseVersion: 1, // optional
    ownerName: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
