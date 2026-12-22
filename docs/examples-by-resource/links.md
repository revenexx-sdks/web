# links

## links-host-index

The tenant's link hosts

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksHostIndex();

console.log(result);
```

## links-host-update

Change a host's link settings

```javascript
import { Client, Links, LinksHostSettingsCodeAlphabet, LinksHostSettingsUnknownPath } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksHostUpdate({
    host: '',
    codeAlphabet: LinksHostSettingsCodeAlphabet.PrintSafe, // optional
    codeCaseSensitive: true, // optional
    codeLength: 4, // optional
    rootRedirect: '', // optional
    unknownPath: LinksHostSettingsUnknownPath.RedirectRoot // optional
});

console.log(result);
```

## links-link-index

The tenant's links, newest first

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkIndex({
    host: '', // optional
    kind: '', // optional
    q: '', // optional
    page: '' // optional
});

console.log(result);
```

## links-link-store

Create a link on one of the tenant's hosts

```javascript
import { Client, Links, LinkInputKind, LinkInputMatch, LinkInputRedirectStatus, LinkInputStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkStore({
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

## links-link-destroy

Delete a link

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkDestroy({
    link: ''
});

console.log(result);
```

## links-link-show

One link

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkShow({
    link: ''
});

console.log(result);
```

## links-link-update

Change a link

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

## links-link-qr

The link's QR code as SVG or PNG; it encodes the link, never the target

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkQr({
    link: '',
    format: '', // optional
    design: '', // optional
    size: '' // optional
});

console.log(result);
```

## links-link-qr-check

Whether the QR code will scan, and its minimum print width

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkQrCheck({
    link: '',
    design: '', // optional
    distanceCm: '' // optional
});

console.log(result);
```

## links-link-stats

The clicks of a link, per day, by source, country, device and referrer, from beats

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkStats({
    link: '',
    from: '', // optional
    to: '' // optional
});

console.log(result);
```

## links-me-show

The signed-in merchant, in the tenant they named

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksMeShow();

console.log(result);
```

## links-qr-color-index

The QR palette

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrColorIndex();

console.log(result);
```

## links-qr-color-store

Add a colour to the QR palette

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrColorStore({
    data: {} // optional
});

console.log(result);
```

## links-qr-color-destroy

Remove a palette colour

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrColorDestroy({
    color: ''
});

console.log(result);
```

## links-qr-color-update

Change a palette colour

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrColorUpdate({
    color: '',
    data: {} // optional
});

console.log(result);
```

## links-qr-design-index

The QR designs

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrDesignIndex();

console.log(result);
```

## links-qr-design-store

Create a QR design

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrDesignStore({
    data: {} // optional
});

console.log(result);
```

## links-qr-design-destroy

Delete a QR design and its logo

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrDesignDestroy({
    design: ''
});

console.log(result);
```

## links-qr-design-update

Change a QR design

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrDesignUpdate({
    design: '',
    data: {} // optional
});

console.log(result);
```

## links-qr-design-logo-destroy

Remove the design's logo

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrDesignLogoDestroy({
    design: ''
});

console.log(result);
```

## links-qr-design-logo-store

Upload the design's logo (PNG, JPEG, WebP or SVG, at most 512 KB)

```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksQrDesignLogoStore({
    design: '',
    logo: document.getElementById('uploader').files[0] // optional
});

console.log(result);
```
