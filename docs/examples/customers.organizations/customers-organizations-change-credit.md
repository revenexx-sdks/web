```javascript
import { Client, CustomersOrganizations, OrganizationChangeCreditRequestReason, OrganizationChangeCreditRequestCreditLimitMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersOrganizations = new CustomersOrganizations(client);

const result = await customersOrganizations.customersOrganizationsChangeCredit({
    id: '',
    reason: OrganizationChangeCreditRequestReason.RatingChanged,
    creditLimit: 9.99, // optional
    creditLimitMode: OrganizationChangeCreditRequestCreditLimitMode.Unset, // optional
    note: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
