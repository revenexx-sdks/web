```javascript
import { Client, Integrations, IntegrationsCreatePackageDeploymentReleaseMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreatePackageDeployment({
    packageId: '',
    code: document.getElementById('uploader').files[0],
    activate: true, // optional
    releaseMode: IntegrationsCreatePackageDeploymentReleaseMode.Deploy // optional
});

console.log(result);
```
