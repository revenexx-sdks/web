```javascript
import { Client, Links, LinkInputKind, LinkInputMatch, LinkInputRedirectStatus, LinkInputStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkUpdate({
    link: '',
    campaignId: '', // optional
    expiresAt: '2026-01-01T12:00:00Z', // optional
    host: '', // optional
    kind: LinkInputKind.Short, // optional
    match: LinkInputMatch.Exact, // optional
    passQuery: true, // optional
    path: '', // optional
    redirectStatus: LinkInputRedirectStatus._301, // optional
    status: LinkInputStatus.Active, // optional
    tags: [], // optional
    targets: [], // optional
    title: '' // optional
});

console.log(result);
```
