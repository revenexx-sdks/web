```javascript
import { Client, SalesRepsSignIn } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsSignIn = new SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthLogout({
    sessionId: 'ses_5f2a91c3d7',
    userId: 'usr_7c19f4a2e0',
    idempotencyKey: '' // optional
});

console.log(result);
```
