# documents.catalogs

## documents-catalog-profiles-list

List the catalogue profiles

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesList();

console.log(result);
```

## documents-catalog-profiles-create

Add a catalogue profile

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesCreate({
    patterns: ["### ### ##"],
    title: 'Standardkataloge',
    isDefault: true, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalog-profiles-delete

Delete a catalogue profile

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalog-profiles-update

Edit a catalogue profile

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogProfilesUpdate({
    id: '',
    isDefault: true, // optional
    patterns: ["### ### ##"], // optional
    title: 'Standardkataloge', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-list

List the catalogues

```javascript
import { Client, DocumentsCatalogs, Audience, CatalogTrashedMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsList({
    slug: 'sortimentskatalog', // optional
    section: 'Hauptkataloge', // optional
    audience: Audience.Customer, // optional
    trashed: CatalogTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```

## documents-catalogs-create

Create a catalogue

```javascript
import { Client, DocumentsCatalogs, CatalogAccess } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsCreate({
    title: 'Sortimentskatalog 2027',
    access: CatalogAccess.Public, // optional
    active: true, // optional
    customerGroups: ["elektrohandwerk"], // optional
    description: 'Das ganze Sortiment auf 596 Seiten', // optional
    metadata: {
        "campaign": "winter"
    }, // optional
    position: 10, // optional
    printOrderSku: '99900000', // optional
    profileId: '', // optional
    section: 'Hauptkataloge', // optional
    slug: 'sortimentskatalog', // optional
    validFrom: '2026-11-01', // optional
    validUntil: '2026-12-26', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-by-sku

Find the catalogues an article is printed in

```javascript
import { Client, DocumentsCatalogs, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsBySku({
    sku: '08834500',
    audience: Audience.Customer // optional
});

console.log(result);
```

## documents-catalogs-empty-trash

Delete every catalogue in the trash for good

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsEmptyTrash({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-purge

Delete for good the catalogues that outlived the trash retention

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsPurge({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-delete

Move a catalogue to the trash, or delete a trashed one for good

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-get

Read one catalogue

```javascript
import { Client, DocumentsCatalogs, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsGet({
    id: '',
    audience: Audience.Customer // optional
});

console.log(result);
```

## documents-catalogs-update

Edit a catalogue

```javascript
import { Client, DocumentsCatalogs, CatalogAccess } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsUpdate({
    id: '',
    access: CatalogAccess.Public, // optional
    active: true, // optional
    customerGroups: ["elektrohandwerk"], // optional
    description: 'Das ganze Sortiment auf 596 Seiten', // optional
    metadata: {
        "campaign": "winter"
    }, // optional
    position: 10, // optional
    printOrderSku: '99900000', // optional
    profileId: '', // optional
    section: 'Hauptkataloge', // optional
    slug: 'sortimentskatalog', // optional
    title: 'Sortimentskatalog 2027', // optional
    validFrom: '2026-11-01', // optional
    validUntil: '2026-12-26', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-link

Get the address a viewer reads a catalogue from

```javascript
import { Client, DocumentsCatalogs, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsLink({
    id: '',
    audience: Audience.Customer, // optional
    versionId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalogs-marks

Read the articles on pages of a catalogue

```javascript
import { Client, DocumentsCatalogs, Audience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsMarks({
    id: '',
    pages: '50-51',
    audience: Audience.Customer // optional
});

console.log(result);
```

## documents-catalogs-restore

Take a catalogue back out of the trash

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalog-versions-list

List the versions of a catalogue

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsList({
    id: ''
});

console.log(result);
```

## documents-catalog-versions-create

Add a file to a catalogue as its next version

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsCreate({
    id: '',
    storageAssetId: 'ast_01K7Q2M4X8V6',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalog-pages-list

List what was found on the pages of a version

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogPagesList({
    id: '',
    versionId: ''
});

console.log(result);
```

## documents-catalog-pages-get

Read every mark on one page of a version

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogPagesGet({
    id: '',
    versionId: '',
    page: 50
});

console.log(result);
```

## documents-catalog-pages-update

Correct the marks on one page of a version

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogPagesUpdate({
    id: '',
    versionId: '',
    page: 50,
    marks: [],
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalog-versions-publish

Publish a version of a catalogue

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsPublish({
    id: '',
    versionId: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-catalog-versions-recognize

Look for the article numbers in a version again

```javascript
import { Client, DocumentsCatalogs } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsCatalogs = new DocumentsCatalogs(client);

const result = await documentsCatalogs.documentsCatalogVersionsRecognize({
    id: '',
    versionId: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
