import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { CubesCreateVcsTriggerMode } from '../enums/cubes-create-vcs-trigger-mode';
import { CubesUpdateVcsTriggerMode } from '../enums/cubes-update-vcs-trigger-mode';
import { CubesCreateDeploymentReleaseMode } from '../enums/cubes-create-deployment-release-mode';
import { CubesCreateVcsDeploymentType } from '../enums/cubes-create-vcs-deployment-type';

export class Cubes {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get a list of all the project's Cubes. You can use the query params to filter your results.
     *
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: name, enabled, deploymentId, installationId
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CubeList>}
     */
    cubesList(params?: { queries?: string[], search?: string, total?: boolean }): Promise<Models.CubeList> {
        Client.onlyParams(arguments, ['queries', 'search', 'total']);
        const queries = params?.queries;
        const search = params?.search;
        const total = params?.total;


        const apiPath = '/v1/cubes';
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
     * Create a new Cube.
     *
     * @param {string} params.cubeId - Cube ID. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string} params.name - Cube name. Max length: 128 chars.
     * @param {boolean} params.enabled - Is Cube enabled?
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, build logs and errors are excluded.
     * @param {string} params.providerBranch - Production branch for the repo linked to the Cube.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the Cube.
     * @param {string} params.providerRootDirectory - Path to the Cube in the linked repo.
     * @param {boolean} params.providerSilentMode - In silent mode, no comments are made on commits and pull requests.
     * @param {CubesCreateVcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Cube>}
     */
    cubesCreate(params: { cubeId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsTriggerMode?: CubesCreateVcsTriggerMode }): Promise<Models.Cube> {
        Client.onlyParams(arguments, ['cubeId', 'name', 'enabled', 'installationId', 'logging', 'providerBranch', 'providerRepositoryId', 'providerRootDirectory', 'providerSilentMode', 'vcsTriggerMode']);
        const cubeId = params?.cubeId;
        const name = params?.name;
        const enabled = params?.enabled;
        const installationId = params?.installationId;
        const logging = params?.logging;
        const providerBranch = params?.providerBranch;
        const providerRepositoryId = params?.providerRepositoryId;
        const providerRootDirectory = params?.providerRootDirectory;
        const providerSilentMode = params?.providerSilentMode;
        const vcsTriggerMode = params?.vcsTriggerMode;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/cubes';
        const apiPayload: Payload = {};
        if (typeof cubeId !== 'undefined') {
            apiPayload['cubeId'] = cubeId;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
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
     * Delete a Cube by its unique ID.
     *
     * @param {string} params.cubeId - Cube ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    cubesDelete(params: { cubeId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['cubeId']);
        const cubeId = params?.cubeId;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }

        const apiPath = '/v1/cubes/{cubeId}'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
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
     * Get a Cube by its unique ID.
     *
     * @param {string} params.cubeId - Cube ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Cube>}
     */
    cubesGet(params: { cubeId: string }): Promise<Models.Cube> {
        Client.onlyParams(arguments, ['cubeId']);
        const cubeId = params?.cubeId;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }

        const apiPath = '/v1/cubes/{cubeId}'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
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
     * Update a Cube by its unique ID.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {string} params.name - Cube name. Max length: 128 chars.
     * @param {boolean} params.enabled - Is Cube enabled?
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, build logs and errors are excluded.
     * @param {string} params.providerBranch - Production branch for the repo linked to the Cube.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the Cube.
     * @param {string} params.providerRootDirectory - Path to the Cube in the linked repo.
     * @param {boolean} params.providerSilentMode - In silent mode, no comments are made on commits and pull requests.
     * @param {CubesUpdateVcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Cube>}
     */
    cubesUpdate(params: { cubeId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsTriggerMode?: CubesUpdateVcsTriggerMode }): Promise<Models.Cube> {
        Client.onlyParams(arguments, ['cubeId', 'name', 'enabled', 'installationId', 'logging', 'providerBranch', 'providerRepositoryId', 'providerRootDirectory', 'providerSilentMode', 'vcsTriggerMode']);
        const cubeId = params?.cubeId;
        const name = params?.name;
        const enabled = params?.enabled;
        const installationId = params?.installationId;
        const logging = params?.logging;
        const providerBranch = params?.providerBranch;
        const providerRepositoryId = params?.providerRepositoryId;
        const providerRootDirectory = params?.providerRootDirectory;
        const providerSilentMode = params?.providerSilentMode;
        const vcsTriggerMode = params?.vcsTriggerMode;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/cubes/{cubeId}'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
        const apiPayload: Payload = {};
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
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
     * Get a list of all the Cube's code deployments. You can use the query params to filter your results.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: buildSize, sourceSize, totalSize, buildDuration, status, activate, type
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeploymentList>}
     */
    cubesListDeployments(params: { cubeId: string, queries?: string[], search?: string, total?: boolean }): Promise<Models.DeploymentList> {
        Client.onlyParams(arguments, ['cubeId', 'queries', 'search', 'total']);
        const cubeId = params?.cubeId;
        const queries = params?.queries;
        const search = params?.search;
        const total = params?.total;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }

        const apiPath = '/v1/cubes/{cubeId}/deployments'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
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
     * Create a new Cube deployment from a gzipped tar archive of the Cube directory. The build bundles the Cube and submits it as a release for review. The deployment ends `ready` once the release is submitted, or `failed` when it is rejected, with one line per problem in `buildLogs`. The review itself is not reported through this API.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {File} params.code - The Cube directory packaged as a gzipped tar archive (`.tar.gz`) with `cube.json` at its root, sent as the file part of the multipart request.
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @param {CubesCreateDeploymentReleaseMode} params.releaseMode - Release mode: `deploy` releases the Cube once its round is approved; `preview` makes it a candidate the vendor accepts after checking it.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    cubesCreateDeployment(params: { cubeId: string, code: File, activate?: boolean, releaseMode?: CubesCreateDeploymentReleaseMode, onProgress?: (progress: UploadProgress) => void }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['cubeId', 'code', 'activate', 'releaseMode', 'onProgress']);
        const onProgress = params?.onProgress as (progress: UploadProgress) => void;
        const cubeId = params?.cubeId;
        const code = params?.code;
        const activate = params?.activate;
        const releaseMode = params?.releaseMode;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/cubes/{cubeId}/deployments'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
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
     * Create a deployment when a Cube is connected to VCS.
     * 
     * This endpoint lets you create a deployment from a branch or commit.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {string} params.reference - VCS reference to create deployment from. Depending on type this can be: branch name, commit hash, tag name
     * @param {CubesCreateVcsDeploymentType} params.type - Type of reference passed. Allowed values are: branch, commit, tag
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    cubesCreateVcsDeployment(params: { cubeId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['cubeId', 'reference', 'type', 'activate']);
        const cubeId = params?.cubeId;
        const reference = params?.reference;
        const type = params?.type;
        const activate = params?.activate;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }
        if (typeof reference === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reference"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/cubes/{cubeId}/deployments/vcs'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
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
     * Get a Cube deployment by its unique ID.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    cubesGetDeployment(params: { cubeId: string, deploymentId: string }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['cubeId', 'deploymentId']);
        const cubeId = params?.cubeId;
        const deploymentId = params?.deploymentId;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/cubes/{cubeId}/deployments/{deploymentId}'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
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
     * List the release rounds of this Cube as the registry holds
     * them: version, round number, state (submitted, candidate,
     * approved, rejected), release mode, gate results, decision
     * deadline, rejection reason and the deployment that opened it.
     *
     * @param {string} params.cubeId - Cube ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    cubesListReleases(params: { cubeId: string }): Promise<{}> {
        Client.onlyParams(arguments, ['cubeId']);
        const cubeId = params?.cubeId;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }

        const apiPath = '/v1/cubes/{cubeId}/releases'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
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
     * Accept a preview candidate of this Cube after checking it.
     * Without `version` the version of the latest released
     * deployment is accepted; without `rc` its newest candidate
     * round. Only the Cube's vendor can accept, and only a candidate
     * in preview mode.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {number} params.rc - Release round to accept. Defaults to the newest candidate round of the version.
     * @param {string} params.version - Version to accept. Defaults to the version of the latest released deployment.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    cubesAcceptRelease(params: { cubeId: string, rc?: number, version?: string }): Promise<{}> {
        Client.onlyParams(arguments, ['cubeId', 'rc', 'version']);
        const cubeId = params?.cubeId;
        const rc = params?.rc;
        const version = params?.version;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }

        const apiPath = '/v1/cubes/{cubeId}/releases/accept'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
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
     * Release the source a version of this Cube was built from
     * again, so it is linted and judged again in a new release
     * round. Takes the round's deployment, or the newest deployment
     * whose manifest names this version; `commit` narrows that.
     *
     * @param {string} params.cubeId - Cube ID.
     * @param {string} params.version - Version to rebuild.
     * @param {string} params.commit - Commit SHA the round recorded (7 to 64 hex characters). Optional.
     * @param {string} params.deploymentId - Deployment the round was built as. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    cubesRebuildRelease(params: { cubeId: string, version: string, commit?: string, deploymentId?: string }): Promise<Models.Deployment> {
        Client.onlyParams(arguments, ['cubeId', 'version', 'commit', 'deploymentId']);
        const cubeId = params?.cubeId;
        const version = params?.version;
        const commit = params?.commit;
        const deploymentId = params?.deploymentId;

        if (typeof cubeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cubeId"');
        }
        if (typeof version === 'undefined') {
            throw new RevenexxException('Missing required parameter: "version"');
        }

        const apiPath = '/v1/cubes/{cubeId}/releases/rebuild'.replace('{cubeId}', encodeURIComponent(Client.simpleValue(cubeId)));
        const apiPayload: Payload = {};
        if (typeof commit !== 'undefined') {
            apiPayload['commit'] = commit;
        }
        if (typeof deploymentId !== 'undefined') {
            apiPayload['deploymentId'] = deploymentId;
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
