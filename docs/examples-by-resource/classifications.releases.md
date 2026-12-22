# classifications.releases

## classifications-releases-switches

List the release switches and their progress

```javascript
import { Client, ClassificationsReleases, ClassificationsReleasesSwitchesStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesSwitches({
    id: '', // optional
    system: '', // optional
    fromRelease: '', // optional
    toRelease: '', // optional
    status: ClassificationsReleasesSwitchesStatus.Running, // optional
    total: 1, // optional
    cursor: 1, // optional
    written: 1, // optional
    already: 1, // optional
    skipped: 1, // optional
    failed: 1, // optional
    lastError: '', // optional
    startedBy: '', // optional
    finishedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## classifications-releases-switch-get

Read one release switch

```javascript
import { Client, ClassificationsReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesSwitchGet({
    id: ''
});

console.log(result);
```

## classifications-releases-continue

Go on with a running release switch now

```javascript
import { Client, ClassificationsReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesContinue({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-releases-stop

Stop a running release switch

```javascript
import { Client, ClassificationsReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesStop({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## classifications-releases-compare

Compare two releases of a standard, with the tenant's products per class

```javascript
import { Client, ClassificationsReleases, ClassificationsReleasesCompareKind, ClassificationsReleasesCompareChange } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesCompare({
    system: 'ETIM',
    from: '9.0', // optional
    to: '10.0', // optional
    kind: ClassificationsReleasesCompareKind.Classes, // optional
    change: ClassificationsReleasesCompareChange.New, // optional
    q: '', // optional
    lang: '', // optional
    page: 1, // optional
    perPage: 1 // optional
});

console.log(result);
```

## classifications-releases-switch

Move the products of one release to another: write the new class as derived beside the old

```javascript
import { Client, ClassificationsReleases } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const classificationsReleases = new ClassificationsReleases(client);

const result = await classificationsReleases.classificationsReleasesSwitch({
    system: 'ETIM',
    from: '',
    to: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
