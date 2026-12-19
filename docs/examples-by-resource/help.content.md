# help.content

## help-content-defaults

Load the standard content

```javascript
import { Client, HelpContent } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpContent = new HelpContent(client);

const result = await helpContent.helpContentDefaults({
    idempotencyKey: '' // optional
});

console.log(result);
```
