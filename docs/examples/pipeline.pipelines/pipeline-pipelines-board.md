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
