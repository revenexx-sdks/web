# signals

## signals-cleanup

Delete the closed hints and stored briefings older than the retention period.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsCleanup({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-hints-list

The open hints of the tenant, ordered by priority. Names no recipient, only whether a hint is unassigned.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsHintsList({
    unassigned: true, // optional
    limit: 1, // optional
    offset: 1 // optional
});

console.log(result);
```

## signals-hints-take

The Cockpit user named by the gateway takes an unassigned hint into their own list.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsHintsTake({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-my-briefing-get

The caller's briefing: a short text a model words from their open hints, with the list underneath.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyBriefingGet({
    locale: '' // optional
});

console.log(result);
```

## signals-my-hints-list

The caller's own open hints, ordered by priority.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyHintsList();

console.log(result);
```

## signals-my-hints-get

One of the caller's own hints; another person's answers 404.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyHintsGet({
    id: ''
});

console.log(result);
```

## signals-my-hints-dismiss

Dismiss one of the caller's hints.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyHintsDismiss({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-my-hints-done

Mark one of the caller's hints done.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyHintsDone({
    id: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-my-hints-snooze

Snooze one of the caller's hints until a moment, or for some hours; at most 30 days.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyHintsSnooze({
    id: '',
    hours: 1, // optional
    until: '2026-01-01T12:00:00Z', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-my-mutes-get

The rules the caller muted for themself.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyMutesGet();

console.log(result);
```

## signals-my-mutes-update

Set the rules the caller mutes; a muted rule makes no hint and no notice for them.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsMyMutesUpdate({
    rules: [],
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-rules-list

The ten rules, with their switch, thresholds, priority and whether each can run.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesList();

console.log(result);
```

## signals-rules-defaults

Seed the ten rules, idempotently; a rule the tenant changed stays as it is.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesDefaults({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-rules-settings-update

Save one rule row from the Cockpit rule form: switch, priority, the thresholds the rule has.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesSettingsUpdate({
    id: '',
    days: 1, // optional
    enabled: true, // optional
    factor: 9.99, // optional
    minOrders: 1, // optional
    minValue: 9.99, // optional
    percent: 9.99, // optional
    priority: 1, // optional
    rule: '', // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-rules-get

One rule.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesGet({
    rule: ''
});

console.log(result);
```

## signals-rules-update

Switch a rule, set the thresholds it has and its priority.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesUpdate({
    rule: '',
    days: 1, // optional
    enabled: true, // optional
    factor: 9.99, // optional
    minOrders: 1, // optional
    minValue: 9.99, // optional
    percent: 9.99, // optional
    priority: 1, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-rules-dry-run

How many hints a rule would create today, with the thresholds sent. Creates nothing and sends nothing.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRulesDryRun({
    rule: '',
    days: 1, // optional
    factor: 9.99, // optional
    minOrders: 1, // optional
    minValue: 9.99, // optional
    percent: 9.99, // optional
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-run

Run the hourly rules now, and close the hints whose cause is gone.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsRun({
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```

## signals-team-counts

The number of open hints per team. Names no person and nothing a person did with a hint.

```javascript
import { Client, Signals } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const signals = new Signals(client);

const result = await signals.signalsTeamCounts();

console.log(result);
```
