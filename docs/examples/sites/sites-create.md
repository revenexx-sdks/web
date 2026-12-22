```javascript
import { Client, Sites, SitesCreateBuildRuntime, SitesCreateFramework, SitesCreateAdapter, SitesCreateVcsTriggerMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const sites = new Sites(client);

const result = await sites.sitesCreate({
    buildRuntime: SitesCreateBuildRuntime.Node18_0,
    framework: SitesCreateFramework.Analog,
    name: '',
    siteId: '',
    adapter: SitesCreateAdapter.Static, // optional
    buildCommand: 'npm run build', // optional
    enabled: true, // optional
    fallbackFile: 'index.html', // optional
    installCommand: 'npm install', // optional
    installationId: '', // optional
    logging: true, // optional
    outputDirectory: '', // optional
    providerBranch: 'main', // optional
    providerRepositoryId: '', // optional
    providerRootDirectory: '', // optional
    providerSilentMode: true, // optional
    specification: 's-1vcpu-512mb', // optional
    timeout: 1, // optional
    vcsPreviewsEnabled: true, // optional
    vcsTriggerMode: SitesCreateVcsTriggerMode.Push // optional
});

console.log(result);
```
