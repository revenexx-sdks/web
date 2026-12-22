```javascript
import { Client, Company, CompanySlot } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyPutBrandAsset({
    key: '',
    slot: CompanySlot.LogoLight,
    data: '',
    ifMatch: ''
});

console.log(result);
```
