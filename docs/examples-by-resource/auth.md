# auth

## auth-get-app-config

Read an app's published configuration

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authGetAppConfig();

console.log(result);
```

## auth-register-device

Register a push device

```javascript
import { Client, Auth, AuthRegisterDevicePlatform } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authRegisterDevice({
    platform: AuthRegisterDevicePlatform.Ios,
    token: 'f1d2c3b4a5',
    deviceId: '8F3A-11', // optional
    locale: 'de-DE' // optional
});

console.log(result);
```

## auth-remove-device

Forget a push device

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authRemoveDevice({
    token: 'f1d2c3b4a5'
});

console.log(result);
```

## auth-logout

Sign a person out

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authLogout({
    refreshToken: 'rvxr_q8Xh2v0Lk9wY3dZ7rT1mB5nC4pF6sJ8eA0uG2iK4oM6'
});

console.log(result);
```

## auth-list-sales-user-connections

List a sales user's connected assistants

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authListSalesUserConnections({
    xRevenexxSalesUserId: '6650f0c2a1b2c3d4e5f6', // optional
    xRevenexxSalesSessionId: '6650f0d9a1b2c3d4e5f7' // optional
});

console.log(result);
```

## auth-end-sales-user-connection

End one of a sales user's connected assistants

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authEndSalesUserConnection({
    id: 'Zt3m0Qx9hV2kL8pRa1cB4w',
    xRevenexxSalesUserId: '6650f0c2a1b2c3d4e5f6', // optional
    xRevenexxSalesSessionId: '6650f0d9a1b2c3d4e5f7' // optional
});

console.log(result);
```

## auth-get-session

Read the signed-in person

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authGetSession();

console.log(result);
```

## auth-get-tenant

Look a tenant up for a public client

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authGetTenant({
    slug: 'acme-prod'
});

console.log(result);
```

## auth-refresh-token

Refresh a person token

```javascript
import { Client, Auth } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const auth = new Auth(client);

const result = await auth.authRefreshToken({
    refreshToken: 'rvxr_q8Xh2v0Lk9wY3dZ7rT1mB5nC4pF6sJ8eA0uG2iK4oM6'
});

console.log(result);
```
