# visits.calendar

## visits-calendar-accounts

The Microsoft 365 calendar account

```javascript
import { Client, VisitsCalendar } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsCalendar = new VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarAccounts();

console.log(result);
```

## visits-calendar-connect

Connect Microsoft 365 and prove the restriction

```javascript
import { Client, VisitsCalendar } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsCalendar = new VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarConnect({
    groupId: '',
    insideMailbox: '',
    outsideMailbox: '',
    connectionId: '', // optional
    groupName: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-calendar-disconnect

Stop calendar sync

```javascript
import { Client, VisitsCalendar } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsCalendar = new VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarDisconnect({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-calendar-verify

Prove the restriction again

```javascript
import { Client, VisitsCalendar } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsCalendar = new VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarVerify({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-calendar-busy

The caller's busy times

```javascript
import { Client, VisitsCalendar } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsCalendar = new VisitsCalendar(client);

const result = await visitsCalendar.visitsCalendarBusy({
    from: '2026-01-01T12:00:00Z', // optional
    to: '2026-01-01T12:00:00Z' // optional
});

console.log(result);
```
