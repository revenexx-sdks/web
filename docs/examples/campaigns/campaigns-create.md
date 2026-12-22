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
