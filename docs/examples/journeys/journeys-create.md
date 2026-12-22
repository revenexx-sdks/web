```javascript
import { Client, Journeys, JourneyWriteTriggerKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const journeys = new Journeys(client);

const result = await journeys.journeysCreate({
    name: '',
    campaignRef: '', // optional
    currency: '', // optional
    description: '', // optional
    entry: '', // optional
    goalConfig: null, // optional
    metadata: null, // optional
    reenrol: true, // optional
    reenrolGapDays: 1, // optional
    steps: [], // optional
    triggerConfig: null, // optional
    triggerKind: JourneyWriteTriggerKind.Event, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
