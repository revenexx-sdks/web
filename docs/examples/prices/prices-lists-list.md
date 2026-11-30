```javascript
import { Client, Prices, PriceListStatus, PriceListKind, PriceListTaxBasis, PriceListTrashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const prices = new Prices(client);

const result = await prices.pricesListsList({
    id: '', // optional
    code: 'standard', // optional
    name: 'Standard prices', // optional
    description: 'The list every buyer falls back to.', // optional
    currency: 'EUR', // optional
    status: PriceListStatus.Active, // optional
    kind: PriceListKind.Standard, // optional
    priority: 1, // optional
    isDefault: true, // optional
    taxBasis: PriceListTaxBasis.Net, // optional
    taxIncluded: true, // optional
    requiresAuth: true, // optional
    contactId: '', // optional
    organizationId: '', // optional
    segmentCode: 'wholesale', // optional
    channelId: '', // optional
    validFrom: '2026-01-01T12:00:00Z', // optional
    validUntil: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    externalId: 'VKPL-2026', // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    trashed: PriceListTrashed.Only, // optional
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc' // optional
});

console.log(result);
```
