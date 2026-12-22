```javascript
import { Client, Integrations, IntegrationsListTemplatesInclude } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListTemplates({
    include: '', // optional
    slugs: '', // optional
    includeBody: IntegrationsListTemplatesInclude.Definition, // optional
    slugsBody: '' // optional
});

console.log(result);
```
