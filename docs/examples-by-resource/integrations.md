# integrations

## integrations-list-credential-types

List credential types

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListCredentialTypes();

console.log(result);
```

## integrations-get-credential-type

Show a credential type

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetCredentialType({
    slug: ''
});

console.log(result);
```

## integrations-list-credentials

List credentials

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListCredentials({
    type: '' // optional
});

console.log(result);
```

## integrations-create-credential

Create a credential

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateCredential({
    config: {},
    credentialTypeSlug: '',
    name: '',
    network: '' // optional
});

console.log(result);
```

## integrations-test-credential-draft

Test an unsaved credential

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsTestCredentialDraft({
    config: {},
    credentialTypeSlug: '',
    network: '' // optional
});

console.log(result);
```

## integrations-delete-credential

Delete a credential

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsDeleteCredential({
    id: ''
});

console.log(result);
```

## integrations-get-credential

Show a credential

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetCredential({
    id: ''
});

console.log(result);
```

## integrations-update-credential

Update a credential

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsUpdateCredential({
    id: '',
    config: {}, // optional
    name: '', // optional
    network: '' // optional
});

console.log(result);
```

## integrations-test-credential

Test a saved credential

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsTestCredential({
    id: '',
    config: {} // optional
});

console.log(result);
```

## integrations-list-dead-letters

List the tenant's missed firings

```javascript
import { Client, Integrations, IntegrationsListDeadLettersStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListDeadLetters({
    status: [IntegrationsListDeadLettersStatus.Pending], // optional
    workflowId: 1, // optional
    since: '', // optional
    until: '', // optional
    page: 1, // optional
    perPage: 1, // optional
    search: '' // optional
});

console.log(result);
```

## integrations-get-dead-letters-summary

Count the tenant's missed firings

```javascript
import { Client, Integrations, IntegrationsGetDeadLettersSummaryStatus } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetDeadLettersSummary({
    status: [IntegrationsGetDeadLettersSummaryStatus.Pending], // optional
    workflowId: 1, // optional
    since: '', // optional
    until: '', // optional
    page: 1, // optional
    perPage: 1, // optional
    search: '' // optional
});

console.log(result);
```

## integrations-discard-dead-letter

Discard a dead-lettered firing

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsDiscardDeadLetter({
    id: ''
});

console.log(result);
```

## integrations-replay-dead-letter

Replay a dead-lettered firing

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsReplayDeadLetter({
    id: ''
});

console.log(result);
```

## integrations-list-nodes

List nodes

```javascript
import { Client, Integrations, IntegrationsListNodesFields } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListNodes({
    namespace: '', // optional
    fields: '', // optional
    fieldsBody: IntegrationsListNodesFields.Summary // optional
});

console.log(result);
```

## integrations-list-node-versions

List versions for a node

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListNodeVersions({
    slug: ''
});

console.log(result);
```

## integrations-get-node

Show a node

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetNode({
    slug: '',
    version: ''
});

console.log(result);
```

## integrations-get-node-usage

Show how widely a node version is used

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetNodeUsage({
    slug: '',
    version: ''
});

console.log(result);
```

## integrations-list-packages

List integrations

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListPackages({
    queries: [], // optional
    search: '', // optional
    total: true // optional
});

console.log(result);
```

## integrations-create-package

Create integration

```javascript
import { Client, Integrations, IntegrationsCreatePackageVcsTriggerMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreatePackage({
    integrationId: '',
    name: '',
    enabled: true, // optional
    installationId: '', // optional
    logging: true, // optional
    providerBranch: '', // optional
    providerRepositoryId: '', // optional
    providerRootDirectory: '', // optional
    providerSilentMode: true, // optional
    vcsPreviewsEnabled: true, // optional
    vcsTriggerMode: IntegrationsCreatePackageVcsTriggerMode.Push // optional
});

console.log(result);
```

## integrations-delete-package

Delete integration

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsDeletePackage({
    packageId: ''
});

console.log(result);
```

## integrations-get-package

Get integration

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetPackage({
    packageId: ''
});

console.log(result);
```

## integrations-update-package

Update integration

```javascript
import { Client, Integrations, IntegrationsUpdatePackageVcsTriggerMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsUpdatePackage({
    packageId: '',
    name: '',
    enabled: true, // optional
    installationId: '', // optional
    logging: true, // optional
    providerBranch: '', // optional
    providerRepositoryId: '', // optional
    providerRootDirectory: '', // optional
    providerSilentMode: true, // optional
    vcsPreviewsEnabled: true, // optional
    vcsTriggerMode: IntegrationsUpdatePackageVcsTriggerMode.Push // optional
});

console.log(result);
```

## integrations-list-package-deployments

List deployments

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListPackageDeployments({
    packageId: '',
    queries: [], // optional
    search: '', // optional
    total: true // optional
});

console.log(result);
```

## integrations-create-package-deployment

Create deployment

```javascript
import { Client, Integrations, IntegrationsCreatePackageDeploymentReleaseMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreatePackageDeployment({
    packageId: '',
    code: document.getElementById('uploader').files[0],
    activate: true, // optional
    releaseMode: IntegrationsCreatePackageDeploymentReleaseMode.Deploy // optional
});

console.log(result);
```

## integrations-create-package-vcs-deployment

Create VCS deployment

```javascript
import { Client, Integrations, IntegrationsCreatePackageVcsDeploymentType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreatePackageVcsDeployment({
    packageId: '',
    reference: '',
    type: IntegrationsCreatePackageVcsDeploymentType.Branch,
    activate: true // optional
});

console.log(result);
```

## integrations-get-package-deployment

Get deployment

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetPackageDeployment({
    packageId: '',
    deploymentId: ''
});

console.log(result);
```

## integrations-list-package-releases

List integration releases

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListPackageReleases({
    packageId: ''
});

console.log(result);
```

## integrations-accept-package-release

Accept integration release candidate

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsAcceptPackageRelease({
    packageId: '',
    rc: 1, // optional
    version: '' // optional
});

console.log(result);
```

## integrations-rebuild-package-release

Rebuild integration release

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsRebuildPackageRelease({
    packageId: '',
    version: '',
    commit: '' // optional
});

console.log(result);
```

## integrations-list-tenant-runs

List the tenant's runs

```javascript
import { Client, Integrations, IntegrationsStatus, IntegrationsTriggerType, IntegrationsSort, IntegrationsDirection } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListTenantRuns({
    status: [IntegrationsStatus.Pending], // optional
    workflowId: 1, // optional
    since: '', // optional
    until: '', // optional
    page: 1, // optional
    perPage: 1, // optional
    triggerType: IntegrationsTriggerType.Manual, // optional
    search: '', // optional
    sort: IntegrationsSort.CreatedAt, // optional
    direction: IntegrationsDirection.Asc // optional
});

console.log(result);
```

## integrations-list-latest-runs

The latest run of each workflow

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListLatestRuns();

console.log(result);
```

## integrations-get-runs-summary

Count the tenant's runs

```javascript
import { Client, Integrations, IntegrationsStatus, IntegrationsTriggerType, IntegrationsSort, IntegrationsDirection } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetRunsSummary({
    status: [IntegrationsStatus.Pending], // optional
    workflowId: 1, // optional
    since: '', // optional
    until: '', // optional
    page: 1, // optional
    perPage: 1, // optional
    triggerType: IntegrationsTriggerType.Manual, // optional
    search: '', // optional
    sort: IntegrationsSort.CreatedAt, // optional
    direction: IntegrationsDirection.Asc // optional
});

console.log(result);
```

## integrations-list-schedules

List the tenant's schedules

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListSchedules({
    active: true, // optional
    timezone: '', // optional
    nextFireCount: 1 // optional
});

console.log(result);
```

## integrations-list-secrets

List secrets

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListSecrets();

console.log(result);
```

## integrations-create-secret

Create or update a secret

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateSecret({
    key: '',
    value: ''
});

console.log(result);
```

## integrations-delete-secret

Delete a secret

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsDeleteSecret({
    key: ''
});

console.log(result);
```

## integrations-update-secret

Update a secret value

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsUpdateSecret({
    key: '',
    value: ''
});

console.log(result);
```

## integrations-list-templates

List templates

```javascript
import { Client, Integrations, IntegrationsListTemplatesInclude } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListTemplates({
    include: '', // optional
    slugs: '', // optional
    includeBody: IntegrationsListTemplatesInclude.Definition, // optional
    slugsBody: '' // optional
});

console.log(result);
```

## integrations-get-template

Show a template

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetTemplate({
    slug: ''
});

console.log(result);
```

## integrations-instantiate-template

Instantiate a template

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsInstantiateTemplate({
    slug: '',
    credentialBindings: [], // optional
    name: '' // optional
});

console.log(result);
```

## integrations-get-template-requirements

Template installation requirements

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetTemplateRequirements({
    slug: ''
});

console.log(result);
```

## integrations-list-workflows

List workflows

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListWorkflows();

console.log(result);
```

## integrations-create-workflow

Create a workflow

```javascript
import { Client, Integrations, IntegrationsCreateWorkflowBlobDefinitionVersion, IntegrationsCreateWorkflowExecutionMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateWorkflow({
    blobDefinitionVersion: IntegrationsCreateWorkflowBlobDefinitionVersion.V0draft,
    name: '',
    active: true, // optional
    blob: {}, // optional
    description: '', // optional
    executionMode: IntegrationsCreateWorkflowExecutionMode.AsyncOnly, // optional
    triggers: [] // optional
});

console.log(result);
```

## integrations-delete-workflow

Delete a workflow

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsDeleteWorkflow({
    id: ''
});

console.log(result);
```

## integrations-get-workflow

Show a workflow

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetWorkflow({
    id: ''
});

console.log(result);
```

## integrations-update-workflow

Replace a workflow

```javascript
import { Client, Integrations, IntegrationsUpdateWorkflowBlobDefinitionVersion, IntegrationsUpdateWorkflowExecutionMode } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsUpdateWorkflow({
    id: '',
    active: true,
    blobDefinitionVersion: IntegrationsUpdateWorkflowBlobDefinitionVersion.V0draft,
    executionMode: IntegrationsUpdateWorkflowExecutionMode.AsyncOnly,
    name: '',
    blob: {}, // optional
    description: '', // optional
    triggers: [] // optional
});

console.log(result);
```

## integrations-list-workflow-dead-letters

List dead-lettered firings for a workflow

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListWorkflowDeadLetters({
    workflowId: '',
    page: 1, // optional
    perPage: 1 // optional
});

console.log(result);
```

## integrations-list-runs

List runs for a workflow

```javascript
import { Client, Integrations, IntegrationsStatus, IntegrationsTriggerType, IntegrationsSort, IntegrationsDirection } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListRuns({
    workflowId: '',
    page: 1, // optional
    perPage: 1, // optional
    status: [IntegrationsStatus.Pending], // optional
    triggerType: IntegrationsTriggerType.Manual, // optional
    sort: IntegrationsSort.CreatedAt, // optional
    direction: IntegrationsDirection.Asc, // optional
    workflowIdQuery: '', // optional
    since: '', // optional
    until: '', // optional
    search: '' // optional
});

console.log(result);
```

## integrations-create-run

Start a workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateRun({
    workflowId: '',
    mode: '', // optional
    triggerHandle: '', // optional
    triggerPayload: {} // optional
});

console.log(result);
```

## integrations-get-run

Get a workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetRun({
    workflowId: '',
    runId: ''
});

console.log(result);
```

## integrations-cancel-run

Cancel a running workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCancelRun({
    workflowId: '',
    runId: '',
    reason: '' // optional
});

console.log(result);
```

## integrations-get-run-details

Get execution details for a workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetRunDetails({
    workflowId: '',
    runId: ''
});

console.log(result);
```

## integrations-get-run-history

Get execution history for a workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetRunHistory({
    workflowId: '',
    runId: '',
    pageToken: '', // optional
    pageSize: 1 // optional
});

console.log(result);
```

## integrations-resume-run

Resume a failed workflow run from its failed step

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsResumeRun({
    workflowId: '',
    runId: '',
    reason: '' // optional
});

console.log(result);
```

## integrations-retry-run

Re-run a previous workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsRetryRun({
    workflowId: '',
    runId: ''
});

console.log(result);
```

## integrations-get-run-stack-trace

Get the current call stack of a running workflow

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsGetRunStackTrace({
    workflowId: '',
    runId: ''
});

console.log(result);
```

## integrations-list-run-steps

Get the per-node steps of a workflow run

```javascript
import { Client, Integrations, IntegrationsListRunStepsIncludePayloads } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListRunSteps({
    workflowId: '',
    runId: '',
    includePayloads: IntegrationsListRunStepsIncludePayloads.True // optional
});

console.log(result);
```

## integrations-terminate-run

Terminate a running workflow run

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsTerminateRun({
    workflowId: '',
    runId: '',
    reason: '' // optional
});

console.log(result);
```

## integrations-list-triggers

List triggers for a workflow

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsListTriggers({
    workflowId: '',
    nextFireCount: 1 // optional
});

console.log(result);
```

## integrations-create-trigger

Create a trigger

```javascript
import { Client, Integrations, IntegrationsCreateTriggerType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsCreateTrigger({
    workflowId: '',
    handle: '',
    type: IntegrationsCreateTriggerType.Manual,
    active: true, // optional
    config: {}, // optional
    name: '' // optional
});

console.log(result);
```

## integrations-rotate-trigger-secret

Rotate the ingest secret of a public webhook trigger

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsRotateTriggerSecret({
    workflowId: '',
    triggerHandle: ''
});

console.log(result);
```

## integrations-delete-trigger

Delete a trigger

```javascript
import { Client, Integrations } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsDeleteTrigger({
    workflowId: '',
    triggerId: ''
});

console.log(result);
```

## integrations-update-trigger

Update a trigger

```javascript
import { Client, Integrations, IntegrationsUpdateTriggerType } from "@revenexx/sdk";

const client = new Client()
    .setEndpoint('https://api.revenexx.com') // Your API Endpoint
    .setTenant('<TENANT_SLUG>') // Your tenant slug
    .setApiKeyAuth('<API_KEY>') // A gateway-managed scoped API key (rvxk_…).
;

const integrations = new Integrations(client);

const result = await integrations.integrationsUpdateTrigger({
    workflowId: '',
    triggerId: '',
    active: true,
    type: IntegrationsUpdateTriggerType.Manual,
    config: {}, // optional
    name: '' // optional
});

console.log(result);
```
