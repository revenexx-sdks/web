# mailings.recipients

## mailings-recipients-list

List the recipients of mailings

```javascript
import { Client, MailingsRecipients } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsRecipients = new MailingsRecipients(client);

const result = await mailingsRecipients.mailingsRecipientsList({
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    id: '', // optional
    mailingId: '', // optional
    contactId: '', // optional
    email: '', // optional
    outcome: '', // optional
    reason: '', // optional
    market: '', // optional
    messageId: '', // optional
    variantId: '' // optional
});

console.log(result);
```

## mailings-recipients-get

Read one recipient row

```javascript
import { Client, MailingsRecipients } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsRecipients = new MailingsRecipients(client);

const result = await mailingsRecipients.mailingsRecipientsGet({
    id: ''
});

console.log(result);
```
