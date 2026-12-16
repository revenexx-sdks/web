# mailings.variants

## mailings-variants-list

List A/B variants of mailings

```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    mailingId: '', // optional
    isWinner: '' // optional
});

console.log(result);
```

## mailings-variants-create

Add an A/B variant to a mailing

```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsCreate({
    mailingId: '',
    label: '', // optional
    position: 1, // optional
    previewText: '', // optional
    share: 1, // optional
    subject: '', // optional
    templateKey: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-variants-delete

Remove an A/B variant

```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-variants-get

Read one variant

```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsGet({
    id: ''
});

console.log(result);
```

## mailings-variants-update

Change an A/B variant

```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsUpdate({
    id: '',
    label: '', // optional
    position: 1, // optional
    previewText: '', // optional
    share: 1, // optional
    subject: '', // optional
    templateKey: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## mailings-variants-win

Pick the winner of an A/B test by hand

```javascript
import { Client, MailingsVariants } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsVariants = new MailingsVariants(client);

const result = await mailingsVariants.mailingsVariantsWin({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
