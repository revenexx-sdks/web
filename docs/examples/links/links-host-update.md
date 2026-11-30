```javascript
import { Client, Links, CodeAlphabet, UnknownPath } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const links = new Links(client);

const result = await links.linksHostUpdate({
    host: '',
    codeAlphabet: CodeAlphabet.PrintSafe, // optional
    codeCaseSensitive: true, // optional
    codeLength: 4, // optional
    rootRedirect: '', // optional
    unknownPath: UnknownPath.RedirectRoot // optional
});

console.log(result);
```
