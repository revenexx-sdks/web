```javascript
import { Client, Integrations, IntegrationsCreateWorkflowBlobDefinitionVersion, IntegrationsCreateWorkflowExecutionMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateWorkflow({
    blobDefinitionVersion: IntegrationsCreateWorkflowBlobDefinitionVersion.V0draft,
    name: '',
    active: true, // optional
    blob: {}, // optional
    description: '', // optional
    executionMode: IntegrationsCreateWorkflowExecutionMode.AsyncOnly, // optional
    triggers: [] // optional
});

console.log(result);
```
