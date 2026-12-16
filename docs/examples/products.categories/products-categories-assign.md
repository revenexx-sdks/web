```javascript
import { Client, ProductsCategories } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsCategories = new ProductsCategories(client);

const result = await productsCategories.productsCategoriesAssign({
    id: '',
    categoryId: '',
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
