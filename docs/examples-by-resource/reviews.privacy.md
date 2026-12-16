# reviews.privacy

## reviews-privacy-anonymise

Remove a person from their reviews

```javascript
import { Client, ReviewsPrivacy } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const reviewsPrivacy = new ReviewsPrivacy(client);

const result = await reviewsPrivacy.reviewsPrivacyAnonymise({
    contactId: '',
    data: {},
    idempotencyKey: '' // optional
});

console.log(result);
```
