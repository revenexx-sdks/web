import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { BuildRuntime } from '../enums/build-runtime';
import { Framework } from '../enums/framework';
import { Adapter } from '../enums/adapter';
import { VcsTriggerMode } from '../enums/vcs-trigger-mode';
import { ReleaseMode } from '../enums/release-mode';
import { CubesCreateVcsDeploymentType } from '../enums/cubes-create-vcs-deployment-type';
import { AppsGetDeploymentDownloadType } from '../enums/apps-get-deployment-download-type';

export class Sites {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get a list of all the project's sites. You can use the query params to filter your results.
     *
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: name, enabled, framework, deploymentId, buildCommand, installCommand, outputDirectory, installationId
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SiteList>}
     */
    sitesList(params?: { queries?: string[], search?: string, total?: boolean }): Promise<Models.SiteList>;
    /**
     * Get a list of all the project's sites. You can use the query params to filter your results.
     *
     * @param {string[]} queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: name, enabled, framework, deploymentId, buildCommand, installCommand, outputDirectory, installationId
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SiteList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesList(queries?: string[], search?: string, total?: boolean): Promise<Models.SiteList>;
    sitesList(
        paramsOrFirst?: { queries?: string[], search?: string, total?: boolean } | string[],
        ...rest: [(string)?, (boolean)?]    
    ): Promise<Models.SiteList> {
        let params: { queries?: string[], search?: string, total?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { queries?: string[], search?: string, total?: boolean };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean            
            };
        }
        
        const queries = params.queries;
        const search = params.search;
        const total = params.total;


        const apiPath = '/v1/sites';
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
     * Create a new site.
     *
     * @param {BuildRuntime} params.buildRuntime - Runtime to use during build step.
     * @param {Framework} params.framework - Sites framework.
     * @param {string} params.name - Site name. Max length: 128 chars.
     * @param {string} params.siteId - Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {Adapter} params.adapter - Framework adapter defining rendering strategy. Allowed values are: static, ssr
     * @param {string} params.buildCommand - Build Command.
     * @param {boolean} params.enabled - Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.
     * @param {string} params.fallbackFile - Fallback file for single page application sites.
     * @param {string} params.installCommand - Install Command.
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.
     * @param {string} params.outputDirectory - Output Directory for site.
     * @param {string} params.providerBranch - Production branch for the repo linked to the site.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the site.
     * @param {string} params.providerRootDirectory - Path to site code in the linked repo.
     * @param {boolean} params.providerSilentMode - Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.
     * @param {string} params.specification - Framework specification for the site and builds.
     * @param {number} params.timeout - Maximum request time in seconds.
     * @param {boolean} params.vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     */
    sitesCreate(params: { buildRuntime: BuildRuntime, framework: Framework, name: string, siteId: string, adapter?: Adapter, buildCommand?: string, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode }): Promise<Models.Site>;
    /**
     * Create a new site.
     *
     * @param {BuildRuntime} buildRuntime - Runtime to use during build step.
     * @param {Framework} framework - Sites framework.
     * @param {string} name - Site name. Max length: 128 chars.
     * @param {string} siteId - Site ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {Adapter} adapter - Framework adapter defining rendering strategy. Allowed values are: static, ssr
     * @param {string} buildCommand - Build Command.
     * @param {boolean} enabled - Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.
     * @param {string} fallbackFile - Fallback file for single page application sites.
     * @param {string} installCommand - Install Command.
     * @param {string} installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} logging - When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.
     * @param {string} outputDirectory - Output Directory for site.
     * @param {string} providerBranch - Production branch for the repo linked to the site.
     * @param {string} providerRepositoryId - Repository ID of the repo linked to the site.
     * @param {string} providerRootDirectory - Path to site code in the linked repo.
     * @param {boolean} providerSilentMode - Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.
     * @param {string} specification - Framework specification for the site and builds.
     * @param {number} timeout - Maximum request time in seconds.
     * @param {boolean} vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesCreate(buildRuntime: BuildRuntime, framework: Framework, name: string, siteId: string, adapter?: Adapter, buildCommand?: string, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode): Promise<Models.Site>;
    sitesCreate(
        paramsOrFirst: { buildRuntime: BuildRuntime, framework: Framework, name: string, siteId: string, adapter?: Adapter, buildCommand?: string, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode } | BuildRuntime,
        ...rest: [(Framework)?, (string)?, (string)?, (Adapter)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (number)?, (boolean)?, (VcsTriggerMode)?]    
    ): Promise<Models.Site> {
        let params: { buildRuntime: BuildRuntime, framework: Framework, name: string, siteId: string, adapter?: Adapter, buildCommand?: string, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('buildRuntime' in paramsOrFirst || 'framework' in paramsOrFirst || 'name' in paramsOrFirst || 'siteId' in paramsOrFirst || 'adapter' in paramsOrFirst || 'buildCommand' in paramsOrFirst || 'enabled' in paramsOrFirst || 'fallbackFile' in paramsOrFirst || 'installCommand' in paramsOrFirst || 'installationId' in paramsOrFirst || 'logging' in paramsOrFirst || 'outputDirectory' in paramsOrFirst || 'providerBranch' in paramsOrFirst || 'providerRepositoryId' in paramsOrFirst || 'providerRootDirectory' in paramsOrFirst || 'providerSilentMode' in paramsOrFirst || 'specification' in paramsOrFirst || 'timeout' in paramsOrFirst || 'vcsPreviewsEnabled' in paramsOrFirst || 'vcsTriggerMode' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { buildRuntime: BuildRuntime, framework: Framework, name: string, siteId: string, adapter?: Adapter, buildCommand?: string, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        } else {
            params = {
                buildRuntime: paramsOrFirst as BuildRuntime,
                framework: rest[0] as Framework,
                name: rest[1] as string,
                siteId: rest[2] as string,
                adapter: rest[3] as Adapter,
                buildCommand: rest[4] as string,
                enabled: rest[5] as boolean,
                fallbackFile: rest[6] as string,
                installCommand: rest[7] as string,
                installationId: rest[8] as string,
                logging: rest[9] as boolean,
                outputDirectory: rest[10] as string,
                providerBranch: rest[11] as string,
                providerRepositoryId: rest[12] as string,
                providerRootDirectory: rest[13] as string,
                providerSilentMode: rest[14] as boolean,
                specification: rest[15] as string,
                timeout: rest[16] as number,
                vcsPreviewsEnabled: rest[17] as boolean,
                vcsTriggerMode: rest[18] as VcsTriggerMode            
            };
        }
        
        const buildRuntime = params.buildRuntime;
        const framework = params.framework;
        const name = params.name;
        const siteId = params.siteId;
        const adapter = params.adapter;
        const buildCommand = params.buildCommand;
        const enabled = params.enabled;
        const fallbackFile = params.fallbackFile;
        const installCommand = params.installCommand;
        const installationId = params.installationId;
        const logging = params.logging;
        const outputDirectory = params.outputDirectory;
        const providerBranch = params.providerBranch;
        const providerRepositoryId = params.providerRepositoryId;
        const providerRootDirectory = params.providerRootDirectory;
        const providerSilentMode = params.providerSilentMode;
        const specification = params.specification;
        const timeout = params.timeout;
        const vcsPreviewsEnabled = params.vcsPreviewsEnabled;
        const vcsTriggerMode = params.vcsTriggerMode;

        if (typeof buildRuntime === 'undefined') {
            throw new RevenexxException('Missing required parameter: "buildRuntime"');
        }
        if (typeof framework === 'undefined') {
            throw new RevenexxException('Missing required parameter: "framework"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites';
        const apiPayload: Payload = {};
        if (typeof adapter !== 'undefined') {
            apiPayload['adapter'] = adapter;
        }
        if (typeof buildCommand !== 'undefined') {
            apiPayload['buildCommand'] = buildCommand;
        }
        if (typeof buildRuntime !== 'undefined') {
            apiPayload['buildRuntime'] = buildRuntime;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof fallbackFile !== 'undefined') {
            apiPayload['fallbackFile'] = fallbackFile;
        }
        if (typeof framework !== 'undefined') {
            apiPayload['framework'] = framework;
        }
        if (typeof installCommand !== 'undefined') {
            apiPayload['installCommand'] = installCommand;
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
        if (typeof outputDirectory !== 'undefined') {
            apiPayload['outputDirectory'] = outputDirectory;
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
        if (typeof siteId !== 'undefined') {
            apiPayload['siteId'] = siteId;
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
     * Get a list of all frameworks that are currently available on the server instance.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.FrameworkList>}
     */
    sitesListFrameworks(): Promise<Models.FrameworkList> {

        const apiPath = '/v1/sites/frameworks';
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
     * List allowed site specifications for this instance.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SpecificationList>}
     */
    sitesListSpecifications(): Promise<Models.SpecificationList> {

        const apiPath = '/v1/sites/specifications';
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
     * Delete a site by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    sitesDelete(params: { siteId: string }): Promise<{}>;
    /**
     * Delete a site by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesDelete(siteId: string): Promise<{}>;
    sitesDelete(
        paramsOrFirst: { siteId: string } | string    
    ): Promise<{}> {
        let params: { siteId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string            
            };
        }
        
        const siteId = params.siteId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Get a site by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     */
    sitesGet(params: { siteId: string }): Promise<Models.Site>;
    /**
     * Get a site by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesGet(siteId: string): Promise<Models.Site>;
    sitesGet(
        paramsOrFirst: { siteId: string } | string    
    ): Promise<Models.Site> {
        let params: { siteId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string            
            };
        }
        
        const siteId = params.siteId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Update site by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @param {Framework} params.framework - Sites framework.
     * @param {string} params.name - Site name. Max length: 128 chars.
     * @param {Adapter} params.adapter - Framework adapter defining rendering strategy. Allowed values are: static, ssr
     * @param {string} params.buildCommand - Build Command.
     * @param {BuildRuntime} params.buildRuntime - Runtime to use during build step.
     * @param {boolean} params.enabled - Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.
     * @param {string} params.fallbackFile - Fallback file for single page application sites.
     * @param {string} params.installCommand - Install Command.
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.
     * @param {string} params.outputDirectory - Output Directory for site.
     * @param {string} params.providerBranch - Production branch for the repo linked to the site.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the site.
     * @param {string} params.providerRootDirectory - Path to site code in the linked repo.
     * @param {boolean} params.providerSilentMode - Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.
     * @param {string} params.specification - Framework specification for the site and builds.
     * @param {number} params.timeout - Maximum request time in seconds.
     * @param {boolean} params.vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     */
    sitesUpdate(params: { siteId: string, framework: Framework, name: string, adapter?: Adapter, buildCommand?: string, buildRuntime?: BuildRuntime, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode }): Promise<Models.Site>;
    /**
     * Update site by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @param {Framework} framework - Sites framework.
     * @param {string} name - Site name. Max length: 128 chars.
     * @param {Adapter} adapter - Framework adapter defining rendering strategy. Allowed values are: static, ssr
     * @param {string} buildCommand - Build Command.
     * @param {BuildRuntime} buildRuntime - Runtime to use during build step.
     * @param {boolean} enabled - Is site enabled? When set to 'disabled', users cannot access the site but Server SDKs with and API key can still access the site. No data is lost when this is toggled.
     * @param {string} fallbackFile - Fallback file for single page application sites.
     * @param {string} installCommand - Install Command.
     * @param {string} installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} logging - When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.
     * @param {string} outputDirectory - Output Directory for site.
     * @param {string} providerBranch - Production branch for the repo linked to the site.
     * @param {string} providerRepositoryId - Repository ID of the repo linked to the site.
     * @param {string} providerRootDirectory - Path to site code in the linked repo.
     * @param {boolean} providerSilentMode - Is the VCS (Version Control System) connection in silent mode for the repo linked to the site? In silent mode, comments will not be made on commits and pull requests.
     * @param {string} specification - Framework specification for the site and builds.
     * @param {number} timeout - Maximum request time in seconds.
     * @param {boolean} vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesUpdate(siteId: string, framework: Framework, name: string, adapter?: Adapter, buildCommand?: string, buildRuntime?: BuildRuntime, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode): Promise<Models.Site>;
    sitesUpdate(
        paramsOrFirst: { siteId: string, framework: Framework, name: string, adapter?: Adapter, buildCommand?: string, buildRuntime?: BuildRuntime, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode } | string,
        ...rest: [(Framework)?, (string)?, (Adapter)?, (string)?, (BuildRuntime)?, (boolean)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (number)?, (boolean)?, (VcsTriggerMode)?]    
    ): Promise<Models.Site> {
        let params: { siteId: string, framework: Framework, name: string, adapter?: Adapter, buildCommand?: string, buildRuntime?: BuildRuntime, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, framework: Framework, name: string, adapter?: Adapter, buildCommand?: string, buildRuntime?: BuildRuntime, enabled?: boolean, fallbackFile?: string, installCommand?: string, installationId?: string, logging?: boolean, outputDirectory?: string, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, specification?: string, timeout?: number, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                framework: rest[0] as Framework,
                name: rest[1] as string,
                adapter: rest[2] as Adapter,
                buildCommand: rest[3] as string,
                buildRuntime: rest[4] as BuildRuntime,
                enabled: rest[5] as boolean,
                fallbackFile: rest[6] as string,
                installCommand: rest[7] as string,
                installationId: rest[8] as string,
                logging: rest[9] as boolean,
                outputDirectory: rest[10] as string,
                providerBranch: rest[11] as string,
                providerRepositoryId: rest[12] as string,
                providerRootDirectory: rest[13] as string,
                providerSilentMode: rest[14] as boolean,
                specification: rest[15] as string,
                timeout: rest[16] as number,
                vcsPreviewsEnabled: rest[17] as boolean,
                vcsTriggerMode: rest[18] as VcsTriggerMode            
            };
        }
        
        const siteId = params.siteId;
        const framework = params.framework;
        const name = params.name;
        const adapter = params.adapter;
        const buildCommand = params.buildCommand;
        const buildRuntime = params.buildRuntime;
        const enabled = params.enabled;
        const fallbackFile = params.fallbackFile;
        const installCommand = params.installCommand;
        const installationId = params.installationId;
        const logging = params.logging;
        const outputDirectory = params.outputDirectory;
        const providerBranch = params.providerBranch;
        const providerRepositoryId = params.providerRepositoryId;
        const providerRootDirectory = params.providerRootDirectory;
        const providerSilentMode = params.providerSilentMode;
        const specification = params.specification;
        const timeout = params.timeout;
        const vcsPreviewsEnabled = params.vcsPreviewsEnabled;
        const vcsTriggerMode = params.vcsTriggerMode;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof framework === 'undefined') {
            throw new RevenexxException('Missing required parameter: "framework"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/sites/{siteId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
        const apiPayload: Payload = {};
        if (typeof adapter !== 'undefined') {
            apiPayload['adapter'] = adapter;
        }
        if (typeof buildCommand !== 'undefined') {
            apiPayload['buildCommand'] = buildCommand;
        }
        if (typeof buildRuntime !== 'undefined') {
            apiPayload['buildRuntime'] = buildRuntime;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof fallbackFile !== 'undefined') {
            apiPayload['fallbackFile'] = fallbackFile;
        }
        if (typeof framework !== 'undefined') {
            apiPayload['framework'] = framework;
        }
        if (typeof installCommand !== 'undefined') {
            apiPayload['installCommand'] = installCommand;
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
        if (typeof outputDirectory !== 'undefined') {
            apiPayload['outputDirectory'] = outputDirectory;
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
     * Update the site active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your site.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     */
    sitesUpdateSiteDeployment(params: { siteId: string, deploymentId: string }): Promise<Models.Site>;
    /**
     * Update the site active deployment. Use this endpoint to switch the code deployment that should be used when visitor opens your site.
     *
     * @param {string} siteId - Site ID.
     * @param {string} deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Site>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesUpdateSiteDeployment(siteId: string, deploymentId: string): Promise<Models.Site>;
    sitesUpdateSiteDeployment(
        paramsOrFirst: { siteId: string, deploymentId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Site> {
        let params: { siteId: string, deploymentId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, deploymentId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                deploymentId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const deploymentId = params.deploymentId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployment'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Get a list of all the site's code deployments. You can use the query params to filter your results.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: buildSize, sourceSize, totalSize, buildDuration, status, activate, type
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeploymentList>}
     */
    sitesListDeployments(params: { siteId: string, queries?: string[], search?: string, total?: boolean }): Promise<Models.DeploymentList>;
    /**
     * Get a list of all the site's code deployments. You can use the query params to filter your results.
     *
     * @param {string} siteId - Site ID.
     * @param {string[]} queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: buildSize, sourceSize, totalSize, buildDuration, status, activate, type
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeploymentList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesListDeployments(siteId: string, queries?: string[], search?: string, total?: boolean): Promise<Models.DeploymentList>;
    sitesListDeployments(
        paramsOrFirst: { siteId: string, queries?: string[], search?: string, total?: boolean } | string,
        ...rest: [(string[])?, (string)?, (boolean)?]    
    ): Promise<Models.DeploymentList> {
        let params: { siteId: string, queries?: string[], search?: string, total?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, queries?: string[], search?: string, total?: boolean };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean            
            };
        }
        
        const siteId = params.siteId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Create a new site code deployment. Use this endpoint to upload a new version of your site code. To activate your newly uploaded code, you'll need to update the site's deployment to use your new deployment ID.
     *
     * @param {string} params.siteId - Site ID.
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @param {File} params.code - Your source directory packaged as a gzipped tar archive (`.tar.gz`), sent as the file part of the multipart request.
     * @param {string} params.buildCommand - Build Commands.
     * @param {string} params.installCommand - Install Commands.
     * @param {string} params.outputDirectory - Output Directory.
     * @param {ReleaseMode} params.releaseMode - Release mode: `deploy` releases the version once its round is approved; `preview` makes it a candidate the vendor accepts after seeing it run. Only meaningful for App and Theme deployments.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    sitesCreateDeployment(params: { siteId: string, activate: boolean, code: File, buildCommand?: string, installCommand?: string, outputDirectory?: string, releaseMode?: ReleaseMode, onProgress?: (progress: UploadProgress) => void }): Promise<Models.Deployment>;
    /**
     * Create a new site code deployment. Use this endpoint to upload a new version of your site code. To activate your newly uploaded code, you'll need to update the site's deployment to use your new deployment ID.
     *
     * @param {string} siteId - Site ID.
     * @param {boolean} activate - Automatically activate the deployment when it is finished building.
     * @param {File} code - Your source directory packaged as a gzipped tar archive (`.tar.gz`), sent as the file part of the multipart request.
     * @param {string} buildCommand - Build Commands.
     * @param {string} installCommand - Install Commands.
     * @param {string} outputDirectory - Output Directory.
     * @param {ReleaseMode} releaseMode - Release mode: `deploy` releases the version once its round is approved; `preview` makes it a candidate the vendor accepts after seeing it run. Only meaningful for App and Theme deployments.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesCreateDeployment(siteId: string, activate: boolean, code: File, buildCommand?: string, installCommand?: string, outputDirectory?: string, releaseMode?: ReleaseMode, onProgress?: (progress: UploadProgress) => void): Promise<Models.Deployment>;
    sitesCreateDeployment(
        paramsOrFirst: { siteId: string, activate: boolean, code: File, buildCommand?: string, installCommand?: string, outputDirectory?: string, releaseMode?: ReleaseMode, onProgress?: (progress: UploadProgress) => void } | string,
        ...rest: [(boolean)?, (File)?, (string)?, (string)?, (string)?, (ReleaseMode)?,((progress: UploadProgress) => void)?]    
    ): Promise<Models.Deployment> {
        let params: { siteId: string, activate: boolean, code: File, buildCommand?: string, installCommand?: string, outputDirectory?: string, releaseMode?: ReleaseMode };
        let onProgress: ((progress: UploadProgress) => void);
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, activate: boolean, code: File, buildCommand?: string, installCommand?: string, outputDirectory?: string, releaseMode?: ReleaseMode };
            onProgress = (paramsOrFirst as { onProgress?: (progress: UploadProgress) => void } | undefined)?.onProgress as ((progress: UploadProgress) => void);
        } else {
            params = {
                siteId: paramsOrFirst as string,
                activate: rest[0] as boolean,
                code: rest[1] as File,
                buildCommand: rest[2] as string,
                installCommand: rest[3] as string,
                outputDirectory: rest[4] as string,
                releaseMode: rest[5] as ReleaseMode            
            };
            onProgress = rest[6] as ((progress: UploadProgress) => void);
        }
        
        const siteId = params.siteId;
        const activate = params.activate;
        const code = params.code;
        const buildCommand = params.buildCommand;
        const installCommand = params.installCommand;
        const outputDirectory = params.outputDirectory;
        const releaseMode = params.releaseMode;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof activate === 'undefined') {
            throw new RevenexxException('Missing required parameter: "activate"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof buildCommand !== 'undefined') {
            apiPayload['buildCommand'] = buildCommand;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof installCommand !== 'undefined') {
            apiPayload['installCommand'] = installCommand;
        }
        if (typeof outputDirectory !== 'undefined') {
            apiPayload['outputDirectory'] = outputDirectory;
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
     * Create a new build for an existing site deployment. This endpoint allows you to rebuild a deployment with the updated site configuration, including its commands and output directory if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    sitesCreateDuplicateDeployment(params: { siteId: string, deploymentId: string }): Promise<Models.Deployment>;
    /**
     * Create a new build for an existing site deployment. This endpoint allows you to rebuild a deployment with the updated site configuration, including its commands and output directory if they have been modified. The build process will be queued and executed asynchronously. The original deployment's code will be preserved and used for the new build.
     *
     * @param {string} siteId - Site ID.
     * @param {string} deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesCreateDuplicateDeployment(siteId: string, deploymentId: string): Promise<Models.Deployment>;
    sitesCreateDuplicateDeployment(
        paramsOrFirst: { siteId: string, deploymentId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Deployment> {
        let params: { siteId: string, deploymentId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, deploymentId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                deploymentId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const deploymentId = params.deploymentId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments/duplicate'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Create a deployment based on a template.
     * 
     * Unlike app templates, site templates have no listing on this API — that catalogue is the vendor's and is not reproduced here. Take `repository`, `owner`, `rootDirectory` and `reference` from wherever the template is published.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.owner - The name of the owner of the template.
     * @param {string} params.reference - Reference value, can be a commit hash, branch name, or release tag
     * @param {string} params.repository - Repository name of the template.
     * @param {string} params.rootDirectory - Path to site code in the template repo.
     * @param {CubesCreateVcsDeploymentType} params.type - Type for the reference provided. Can be commit, branch, or tag
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    sitesCreateTemplateDeployment(params: { siteId: string, owner: string, reference: string, repository: string, rootDirectory: string, type: CubesCreateVcsDeploymentType, activate?: boolean }): Promise<Models.Deployment>;
    /**
     * Create a deployment based on a template.
     * 
     * Unlike app templates, site templates have no listing on this API — that catalogue is the vendor's and is not reproduced here. Take `repository`, `owner`, `rootDirectory` and `reference` from wherever the template is published.
     *
     * @param {string} siteId - Site ID.
     * @param {string} owner - The name of the owner of the template.
     * @param {string} reference - Reference value, can be a commit hash, branch name, or release tag
     * @param {string} repository - Repository name of the template.
     * @param {string} rootDirectory - Path to site code in the template repo.
     * @param {CubesCreateVcsDeploymentType} type - Type for the reference provided. Can be commit, branch, or tag
     * @param {boolean} activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesCreateTemplateDeployment(siteId: string, owner: string, reference: string, repository: string, rootDirectory: string, type: CubesCreateVcsDeploymentType, activate?: boolean): Promise<Models.Deployment>;
    sitesCreateTemplateDeployment(
        paramsOrFirst: { siteId: string, owner: string, reference: string, repository: string, rootDirectory: string, type: CubesCreateVcsDeploymentType, activate?: boolean } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (CubesCreateVcsDeploymentType)?, (boolean)?]    
    ): Promise<Models.Deployment> {
        let params: { siteId: string, owner: string, reference: string, repository: string, rootDirectory: string, type: CubesCreateVcsDeploymentType, activate?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, owner: string, reference: string, repository: string, rootDirectory: string, type: CubesCreateVcsDeploymentType, activate?: boolean };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                owner: rest[0] as string,
                reference: rest[1] as string,
                repository: rest[2] as string,
                rootDirectory: rest[3] as string,
                type: rest[4] as CubesCreateVcsDeploymentType,
                activate: rest[5] as boolean            
            };
        }
        
        const siteId = params.siteId;
        const owner = params.owner;
        const reference = params.reference;
        const repository = params.repository;
        const rootDirectory = params.rootDirectory;
        const type = params.type;
        const activate = params.activate;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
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

        const apiPath = '/v1/sites/{siteId}/deployments/template'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Create a deployment when a site is connected to VCS.
     * 
     * This endpoint lets you create deployment from a branch, commit, or a tag.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.reference - VCS reference to create deployment from. Depending on type this can be: branch name, commit hash
     * @param {CubesCreateVcsDeploymentType} params.type - Type of reference passed. Allowed values are: branch, commit
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    sitesCreateVcsDeployment(params: { siteId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean }): Promise<Models.Deployment>;
    /**
     * Create a deployment when a site is connected to VCS.
     * 
     * This endpoint lets you create deployment from a branch, commit, or a tag.
     *
     * @param {string} siteId - Site ID.
     * @param {string} reference - VCS reference to create deployment from. Depending on type this can be: branch name, commit hash
     * @param {CubesCreateVcsDeploymentType} type - Type of reference passed. Allowed values are: branch, commit
     * @param {boolean} activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesCreateVcsDeployment(siteId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean): Promise<Models.Deployment>;
    sitesCreateVcsDeployment(
        paramsOrFirst: { siteId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean } | string,
        ...rest: [(string)?, (CubesCreateVcsDeploymentType)?, (boolean)?]    
    ): Promise<Models.Deployment> {
        let params: { siteId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                reference: rest[0] as string,
                type: rest[1] as CubesCreateVcsDeploymentType,
                activate: rest[2] as boolean            
            };
        }
        
        const siteId = params.siteId;
        const reference = params.reference;
        const type = params.type;
        const activate = params.activate;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof reference === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reference"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments/vcs'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Delete a site deployment by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    sitesDeleteDeployment(params: { siteId: string, deploymentId: string }): Promise<{}>;
    /**
     * Delete a site deployment by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @param {string} deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesDeleteDeployment(siteId: string, deploymentId: string): Promise<{}>;
    sitesDeleteDeployment(
        paramsOrFirst: { siteId: string, deploymentId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{}> {
        let params: { siteId: string, deploymentId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, deploymentId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                deploymentId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const deploymentId = params.deploymentId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments/{deploymentId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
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
     * Get a site deployment by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    sitesGetDeployment(params: { siteId: string, deploymentId: string }): Promise<Models.Deployment>;
    /**
     * Get a site deployment by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @param {string} deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesGetDeployment(siteId: string, deploymentId: string): Promise<Models.Deployment>;
    sitesGetDeployment(
        paramsOrFirst: { siteId: string, deploymentId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Deployment> {
        let params: { siteId: string, deploymentId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, deploymentId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                deploymentId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const deploymentId = params.deploymentId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments/{deploymentId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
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
     * Get a site deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @param {AppsGetDeploymentDownloadType} params.type - Deployment file to download. Can be: "source", "output".
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     */
    sitesGetDeploymentDownload(params: { siteId: string, deploymentId: string, type?: AppsGetDeploymentDownloadType }): Promise<ArrayBuffer>;
    /**
     * Get a site deployment content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.
     *
     * @param {string} siteId - Site ID.
     * @param {string} deploymentId - Deployment ID.
     * @param {AppsGetDeploymentDownloadType} type - Deployment file to download. Can be: "source", "output".
     * @throws {RevenexxException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesGetDeploymentDownload(siteId: string, deploymentId: string, type?: AppsGetDeploymentDownloadType): Promise<ArrayBuffer>;
    sitesGetDeploymentDownload(
        paramsOrFirst: { siteId: string, deploymentId: string, type?: AppsGetDeploymentDownloadType } | string,
        ...rest: [(string)?, (AppsGetDeploymentDownloadType)?]    
    ): Promise<ArrayBuffer> {
        let params: { siteId: string, deploymentId: string, type?: AppsGetDeploymentDownloadType };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, deploymentId: string, type?: AppsGetDeploymentDownloadType };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                deploymentId: rest[0] as string,
                type: rest[1] as AppsGetDeploymentDownloadType            
            };
        }
        
        const siteId = params.siteId;
        const deploymentId = params.deploymentId;
        const type = params.type;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments/{deploymentId}/download'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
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
     * Cancel an ongoing site deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    sitesUpdateDeploymentStatus(params: { siteId: string, deploymentId: string }): Promise<Models.Deployment>;
    /**
     * Cancel an ongoing site deployment build. If the build is already in progress, it will be stopped and marked as canceled. If the build hasn't started yet, it will be marked as canceled without executing. You cannot cancel builds that have already completed (status 'ready') or failed. The response includes the final build status and details.
     *
     * @param {string} siteId - Site ID.
     * @param {string} deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesUpdateDeploymentStatus(siteId: string, deploymentId: string): Promise<Models.Deployment>;
    sitesUpdateDeploymentStatus(
        paramsOrFirst: { siteId: string, deploymentId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Deployment> {
        let params: { siteId: string, deploymentId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, deploymentId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                deploymentId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const deploymentId = params.deploymentId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/sites/{siteId}/deployments/{deploymentId}/status'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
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
     * Get a list of all site logs. You can use the query params to filter your results.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: trigger, status, responseStatusCode, duration, requestMethod, requestPath, deploymentId
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExecutionList>}
     */
    sitesListLogs(params: { siteId: string, queries?: string[], total?: boolean }): Promise<Models.ExecutionList>;
    /**
     * Get a list of all site logs. You can use the query params to filter your results.
     *
     * @param {string} siteId - Site ID.
     * @param {string[]} queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: trigger, status, responseStatusCode, duration, requestMethod, requestPath, deploymentId
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExecutionList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesListLogs(siteId: string, queries?: string[], total?: boolean): Promise<Models.ExecutionList>;
    sitesListLogs(
        paramsOrFirst: { siteId: string, queries?: string[], total?: boolean } | string,
        ...rest: [(string[])?, (boolean)?]    
    ): Promise<Models.ExecutionList> {
        let params: { siteId: string, queries?: string[], total?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, queries?: string[], total?: boolean };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean            
            };
        }
        
        const siteId = params.siteId;
        const queries = params.queries;
        const total = params.total;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/logs'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Delete a site log by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.logId - Log ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    sitesDeleteLog(params: { siteId: string, logId: string }): Promise<{}>;
    /**
     * Delete a site log by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @param {string} logId - Log ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesDeleteLog(siteId: string, logId: string): Promise<{}>;
    sitesDeleteLog(
        paramsOrFirst: { siteId: string, logId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{}> {
        let params: { siteId: string, logId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, logId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                logId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const logId = params.logId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof logId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "logId"');
        }

        const apiPath = '/v1/sites/{siteId}/logs/{logId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{logId}', encodeURIComponent(Client.simpleValue(logId)));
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
     * Get a site request log by its unique ID.
     *
     * @param {string} params.siteId - Site ID.
     * @param {string} params.logId - Log ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Execution>}
     */
    sitesGetLog(params: { siteId: string, logId: string }): Promise<Models.Execution>;
    /**
     * Get a site request log by its unique ID.
     *
     * @param {string} siteId - Site ID.
     * @param {string} logId - Log ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Execution>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesGetLog(siteId: string, logId: string): Promise<Models.Execution>;
    sitesGetLog(
        paramsOrFirst: { siteId: string, logId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Execution> {
        let params: { siteId: string, logId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, logId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                logId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const logId = params.logId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof logId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "logId"');
        }

        const apiPath = '/v1/sites/{siteId}/logs/{logId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{logId}', encodeURIComponent(Client.simpleValue(logId)));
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
     * Get a list of all variables of a specific site.
     *
     * @param {string} params.siteId - Site unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VariableList>}
     */
    sitesListVariables(params: { siteId: string }): Promise<Models.VariableList>;
    /**
     * Get a list of all variables of a specific site.
     *
     * @param {string} siteId - Site unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VariableList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesListVariables(siteId: string): Promise<Models.VariableList>;
    sitesListVariables(
        paramsOrFirst: { siteId: string } | string    
    ): Promise<Models.VariableList> {
        let params: { siteId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string            
            };
        }
        
        const siteId = params.siteId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }

        const apiPath = '/v1/sites/{siteId}/variables'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Create a new site variable. These variables can be accessed during build and runtime (server-side rendering) as environment variables.
     *
     * @param {string} params.siteId - Site unique ID.
     * @param {string} params.key - Variable key. Max length: 255 chars.
     * @param {string} params.value - Variable value. Max length: 8192 chars.
     * @param {boolean} params.secret - Secret variables can be updated or deleted, but only sites can read them during build and runtime.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     */
    sitesCreateVariable(params: { siteId: string, key: string, value: string, secret?: boolean }): Promise<Models.Variable>;
    /**
     * Create a new site variable. These variables can be accessed during build and runtime (server-side rendering) as environment variables.
     *
     * @param {string} siteId - Site unique ID.
     * @param {string} key - Variable key. Max length: 255 chars.
     * @param {string} value - Variable value. Max length: 8192 chars.
     * @param {boolean} secret - Secret variables can be updated or deleted, but only sites can read them during build and runtime.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesCreateVariable(siteId: string, key: string, value: string, secret?: boolean): Promise<Models.Variable>;
    sitesCreateVariable(
        paramsOrFirst: { siteId: string, key: string, value: string, secret?: boolean } | string,
        ...rest: [(string)?, (string)?, (boolean)?]    
    ): Promise<Models.Variable> {
        let params: { siteId: string, key: string, value: string, secret?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, key: string, value: string, secret?: boolean };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                key: rest[0] as string,
                value: rest[1] as string,
                secret: rest[2] as boolean            
            };
        }
        
        const siteId = params.siteId;
        const key = params.key;
        const value = params.value;
        const secret = params.secret;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof value === 'undefined') {
            throw new RevenexxException('Missing required parameter: "value"');
        }

        const apiPath = '/v1/sites/{siteId}/variables'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId)));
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
     * Delete a variable by its unique ID.
     *
     * @param {string} params.siteId - Site unique ID.
     * @param {string} params.variableId - Variable unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    sitesDeleteVariable(params: { siteId: string, variableId: string }): Promise<{}>;
    /**
     * Delete a variable by its unique ID.
     *
     * @param {string} siteId - Site unique ID.
     * @param {string} variableId - Variable unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesDeleteVariable(siteId: string, variableId: string): Promise<{}>;
    sitesDeleteVariable(
        paramsOrFirst: { siteId: string, variableId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{}> {
        let params: { siteId: string, variableId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, variableId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                variableId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const variableId = params.variableId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof variableId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "variableId"');
        }

        const apiPath = '/v1/sites/{siteId}/variables/{variableId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{variableId}', encodeURIComponent(Client.simpleValue(variableId)));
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
     * Get a variable by its unique ID.
     *
     * @param {string} params.siteId - Site unique ID.
     * @param {string} params.variableId - Variable unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     */
    sitesGetVariable(params: { siteId: string, variableId: string }): Promise<Models.Variable>;
    /**
     * Get a variable by its unique ID.
     *
     * @param {string} siteId - Site unique ID.
     * @param {string} variableId - Variable unique ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesGetVariable(siteId: string, variableId: string): Promise<Models.Variable>;
    sitesGetVariable(
        paramsOrFirst: { siteId: string, variableId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Variable> {
        let params: { siteId: string, variableId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, variableId: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                variableId: rest[0] as string            
            };
        }
        
        const siteId = params.siteId;
        const variableId = params.variableId;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof variableId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "variableId"');
        }

        const apiPath = '/v1/sites/{siteId}/variables/{variableId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{variableId}', encodeURIComponent(Client.simpleValue(variableId)));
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
     * Update variable by its unique ID.
     *
     * @param {string} params.siteId - Site unique ID.
     * @param {string} params.variableId - Variable unique ID.
     * @param {string} params.key - Variable key. Max length: 255 chars.
     * @param {boolean} params.secret - Secret variables can be updated or deleted, but only sites can read them during build and runtime.
     * @param {string} params.value - Variable value. Max length: 8192 chars.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     */
    sitesUpdateVariable(params: { siteId: string, variableId: string, key: string, secret?: boolean, value?: string }): Promise<Models.Variable>;
    /**
     * Update variable by its unique ID.
     *
     * @param {string} siteId - Site unique ID.
     * @param {string} variableId - Variable unique ID.
     * @param {string} key - Variable key. Max length: 255 chars.
     * @param {boolean} secret - Secret variables can be updated or deleted, but only sites can read them during build and runtime.
     * @param {string} value - Variable value. Max length: 8192 chars.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Variable>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    sitesUpdateVariable(siteId: string, variableId: string, key: string, secret?: boolean, value?: string): Promise<Models.Variable>;
    sitesUpdateVariable(
        paramsOrFirst: { siteId: string, variableId: string, key: string, secret?: boolean, value?: string } | string,
        ...rest: [(string)?, (string)?, (boolean)?, (string)?]    
    ): Promise<Models.Variable> {
        let params: { siteId: string, variableId: string, key: string, secret?: boolean, value?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { siteId: string, variableId: string, key: string, secret?: boolean, value?: string };
        } else {
            params = {
                siteId: paramsOrFirst as string,
                variableId: rest[0] as string,
                key: rest[1] as string,
                secret: rest[2] as boolean,
                value: rest[3] as string            
            };
        }
        
        const siteId = params.siteId;
        const variableId = params.variableId;
        const key = params.key;
        const secret = params.secret;
        const value = params.value;

        if (typeof siteId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "siteId"');
        }
        if (typeof variableId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "variableId"');
        }
        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/sites/{siteId}/variables/{variableId}'.replace('{siteId}', encodeURIComponent(Client.simpleValue(siteId))).replace('{variableId}', encodeURIComponent(Client.simpleValue(variableId)));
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
}
