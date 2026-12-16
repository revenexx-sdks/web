```javascript
import { Client, Prices, PriceListKind, PriceListStatus, PriceListTaxBasis } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const prices = new Prices(client);

const result = await prices.pricesListsUpdate({
    id: '',
    channelId: '', // optional
    code: 'dealer-de', // optional
    contactId: '', // optional
    currency: 'EUR', // optional
    description: 'Contract prices for authorised dealers.', // optional
    isDefault: true, // optional
    kind: PriceListKind.Standard, // optional
    labels: {
        "de": "H\u00e4ndlerpreise",
        "en": "Dealer prices"
    }, // optional
    metadata: {
        "erp_price_group": "A1",
        "source_system": "erp"
    }, // optional
    name: 'Dealer prices', // optional
    organizationId: '', // optional
    priority: 1, // optional
    requiresAuth: true, // optional
    segmentCode: 'wholesale', // optional
    status: PriceListStatus.Active, // optional
    taxBasis: PriceListTaxBasis.Net, // optional
    taxIncluded: true, // optional
    validFrom: '2026-01-01T00:00:00Z', // optional
    validUntil: '2026-12-31T23:59:59Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
