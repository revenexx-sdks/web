```javascript
import { Client, SalesRepsSignIn, RepSignInDecision } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsSignIn = new SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthApprovalsAnswer({
    id: '',
    decision: RepSignInDecision.Approve,
    code: '492018', // optional
    number: 47, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
