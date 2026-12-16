```javascript
import { Client, SalesRepsSignIn } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsSignIn = new SalesRepsSignIn(client);

const result = await salesRepsSignIn.salesRepsRepsInvite({
    id: '',
    inviter: 'Jana Berger', // optional
    team: 'Außendienst Süd', // optional
    url: 'https://reps.example.com/sign-in', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
