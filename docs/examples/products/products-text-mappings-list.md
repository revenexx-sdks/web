```javascript
import { Client, Products, ProductsTextMappingsListApplyState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const products = new Products(client);

const result = await products.productsTextMappingsList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    system: 'ETIM', // optional
    feature: 'EF000007', // optional
    attributeCode: 'etim_ef000007', // optional
    locale: 'de', // optional
    text: 'Anthrazit', // optional
    textKey: 'anthrazit', // optional
    valueCode: 'EV000154', // optional
    featureLabel: '{}', // optional
    valueLabel: '{}', // optional
    applyState: ProductsTextMappingsListApplyState.Pending, // optional
    applyCursor: '', // optional
    appliedProducts: 1, // optional
    appliedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```
