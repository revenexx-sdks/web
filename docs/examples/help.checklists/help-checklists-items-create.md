```javascript
import { Client, HelpChecklists, HelpItemWriteDoneWhen } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpChecklists = new HelpChecklists(client);

const result = await helpChecklists.helpChecklistsItemsCreate({
    checklistId: '',
    title: {},
    doneWhen: HelpItemWriteDoneWhen.TourCompleted, // optional
    path: '', // optional
    position: 1, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
