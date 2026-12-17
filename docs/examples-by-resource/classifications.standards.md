# classifications.standards

## classifications-standards-make-filterable

Make a suggested feature a filter in the shop

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsMakeFilterable({
    attributeId: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-overview

Where this tenant stands with classification and what to do next

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsOverview();

console.log(result);
```

## classifications-standards-list

List the classification standards with this tenant's access and adaptations

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsList({
    inUse: true, // optional
    requestable: true, // optional
    readable: true // optional
});

console.log(result);
```

## classifications-standards-create

Add an own standard of this tenant

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsCreate({
    code: 'ACME_GROUPS',
    hasFeatures: true,
    name: 'ACME product groups',
    description: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-requests

List this tenant's licence requests

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsRequests();

console.log(result);
```

## classifications-standards-withdraw

Withdraw a licence request

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsWithdraw({
    requestId: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-delete

Remove an own standard

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsDelete({
    system: 'ETIM',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-get

Read one classification standard

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsGet({
    system: 'ETIM'
});

console.log(result);
```

## classifications-standards-update

Change an own standard

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsUpdate({
    system: 'ETIM',
    description: '', // optional
    hasFeatures: true, // optional
    name: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-releases

List the releases of a standard offered to this tenant

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsReleases({
    system: 'ETIM'
});

console.log(result);
```

## classifications-standards-release-remove

Remove a release loaded under the tenant's own licence

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsReleaseRemove({
    system: 'ETIM',
    release: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-release-languages

List the languages a release of a standard holds

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsReleaseLanguages({
    system: 'ETIM',
    release: '10.0'
});

console.log(result);
```

## classifications-standards-request

Ask for a licensed standard

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsRequest({
    system: 'ETIM',
    evidence: 'ETIM membership 4711, valid through 2027',
    comment: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-stop

Stop using a standard

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsStop({
    system: 'ETIM',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-standards-use

Use a release of a standard in chosen languages

```javascript
import { Client, ClassificationsStandards } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsStandards = new ClassificationsStandards(client);

const result = await classificationsStandards.classificationsStandardsUse({
    system: 'ETIM',
    languages: ["de","en"],
    release: '10.0',
    idempotencyKey: '' // optional
});

console.log(result);
```
