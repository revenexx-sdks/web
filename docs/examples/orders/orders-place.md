```javascript
import { Client, Orders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const orders = new Orders(client);

const result = await orders.ordersPlace({
    items: [],
    attribution: {
        "campaign_ref": "c0ffee00-0000-4000-8000-000000000001",
        "consent": {
            "ads": false,
            "analytics": true,
            "policy_version": "2026-07"
        },
        "objection_notice_shown": true,
        "utm_campaign": "herbst-2026",
        "utm_medium": "email",
        "utm_source": "newsletter"
    }, // optional
    billingAddress: {
        "address_line1": "Musterstra\u00dfe 12",
        "country_code": "DE",
        "formatted": [
            "Anna Berger",
            "Beispiel Industrietechnik GmbH",
            "Musterstra\u00dfe 12",
            "10115 Berlin",
            "GERMANY"
        ],
        "locality": "Berlin",
        "organization_name": "Beispiel Industrietechnik GmbH",
        "postal_code": "10115",
        "recipient_name": "Anna Berger"
    }, // optional
    buyer: {
        "company": "Beispiel Industrietechnik GmbH",
        "customer_number": "K-10042",
        "email": "anna.berger@example.com",
        "name": "Anna Berger"
    }, // optional
    cartId: '', // optional
    channelId: '', // optional
    contactId: '', // optional
    currency: 'EUR', // optional
    customerOrderNumber: 'PO-2026-0042', // optional
    discounts: [], // optional
    externalId: 'SO-004711', // optional
    externalRefs: {
        "legacy_shop": "88231",
        "procurement_platform": "PO-2026-0042"
    }, // optional
    grandTotal: 243.9, // optional
    metadata: {
        "erp_batch": "2026-W32"
    }, // optional
    organizationId: '', // optional
    payment: {
        "method": "invoice",
        "status": "open"
    }, // optional
    placedByRep: 'VK-04711', // optional
    requestedDeliveryDate: '2026-03-17', // optional
    senderCountry: 'DE', // optional
    shipping: {
        "method": "standard",
        "price": 5.9,
        "tax_rate": 19
    }, // optional
    shippingAddress: {
        "address_line1": "Musterstra\u00dfe 12",
        "country_code": "DE",
        "formatted": [
            "Anna Berger",
            "Beispiel Industrietechnik GmbH",
            "Musterstra\u00dfe 12",
            "10115 Berlin",
            "GERMANY"
        ],
        "locality": "Berlin",
        "organization_name": "Beispiel Industrietechnik GmbH",
        "postal_code": "10115",
        "recipient_name": "Anna Berger"
    }, // optional
    shippingTotal: 5.9, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2MDAwMCI=\"",
        "raw": {
            "Document_Type": "Order",
            "Payment_Terms_Code": "14 TAGE"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    userData: {
        "campaign": "spring-catalogue",
        "requested_date": "2026-03-17",
        "source": "webshop"
    }, // optional
    surcharges: [], // optional
    idempotencyKey: '', // optional
    charges: [], // optional
    checkout: {} // optional
});

console.log(result);
```
