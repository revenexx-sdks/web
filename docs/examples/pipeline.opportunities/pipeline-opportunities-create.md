```javascript
import { Client, PipelineOpportunities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const pipelineOpportunities = new PipelineOpportunities(client);

const result = await pipelineOpportunities.pipelineOpportunitiesCreate({
    title: '',
    clientId: '', // optional
    contactId: '', // optional
    currency: '', // optional
    estimate: 9.99, // optional
    expectedCloseOn: '2026-01-01', // optional
    nextStep: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    ownerName: '', // optional
    pipelineId: '', // optional
    source: '', // optional
    stageId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
