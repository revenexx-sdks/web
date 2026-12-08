# marketplace

## marketplace-list-installed

List the tenant's installed extensions

```javascript
import { Client, Marketplace, MarketplaceListInstalledKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketplace = new Marketplace(client);

const result = await marketplace.marketplaceListInstalled({
    kind: MarketplaceListInstalledKind.Apps // optional
});

console.log(result);
```
