```javascript
import { Client, Links } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksLinkQr({
    link: '',
    format: '', // optional
    design: '', // optional
    size: '' // optional
});

console.log(result);
```
