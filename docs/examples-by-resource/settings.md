# settings

## settings-get-app-settings

Resolve an app's settings

```javascript
import { Client, Settings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const settings = new Settings(client);

const result = await settings.settingsGetAppSettings({
    app: '',
    market: '' // optional
});

console.log(result);
```

## settings-list-portals

List the tenant's Sales Portal origins

```javascript
import { Client, Settings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const settings = new Settings(client);

const result = await settings.settingsListPortals();

console.log(result);
```

## settings-list-storefronts

List the tenant's storefronts

```javascript
import { Client, Settings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const settings = new Settings(client);

const result = await settings.settingsListStorefronts();

console.log(result);
```

## settings-list-team

List the tenant's Cockpit team

```javascript
import { Client, Settings } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const settings = new Settings(client);

const result = await settings.settingsListTeam();

console.log(result);
```
