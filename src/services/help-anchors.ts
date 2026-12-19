import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpAnchorsListSurface } from '../enums/help-anchors-list-surface';
import { HelpAnchorsListState } from '../enums/help-anchors-list-state';

export class HelpAnchors {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The merchant's anchors in every state.
     *
     * @param {HelpAnchorsListSurface} params.surface - Only this surface.
     * @param {HelpAnchorsListState} params.state - Only this state.
     * @param {string} params.name - Only this name.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchorPage>}
     */
    helpAnchorsList(params?: { surface?: HelpAnchorsListSurface, state?: HelpAnchorsListState, name?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpAnchorPage>;
    /**
     * The merchant's anchors in every state.
     *
     * @param {HelpAnchorsListSurface} surface - Only this surface.
     * @param {HelpAnchorsListState} state - Only this state.
     * @param {string} name - Only this name.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchorPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsList(surface?: HelpAnchorsListSurface, state?: HelpAnchorsListState, name?: string, limit?: number, offset?: number, order?: string): Promise<Models.HelpAnchorPage>;
    helpAnchorsList(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface, state?: HelpAnchorsListState, name?: string, limit?: number, offset?: number, order?: string } | HelpAnchorsListSurface,
        ...rest: [(HelpAnchorsListState)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.HelpAnchorPage> {
        let params: { surface?: HelpAnchorsListSurface, state?: HelpAnchorsListState, name?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst || 'state' in paramsOrFirst || 'name' in paramsOrFirst || 'limit' in paramsOrFirst || 'offset' in paramsOrFirst || 'order' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface, state?: HelpAnchorsListState, name?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface,
                state: rest[0] as HelpAnchorsListState,
                name: rest[1] as string,
                limit: rest[2] as number,
                offset: rest[3] as number,
                order: rest[4] as string            
            };
        }
        
        const surface = params.surface;
        const state = params.state;
        const name = params.name;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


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
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     */
    helpAnchorsCreate(params: { name: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string }): Promise<Models.HelpAnchor>;
    /**
     * Added at the end unless a position is given.
     *
     * @param {string} name - 
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsCreate(name: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string): Promise<Models.HelpAnchor>;
    helpAnchorsCreate(
        paramsOrFirst: { name: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string } | string,
        ...rest: [(HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.HelpAnchor> {
        let params: { name: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                surface: rest[0] as HelpAnchorsListSurface,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const name = params.name;
        const surface = params.surface;
        const idempotencyKey = params.idempotencyKey;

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
     * @param {HelpAnchorsListSurface} params.surface - Where the help is shown. Default `shop`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExpectedAnchors>}
     */
    helpAnchorsExpected(params?: { surface?: HelpAnchorsListSurface }): Promise<Models.ExpectedAnchors>;
    /**
     * One line per step, with the page it is on.
     *
     * @param {HelpAnchorsListSurface} surface - Where the help is shown. Default `shop`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ExpectedAnchors>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsExpected(surface?: HelpAnchorsListSurface): Promise<Models.ExpectedAnchors>;
    helpAnchorsExpected(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface } | HelpAnchorsListSurface    
    ): Promise<Models.ExpectedAnchors> {
        let params: { surface?: HelpAnchorsListSurface };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface            
            };
        }
        
        const surface = params.surface;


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
     * @param {HelpAnchorsListSurface} params.surface - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AnchorReportStored>}
     */
    helpAnchorsReport(params?: { found?: string[], missing?: string[], surface?: HelpAnchorsListSurface, idempotencyKey?: string }): Promise<Models.AnchorReportStored>;
    /**
     * Marks anchors and the steps that point at them as found or missing.
     *
     * @param {string[]} found - 
     * @param {string[]} missing - 
     * @param {HelpAnchorsListSurface} surface - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AnchorReportStored>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsReport(found?: string[], missing?: string[], surface?: HelpAnchorsListSurface, idempotencyKey?: string): Promise<Models.AnchorReportStored>;
    helpAnchorsReport(
        paramsOrFirst?: { found?: string[], missing?: string[], surface?: HelpAnchorsListSurface, idempotencyKey?: string } | string[],
        ...rest: [(string[])?, (HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.AnchorReportStored> {
        let params: { found?: string[], missing?: string[], surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { found?: string[], missing?: string[], surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        } else {
            params = {
                found: paramsOrFirst as string[],
                missing: rest[0] as string[],
                surface: rest[1] as HelpAnchorsListSurface,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const found = params.found;
        const missing = params.missing;
        const surface = params.surface;
        const idempotencyKey = params.idempotencyKey;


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
    helpAnchorsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpAnchorDeleted>;
    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} id - The anchor's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchorDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsDelete(id: string, idempotencyKey?: string): Promise<Models.HelpAnchorDeleted>;
    helpAnchorsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpAnchorDeleted> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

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
    helpAnchorsGet(params: { id: string }): Promise<Models.HelpAnchor>;
    /**
     * One anchor as the merchant wrote it, in every language.
     *
     * @param {string} id - The anchor's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsGet(id: string): Promise<Models.HelpAnchor>;
    helpAnchorsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.HelpAnchor> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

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
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     */
    helpAnchorsUpdate(params: { id: string, name?: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string }): Promise<Models.HelpAnchor>;
    /**
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} id - The anchor's id.
     * @param {string} name - 
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpAnchor>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpAnchorsUpdate(id: string, name?: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string): Promise<Models.HelpAnchor>;
    helpAnchorsUpdate(
        paramsOrFirst: { id: string, name?: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string } | string,
        ...rest: [(string)?, (HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.HelpAnchor> {
        let params: { id: string, name?: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, name?: string, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                name: rest[0] as string,
                surface: rest[1] as HelpAnchorsListSurface,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const name = params.name;
        const surface = params.surface;
        const idempotencyKey = params.idempotencyKey;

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
