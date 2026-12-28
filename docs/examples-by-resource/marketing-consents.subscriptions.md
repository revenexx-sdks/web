# marketing-consents.subscriptions

## marketing-consents-subscriptions-confirm

Confirm a sign-up by its link

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsConfirm({
    token: '',
    ip: '203.0.113.7', // optional
    pageUrl: '', // optional
    userAgent: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-contacts-link-run

Link subscriptions to the one contact holding their address

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsContactsLinkRun({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-eligibility-check

Ask which recipients may get a marketing send of a type

```javascript
import { Client, MarketingConsentsSubscriptions, EligibilityRequestChannel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsEligibilityCheck({
    recipients: [],
    subscriptionType: 'newsletter', // optional
    channel: EligibilityRequestChannel.Email, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-setup-overview

Read the setup checklist and the figures of the consent page

```javascript
import { Client, MarketingConsentsSubscriptions, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSetupOverview({
    lang: Lang.De // optional
});

console.log(result);
```

## marketing-consents-preferences-links

Issue preference centre links for addresses

```javascript
import { Client, MarketingConsentsSubscriptions, PreferenceLinksRequestChannel } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsPreferencesLinks({
    recipients: [],
    channel: PreferenceLinksRequestChannel.Email, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-preferences-get

Read what the preference centre shows

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsPreferencesGet({
    token: '',
    locale: 'de' // optional
});

console.log(result);
```

## marketing-consents-preferences-update

Save what a recipient chose in the preference centre

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsPreferencesUpdate({
    token: '',
    choices: [], // optional
    ip: '', // optional
    locale: '', // optional
    unsubscribeAll: true, // optional
    userAgent: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-push-consent-get

Read the signed-in buyer's consent to marketing by push

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsPushConsentGet({
    locale: 'de' // optional
});

console.log(result);
```

## marketing-consents-push-consent-update

Give or withdraw the signed-in buyer's consent to marketing by push

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsPushConsentUpdate({
    choices: [], // optional
    ip: '', // optional
    locale: '', // optional
    unsubscribeAll: true, // optional
    userAgent: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-subscriptions-list

List the subscriptions

```javascript
import { Client, MarketingConsentsSubscriptions, MarketingConsentsChannel, MarketingConsentsSubscriptionsListState, MarketingConsentsLegalBasis, MarketingConsentsSubscriptionsListSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsList({
    id: '', // optional
    contactId: '', // optional
    channel: MarketingConsentsChannel.Email, // optional
    address: '', // optional
    addressHash: '', // optional
    subscriptionTypeId: '', // optional
    state: MarketingConsentsSubscriptionsListState.Pending, // optional
    legalBasis: MarketingConsentsLegalBasis.ConsentDoi, // optional
    consentTextId: '', // optional
    locale: '', // optional
    market: '', // optional
    campaignRef: '', // optional
    source: MarketingConsentsSubscriptionsListSource.Form, // optional
    sourceRef: '', // optional
    requestedAt: '2026-01-01T12:00:00Z', // optional
    confirmationSentAt: '2026-01-01T12:00:00Z', // optional
    confirmedAt: '2026-01-01T12:00:00Z', // optional
    withdrawnAt: '2026-01-01T12:00:00Z', // optional
    lapseAt: '2026-01-01T12:00:00Z', // optional
    erasedAt: '2026-01-01T12:00:00Z', // optional
    suppressionWrittenAt: '2026-01-01T12:00:00Z', // optional
    suppressionRef: '', // optional
    externalId: '', // optional
    sourceSyncedAt: '2026-01-01T12:00:00Z', // optional
    createdAt: '2026-01-01T12:00:00Z', // optional
    updatedAt: '2026-01-01T12:00:00Z', // optional
    limit: 50, // optional
    offset: 0, // optional
    order: 'created_at.desc', // optional
    registerGranted: true // optional
});

console.log(result);
```

## marketing-consents-subscriptions-request

Sign an address up for a subscription type

```javascript
import { Client, MarketingConsentsSubscriptions, SubscriptionRequestChannel, SubscriptionRequestSource } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsRequest({
    subscriptionType: 'newsletter',
    address: '', // optional
    attribution: {
        "click_id": "EAIaIQobChMI",
        "click_id_kind": "gclid",
        "consent": {
            "ads": true,
            "analytics": true,
            "policy_version": "2026-10"
        },
        "utm_medium": "cpc",
        "utm_source": "google"
    }, // optional
    campaignRef: '7a8b9c0d-0000-4000-8000-000000000000', // optional
    channel: SubscriptionRequestChannel.Email, // optional
    consentTextId: '', // optional
    contactId: '', // optional
    email: 'anna.berger@example.com', // optional
    firstName: '', // optional
    ip: '203.0.113.7', // optional
    lastName: '', // optional
    locale: 'de', // optional
    pageUrl: 'https://shop.example.com/newsletter', // optional
    phone: '+4915112345678', // optional
    source: SubscriptionRequestSource.Form, // optional
    sourceRef: 'form:5e6f7a8b-0000-4000-8000-000000000000', // optional
    userAgent: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-subscriptions-get

Read one subscription

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsGet({
    id: ''
});

console.log(result);
```

## marketing-consents-subscriptions-create-contact

Create the contact of a subscription without one

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsCreateContact({
    id: '',
    firstName: 'Anna', // optional
    lastName: 'Berger', // optional
    organizationId: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-subscriptions-link-contact

Link a subscription without a contact to a contact

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsLinkContact({
    id: '',
    contactId: '',
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-subscriptions-withdraw

Withdraw a subscription from the back office

```javascript
import { Client, MarketingConsentsSubscriptions } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSubscriptionsWithdraw({
    id: '',
    reason: 'Telefonischer Widerruf am 18.10.', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## marketing-consents-setup-summary

Read this app's part of the marketing start page

```javascript
import { Client, MarketingConsentsSubscriptions, Lang } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const marketingConsentsSubscriptions = new MarketingConsentsSubscriptions(client);

const result = await marketingConsentsSubscriptions.marketingConsentsSetupSummary({
    lang: Lang.De, // optional
    from: '2026-01-01', // optional
    to: '2026-01-01' // optional
});

console.log(result);
```
