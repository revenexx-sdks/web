```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authGetTenant({
    slug: 'acme-prod'
});

console.log(result);
```
