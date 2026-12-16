```javascript
import { Client, SalesRepsSignIn, RepMfaFactor } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsSignIn = new SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsAuthMfaChallengeRequest({
    sessionSecret: '',
    factor: RepMfaFactor.Email, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
