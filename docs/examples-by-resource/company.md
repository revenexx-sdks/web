# company

## company-get-brand

Only the brand

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetBrand({
    domain: '', // optional
    brandProfile: '' // optional
});

console.log(result);
```

## company-list-brand-profiles

The looks the tenant's surfaces choose from, the default first

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListBrandProfiles();

console.log(result);
```

## company-create-brand-profile

Add a brand profile

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyCreateBrandProfile({
    key: '',
    name: '',
    primaryColor: '',
    accentColor: '' // optional
});

console.log(result);
```

## company-delete-brand-profile

Remove a brand profile

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyDeleteBrandProfile({
    key: '',
    ifMatch: ''
});

console.log(result);
```

## company-get-brand-profile

One brand profile

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetBrandProfile({
    key: ''
});

console.log(result);
```

## company-update-brand-profile

Change the name or a colour. Only the fields given change

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyUpdateBrandProfile({
    key: '',
    ifMatch: '',
    accentColor: '', // optional
    name: '', // optional
    primaryColor: '' // optional
});

console.log(result);
```

## company-delete-brand-asset

Take a picture out of the profile

```javascript
import { Client, Company, CompanySlot } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyDeleteBrandAsset({
    key: '',
    slot: CompanySlot.LogoLight,
    ifMatch: ''
});

console.log(result);
```

## company-put-brand-asset

Upload a logo, a symbol or a favicon

```javascript
import { Client, Company, CompanySlot } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyPutBrandAsset({
    key: '',
    slot: CompanySlot.LogoLight,
    data: '',
    ifMatch: ''
});

console.log(result);
```

## company-set-default-brand-profile

Make it the default, shown wherever nobody names another

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companySetDefaultBrandProfile({
    key: ''
});

console.log(result);
```

## company-restore-brand-profile

Go back to an earlier version

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyRestoreBrandProfile({
    key: '',
    revision: 1,
    ifMatch: ''
});

console.log(result);
```

## company-list-brand-profile-usages

What builds on it, and so keeps it from being removed

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListBrandProfileUsages({
    key: ''
});

console.log(result);
```

## company-list-certificates

The certificates and standards the companies hold

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListCertificates({
    legalEntity: '' // optional
});

console.log(result);
```

## company-create-certificate

Add a certificate

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyCreateCertificate({
    issuer: '', // optional
    kind: '', // optional
    legalEntity: '', // optional
    name: '', // optional
    number: '', // optional
    public: true, // optional
    url: '', // optional
    validUntil: '' // optional
});

console.log(result);
```

## company-delete-certificate

Remove a certificate

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyDeleteCertificate({
    key: '',
    ifMatch: ''
});

console.log(result);
```

## company-get-certificate

One certificate

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetCertificate({
    key: ''
});

console.log(result);
```

## company-update-certificate

Change a certificate. Only the fields given change

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyUpdateCertificate({
    key: '',
    ifMatch: '',
    issuer: '', // optional
    kind: '', // optional
    legalEntity: '', // optional
    name: '', // optional
    number: '', // optional
    public: true, // optional
    url: '', // optional
    validUntil: '' // optional
});

console.log(result);
```

## company-delete-certificate-document

Take the PDF away from a certificate

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyDeleteCertificateDocument({
    key: '',
    ifMatch: ''
});

console.log(result);
```

## company-get-certificate-document

The PDF kept with a certificate

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetCertificateDocument({
    key: ''
});

console.log(result);
```

## company-put-certificate-document

Keep a PDF with a certificate

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyPutCertificateDocument({
    key: '',
    data: document.getElementById('uploader').files[0],
    ifMatch: ''
});

console.log(result);
```

## company-list-entities

Keys and names for a field in which somebody chooses

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListEntities();

console.log(result);
```

## company-list-legal-entities

The companies the tenant sells as, the default first, 25 a page

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListLegalEntities({
    q: '', // optional
    page: 1 // optional
});

console.log(result);
```

## company-create-legal-entity

Add a legal entity

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyCreateLegalEntity({
    key: '',
    address: {},
    imprintContact: {},
    legalForm: '',
    legalName: '',
    tradingName: '',
    brandProfile: '', // optional
    contact: {}, // optional
    description: '', // optional
    dpo: {}, // optional
    economicId: '', // optional
    euRepresentative: '', // optional
    privacyAuthority: '', // optional
    privacyContactEmail: '', // optional
    professionalRules: '', // optional
    register: {}, // optional
    representatives: [], // optional
    supervisoryAuthority: '', // optional
    taxNumber: '', // optional
    vatId: '' // optional
});

console.log(result);
```

## company-delete-legal-entity

Remove a legal entity

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyDeleteLegalEntity({
    key: '',
    ifMatch: ''
});

console.log(result);
```

## company-get-legal-entity

One legal entity

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetLegalEntity({
    key: ''
});

console.log(result);
```

## company-update-legal-entity

Change a legal entity. Only the fields given change

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyUpdateLegalEntity({
    key: '',
    ifMatch: '',
    address: {}, // optional
    brandProfile: '', // optional
    contact: {}, // optional
    description: '', // optional
    dpo: {}, // optional
    economicId: '', // optional
    euRepresentative: '', // optional
    imprintContact: {}, // optional
    legalForm: '', // optional
    legalName: '', // optional
    privacyAuthority: '', // optional
    privacyContactEmail: '', // optional
    professionalRules: '', // optional
    register: {}, // optional
    representatives: [], // optional
    supervisoryAuthority: '', // optional
    taxNumber: '', // optional
    tradingName: '', // optional
    vatId: '' // optional
});

console.log(result);
```

## company-set-default-legal-entity

Make it the default, the seller wherever a domain or a market names none

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companySetDefaultLegalEntity({
    key: ''
});

console.log(result);
```

## company-list-legal-entity-usages

What builds on it, and so keeps it from being removed

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListLegalEntityUsages({
    key: ''
});

console.log(result);
```

## company-get-profile

Social profiles and a short description of the tenant

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetProfile();

console.log(result);
```

## company-update-profile

Change the profile. Only the fields given change

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyUpdateProfile({
    ifMatch: '',
    description: '', // optional
    sameAs: [] // optional
});

console.log(result);
```

## company-get-public

Everything a domain may show

```javascript
import { Client, Company } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyGetPublic({
    domain: '',
    brandProfile: '' // optional
});

console.log(result);
```

## company-list-revisions

Who changed what, newest first, 50 a page

```javascript
import { Client, Company, CompanyListRevisionsEntity } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const company = new Company(client);

const result = await company.companyListRevisions({
    entity: CompanyListRevisionsEntity.LegalEntity, // optional
    key: '', // optional
    before: 1 // optional
});

console.log(result);
```
