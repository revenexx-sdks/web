```javascript
import { Client, SalesRepsRights, SalesRoleUpdateRequestScope } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsRights = new SalesRepsRights(client);

const result = await salesRepsRights.salesRepsRolesUpdate({
    id: '',
    active: true, // optional
    description: 'Looks after their own customers. Gives up to 10 % discount.', // optional
    descriptions: {
        "de": "Betreut die eigenen Kunden.",
        "en": "Looks after their own customers."
    }, // optional
    key: 'field_sales', // optional
    labels: {
        "de": "Au\u00dfendienst",
        "en": "Field sales"
    }, // optional
    limits: {
        "discount_percent": 10
    }, // optional
    permissions: [], // optional
    position: 1, // optional
    scope: SalesRoleUpdateRequestScope.Own, // optional
    title: 'Field sales', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
