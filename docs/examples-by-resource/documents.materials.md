# documents.materials

## documents-material-categories-list

List the material categories this merchant keeps

```javascript
import { Client, DocumentsMaterials, Tone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesList({
    id: '', // optional
    code: 'price_lists', // optional
    title: 'Price lists', // optional
    description: 'Current net and gross price lists.', // optional
    isDefault: true, // optional
    active: true, // optional
    tone: Tone.Neutral, // optional
    position: 0, // optional
    isSystem: true, // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});

console.log(result);
```

## documents-material-categories-create

Add a material category of your own

```javascript
import { Client, DocumentsMaterials, MaterialCategoryTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesCreate({
    code: 'price_lists',
    title: 'Price lists',
    active: true, // optional
    description: 'Current net and gross price lists.', // optional
    descriptions: {
        "de": "Aktuelle Preislisten.",
        "en": "Current price lists."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Preislisten",
        "en": "Price lists"
    }, // optional
    position: 0, // optional
    tone: MaterialCategoryTone.Info, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-material-categories-delete

Remove one material category

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-material-categories-get

Read one material category

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesGet({
    id: ''
});

console.log(result);
```

## documents-material-categories-update

Edit one material category

```javascript
import { Client, DocumentsMaterials, MaterialCategoryTone } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesUpdate({
    id: '',
    active: true, // optional
    code: 'price_lists', // optional
    description: 'Current net and gross price lists.', // optional
    descriptions: {
        "de": "Aktuelle Preislisten.",
        "en": "Current price lists."
    }, // optional
    isDefault: true, // optional
    labels: {
        "de": "Preislisten",
        "en": "Price lists"
    }, // optional
    position: 0, // optional
    title: 'Price lists', // optional
    tone: MaterialCategoryTone.Info, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-material-categories-make-default

Make one material category the default

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialCategoriesMakeDefault({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-material-shares-list

List the shares of sales material — a sales user their own

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialSharesList({
    materialId: '', // optional
    organizationId: '', // optional
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```

## documents-material-shares-open

Open a share for the customer who followed its link

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialSharesOpen({
    token: 'q3Xv2Lr9TzB7cWm1Ka0pYe5uJ8fHd4Ns6Gi1Ro2Ex0A',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-material-shares-revoke

Withdraw one share

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialSharesRevoke({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-list

List the sales material — searched, filtered, current only for a sales user

```javascript
import { Client, DocumentsMaterials, MaterialTrashedMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsList({
    q: 'preisliste', // optional
    category: 'price_lists', // optional
    tag: 'industry', // optional
    language: 'de', // optional
    changedSince: '2027-01-01T00:00:00Z', // optional
    trashed: MaterialTrashedMode.Exclude, // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc' // optional
});

console.log(result);
```

## documents-materials-create

Record one item of sales material, or update the one its source already filed

```javascript
import { Client, DocumentsMaterials, MaterialSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsCreate({
    category: 'price_lists',
    filename: 'Preisliste-Industrie-2027.pdf',
    title: 'Preisliste Industrie 2027',
    byteSize: 2457600, // optional
    contentType: 'application/pdf', // optional
    description: 'Net prices for industrial customers, valid from January.', // optional
    externalId: 'NC-4711', // optional
    externalRefs: {
        "archive": "ARC-2026-99817",
        "business-central": "BC-INV-000412"
    }, // optional
    externalUrl: 'https://files.example.test/material/katalog-2027.pdf', // optional
    language: 'de', // optional
    metadata: {
        "erp_series": "RE"
    }, // optional
    pageCount: 24, // optional
    pinnedDefault: true, // optional
    productRefs: ["SKU-100245","SKU-100246"], // optional
    shareable: true, // optional
    source: MaterialSource.Storage, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Belegart": "Rechnung"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-09-28T05:45:00.000Z', // optional
    storageAssetId: 'ast_3c91e07b5a', // optional
    tags: ["industry","net-prices"], // optional
    validFrom: '2027-01-01', // optional
    validUntil: '2027-12-31', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-empty-trash

Delete every item of sales material in the trash for good

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsEmptyTrash({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-purge

Delete for good the sales material that outlived the trash retention

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsPurge({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-delete

Move one item to the trash, or delete a trashed one for good

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-get

Read one item of sales material

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsGet({
    id: ''
});

console.log(result);
```

## documents-materials-update

Edit one item of sales material

```javascript
import { Client, DocumentsMaterials, MaterialSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsUpdate({
    id: '',
    byteSize: 2457600, // optional
    category: 'price_lists', // optional
    contentType: 'application/pdf', // optional
    description: 'Net prices for industrial customers, valid from January.', // optional
    externalId: 'NC-4711', // optional
    externalRefs: {
        "archive": "ARC-2026-99817",
        "business-central": "BC-INV-000412"
    }, // optional
    externalUrl: 'https://files.example.test/material/katalog-2027.pdf', // optional
    filename: 'Preisliste-Industrie-2027.pdf', // optional
    language: 'de', // optional
    metadata: {
        "erp_series": "RE"
    }, // optional
    pageCount: 24, // optional
    pinnedDefault: true, // optional
    productRefs: ["SKU-100245","SKU-100246"], // optional
    shareable: true, // optional
    source: MaterialSource.Storage, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Belegart": "Rechnung"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-09-28T05:45:00.000Z', // optional
    storageAssetId: 'ast_3c91e07b5a', // optional
    tags: ["industry","net-prices"], // optional
    title: 'Preisliste Industrie 2027', // optional
    validFrom: '2027-01-01', // optional
    validUntil: '2027-12-31', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-link

Get a link to one item's bytes

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsLink({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-replace

Replace the file of one item: a new version

```javascript
import { Client, DocumentsMaterials, MaterialSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsReplace({
    id: '',
    filename: 'Preisliste-Industrie-2027.pdf',
    byteSize: 2457600, // optional
    category: 'price_lists', // optional
    contentType: 'application/pdf', // optional
    description: 'Net prices for industrial customers, valid from January.', // optional
    externalId: 'NC-4711', // optional
    externalRefs: {
        "archive": "ARC-2026-99817",
        "business-central": "BC-INV-000412"
    }, // optional
    externalUrl: 'https://files.example.test/material/katalog-2027.pdf', // optional
    language: 'de', // optional
    metadata: {
        "erp_series": "RE"
    }, // optional
    pageCount: 24, // optional
    pinnedDefault: true, // optional
    productRefs: ["SKU-100245","SKU-100246"], // optional
    shareable: true, // optional
    source: MaterialSource.Storage, // optional
    sourceData: {
        "etag": "W\/\"JzQ0O0c2\"",
        "raw": {
            "Belegart": "Rechnung"
        },
        "system": "business-central"
    }, // optional
    sourceSyncedAt: '2026-09-28T05:45:00.000Z', // optional
    storageAssetId: 'ast_3c91e07b5a', // optional
    tags: ["industry","net-prices"], // optional
    title: 'Preisliste Industrie 2027', // optional
    validFrom: '2027-01-01', // optional
    validUntil: '2027-12-31', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-materials-restore

Take one item of sales material back out of the trash

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialsRestore({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## documents-material-shares-create

Pass one item of sales material to a customer as a tracked link

```javascript
import { Client, DocumentsMaterials } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const documentsMaterials = new DocumentsMaterials(client);

const result = await documentsMaterials.documentsMaterialSharesCreate({
    id: '',
    organizationId: '',
    contactId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
