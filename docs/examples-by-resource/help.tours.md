# help.tours

## help-tours-steps-list

List steps

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsList({
    tourId: '', // optional
    anchor: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## help-tours-steps-create

Create a step

```javascript
import { Client, HelpTours, HelpStepWriteAdvance, HelpStepWritePlacement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsCreate({
    anchor: '',
    title: {},
    tourId: '',
    advance: HelpStepWriteAdvance.Next, // optional
    body: {}, // optional
    path: '', // optional
    placement: HelpStepWritePlacement.Auto, // optional
    position: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-steps-delete

Delete a step

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-steps-get

Read one step

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsGet({
    id: ''
});

console.log(result);
```

## help-tours-steps-update

Change a step

```javascript
import { Client, HelpTours, HelpStepChangeAdvance, HelpStepChangePlacement } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursStepsUpdate({
    id: '',
    advance: HelpStepChangeAdvance.Next, // optional
    anchor: '', // optional
    body: {}, // optional
    path: '', // optional
    placement: HelpStepChangePlacement.Auto, // optional
    position: 1, // optional
    title: {}, // optional
    tourId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-list

List tours

```javascript
import { Client, HelpTours, HelpSurface, HelpStatus, HelpAudience } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursList({
    surface: HelpSurface.Shop, // optional
    status: HelpStatus.Draft, // optional
    audience: HelpAudience.Everyone, // optional
    key: '', // optional
    limit: 1, // optional
    offset: 1, // optional
    order: '' // optional
});

console.log(result);
```

## help-tours-create

Create a tour

```javascript
import { Client, HelpTours, HelpTourWriteAudience, HelpTourWriteSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursCreate({
    key: '',
    title: {},
    audience: HelpTourWriteAudience.Everyone, // optional
    durationSeconds: 1, // optional
    pages: [], // optional
    position: 1, // optional
    startPath: '', // optional
    summary: {}, // optional
    surface: HelpTourWriteSurface.Shop, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-delete

Delete a tour

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-get

Read one tour

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursGet({
    id: ''
});

console.log(result);
```

## help-tours-update

Change a tour

```javascript
import { Client, HelpTours, HelpTourChangeAudience, HelpTourChangeSurface } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursUpdate({
    id: '',
    audience: HelpTourChangeAudience.Everyone, // optional
    durationSeconds: 1, // optional
    key: '', // optional
    pages: [], // optional
    position: 1, // optional
    startPath: '', // optional
    summary: {}, // optional
    surface: HelpTourChangeSurface.Shop, // optional
    title: {}, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-archive

Archive a tour

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursArchive({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-figures

Read the figures of a tour

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursFigures({
    id: '',
    lang: '' // optional
});

console.log(result);
```

## help-tours-preview

Open a tour as a preview

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursPreview({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-publish

Publish a tour

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursPublish({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## help-tours-readiness

Check whether a tour can go live

```javascript
import { Client, HelpTours } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpTours = new HelpTours(client);

const result = await helpTours.helpToursReadiness({
    id: '',
    lang: '' // optional
});

console.log(result);
```
