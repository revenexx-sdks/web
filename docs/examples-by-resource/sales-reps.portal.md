# sales-reps.portal

## sales-reps-acting-end

The shop ends a handed-over session

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsActingEnd({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## sales-reps-my-acting-leave

End the signed-in rep's open handover

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyActingLeave({
    idempotencyKey: '' // optional
});

console.log(result);
```

## sales-reps-my-colleagues-list

Colleagues by code, as a signed-in rep sees them

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyColleaguesList({
    code: 'VK-04711,VK-04712'
});

console.log(result);
```

## sales-reps-my-customers-list

The signed-in rep's worklist: the customers they carry

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyCustomersList({
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```

## sales-reps-my-customers-contacts-list

The people of one customer the signed-in rep carries

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyCustomersContactsList({
    organizationId: '',
    limit: 50, // optional
    offset: 0 // optional
});

console.log(result);
```

## sales-reps-my-customers-contacts-act

Open the shop as one buyer of a customer the rep carries

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyCustomersContactsAct({
    organizationId: '',
    contactId: '',
    reason: 'placed a telephone order', // optional
    idempotencyKey: '', // optional
    tour: 'quick-order', // optional
    tourCounts: false // optional
});

console.log(result);
```

## sales-reps-my-photo-delete

Remove the signed-in rep's own photo

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyPhotoDelete({
    idempotencyKey: '' // optional
});

console.log(result);
```

## sales-reps-my-photo-set

Upload or replace the signed-in rep's own photo

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyPhotoSet({
    content: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## sales-reps-my-profile-read

The signed-in rep's own profile, with the photo

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyProfileRead();

console.log(result);
```

## sales-reps-my-profile-update

Choose what a buyer sees of the signed-in rep

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyProfileUpdate({
    showsEmail: false, // optional
    showsPhone: false, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## sales-reps-my-reps-list

The reps who carry the signed-in buyer's company

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsMyRepsList();

console.log(result);
```

## sales-reps-principal-resolve

Resolve an asserted sales user for the gateway

```javascript
import { Client, SalesRepsPortal } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const salesRepsPortal = new SalesRepsPortal(client);

const result = await salesRepsPortal.salesRepsPrincipalResolve({
    repCode: 'VK-04711',
    idempotencyKey: '' // optional
});

console.log(result);
```
