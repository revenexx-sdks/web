```javascript
import { Client, DocumentsMaterials, MaterialSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsUpdate({
    id: '',
    byteSize: 2457600, // optional
    category: 'price_lists', // optional
    contentType: 'application/pdf', // optional
    description: 'Net prices for industrial customers, valid from January.', // optional
    externalId: 'NC-4711', // optional
    externalRefs: {
        "archive": "ARC-2026-99817",
        "business-central": "BC-INV-000412"
    }, // optional
    externalUrl: 'https://files.example.test/material/katalog-2027.pdf', // optional
    filename: 'Preisliste-Industrie-2027.pdf', // optional
    language: 'de', // optional
    metadata: {
        "erp_series": "RE"
    }, // optional
    pageCount: 24, // optional
    pinnedDefault: true, // optional
    productRefs: ["SKU-100245","SKU-100246"], // optional
    shareable: true, // optional
    source: MaterialSource.Storage, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Belegart": "Rechnung"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-09-28T05:45:00.000Z', // optional
    storageAssetId: 'ast_3c91e07b5a', // optional
    tags: ["industry","net-prices"], // optional
    title: 'Preisliste Industrie 2027', // optional
    validFrom: '2027-01-01', // optional
    validUntil: '2027-12-31', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
