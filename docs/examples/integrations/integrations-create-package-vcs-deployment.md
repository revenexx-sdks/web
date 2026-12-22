```javascript
import { Client, Integrations, IntegrationsCreatePackageVcsDeploymentType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreatePackageVcsDeployment({
    packageId: '',
    reference: '',
    type: IntegrationsCreatePackageVcsDeploymentType.Branch,
    activate: true // optional
});

console.log(result);
```
