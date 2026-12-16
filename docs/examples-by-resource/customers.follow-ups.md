# customers.follow-ups

## customers-contact-events-update

Change the follow-up of a timeline entry

```javascript
import { Client, CustomersFollowUps } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersFollowUps = new CustomersFollowUps(client);

const result = await customersFollowUps.customersContactEventsUpdate({
    id: '',
    assignee: 'VK-04711', // optional
    doneAt: '2026-01-01T12:00:00Z', // optional
    dueAt: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## customers-contact-events-done

Mark a follow-up done

```javascript
import { Client, CustomersFollowUps } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const customersFollowUps = new CustomersFollowUps(client);

const result = await customersFollowUps.customersContactEventsDone({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
