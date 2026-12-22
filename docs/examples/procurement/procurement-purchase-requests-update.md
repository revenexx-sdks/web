```javascript
import { Client, Procurement, PurchaseRequestUpdateRequestBudgetBasis } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsUpdate({
    id: '',
    billingAddress: {}, // optional
    budgetBasis: PurchaseRequestUpdateRequestBudgetBasis.Discounted, // optional
    buyer: {}, // optional
    cartId: '', // optional
    channelId: '', // optional
    contactId: '', // optional
    currency: '', // optional
    customerOrderNumber: '', // optional
    discountIncludesZeroRated: true, // optional
    discounts: {}, // optional
    externalId: 'BANF-0004711', // optional
    externalRef: '', // optional
    externalRefs: {
        "business-central": "BANF-0004711",
        "coupa": "REQ-88231"
    }, // optional
    grandTotal: 9.99, // optional
    importedAt: '2026-01-01T12:00:00Z', // optional
    itemCount: 1, // optional
    metadata: {}, // optional
    number: '', // optional
    organizationId: '', // optional
    payment: {}, // optional
    senderCountry: 'DE', // optional
    shipping: {}, // optional
    shippingAddress: {}, // optional
    shippingTotal: 9.99, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Status": "Released"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-11-20T06:00:00Z', // optional
    subtotal: 9.99, // optional
    taxTotal: 9.99, // optional
    userData: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
