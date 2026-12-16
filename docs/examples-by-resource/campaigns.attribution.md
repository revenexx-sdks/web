# campaigns.attribution

## campaigns-attribution-list

List attribution facts

```javascript
import { Client, CampaignsAttribution } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaignsAttribution = new CampaignsAttribution(client);

const result = await campaignsAttribution.campaignsAttributionList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    factKey: '', // optional
    campaignId: '', // optional
    orderId: '', // optional
    orderNumber: '', // optional
    contactId: '', // optional
    organizationId: '', // optional
    currency: '', // optional
    market: '', // optional
    touchKind: '', // optional
    touchRef: '', // optional
    variantId: '', // optional
    isFirstTouch: '', // optional
    isLastTouch: '' // optional
});

console.log(result);
```

## campaigns-attribution-get

Read one attribution fact

```javascript
import { Client, CampaignsAttribution } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaignsAttribution = new CampaignsAttribution(client);

const result = await campaignsAttribution.campaignsAttributionGet({
    id: ''
});

console.log(result);
```

## campaigns-attribution-sweep

Record what orders and redemptions of the last two days owe campaigns

```javascript
import { Client, CampaignsAttribution } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaignsAttribution = new CampaignsAttribution(client);

const result = await campaignsAttribution.campaignsAttributionSweep({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
