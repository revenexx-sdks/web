```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authEndSalesUserConnection({
    id: 'Zt3m0Qx9hV2kL8pRa1cB4w',
    xRevenexxSalesUserId: '6650f0c2a1b2c3d4e5f6', // optional
    xRevenexxSalesSessionId: '6650f0d9a1b2c3d4e5f7' // optional
});

console.log(result);
```
