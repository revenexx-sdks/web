```javascript
import { Client, Procurement, PurchaseRequestImportRequestUnmatched } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const procurement = new Procurement(client);

const result = await procurement.procurementPurchaseRequestsImport({
    rows: [],
    dryRun: true, // optional
    unmatched: PurchaseRequestImportRequestUnmatched.Reject, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
