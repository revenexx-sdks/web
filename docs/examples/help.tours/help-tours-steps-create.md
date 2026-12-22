```javascript
import { Client, HelpTours, HelpStepWriteAdvance, HelpStepWritePlacement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsCreate({
    anchor: '',
    title: {},
    tourId: '',
    advance: HelpStepWriteAdvance.Next, // optional
    body: {}, // optional
    path: '', // optional
    placement: HelpStepWritePlacement.Auto, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
