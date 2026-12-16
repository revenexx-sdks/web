```javascript
import { Client, PromotionsVouchers, PromotionsBatchesCreateStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const promotionsVouchers = new PromotionsVouchers(client);

const result = await promotionsVouchers.promotionsVouchersUpdate({
    id: '',
    batchId: '', // optional
    code: '', // optional
    contactId: '', // optional
    currency: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    metadata: null, // optional
    organizationId: '', // optional
    promotionId: '', // optional
    reservationLimit: 1, // optional
    reservationRequired: true, // optional
    residualValue: 9.99, // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    status: PromotionsBatchesCreateStatus.Active, // optional
    usageLimit: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
