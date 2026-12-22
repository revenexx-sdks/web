```javascript
import { Client, ProductsDataModel, ProductsAttributeSchemaEntityType, ProductsKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsDataModel = new ProductsDataModel(client);

const result = await productsDataModel.productsAttributeSchema({
    familyId: '', // optional
    familyCode: '', // optional
    entityType: ProductsAttributeSchemaEntityType.Product, // optional
    entityRef: 'brand', // optional
    locale: 'de', // optional
    channel: 'b2b', // optional
    kind: ProductsKind.Simple, // optional
    system: 'ETIM', // optional
    classCode: 'EC000062', // optional
    release: '10.0' // optional
});

console.log(result);
```
