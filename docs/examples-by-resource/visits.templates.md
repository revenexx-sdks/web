# visits.templates

## visits-defaults

Seed the default template and value lists

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsDefaults({
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-templates-list

List report templates

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesList({
    limit: 1, // optional
    offset: 1, // optional
    active: true, // optional
    code: '' // optional
});

console.log(result);
```

## visits-templates-create

Create a report template

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesCreate({
    code: '',
    name: '',
    active: true, // optional
    fields: [], // optional
    isDefault: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-templates-delete

Delete an unused report template

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-templates-get

Read one report template

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesGet({
    id: ''
});

console.log(result);
```

## visits-templates-update

Change a report template

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsTemplatesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    fields: [], // optional
    isDefault: true, // optional
    labels: {}, // optional
    name: '', // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-vocabularies-list

The value lists this app publishes

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabulariesList();

console.log(result);
```

## visits-vocabularies-get

One value list with its words

```javascript
import { Client, VisitsTemplates, VisitsVocabulariesGetName } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabulariesGet({
    name: VisitsVocabulariesGetName.Purpose
});

console.log(result);
```

## visits-vocabulary-values-list

List the words of the value lists

```javascript
import { Client, VisitsTemplates, VisitsVocabularyValuesListVocabulary } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesList({
    limit: 1, // optional
    offset: 1, // optional
    vocabulary: VisitsVocabularyValuesListVocabulary.Purpose // optional
});

console.log(result);
```

## visits-vocabulary-values-create

Add a word to a value list

```javascript
import { Client, VisitsTemplates, VisitsVocabularyValuesListVocabulary } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesCreate({
    code: '',
    vocabulary: VisitsVocabularyValuesListVocabulary.Purpose,
    active: true, // optional
    labels: {}, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-vocabulary-values-delete

Delete an unused word

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## visits-vocabulary-values-get

Read one word

```javascript
import { Client, VisitsTemplates } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesGet({
    id: ''
});

console.log(result);
```

## visits-vocabulary-values-update

Change a word

```javascript
import { Client, VisitsTemplates, VisitsVocabularyValuesListVocabulary } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const visitsTemplates = new VisitsTemplates(client);

const result = await visitsTemplates.visitsVocabularyValuesUpdate({
    id: '',
    active: true, // optional
    code: '', // optional
    labels: {}, // optional
    position: 1, // optional
    vocabulary: VisitsVocabularyValuesListVocabulary.Purpose, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```
