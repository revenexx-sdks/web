```javascript
import { Client, CustomersOrganizations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersOrganizations = new CustomersOrganizations(client);

const result = await customersOrganizations.customersOrganizationsOnboard({
    name: '',
    accountManager: '', // optional
    billingCity: '', // optional
    billingCountry: '', // optional
    billingStreet: '', // optional
    billingZip: '', // optional
    branche: '', // optional
    contactEmail: '', // optional
    contactFirstName: '', // optional
    contactJobTitle: '', // optional
    contactLastName: '', // optional
    contactPhone: '', // optional
    contactRole: '', // optional
    customerNumber: '', // optional
    lifecycleStage: '', // optional
    paymentTerms: '', // optional
    sendInvite: true, // optional
    url: 'https://example.com', // optional
    vatId: '', // optional
    billingEmail: '', // optional
    billingPhone: '', // optional
    contactLeadSource: '', // optional
    contactLifecycleStage: '', // optional
    contactSalutation: '', // optional
    customerGroup: '', // optional
    legalForm: '', // optional
    note: '', // optional
    shippingCity: '', // optional
    shippingCountry: '', // optional
    shippingStreet: '', // optional
    shippingZip: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
