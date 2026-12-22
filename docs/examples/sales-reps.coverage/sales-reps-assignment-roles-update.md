```javascript
import { Client, SalesRepsCoverage, AssignmentRoleUpdateRequestTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsCoverage = new SalesRepsCoverage(client);

const result = await salesRepsCoverage.salesRepsAssignmentRolesUpdate({
    id: '',
    active: true, // optional
    code: 'field_sales', // optional
    description: 'Visits the customer. The rep who travels to the account.', // optional
    descriptions: {
        "de": "Besucht den Kunden.",
        "en": "Visits the customer."
    }, // optional
    isDefault: true, // optional
    isSystem: true, // optional
    labels: {
        "de": "Au\u00dfendienst",
        "en": "Field sales"
    }, // optional
    position: 1, // optional
    title: 'Field sales', // optional
    tone: AssignmentRoleUpdateRequestTone.Neutral, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
