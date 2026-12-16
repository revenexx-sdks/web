```javascript
import { Client, SalesRepsRights, SalesUserMembershipScope } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsRights = new SalesRepsRights(client);

const result = await salesRepsRights.salesRepsPrincipalMembership({
    dimension: 'customers',
    repCode: 'VK-04711',
    scope: SalesUserMembershipScope.Own,
    idempotencyKey: '' // optional
});

console.log(result);
```
