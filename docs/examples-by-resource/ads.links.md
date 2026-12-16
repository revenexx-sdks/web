# ads.links

## ads-links-list

List ad campaigns and their campaigns

```javascript
import { Client, AdsLinks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsLinks = new AdsLinks(client);

const result = await adsLinks.adsLinksList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    adAccountId: '', // optional
    externalCampaignId: '', // optional
    externalName: '', // optional
    campaignId: '' // optional
});

console.log(result);
```

## ads-links-create

List an ad campaign

```javascript
import { Client, AdsLinks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsLinks = new AdsLinks(client);

const result = await adsLinks.adsLinksCreate({
    adAccountId: '',
    externalCampaignId: '',
    campaignId: '', // optional
    externalName: '', // optional
    externalRefs: null, // optional
    metadata: null, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## ads-links-delete

Remove an ad campaign without spend

```javascript
import { Client, AdsLinks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsLinks = new AdsLinks(client);

const result = await adsLinks.adsLinksDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## ads-links-get

Read one ad campaign link

```javascript
import { Client, AdsLinks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsLinks = new AdsLinks(client);

const result = await adsLinks.adsLinksGet({
    id: ''
});

console.log(result);
```

## ads-links-update

Map an ad campaign to a campaign

```javascript
import { Client, AdsLinks } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsLinks = new AdsLinks(client);

const result = await adsLinks.adsLinksUpdate({
    id: '',
    adAccountId: '', // optional
    campaignId: '', // optional
    externalCampaignId: '', // optional
    externalName: '', // optional
    externalRefs: null, // optional
    metadata: null, // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
