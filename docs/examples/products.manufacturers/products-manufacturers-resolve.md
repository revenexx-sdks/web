```javascript
import { Client, ProductsManufacturers } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const productsManufacturers = new ProductsManufacturers(client);

const result = await productsManufacturers.productsManufacturersResolve({
    name: 'Paul Horn GmbH',
    postalAddress: {
        "address_line1": "Unter dem Holz 33-35",
        "country_code": "DE",
        "locality": "T\u00fcbingen",
        "organization_name": "Paul Horn GmbH",
        "postal_code": "72072"
    }, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
