```javascript
import { Client, Markets, MarketStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const markets = new Markets(client);

const result = await markets.marketsClone({
    id: 'northwind',
    code: 'northwind_b2b',
    copyCurrencies: true, // optional
    copyLocales: true, // optional
    copyTaxClasses: true, // optional
    currency: 'EUR', // optional
    name: 'Northwind B2B', // optional
    shipFromCountry: 'DE', // optional
    status: MarketStatus.Active, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
