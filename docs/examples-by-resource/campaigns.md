# campaigns

## campaigns-list

List campaigns

```javascript
import { Client, Campaigns, Trashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: Trashed.Exclude, // optional
    id: '', // optional
    code: '', // optional
    name: '', // optional
    description: '', // optional
    status: '', // optional
    effectiveState: '', // optional
    startMissed: '', // optional
    ownerId: '', // optional
    firstAudienceId: '', // optional
    utmCampaign: '', // optional
    goalMetric: '', // optional
    currency: '', // optional
    attributionModel: '', // optional
    compareCampaignId: '', // optional
    ordersCount: '', // optional
    externalId: '', // optional
    deletedBy: '', // optional
    deletedById: '', // optional
    trashBatch: '', // optional
    purgeBlockedReason: '', // optional
    audienceId: '' // optional
});

console.log(result);
```

## campaigns-create

Write a campaign down

```javascript
import { Client, Campaigns, CampaignWriteAttributionModel, CampaignWriteGoalMetric, CampaignWriteStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsCreate({
    name: '',
    attributionModel: CampaignWriteAttributionModel.FirstTouch, // optional
    audienceIds: null, // optional
    code: '', // optional
    compareCampaignId: '', // optional
    currency: '', // optional
    description: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    goalMetric: CampaignWriteGoalMetric.Revenue, // optional
    goalValue: 9.99, // optional
    metadata: null, // optional
    ownerId: '', // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    status: CampaignWriteStatus.Draft, // optional
    tags: null, // optional
    utmCampaign: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-empty-trash

Empty the campaign trash, deleting each one for good

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-purge

Delete the campaigns that outlived the trash retention

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsPurge({
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-delete

Move a campaign to the trash, or delete it for good from there

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-get

Read one campaign

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsGet({
    id: ''
});

console.log(result);
```

## campaigns-update

Correct a campaign

```javascript
import { Client, Campaigns, CampaignPatchAttributionModel, CampaignPatchGoalMetric, CampaignPatchStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsUpdate({
    id: '',
    attributionModel: CampaignPatchAttributionModel.FirstTouch, // optional
    audienceIds: null, // optional
    code: '', // optional
    compareCampaignId: '', // optional
    currency: '', // optional
    description: '', // optional
    endsAt: '2026-01-01T12:00:00Z', // optional
    externalId: '', // optional
    externalRefs: null, // optional
    goalMetric: CampaignPatchGoalMetric.Revenue, // optional
    goalValue: 9.99, // optional
    metadata: null, // optional
    name: '', // optional
    ownerId: '', // optional
    sourceData: null, // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    startsAt: '2026-01-01T12:00:00Z', // optional
    status: CampaignPatchStatus.Draft, // optional
    tags: null, // optional
    utmCampaign: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-attach

Attach an asset to a campaign

```javascript
import { Client, Campaigns, CampaignAttachRequestAssetApp } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsAttach({
    id: '',
    adCampaignLinkId: '', // optional
    assetApp: CampaignAttachRequestAssetApp.Promotions, // optional
    assetEntity: '', // optional
    assetId: '', // optional
    formId: '', // optional
    journeyId: '', // optional
    label: '', // optional
    libraryItemId: '', // optional
    mailingId: '', // optional
    pageId: '', // optional
    promotionId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-collect

Take in the assets that name this campaign in their own app

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsCollect({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-detach

Release an asset from a campaign

```javascript
import { Client, Campaigns, CampaignDetachRequestAssetApp } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsDetach({
    id: '',
    adCampaignLinkId: '', // optional
    assetApp: CampaignDetachRequestAssetApp.Promotions, // optional
    assetEntity: '', // optional
    assetId: '', // optional
    formId: '', // optional
    journeyId: '', // optional
    label: '', // optional
    libraryItemId: '', // optional
    mailingId: '', // optional
    pageId: '', // optional
    promotionId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-links

Build a URL tagged with the campaign UTM values

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsLinks({
    id: '',
    medium: '',
    url: '',
    content: '', // optional
    source: '', // optional
    term: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-performance

Read what a campaign achieved against its goal

```javascript
import { Client, Campaigns, CampaignsModel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsPerformance({
    id: '',
    model: CampaignsModel.FirstTouch // optional
});

console.log(result);
```

## campaigns-restore

Bring a campaign back out of the trash

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## campaigns-results

Read the result of a campaign: one main figure, a comparison, revenue per euro of budget, the best channels

```javascript
import { Client, Campaigns, CampaignsModel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsResults({
    id: '',
    model: CampaignsModel.FirstTouch // optional
});

console.log(result);
```

## campaigns-workspace

Read where a campaign stands: its five steps, what is open, its reach and its channels

```javascript
import { Client, Campaigns } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsWorkspace({
    id: ''
});

console.log(result);
```

## campaigns-summary

Read this app's part of the marketing start page

```javascript
import { Client, Campaigns, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const campaigns = new Campaigns(client);

const result = await campaigns.campaignsSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01', // optional
    market: '' // optional
});

console.log(result);
```
