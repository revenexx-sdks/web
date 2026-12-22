```javascript
import { Client, PipelineOpportunities, PipelineOpportunitiesListOrder, PipelineOpportunitiesListStatus, PipelineOpportunitiesListQueue } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesList({
    limit: 1, // optional
    offset: 1, // optional
    order: PipelineOpportunitiesListOrder.ExpectedCloseOnAsc, // optional
    pipelineId: '', // optional
    stageId: '', // optional
    status: PipelineOpportunitiesListStatus.Open, // optional
    owner: '', // optional
    organizationId: '', // optional
    contactId: '', // optional
    queue: PipelineOpportunitiesListQueue.Open, // optional
    closeFrom: '2026-01-01', // optional
    closeTo: '2026-01-01' // optional
});

console.log(result);
```
