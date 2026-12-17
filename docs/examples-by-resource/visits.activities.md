# visits.activities

## visits-activities-list

List activities in reach

```javascript
import { Client, VisitsActivities, VisitsActivitiesListOrder, VisitsActivitiesListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsActivities = new VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsActivitiesListOrder.OccurredAtAsc, // optional
    organizationId: '', // optional
    contactId: '', // optional
    owner: '', // optional
    kind: VisitsActivitiesListKind.Note, // optional
    from: '2026-01-01T12:00:00Z', // optional
    to: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```

## visits-activities-create

Log a note or a call for a customer

```javascript
import { Client, VisitsActivities, VisitsActivitiesListKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsActivities = new VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesCreate({
    kind: VisitsActivitiesListKind.Note,
    organizationId: '',
    text: '',
    clientId: '', // optional
    contactId: '', // optional
    contactName: '', // optional
    followUp: {}, // optional
    occurredAt: '2026-01-01T12:00:00Z', // optional
    owner: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-activities-get

Read one activity

```javascript
import { Client, VisitsActivities } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsActivities = new VisitsActivities(client);

const result = await visitsActivities.visitsActivitiesGet({
    id: ''
});

console.log(result);
```
