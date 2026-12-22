```javascript
import { Client, Integrations, IntegrationsListNodesFields } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListNodes({
    namespace: '', // optional
    fields: '', // optional
    fieldsBody: IntegrationsListNodesFields.Summary // optional
});

console.log(result);
```
