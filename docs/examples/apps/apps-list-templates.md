```javascript
import { Client, Apps, AppsListTemplatesRuntimes, AppsListTemplatesUseCases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const apps = new Apps(client);

const result = await apps.appsListTemplates({
    runtimes: [AppsListTemplatesRuntimes.Node18_0], // optional
    useCases: [AppsListTemplatesUseCases.Starter], // optional
    limit: 1, // optional
    offset: 1, // optional
    total: true // optional
});

console.log(result);
```
