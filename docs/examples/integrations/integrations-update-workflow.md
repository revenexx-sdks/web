```javascript
import { Client, Integrations, BlobDefinitionVersion, ExecutionMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsUpdateWorkflow({
    id: '',
    active: true,
    blobDefinitionVersion: BlobDefinitionVersion.V0draft,
    executionMode: ExecutionMode.AsyncOnly,
    name: '',
    blob: {}, // optional
    description: '', // optional
    triggers: [] // optional
});

console.log(result);
```
