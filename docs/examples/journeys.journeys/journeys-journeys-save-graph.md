```javascript
import { Client, JourneysJourneys } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeysJourneys = new JourneysJourneys(client);

const result = await journeysJourneys.journeysJourneysSaveGraph({
    id: '',
    steps: [],
    entry: '', // optional
    notes: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
