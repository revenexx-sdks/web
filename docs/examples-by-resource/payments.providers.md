# payments.providers

## payments-logos-get

Serve a provider logo

```javascript
import { Client, PaymentsProviders, PaymentsLogosGetVariant } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsLogosGet({
    slug: 'stripe',
    variant: PaymentsLogosGetVariant.Logo // optional
});

console.log(result);
```

## payments-providers-list

List PSP configurations

```javascript
import { Client, PaymentsProviders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersList({
    limit: 1, // optional
    offset: 1, // optional
    order: 'created_at.desc', // optional
    provider: 'stripe', // optional
    enabled: true, // optional
    testMode: true // optional
});

console.log(result);
```

## payments-providers-create

Create a PSP configuration

```javascript
import { Client, PaymentsProviders, PaymentCheckoutMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCreate({
    provider: 'stripe',
    checkoutMode: PaymentCheckoutMode.Embedded, // optional
    credentials: {}, // optional
    enabled: true, // optional
    name: 'Stripe', // optional
    options: {
        "capture_method": "automatic",
        "logo_url": "https:\/\/apps.example.com\/payments\/logos\/stripe",
        "three_ds": false
    }, // optional
    publicKey: '', // optional
    testMode: true, // optional
    webhookSecret: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## payments-providers-catalog

List the PSPs that can be configured

```javascript
import { Client, PaymentsProviders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCatalog();

console.log(result);
```

## payments-providers-delete

Delete a PSP configuration

```javascript
import { Client, PaymentsProviders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersDelete({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## payments-providers-get

Read one PSP configuration

```javascript
import { Client, PaymentsProviders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersGet({
    id: ''
});

console.log(result);
```

## payments-providers-update

Update a PSP configuration

```javascript
import { Client, PaymentsProviders, PaymentCheckoutMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersUpdate({
    id: '',
    checkoutMode: PaymentCheckoutMode.Embedded, // optional
    credentials: {}, // optional
    enabled: true, // optional
    name: 'Stripe', // optional
    options: {
        "capture_method": "automatic",
        "logo_url": "https:\/\/apps.example.com\/payments\/logos\/stripe",
        "three_ds": false
    }, // optional
    provider: 'stripe', // optional
    publicKey: '', // optional
    testMode: true, // optional
    webhookSecret: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## payments-providers-check

Check a PSP configuration's credentials

```javascript
import { Client, PaymentsProviders } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const paymentsProviders = new PaymentsProviders(client);

const result = await paymentsProviders.paymentsProvidersCheck({
    id: '',
    idempotencyKey: '' // optional
});

console.log(result);
```
