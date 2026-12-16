```javascript
import { Client, ProductsDataModel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsDataModel = new ProductsDataModel(client);

const result = await productsDataModel.productsClassFamilyRulesUpdate({
    id: '',
    classCode: 'EC000062', // optional
    familyId: '', // optional
    system: 'ETIM', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
