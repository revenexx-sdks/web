```javascript
import { Client, Procurement, ProcurementPurchaseRequestItemsCreateType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestItemsUpdate({
    id: '',
    configuration: {}, // optional
    costCenter: '', // optional
    externalId: 'BANF-0004711', // optional
    externalRefs: {
        "business-central": "BANF-0004711",
        "coupa": "REQ-88231"
    }, // optional
    lineTotal: 9.99, // optional
    metadata: {}, // optional
    name: '', // optional
    position: 1, // optional
    positionText: '', // optional
    product: {}, // optional
    productId: '', // optional
    purchaseRequestId: '', // optional
    quantity: 9.99, // optional
    sku: '', // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Status": "Released"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-11-20T06:00:00Z', // optional
    taxAmount: 9.99, // optional
    taxRate: 9.99, // optional
    type: ProcurementPurchaseRequestItemsCreateType.Product, // optional
    unit: '', // optional
    unitPrice: 9.99, // optional
    userData: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
