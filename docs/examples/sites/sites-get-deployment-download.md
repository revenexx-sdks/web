```javascript
import { Client, Sites, SitesGetDeploymentDownloadType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const sites = new Sites(client);

const result = await sites.sitesGetDeploymentDownload({
    siteId: '',
    deploymentId: '',
    type: SitesGetDeploymentDownloadType.Source // optional
});

console.log(result);
```
