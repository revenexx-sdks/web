```javascript
import { Client, Integrations, IntegrationsListTenantRunsStatus, TriggerType, Sort, Direction } from "@revenexx/sdk";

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
    status: [IntegrationsListTenantRunsStatus.Pending], // optional
    triggerType: TriggerType.Manual, // optional
    sort: Sort.CreatedAt, // optional
    direction: Direction.Asc, // optional
    workflowIdQuery: '', // optional
    since: '', // optional
    until: '', // optional
    search: '' // optional
});

console.log(result);
```
