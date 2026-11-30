# mailings.health

## mailings-health-read

Read the sending health of the last 30 days

```javascript
import { Client, MailingsHealth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsHealth = new MailingsHealth(client);

const result = await mailingsHealth.mailingsHealthRead();

console.log(result);
```

## mailings-health-summary

Read this app's part of the marketing start page

```javascript
import { Client, MailingsHealth, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const mailingsHealth = new MailingsHealth(client);

const result = await mailingsHealth.mailingsHealthSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
