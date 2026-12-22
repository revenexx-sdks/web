# mailings

## mailings-list

List mailings

```javascript
import { Client, Mailings, Trashed } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    trashed: Trashed.Exclude, // optional
    id: '', // optional
    state: '', // optional
    folder: '', // optional
    campaignRef: '', // optional
    audienceId: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    starter: '', // optional
    timezoneMode: '', // optional
    duplicatedFromId: '', // optional
    abStatus: '', // optional
    sentFrom: '2026-11-01', // optional
    sentTo: '2026-11-30', // optional
    scheduledFrom: '2026-12-01', // optional
    scheduledTo: '2026-12-14' // optional
});

console.log(result);
```

## mailings-create

Write a mailing down as a draft

```javascript
import { Client, Mailings, MailingWriteAbWinnerRule, MailingWriteStarter, MailingWriteTimezoneMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsCreate({
    name: '',
    abTestShare: 1, // optional
    abWaitHours: 1, // optional
    abWinnerRule: MailingWriteAbWinnerRule.OpenRate, // optional
    audienceId: '', // optional
    campaignRef: '', // optional
    currency: '', // optional
    excludeAudienceIds: [], // optional
    graymail: true, // optional
    graymailSends: 1, // optional
    metadata: null, // optional
    previewText: '', // optional
    replyTo: '', // optional
    sendAt: '2026-01-01T12:00:00Z', // optional
    sender: '', // optional
    senderName: '', // optional
    starter: MailingWriteStarter.Blank, // optional
    subject: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    timezoneMode: MailingWriteTimezoneMode.Tenant, // optional
    voucherBatchId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-empty-trash

Empty the mailing trash, deleting each one for good

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsEmptyTrash({
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-purge

Delete the mailings that outlived the trash retention

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsPurge({
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-delete

Move a mailing to the trash, or delete it for good from there

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-get

Read one mailing

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsGet({
    id: ''
});

console.log(result);
```

## mailings-update

Change a mailing

```javascript
import { Client, Mailings, MailingPatchAbWinnerRule, MailingPatchStarter, MailingPatchTimezoneMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsUpdate({
    id: '',
    abTestShare: 1, // optional
    abWaitHours: 1, // optional
    abWinnerRule: MailingPatchAbWinnerRule.OpenRate, // optional
    audienceId: '', // optional
    campaignRef: '', // optional
    currency: '', // optional
    excludeAudienceIds: [], // optional
    graymail: true, // optional
    graymailSends: 1, // optional
    metadata: null, // optional
    name: '', // optional
    previewText: '', // optional
    replyTo: '', // optional
    sendAt: '2026-01-01T12:00:00Z', // optional
    sender: '', // optional
    senderName: '', // optional
    starter: MailingPatchStarter.Blank, // optional
    subject: '', // optional
    subscriptionType: '', // optional
    templateKey: '', // optional
    timezoneMode: MailingPatchTimezoneMode.Tenant, // optional
    voucherBatchId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-ab-split

Read what a test share would mean in contacts

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsAbSplit({
    id: '',
    share: 10 // optional
});

console.log(result);
```

## mailings-ab-test

Read the A/B test as a sentence with contact counts

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsAbTest({
    id: ''
});

console.log(result);
```

## mailings-archive

Archive a mailing

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsArchive({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-cancel

Cancel a scheduled or sending mailing

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsCancel({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-checklist

Read what must be true before a mailing may be scheduled

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsChecklist({
    id: ''
});

console.log(result);
```

## mailings-duplicate

Copy a mailing as a new draft

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsDuplicate({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-inbox

Read the line a mail client shows for a mailing

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsInbox({
    id: ''
});

console.log(result);
```

## mailings-preview

Render a mailing as one recipient sees it

```javascript
import { Client, Mailings, MailingPreviewRequestDevice } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsPreview({
    id: '',
    contactId: '', // optional
    device: MailingPreviewRequestDevice.Desktop, // optional
    email: '', // optional
    firstName: '', // optional
    lastName: '', // optional
    locale: '', // optional
    market: '', // optional
    variantId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-reach

Read how many a mailing would reach

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsReach({
    id: ''
});

console.log(result);
```

## mailings-restore

Bring a mailing back out of the trash

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-schedule

Schedule a mailing, now or at a time

```javascript
import { Client, Mailings, MailingScheduleRequestTimezoneMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsSchedule({
    id: '',
    sendAt: '', // optional
    start: true, // optional
    timezoneMode: MailingScheduleRequestTimezoneMode.Tenant, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-test

Send a mailing to colleagues as a test

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsTest({
    id: '',
    locale: '', // optional
    market: '', // optional
    recipients: [], // optional
    variantId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-unarchive

Take a mailing out of the archive

```javascript
import { Client, Mailings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailings = new Mailings(client);

const result = await mailings.mailingsUnarchive({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
