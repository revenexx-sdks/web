# news.audiences

## news-audiences-preview

Count the reach of a draft

```javascript
import { Client, NewsAudiences } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const newsAudiences = new NewsAudiences(client);

const result = await newsAudiences.newsAudiencesPreview({
    announcementId: '' // optional
});

console.log(result);
```
