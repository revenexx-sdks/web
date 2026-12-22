```javascript
import { Client, Sites, SitesUpdateFramework, SitesUpdateAdapter, SitesUpdateBuildRuntime, SitesUpdateVcsTriggerMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const sites = new Sites(client);

const result = await sites.sitesUpdate({
    siteId: '',
    framework: SitesUpdateFramework.Analog,
    name: '',
    adapter: SitesUpdateAdapter.Static, // optional
    buildCommand: 'npm run build', // optional
    buildRuntime: SitesUpdateBuildRuntime.Node18_0, // optional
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
    vcsTriggerMode: SitesUpdateVcsTriggerMode.Push // optional
});

console.log(result);
```
