# visits.reports

## visits-reports-list

List visit reports in reach

```javascript
import { Client, VisitsReports, VisitsReportsListOrder, VisitsReportsListState } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsList({
    limit: 1, // optional
    offset: 1, // optional
    order: VisitsReportsListOrder.CreatedAtAsc, // optional
    visitId: '', // optional
    state: VisitsReportsListState.Draft, // optional
    owner: '', // optional
    organizationId: '', // optional
    templateCode: '', // optional
    overdue: true // optional
});

console.log(result);
```

## visits-reports-get

Read the report of a visit

```javascript
import { Client, VisitsReports } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsGet({
    id: '',
    version: 1 // optional
});

console.log(result);
```

## visits-reports-save

Save the report draft of a visit

```javascript
import { Client, VisitsReports } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsSave({
    id: '',
    answers: {}, // optional
    clientId: '', // optional
    photos: [], // optional
    summary: '', // optional
    templateId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-reports-amend

Start a correction of a submitted report

```javascript
import { Client, VisitsReports } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsAmend({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-reports-submit

Submit the report of a visit

```javascript
import { Client, VisitsReports } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsReports = new VisitsReports(client);

const result = await visitsReports.visitsReportsSubmit({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
