```javascript
import { Client, Integrations, IntegrationsStatus, IntegrationsTriggerType, IntegrationsSort, IntegrationsDirection } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetRunsSummary({
    status: [IntegrationsStatus.Pending], // optional
    workflowId: 1, // optional
    since: '', // optional
    until: '', // optional
    page: 1, // optional
    perPage: 1, // optional
    triggerType: IntegrationsTriggerType.Manual, // optional
    search: '', // optional
    sort: IntegrationsSort.CreatedAt, // optional
    direction: IntegrationsDirection.Asc // optional
});

console.log(result);
```
