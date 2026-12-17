```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyColleaguesList({
    code: 'VK-04711,VK-04712'
});

console.log(result);
```
