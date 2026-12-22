import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpSurface } from '../enums/help-surface';
import { HelpAnchorsListState } from '../enums/help-anchors-list-state';
import { HelpAnchorWriteSurface } from '../enums/help-anchor-write-surface';
import { AnchorReportSurface } from '../enums/anchor-report-surface';
import { HelpAnchorChangeSurface } from '../enums/help-anchor-change-surface';

export class HelpAnchors {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The merchant's anchors in every state.
     *
     * @param {HelpSurface} params.surface - Only this surface.
     * @param {HelpAnchorsListState} params.state - Only this state.
     * @param {string} params.name - Only this name.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchorPage>}
     */
    helpAnchorsList(params?: { surface?: HelpSurface, state?: HelpAnchorsListState, name?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpAnchorPage> {
        Client.onlyParams(arguments, ['surface', 'state', 'name', 'limit', 'offset', 'order']);
        const surface = params?.surface;
        const state = params?.state;
        const name = params?.name;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/help/anchors';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * Added at the end unless a position is given.
     *
     * @param {string} params.name - 
     * @param {HelpAnchorWriteSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     */
    helpAnchorsCreate(params: { name: string, surface?: HelpAnchorWriteSurface, idempotencyKey?: string }): Promise<Models.HelpAnchor> {
        Client.onlyParams(arguments, ['name', 'surface', 'idempotencyKey']);
        const name = params?.name;
        const surface = params?.surface;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/help/anchors';
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One line per step, with the page it is on.
     *
     * @param {HelpSurface} params.surface - Where the help is shown. Default `shop`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExpectedAnchors>}
     */
    helpAnchorsExpected(params?: { surface?: HelpSurface }): Promise<Models.ExpectedAnchors> {
        Client.onlyParams(arguments, ['surface']);
        const surface = params?.surface;


        const apiPath = '/v1/help/anchors/expected';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);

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
     * Marks anchors and the steps that point at them as found or missing.
     *
     * @param {string[]} params.found - 
     * @param {string[]} params.missing - 
     * @param {AnchorReportSurface} params.surface - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AnchorReportStored>}
     */
    helpAnchorsReport(params?: { found?: string[], missing?: string[], surface?: AnchorReportSurface, idempotencyKey?: string }): Promise<Models.AnchorReportStored> {
        Client.onlyParams(arguments, ['found', 'missing', 'surface', 'idempotencyKey']);
        const found = params?.found;
        const missing = params?.missing;
        const surface = params?.surface;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/help/anchors/report';
        const apiPayload: Payload = {};
        if (typeof found !== 'undefined') {
            apiPayload['found'] = found;
        }
        if (typeof missing !== 'undefined') {
            apiPayload['missing'] = missing;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} params.id - The anchor's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchorDeleted>}
     */
    helpAnchorsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpAnchorDeleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/anchors/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * One anchor as the merchant wrote it, in every language.
     *
     * @param {string} params.id - The anchor's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     */
    helpAnchorsGet(params: { id: string }): Promise<Models.HelpAnchor> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/anchors/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} params.id - The anchor's id.
     * @param {string} params.name - 
     * @param {HelpAnchorChangeSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     */
    helpAnchorsUpdate(params: { id: string, name?: string, surface?: HelpAnchorChangeSurface, idempotencyKey?: string }): Promise<Models.HelpAnchor> {
        Client.onlyParams(arguments, ['id', 'name', 'surface', 'idempotencyKey']);
        const id = params?.id;
        const name = params?.name;
        const surface = params?.surface;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/anchors/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
