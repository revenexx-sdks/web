```javascript
import { Client, HelpTours, HelpStepChangeAdvance, HelpStepChangePlacement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsUpdate({
    id: '',
    advance: HelpStepChangeAdvance.Next, // optional
    anchor: '', // optional
    body: {}, // optional
    path: '', // optional
    placement: HelpStepChangePlacement.Auto, // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
