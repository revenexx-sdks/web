```javascript
import { Client, CustomersValueLists, LifecycleStageUpdateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersValueLists = new CustomersValueLists(client);

const result = await customersValueLists.customersLifecycleStagesUpdate({
    id: '',
    active: true, // optional
    description: 'Has ordered at least once and is being served.', // optional
    descriptions: {
        "de": "Hat mindestens einmal bestellt und wird betreut.",
        "en": "Has ordered at least once and is being served."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Kunde",
        "en": "Customer"
    }, // optional
    position: 1, // optional
    title: 'Customer', // optional
    tone: LifecycleStageUpdateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
