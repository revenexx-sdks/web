```javascript
import { Client, CustomersValueLists, CustomerGroupUpdateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersValueLists = new CustomersValueLists(client);

const result = await customersValueLists.customersCustomerGroupsUpdate({
    id: '',
    active: true, // optional
    description: 'Installs electrical systems for third parties.', // optional
    descriptions: {
        "de": "Errichtet elektrische Anlagen f\u00fcr Dritte.",
        "en": "Installs electrical systems for third parties."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Elektroinstallationsbetrieb",
        "en": "Electrical installer"
    }, // optional
    position: 1, // optional
    title: 'Electrical installer', // optional
    tone: CustomerGroupUpdateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
