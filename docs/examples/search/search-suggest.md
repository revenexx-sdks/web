```javascript
import { Client, Search } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const search = new Search(client);

const result = await search.searchSuggest({
    q: '',
    collections: [], // optional
    perPage: 1, // optional
    xRevenexxLocale: '', // optional
    xRevenexxChannel: '' // optional
});

console.log(result);
```
