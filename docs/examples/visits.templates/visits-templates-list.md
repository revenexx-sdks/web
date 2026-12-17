```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesList({
    limit: 1, // optional
    offset: 1, // optional
    active: true, // optional
    code: '' // optional
});

console.log(result);
```
