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
