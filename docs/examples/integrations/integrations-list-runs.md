```javascript
import { Client, Integrations, IntegrationsStatus, IntegrationsTriggerType, IntegrationsSort, IntegrationsDirection } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListRuns({
    workflowId: '',
    page: 1, // optional
    perPage: 1, // optional
    status: [IntegrationsStatus.Pending], // optional
    triggerType: IntegrationsTriggerType.Manual, // optional
    sort: IntegrationsSort.CreatedAt, // optional
    direction: IntegrationsDirection.Asc, // optional
    workflowIdQuery: '', // optional
    since: '', // optional
    until: '', // optional
    search: '' // optional
});

console.log(result);
```
