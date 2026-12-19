# help.onboarding

## help-onboarding-get

Read the onboarding of a customer

```javascript
import { Client, HelpOnboarding } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const helpOnboarding = new HelpOnboarding(client);

const result = await helpOnboarding.helpOnboardingGet({
    organizationId: '',
    lang: '' // optional
});

console.log(result);
```
