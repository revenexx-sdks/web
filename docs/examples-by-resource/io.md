# io

## list-bulk-jobs

List bulk jobs for the tenant

```javascript
import { Client, Io, ListBulkJobsType, ListBulkJobsStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.listBulkJobs({
    type: ListBulkJobsType.Import, // optional
    status: ListBulkJobsStatus.Pending, // optional
    vendor: '', // optional
    app: '', // optional
    entity: '', // optional
    limit: 1 // optional
});

console.log(result);
```

## get-bulk-job

Get a bulk job's status

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.getBulkJob({
    id: ''
});

console.log(result);
```

## list-io-entities

Catalogue of importable / exportable entities

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.listIoEntities();

console.log(result);
```

## create-export

Export a tenant's entity to object storage

```javascript
import { Client, Io, CreateExportFormat } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.createExport({
    app: '',
    entity: '',
    vendor: '',
    format: CreateExportFormat.Csv, // optional
    profileId: '' // optional
});

console.log(result);
```

## get-export-url

Signed download URL for a finished export

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.getExportUrl({
    id: ''
});

console.log(result);
```

## create-import

Register an uploaded object as an import job

```javascript
import { Client, Io, CreateImportFormat, CreateImportMode, CreateImportTarget } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.createImport({
    app: '',
    entity: '',
    objectKey: '',
    vendor: '',
    dryRun: true, // optional
    format: CreateImportFormat.Csv, // optional
    keys: [], // optional
    maxRejects: 1, // optional
    mode: CreateImportMode.Upsert, // optional
    profileId: '', // optional
    target: CreateImportTarget.Live // optional
});

console.log(result);
```

## delete-import-source

Remove the uploaded file of an import

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.deleteImportSource({
    id: ''
});

console.log(result);
```

## list-profiles

List the tenant's import/export profiles

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.listProfiles();

console.log(result);
```

## create-profile

Create an import/export profile

```javascript
import { Client, Io, CreateProfileDirection, CreateProfileFormat, CreateProfileApplyMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.createProfile({
    app: '',
    direction: CreateProfileDirection.Import,
    entity: '',
    format: CreateProfileFormat.Csv,
    name: '',
    vendor: '',
    applyMode: CreateProfileApplyMode.Upsert, // optional
    mapping: {}, // optional
    markets: [], // optional
    options: {} // optional
});

console.log(result);
```

## delete-profile

Delete an import/export profile

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.deleteProfile({
    id: ''
});

console.log(result);
```

## show-profile

Get one import/export profile

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.showProfile({
    id: ''
});

console.log(result);
```

## update-profile

Update an import/export profile

```javascript
import { Client, Io, UpdateProfileDirection, UpdateProfileFormat, UpdateProfileApplyMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.updateProfile({
    id: '',
    app: '',
    direction: UpdateProfileDirection.Import,
    entity: '',
    format: UpdateProfileFormat.Csv,
    name: '',
    vendor: '',
    applyMode: UpdateProfileApplyMode.Upsert, // optional
    mapping: {}, // optional
    markets: [], // optional
    options: {} // optional
});

console.log(result);
```

## run-profile

Run a saved profile (on-click import/export)

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.runProfile({
    id: '',
    dryRun: true, // optional
    markets: [], // optional
    objectKey: '' // optional
});

console.log(result);
```

## create-upload

Mint a tenant-scoped signed upload URL

```javascript
import { Client, Io } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const io = new Io(client);

const result = await io.createUpload({
    extension: 'csv' // optional
});

console.log(result);
```
