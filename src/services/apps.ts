import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AppsCreateRuntime } from '../enums/apps-create-runtime';
import { AppsCreateScopes } from '../enums/apps-create-scopes';
import { AppsCreateVcsTriggerMode } from '../enums/apps-create-vcs-trigger-mode';
import { AppsListTemplatesRuntimes } from '../enums/apps-list-templates-runtimes';
import { AppsListTemplatesUseCases } from '../enums/apps-list-templates-use-cases';
import { AppsRange } from '../enums/apps-range';
import { AppsUpdateRuntime } from '../enums/apps-update-runtime';
import { AppsUpdateScopes } from '../enums/apps-update-scopes';
import { AppsUpdateVcsTriggerMode } from '../enums/apps-update-vcs-trigger-mode';
import { AppsCreateDeploymentReleaseMode } from '../enums/apps-create-deployment-release-mode';
import { AppsCreateTemplateDeploymentType } from '../enums/apps-create-template-deployment-type';
import { AppsCreateVcsDeploymentType } from '../enums/apps-create-vcs-deployment-type';
import { AppsGetDeploymentDownloadType } from '../enums/apps-get-deployment-download-type';
import { AppsCreateExecutionMethod } from '../enums/apps-create-execution-method';

export class Apps {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List all Apps in the active project. Pass `search` to filter by name.
     *
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: name, enabled, runtime, deploymentId, schedule, scheduleNext, schedulePrevious, timeout, entrypoint, commands, installationId
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FunctionList>}
     */
    appsList(params?: { queries?: string[], search?: string, total?: boolean }): Promise<Models.FunctionList> {
        Client.onlyParams(arguments, ['queries', 'search', 'total']);
        const queries = params?.queries;
        const search = params?.search;
        const total = params?.total;


        const apiPath = '/v1/apps';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "queries", queries);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "total", total);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Create a new revenexx App. An App is the deployment surface for code that runs on the platform — backend jobs, APIs, integrations. The created App owns subsequent deployments and executions.
     * 
     * Phase 1 mirrors the underlying Functions runtime 1:1; future phases will add manifest validation, registry coupling and schema migrations.
     *
     * @param {string} params.functionId - Function ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Function name. Max length: 128 chars.
     * @param {AppsCreateRuntime} params.runtime - Execution runtime.
     * @param {string} params.commands - Build Commands.
     * @param {boolean} params.enabled - Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.
     * @param {string} params.entrypoint - Entrypoint File. This path is relative to the "providerRootDirectory".
     * @param {string[]} params.events - Events list. Maximum of 100 events are allowed.
     * @param {string[]} params.execute - An array of role strings with execution permissions. By default no user is granted with any execute permissions. Roles take the form `any`, `guests`, `users`, `user:<id>`, `team:<id>`, `member:<id>` or `label:<name>`, some of them with a `/<dimension>` suffix such as `users/verified` or `team:<id>/owner`. At most 100 entries. See “Role strings” in this document's introduction.
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, executions will exclude logs and errors, and will be slightly faster.
     * @param {string} params.providerBranch - Production branch for the repo linked to the function.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the function.
     * @param {string} params.providerRootDirectory - Path to function code in the linked repo.
     * @param {boolean} params.providerSilentMode - Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.
     * @param {string} params.schedule - Schedule CRON syntax.
     * @param {AppsCreateScopes[]} params.scopes - List of scopes allowed for API key auto-generated for every execution. Maximum of 100 scopes are allowed.
     * @param {string} params.specification - Runtime specification for the function and builds.
     * @param {number} params.timeout - Function maximum execution time in seconds.
     * @param {boolean} params.vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {AppsCreateVcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Function>}
     */
    appsCreate(params: { functionId: string, name: string, runtime: AppsCreateRuntime, commands?: string, enabled?: boolean, entrypoint?: string, events?: string[], execute?: string[], installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, schedule?: string, scopes?: AppsCreateScopes[], specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: AppsCreateVcsTriggerMode }): Promise<Models.Function> {
        Client.onlyParams(arguments, ['functionId', 'name', 'runtime', 'commands', 'enabled', 'entrypoint', 'events', 'execute', 'installationId', 'logging', 'providerBranch', 'providerRepositoryId', 'providerRootDirectory', 'providerSilentMode', 'schedule', 'scopes', 'specification', 'timeout', 'vcsPreviewsEnabled', 'vcsTriggerMode']);
        const functionId = params?.functionId;
        const name = params?.name;
        const runtime = params?.runtime;
        const commands = params?.commands;
        const enabled = params?.enabled;
        const entrypoint = params?.entrypoint;
        const events = params?.events;
        const execute = params?.execute;
        const installationId = params?.installationId;
        const logging = params?.logging;
        const providerBranch = params?.providerBranch;
        const providerRepositoryId = params?.providerRepositoryId;
        const providerRootDirectory = params?.providerRootDirectory;
        const providerSilentMode = params?.providerSilentMode;
        const schedule = params?.schedule;
        const scopes = params?.scopes;
        const specification = params?.specification;
        const timeout = params?.timeout;
        const vcsPreviewsEnabled = params?.vcsPreviewsEnabled;
        const vcsTriggerMode = params?.vcsTriggerMode;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof runtime === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runtime"');
        }

        const apiPath = '/v1/apps';
        const apiPayload: Payload = {};
        if (typeof commands !== 'undefined') {
            apiPayload['commands'] = commands;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof entrypoint !== 'undefined') {
            apiPayload['entrypoint'] = entrypoint;
        }
        if (typeof events !== 'undefined') {
            apiPayload['events'] = events;
        }
        if (typeof execute !== 'undefined') {
            apiPayload['execute'] = execute;
        }
        if (typeof functionId !== 'undefined') {
            apiPayload['functionId'] = functionId;
        }
        if (typeof installationId !== 'undefined') {
            apiPayload['installationId'] = installationId;
        }
        if (typeof logging !== 'undefined') {
            apiPayload['logging'] = logging;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof providerBranch !== 'undefined') {
            apiPayload['providerBranch'] = providerBranch;
        }
        if (typeof providerRepositoryId !== 'undefined') {
            apiPayload['providerRepositoryId'] = providerRepositoryId;
        }
        if (typeof providerRootDirectory !== 'undefined') {
            apiPayload['providerRootDirectory'] = providerRootDirectory;
        }
        if (typeof providerSilentMode !== 'undefined') {
            apiPayload['providerSilentMode'] = providerSilentMode;
        }
        if (typeof runtime !== 'undefined') {
            apiPayload['runtime'] = runtime;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        if (typeof scopes !== 'undefined') {
            apiPayload['scopes'] = scopes;
        }
        if (typeof specification !== 'undefined') {
            apiPayload['specification'] = specification;
        }
        if (typeof timeout !== 'undefined') {
            apiPayload['timeout'] = timeout;
        }
        if (typeof vcsPreviewsEnabled !== 'undefined') {
            apiPayload['vcsPreviewsEnabled'] = vcsPreviewsEnabled;
        }
        if (typeof vcsTriggerMode !== 'undefined') {
            apiPayload['vcsTriggerMode'] = vcsTriggerMode;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List apps published to the Marketplace. Proxies the App Registry on Console with `?published=true` filter.
     *
     * @param {string} params.search - Search by app name, title or vendor.
     * @param {number} params.perPage - Items per page.
     * @param {number} params.page - Page number.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsListMarketplace(params?: { search?: string, perPage?: number, page?: number }): Promise<{}> {
        Client.onlyParams(arguments, ['search', 'perPage', 'page']);
        const search = params?.search;
        const perPage = params?.perPage;
        const page = params?.page;


        const apiPath = '/v1/apps/marketplace';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "page", page);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Install a Marketplace app on the calling project's tenant. Body: { owner, name }.
     *
     * @param {string} params.name - App name.
     * @param {string} params.owner - Owner tenant slug of the app being installed.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsInstallFromMarketplace(params: { name: string, owner: string }): Promise<{}> {
        Client.onlyParams(arguments, ['name', 'owner']);
        const name = params?.name;
        const owner = params?.owner;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof owner === 'undefined') {
            throw new RevenexxException('Missing required parameter: "owner"');
        }

        const apiPath = '/v1/apps/marketplace/install';
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof owner !== 'undefined') {
            apiPayload['owner'] = owner;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Rebuild the source a release of this App was built from, so
     * its release gates run again and a new release round opens.
     * Picks the newest deployment whose manifest names this app and
     * version; `commit` narrows it to that commit.
     *
     * @param {string} params.name - App name as in its manifest.
     * @param {string} params.version - Version to rebuild.
     * @param {string} params.commit - Commit SHA the round recorded (7 to 64 hex characters). Optional.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsRebuildRelease(params: { name: string, version: string, commit?: string }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['name', 'version', 'commit']);
        const name = params?.name;
        const version = params?.version;
        const commit = params?.commit;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof version === 'undefined') {
            throw new RevenexxException('Missing required parameter: "version"');
        }

        const apiPath = '/v1/apps/releases/rebuild';
        const apiPayload: Payload = {};
        if (typeof commit !== 'undefined') {
            apiPayload['commit'] = commit;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get a list of all runtimes available for an App. Identical content to `functions.listRuntimes()`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.RuntimeList>}
     */
    appsListRuntimes(): Promise<Models.RuntimeList> {

        const apiPath = '/v1/apps/runtimes';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List the compute specifications (CPU + memory) available to Apps in this project.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SpecificationList>}
     */
    appsListSpecifications(): Promise<Models.SpecificationList> {

        const apiPath = '/v1/apps/specifications';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List the curated catalogue of App templates that can be used as starting points.
     *
     * @param {AppsListTemplatesRuntimes[]} params.runtimes - List of runtimes allowed for filtering function templates. Maximum of 100 runtimes are allowed.
     * @param {AppsListTemplatesUseCases[]} params.useCases - List of use cases allowed for filtering function templates. Maximum of 100 use cases are allowed.
     * @param {number} params.limit - Limit the number of templates returned in the response. Default limit is 25, and maximum limit is 5000.
     * @param {number} params.offset - Offset the list of returned templates. Maximum offset is 5000.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TemplateFunctionList>}
     */
    appsListTemplates(params?: { runtimes?: AppsListTemplatesRuntimes[], useCases?: AppsListTemplatesUseCases[], limit?: number, offset?: number, total?: boolean }): Promise<Models.TemplateFunctionList> {
        Client.onlyParams(arguments, ['runtimes', 'useCases', 'limit', 'offset', 'total']);
        const runtimes = params?.runtimes;
        const useCases = params?.useCases;
        const limit = params?.limit;
        const offset = params?.offset;
        const total = params?.total;


        const apiPath = '/v1/apps/templates';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "runtimes", runtimes);
        Client.appendQuery(uri, "useCases", useCases);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "total", total);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get a single App template by its ID.
     *
     * @param {string} params.templateId - Template ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TemplateFunction>}
     */
    appsGetTemplate(params: { templateId: string }): Promise<Models.TemplateFunction> {
        Client.onlyParams(arguments, ['templateId']);
        const templateId = params?.templateId;

        if (typeof templateId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "templateId"');
        }

        const apiPath = '/v1/apps/templates/{templateId}'.replace('{templateId}', encodeURIComponent(Client.simpleValue(templateId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get aggregated usage stats across all Apps in the project for the requested time range.
     *
     * @param {AppsRange} params.range - Date range.
     * @throws {RevenexxException}
     * @returns {Promise<Models.UsageFunctions>}
     */
    appsListUsage(params?: { range?: AppsRange }): Promise<Models.UsageFunctions> {
        Client.onlyParams(arguments, ['range']);
        const range = params?.range;


        const apiPath = '/v1/apps/usage';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "range", range);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete an App and all of its deployments. Cascades to the App Registry — Console removes the matching `RegisteredApp` row.
     *
     * @param {string} params.functionId - App ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsDelete(params: { functionId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get an App by its unique ID.
     *
     * @param {string} params.functionId - Function ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Function>}
     */
    appsGet(params: { functionId: string }): Promise<Models.Function> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Update an App. Use this endpoint to rename, change runtime, schedule, environment variables and other configuration.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.name - Function name. Max length: 128 chars.
     * @param {string} params.commands - Build Commands.
     * @param {boolean} params.enabled - Is function enabled? When set to 'disabled', users cannot access the function but Server SDKs with and API key can still access the function. No data is lost when this is toggled.
     * @param {string} params.entrypoint - Entrypoint File. This path is relative to the "providerRootDirectory".
     * @param {string[]} params.events - Events list. Maximum of 100 events are allowed.
     * @param {string[]} params.execute - An array of role strings with execution permissions. By default no user is granted with any execute permissions. Roles take the form `any`, `guests`, `users`, `user:<id>`, `team:<id>`, `member:<id>` or `label:<name>`, some of them with a `/<dimension>` suffix such as `users/verified` or `team:<id>/owner`. At most 100 entries. See “Role strings” in this document's introduction.
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, executions will exclude logs and errors, and will be slightly faster.
     * @param {string} params.providerBranch - Production branch for the repo linked to the function
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the function
     * @param {string} params.providerRootDirectory - Path to function code in the linked repo.
     * @param {boolean} params.providerSilentMode - Is the VCS (Version Control System) connection in silent mode for the repo linked to the function? In silent mode, comments will not be made on commits and pull requests.
     * @param {AppsUpdateRuntime} params.runtime - Execution runtime.
     * @param {string} params.schedule - Schedule CRON syntax.
     * @param {AppsUpdateScopes[]} params.scopes - List of scopes allowed for API Key auto-generated for every execution. Maximum of 100 scopes are allowed.
     * @param {string} params.specification - Runtime specification for the function and builds.
     * @param {number} params.timeout - Maximum execution time in seconds.
     * @param {boolean} params.vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {AppsUpdateVcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Function>}
     */
    appsUpdate(params: { functionId: string, name: string, commands?: string, enabled?: boolean, entrypoint?: string, events?: string[], execute?: string[], installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, runtime?: AppsUpdateRuntime, schedule?: string, scopes?: AppsUpdateScopes[], specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: AppsUpdateVcsTriggerMode }): Promise<Models.Function> {
        Client.onlyParams(arguments, ['functionId', 'name', 'commands', 'enabled', 'entrypoint', 'events', 'execute', 'installationId', 'logging', 'providerBranch', 'providerRepositoryId', 'providerRootDirectory', 'providerSilentMode', 'runtime', 'schedule', 'scopes', 'specification', 'timeout', 'vcsPreviewsEnabled', 'vcsTriggerMode']);
        const functionId = params?.functionId;
        const name = params?.name;
        const commands = params?.commands;
        const enabled = params?.enabled;
        const entrypoint = params?.entrypoint;
        const events = params?.events;
        const execute = params?.execute;
        const installationId = params?.installationId;
        const logging = params?.logging;
        const providerBranch = params?.providerBranch;
        const providerRepositoryId = params?.providerRepositoryId;
        const providerRootDirectory = params?.providerRootDirectory;
        const providerSilentMode = params?.providerSilentMode;
        const runtime = params?.runtime;
        const schedule = params?.schedule;
        const scopes = params?.scopes;
        const specification = params?.specification;
        const timeout = params?.timeout;
        const vcsPreviewsEnabled = params?.vcsPreviewsEnabled;
        const vcsTriggerMode = params?.vcsTriggerMode;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/apps/{functionId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof commands !== 'undefined') {
            apiPayload['commands'] = commands;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof entrypoint !== 'undefined') {
            apiPayload['entrypoint'] = entrypoint;
        }
        if (typeof events !== 'undefined') {
            apiPayload['events'] = events;
        }
        if (typeof execute !== 'undefined') {
            apiPayload['execute'] = execute;
        }
        if (typeof installationId !== 'undefined') {
            apiPayload['installationId'] = installationId;
        }
        if (typeof logging !== 'undefined') {
            apiPayload['logging'] = logging;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof providerBranch !== 'undefined') {
            apiPayload['providerBranch'] = providerBranch;
        }
        if (typeof providerRepositoryId !== 'undefined') {
            apiPayload['providerRepositoryId'] = providerRepositoryId;
        }
        if (typeof providerRootDirectory !== 'undefined') {
            apiPayload['providerRootDirectory'] = providerRootDirectory;
        }
        if (typeof providerSilentMode !== 'undefined') {
            apiPayload['providerSilentMode'] = providerSilentMode;
        }
        if (typeof runtime !== 'undefined') {
            apiPayload['runtime'] = runtime;
        }
        if (typeof schedule !== 'undefined') {
            apiPayload['schedule'] = schedule;
        }
        if (typeof scopes !== 'undefined') {
            apiPayload['scopes'] = scopes;
        }
        if (typeof specification !== 'undefined') {
            apiPayload['specification'] = specification;
        }
        if (typeof timeout !== 'undefined') {
            apiPayload['timeout'] = timeout;
        }
        if (typeof vcsPreviewsEnabled !== 'undefined') {
            apiPayload['vcsPreviewsEnabled'] = vcsPreviewsEnabled;
        }
        if (typeof vcsTriggerMode !== 'undefined') {
            apiPayload['vcsTriggerMode'] = vcsTriggerMode;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Set the active deployment for an App. The chosen deployment must already be `ready`.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Function>}
     */
    appsUpdateDeployment(params: { functionId: string, deploymentId: string }): Promise<Models.Function> {
        Client.onlyParams(arguments, ['functionId', 'deploymentId']);
        const functionId = params?.functionId;
        const deploymentId = params?.deploymentId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployment'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof deploymentId !== 'undefined') {
            apiPayload['deploymentId'] = deploymentId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List the deployment history of an App.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: buildSize, sourceSize, totalSize, buildDuration, status, activate, type
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeploymentList>}
     */
    appsListDeployments(params: { functionId: string, queries?: string[], search?: string, total?: boolean }): Promise<Models.DeploymentList> {
        Client.onlyParams(arguments, ['functionId', 'queries', 'search', 'total']);
        const functionId = params?.functionId;
        const queries = params?.queries;
        const search = params?.search;
        const total = params?.total;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "queries", queries);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "total", total);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Upload a new code deployment for an App. Accepts a `.tar.gz`
     * archive containing the App source. Phase 2 will extract the
     * manifest from this archive and validate it against the App
     * Registry before kicking off the build.
     *
     * @param {string} params.functionId - Function ID.
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @param {File} params.code - Your source directory packaged as a gzipped tar archive (`.tar.gz`), sent as the file part of the multipart request.
     * @param {string} params.commands - Build Commands.
     * @param {string} params.entrypoint - Entrypoint File.
     * @param {AppsCreateDeploymentReleaseMode} params.releaseMode - Release mode: `deploy` releases the version once its round is approved; `preview` makes it a candidate the vendor accepts after seeing it run. Only meaningful for App and Theme deployments.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsCreateDeployment(params: { functionId: string, activate: boolean, code: File, commands?: string, entrypoint?: string, releaseMode?: AppsCreateDeploymentReleaseMode, onProgress?: (progress: UploadProgress) => void }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['functionId', 'activate', 'code', 'commands', 'entrypoint', 'releaseMode', 'onProgress']);
        const onProgress = params?.onProgress as (progress: UploadProgress) => void;
        const functionId = params?.functionId;
        const activate = params?.activate;
        const code = params?.code;
        const commands = params?.commands;
        const entrypoint = params?.entrypoint;
        const releaseMode = params?.releaseMode;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof activate === 'undefined') {
            throw new RevenexxException('Missing required parameter: "activate"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof commands !== 'undefined') {
            apiPayload['commands'] = commands;
        }
        if (typeof entrypoint !== 'undefined') {
            apiPayload['entrypoint'] = entrypoint;
        }
        if (typeof releaseMode !== 'undefined') {
            apiPayload['releaseMode'] = releaseMode;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "multipart/form-data",
            "accept": "application/json",
        }

        return this.client.chunkedUpload(
            'post',
            uri,
            apiHeaders,
            apiPayload,
            onProgress
        );
    }

    /**
     * Re-deploy an existing build under a new deployment ID. Useful for promoting a known-good preview build to production without rebuilding.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @param {string} params.buildId - Build unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsCreateDuplicateDeployment(params: { functionId: string, deploymentId: string, buildId?: string }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['functionId', 'deploymentId', 'buildId']);
        const functionId = params?.functionId;
        const deploymentId = params?.deploymentId;
        const buildId = params?.buildId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/duplicate'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof buildId !== 'undefined') {
            apiPayload['buildId'] = buildId;
        }
        if (typeof deploymentId !== 'undefined') {
            apiPayload['deploymentId'] = deploymentId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Create a new App deployment from a template in the App Templates catalogue.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.owner - The name of the owner of the template.
     * @param {string} params.reference - Reference value, can be a commit hash, branch name, or release tag
     * @param {string} params.repository - Repository name of the template.
     * @param {string} params.rootDirectory - Path to function code in the template repo.
     * @param {AppsCreateTemplateDeploymentType} params.type - Type for the reference provided. Can be commit, branch, or tag
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsCreateTemplateDeployment(params: { functionId: string, owner: string, reference: string, repository: string, rootDirectory: string, type: AppsCreateTemplateDeploymentType, activate?: boolean }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['functionId', 'owner', 'reference', 'repository', 'rootDirectory', 'type', 'activate']);
        const functionId = params?.functionId;
        const owner = params?.owner;
        const reference = params?.reference;
        const repository = params?.repository;
        const rootDirectory = params?.rootDirectory;
        const type = params?.type;
        const activate = params?.activate;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof owner === 'undefined') {
            throw new RevenexxException('Missing required parameter: "owner"');
        }
        if (typeof reference === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reference"');
        }
        if (typeof repository === 'undefined') {
            throw new RevenexxException('Missing required parameter: "repository"');
        }
        if (typeof rootDirectory === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rootDirectory"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/template'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof owner !== 'undefined') {
            apiPayload['owner'] = owner;
        }
        if (typeof reference !== 'undefined') {
            apiPayload['reference'] = reference;
        }
        if (typeof repository !== 'undefined') {
            apiPayload['repository'] = repository;
        }
        if (typeof rootDirectory !== 'undefined') {
            apiPayload['rootDirectory'] = rootDirectory;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Trigger a new deployment from the App's connected Git repository.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.reference - VCS reference to create deployment from. Depending on type this can be: branch name, commit hash
     * @param {AppsCreateVcsDeploymentType} params.type - Type of reference passed. Allowed values are: branch, commit
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsCreateVcsDeployment(params: { functionId: string, reference: string, type: AppsCreateVcsDeploymentType, activate?: boolean }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['functionId', 'reference', 'type', 'activate']);
        const functionId = params?.functionId;
        const reference = params?.reference;
        const type = params?.type;
        const activate = params?.activate;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof reference === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reference"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/vcs'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof reference !== 'undefined') {
            apiPayload['reference'] = reference;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete a deployment. The active deployment cannot be deleted while it is active — switch first via the deployment-update endpoint.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsDeleteDeployment(params: { functionId: string, deploymentId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId', 'deploymentId']);
        const functionId = params?.functionId;
        const deploymentId = params?.deploymentId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/{deploymentId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get a deployment by its unique ID.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsGetDeployment(params: { functionId: string, deploymentId: string }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['functionId', 'deploymentId']);
        const functionId = params?.functionId;
        const deploymentId = params?.deploymentId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/{deploymentId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get a redirect URL to download the source archive of an App deployment. Useful for re-running a build locally or auditing what was deployed.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @param {AppsGetDeploymentDownloadType} params.type - Deployment file to download. Can be: "source", "output".
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     */
    appsGetDeploymentDownload(params: { functionId: string, deploymentId: string, type?: AppsGetDeploymentDownloadType }): Promise<ArrayBuffer> {
        Client.onlyParams(arguments, ['functionId', 'deploymentId', 'type']);
        const functionId = params?.functionId;
        const deploymentId = params?.deploymentId;
        const type = params?.type;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/{deploymentId}/download'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "type", type);

        const apiHeaders: { [header: string]: string } = {
            "accept": "*/*",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload,
            'arrayBuffer'
        );
    }

    /**
     * Cancel an in-progress deployment build. Used by the Cockpit "Cancel build" affordance.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    appsUpdateDeploymentStatus(params: { functionId: string, deploymentId: string }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['functionId', 'deploymentId']);
        const functionId = params?.functionId;
        const deploymentId = params?.deploymentId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/apps/{functionId}/deployments/{deploymentId}/status'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List the execution history of an App.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: trigger, status, responseStatusCode, duration, requestMethod, requestPath, deploymentId
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExecutionList>}
     */
    appsListExecutions(params: { functionId: string, queries?: string[], total?: boolean }): Promise<Models.ExecutionList> {
        Client.onlyParams(arguments, ['functionId', 'queries', 'total']);
        const functionId = params?.functionId;
        const queries = params?.queries;
        const total = params?.total;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/executions'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "queries", queries);
        Client.appendQuery(uri, "total", total);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Trigger an App execution. Use the optional `body`, `path`, `method` and `headers` parameters to invoke the App as if from an HTTP request.
     *
     * @param {string} params.functionId - Function ID.
     * @param {boolean} params.async - Execute code in the background. Default value is false.
     * @param {string} params.body - HTTP body of execution. Default value is empty string.
     * @param {object} params.headers - HTTP headers of execution. Defaults to empty.
     * @param {AppsCreateExecutionMethod} params.method - HTTP method of execution. Default value is POST.
     * @param {string} params.xpath - HTTP path of execution. Path can include query params. Default value is /
     * @param {string} params.scheduledAt - Scheduled execution time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future with precision in minutes.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Execution>}
     */
    appsCreateExecution(params: { functionId: string, async?: boolean, body?: string, headers?: object, method?: AppsCreateExecutionMethod, xpath?: string, scheduledAt?: string }): Promise<Models.Execution> {
        Client.onlyParams(arguments, ['functionId', 'async', 'body', 'headers', 'method', 'xpath', 'scheduledAt']);
        const functionId = params?.functionId;
        const async = params?.async;
        const body = params?.body;
        const headers = params?.headers;
        const method = params?.method;
        const xpath = params?.xpath;
        const scheduledAt = params?.scheduledAt;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/executions'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof async !== 'undefined') {
            apiPayload['async'] = async;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof headers !== 'undefined') {
            apiPayload['headers'] = headers;
        }
        if (typeof method !== 'undefined') {
            apiPayload['method'] = method;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete an App execution by its unique ID.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.executionId - Execution ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsDeleteExecution(params: { functionId: string, executionId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId', 'executionId']);
        const functionId = params?.functionId;
        const executionId = params?.executionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof executionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "executionId"');
        }

        const apiPath = '/v1/apps/{functionId}/executions/{executionId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{executionId}', encodeURIComponent(Client.simpleValue(executionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get an App execution by its unique ID.
     *
     * @param {string} params.functionId - Function ID.
     * @param {string} params.executionId - Execution ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Execution>}
     */
    appsGetExecution(params: { functionId: string, executionId: string }): Promise<Models.Execution> {
        Client.onlyParams(arguments, ['functionId', 'executionId']);
        const functionId = params?.functionId;
        const executionId = params?.executionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof executionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "executionId"');
        }

        const apiPath = '/v1/apps/{functionId}/executions/{executionId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{executionId}', encodeURIComponent(Client.simpleValue(executionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Read-through view of the App's App Registry row — app type + Marketplace publish flag. Used by Cockpit to render the Publish/Unpublish button correctly on cold load.
     *
     * @param {string} params.functionId - App ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsGetMarketplaceStatus(params: { functionId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/marketplace-status'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Remove this App from the Marketplace listing. Existing tenant installations are unaffected. Idempotent.
     *
     * @param {string} params.functionId - App ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsUnpublish(params: { functionId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/publish'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Publish this App to the Marketplace. The App must have at
     * least one `ready` deployment with a registered manifest,
     * and its manifest field `type` must not be `private`.
     * Idempotent.
     *
     * @param {string} params.functionId - App ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsPublish(params: { functionId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/publish'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List the release rounds of this App as the App Registry holds
     * them: version, round number, state (submitted, candidate,
     * approved, rejected), release mode, gate results, decision
     * deadline and rejection reason.
     *
     * @param {string} params.functionId - App ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsListReleases(params: { functionId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/releases'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Accept a preview candidate of this App after seeing it run.
     * Without `version` the version of the latest registered
     * deployment is accepted; without `rc` its newest candidate
     * round. Only the App's vendor can accept, and only a candidate
     * in preview mode.
     *
     * @param {string} params.functionId - App ID.
     * @param {number} params.rc - Release round to accept. Defaults to the newest candidate round of the version.
     * @param {string} params.version - Version to accept. Defaults to the version of the latest registered deployment.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsAcceptRelease(params: { functionId: string, rc?: number, version?: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId', 'rc', 'version']);
        const functionId = params?.functionId;
        const rc = params?.rc;
        const version = params?.version;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/releases/accept'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof rc !== 'undefined') {
            apiPayload['rc'] = rc;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get usage stats for a single App over the requested time range.
     *
     * @param {string} params.functionId - Function ID.
     * @param {AppsRange} params.range - Date range.
     * @throws {RevenexxException}
     * @returns {Promise<Models.UsageFunction>}
     */
    appsGetUsage(params: { functionId: string, range?: AppsRange }): Promise<Models.UsageFunction> {
        Client.onlyParams(arguments, ['functionId', 'range']);
        const functionId = params?.functionId;
        const range = params?.range;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/usage'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "range", range);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List all environment variables defined for the App.
     *
     * @param {string} params.functionId - Function unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VariableList>}
     */
    appsListVariables(params: { functionId: string }): Promise<Models.VariableList> {
        Client.onlyParams(arguments, ['functionId']);
        const functionId = params?.functionId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }

        const apiPath = '/v1/apps/{functionId}/variables'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Create a new App environment variable. These are passed into the App at runtime as `process.env.*`.
     *
     * @param {string} params.functionId - Function unique ID.
     * @param {string} params.key - Variable key. Max length: 255 chars.
     * @param {string} params.value - Variable value. Max length: 8192 chars.
     * @param {boolean} params.secret - Secret variables can be updated or deleted, but only functions can read them during build and runtime.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     */
    appsCreateVariable(params: { functionId: string, key: string, value: string, secret?: boolean }): Promise<Models.Variable> {
        Client.onlyParams(arguments, ['functionId', 'key', 'value', 'secret']);
        const functionId = params?.functionId;
        const key = params?.key;
        const value = params?.value;
        const secret = params?.secret;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof value === 'undefined') {
            throw new RevenexxException('Missing required parameter: "value"');
        }

        const apiPath = '/v1/apps/{functionId}/variables'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId)));
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
        }
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete an App environment variable.
     *
     * @param {string} params.functionId - Function unique ID.
     * @param {string} params.variableId - Variable unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsDeleteVariable(params: { functionId: string, variableId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['functionId', 'variableId']);
        const functionId = params?.functionId;
        const variableId = params?.variableId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof variableId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "variableId"');
        }

        const apiPath = '/v1/apps/{functionId}/variables/{variableId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{variableId}', encodeURIComponent(Client.simpleValue(variableId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get an App variable by its unique ID.
     *
     * @param {string} params.functionId - Function unique ID.
     * @param {string} params.variableId - Variable unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     */
    appsGetVariable(params: { functionId: string, variableId: string }): Promise<Models.Variable> {
        Client.onlyParams(arguments, ['functionId', 'variableId']);
        const functionId = params?.functionId;
        const variableId = params?.variableId;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof variableId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "variableId"');
        }

        const apiPath = '/v1/apps/{functionId}/variables/{variableId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{variableId}', encodeURIComponent(Client.simpleValue(variableId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Update an App environment variable.
     *
     * @param {string} params.functionId - Function unique ID.
     * @param {string} params.variableId - Variable unique ID.
     * @param {string} params.key - Variable key. Max length: 255 chars.
     * @param {boolean} params.secret - Secret variables can be updated or deleted, but only functions can read them during build and runtime.
     * @param {string} params.value - Variable value. Max length: 8192 chars.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     */
    appsUpdateVariable(params: { functionId: string, variableId: string, key: string, secret?: boolean, value?: string }): Promise<Models.Variable> {
        Client.onlyParams(arguments, ['functionId', 'variableId', 'key', 'secret', 'value']);
        const functionId = params?.functionId;
        const variableId = params?.variableId;
        const key = params?.key;
        const secret = params?.secret;
        const value = params?.value;

        if (typeof functionId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "functionId"');
        }
        if (typeof variableId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "variableId"');
        }
        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/apps/{functionId}/variables/{variableId}'.replace('{functionId}', encodeURIComponent(Client.simpleValue(functionId))).replace('{variableId}', encodeURIComponent(Client.simpleValue(variableId)));
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
        }
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Unpublish this Theme from the Marketplace. Existing tenant
     * installations are unaffected; only future Marketplace
     * discovery is gated. Idempotent.
     *
     * @param {string} params.siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsUnpublishTheme(params: { siteId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['siteId']);
        const siteId = params?.siteId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/publish'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Publish this Theme to the Marketplace. The Site must have at
     * least one `ready` deployment with a registered theme manifest
     * (theme.json) declaring `kind: theme`, and its manifest field
     * `type` must not be `private`. Idempotent.
     *
     * @param {string} params.siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsPublishTheme(params: { siteId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['siteId']);
        const siteId = params?.siteId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/publish'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List the release rounds of this Theme as the App Registry holds
     * them: version, round number, state (submitted, candidate,
     * approved, rejected), release mode, gate results, decision
     * deadline and rejection reason.
     *
     * @param {string} params.siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsListThemeReleases(params: { siteId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['siteId']);
        const siteId = params?.siteId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/releases'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Accept a preview candidate of this Theme after seeing it run.
     * Without `version` the version of the latest registered
     * deployment is accepted; without `rc` its newest candidate
     * round. Only the Theme's vendor can accept, and only a candidate
     * in preview mode.
     *
     * @param {string} params.siteId - Site ID.
     * @param {number} params.rc - Release round to accept. Defaults to the newest candidate round of the version.
     * @param {string} params.version - Version to accept. Defaults to the version of the latest registered deployment.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    appsAcceptThemeRelease(params: { siteId: string, rc?: number, version?: string }): Promise<{}> {
        Client.onlyParams(arguments, ['siteId', 'rc', 'version']);
        const siteId = params?.siteId;
        const rc = params?.rc;
        const version = params?.version;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/releases/accept'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
        const apiPayload: Payload = {};
        if (typeof rc !== 'undefined') {
            apiPayload['rc'] = rc;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
