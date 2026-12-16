```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyUpdateCertificate({
    key: '',
    ifMatch: '',
    issuer: '', // optional
    kind: '', // optional
    legalEntity: '', // optional
    name: '', // optional
    number: '', // optional
    public: true, // optional
    url: '', // optional
    validUntil: '' // optional
});

console.log(result);
```
