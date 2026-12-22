# visits

## visits-list

List visits in reach

```javascript
import { Client, Visits, VisitsListOrder, VisitsListState, VisitsListReportState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsListOrder.VisitDateAsc, // optional
    owner: '', // optional
    organizationId: '', // optional
    state: VisitsListState.Open, // optional
    purpose: '', // optional
    outcome: '', // optional
    appointmentId: '', // optional
    reportState: VisitsListReportState.None, // optional
    visitDate: '2026-01-01' // optional
});

console.log(result);
```

## visits-start

Start a visit, planned or unplanned

```javascript
import { Client, Visits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsStart({
    contacts: [],
    purpose: '',
    appointmentId: '', // optional
    clientId: '', // optional
    organizationId: '', // optional
    owner: '', // optional
    placeLatitude: 9.99, // optional
    placeLongitude: 9.99, // optional
    startedAt: '2026-01-01T12:00:00Z', // optional
    visitDate: '2026-01-01', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-get

Read one visit

```javascript
import { Client, Visits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsGet({
    id: ''
});

console.log(result);
```

## visits-cancel

Cancel a visit

```javascript
import { Client, Visits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsCancel({
    id: '',
    reason: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-check-ins-list

Read the check-ins of a visit

```javascript
import { Client, Visits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsCheckInsList({
    id: ''
});

console.log(result);
```

## visits-check-in

Check in or out of a visit

```javascript
import { Client, Visits, VisitsCheckInKind } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsCheckIn({
    id: '',
    kind: VisitsCheckInKind.Arrival,
    accuracyM: 9.99, // optional
    at: '2026-01-01T12:00:00Z', // optional
    clientId: '', // optional
    latitude: 9.99, // optional
    longitude: 9.99, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-complete

Complete a visit

```javascript
import { Client, Visits } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visits = new Visits(client);

const result = await visits.visitsComplete({
    id: '',
    endedAt: '2026-01-01T12:00:00Z', // optional
    outcome: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
