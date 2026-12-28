# ads.platforms

## ads-platforms-targets

List what an ad account can report conversions to

```javascript
import { Client, AdsPlatforms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsPlatforms = new AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsTargets({
    adAccountId: ''
});

console.log(result);
```

## ads-platforms-accounts

List the ad accounts a login reaches

```javascript
import { Client, AdsPlatforms, AdsPlatformsAccountsPlatform } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsPlatforms = new AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsAccounts({
    platform: AdsPlatformsAccountsPlatform.GoogleAds
});

console.log(result);
```

## ads-platforms-add

Add an ad account the login reaches

```javascript
import { Client, AdsPlatforms, PlatformAccountAddPlatform } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsPlatforms = new AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsAdd({
    externalAccountId: '',
    platform: PlatformAccountAddPlatform.GoogleAds,
    idempotencyKey: '' // optional
});

console.log(result);
```

## ads-platforms-list

Read the state of the logins at Google, Meta and LinkedIn

```javascript
import { Client, AdsPlatforms } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const adsPlatforms = new AdsPlatforms(client);

const result = await adsPlatforms.adsPlatformsList();

console.log(result);
```
