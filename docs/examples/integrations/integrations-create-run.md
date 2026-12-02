```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateRun({
    workflowId: '',
    mode: '', // optional
    triggerHandle: '', // optional
    triggerPayload: {} // optional
});

console.log(result);
```
