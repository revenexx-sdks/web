```javascript
import { Client, DocumentsMaterials, MaterialCategoryTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesCreate({
    code: 'price_lists',
    title: 'Price lists',
    active: true, // optional
    description: 'Current net and gross price lists.', // optional
    descriptions: {
        "de": "Aktuelle Preislisten.",
        "en": "Current price lists."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Preislisten",
        "en": "Price lists"
    }, // optional
    position: 0, // optional
    tone: MaterialCategoryTone.Info, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
