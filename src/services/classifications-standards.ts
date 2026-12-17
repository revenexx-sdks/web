import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class ClassificationsStandards {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Decision E37: nothing becomes a shop filter by itself. This is the click on a filter suggestion: it sets `is_filterable` of that one attribute in the products app (`PUT /v1/products/attributes/{id}` through the gateway, as the caller). Takes no body.
     *
     * @param {string} params.attributeId - The attribute of the products app, as a filter suggestion of the overview names it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ attribute_id?: string; is_filterable?: boolean }>}
     */
    classificationsStandardsMakeFilterable(params: { attributeId: string, idempotencyKey?: string }): Promise<{ attribute_id?: string; is_filterable?: boolean }>;
    /**
     * Decision E37: nothing becomes a shop filter by itself. This is the click on a filter suggestion: it sets `is_filterable` of that one attribute in the products app (`PUT /v1/products/attributes/{id}` through the gateway, as the caller). Takes no body.
     *
     * @param {string} attributeId - The attribute of the products app, as a filter suggestion of the overview names it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ attribute_id?: string; is_filterable?: boolean }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsMakeFilterable(attributeId: string, idempotencyKey?: string): Promise<{ attribute_id?: string; is_filterable?: boolean }>;
    classificationsStandardsMakeFilterable(
        paramsOrFirst: { attributeId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ attribute_id?: string; is_filterable?: boolean }> {
        let params: { attributeId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { attributeId: string, idempotencyKey?: string };
        } else {
            params = {
                attributeId: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const attributeId = params.attributeId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof attributeId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "attributeId"');
        }

        const apiPath = '/v1/classifications/filter-suggestions/{attribute_id}/filterable'.replace('{attribute_id}', encodeURIComponent(Client.simpleValue(attributeId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * One answer for the first page of the Classification section, drawn from four sources read in parallel. From this app: the adaptations counted per kind and the lookup table's codes not verified or found missing. From the classification service: the standards in use with release, languages and adaptations, the open licence requests. From the products app (`/v1/products/classification-summary`, products 1.8.0): coverage (products per standard, without a class, with an unknown class), completeness against a threshold of 80 %, the classes with the most products (labelled from the lookup table), the marked values as a work list per feature, and per most-used class the features that suit a shop filter. From the tenant's import jobs (`/v1/io/bulk-jobs`): the last five imports with a classification report and its figures. `notices` names what to look at: a newer release of a standard in use, a licence unlock ending within 30 days, a licence request rejected, and every source that did not answer. A source that does not answer empties its own sections and says so in `sources`; the answer is still 200. `standards_reachable` stays for older readers.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.ClassificationOverview>}
     */
    classificationsStandardsOverview(): Promise<Models.ClassificationOverview> {

        const apiPath = '/v1/classifications/overview';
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
     * Every standard the platform offers and every own standard of this tenant, each with the tenant's access (free, licence needed, requested, granted, …), the release in use and the releases on offer, and how many adaptations the tenant keeps for it. `in_use`, `requestable` and `readable` narrow the list for a picker. When the classification service cannot be reached the answer is still 200: it lists the systems the lookup table and the adaptations name, with nothing known about access or releases, and says `standards_reachable: false`.
     *
     * @param {boolean} params.inUse - true: only the standards in use; false: only those not in use. For the system picker of an adaptation.
     * @param {boolean} params.requestable - true: only the licensed standards a licence can be asked for now (never asked, expired, rejected, withdrawn or revoked).
     * @param {boolean} params.readable - true: only the standards this tenant may read (free, own or licence granted).
     * @throws {RevenexxException}
     * @returns {Promise<Models.StandardCatalogue>}
     */
    classificationsStandardsList(params?: { inUse?: boolean, requestable?: boolean, readable?: boolean }): Promise<Models.StandardCatalogue>;
    /**
     * Every standard the platform offers and every own standard of this tenant, each with the tenant's access (free, licence needed, requested, granted, …), the release in use and the releases on offer, and how many adaptations the tenant keeps for it. `in_use`, `requestable` and `readable` narrow the list for a picker. When the classification service cannot be reached the answer is still 200: it lists the systems the lookup table and the adaptations name, with nothing known about access or releases, and says `standards_reachable: false`.
     *
     * @param {boolean} inUse - true: only the standards in use; false: only those not in use. For the system picker of an adaptation.
     * @param {boolean} requestable - true: only the licensed standards a licence can be asked for now (never asked, expired, rejected, withdrawn or revoked).
     * @param {boolean} readable - true: only the standards this tenant may read (free, own or licence granted).
     * @throws {RevenexxException}
     * @returns {Promise<Models.StandardCatalogue>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsList(inUse?: boolean, requestable?: boolean, readable?: boolean): Promise<Models.StandardCatalogue>;
    classificationsStandardsList(
        paramsOrFirst?: { inUse?: boolean, requestable?: boolean, readable?: boolean } | boolean,
        ...rest: [(boolean)?, (boolean)?]    
    ): Promise<Models.StandardCatalogue> {
        let params: { inUse?: boolean, requestable?: boolean, readable?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { inUse?: boolean, requestable?: boolean, readable?: boolean };
        } else {
            params = {
                inUse: paramsOrFirst as boolean,
                requestable: rest[0] as boolean,
                readable: rest[1] as boolean            
            };
        }
        
        const inUse = params.inUse;
        const requestable = params.requestable;
        const readable = params.readable;


        const apiPath = '/v1/classifications/standards';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "in_use", inUse);
        Client.appendQuery(uri, "requestable", requestable);
        Client.appendQuery(uri, "readable", readable);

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
     * Add a standard of the tenant's own (variant 3). It lives in the classification service, seen and used by this tenant alone; its releases are loaded there from the service's CSV template (uploaded to the gateway directly). Its code may not be one the platform or the tenant already uses.
     *
     * @param {string} params.code - 
     * @param {boolean} params.hasFeatures - 
     * @param {string} params.name - 
     * @param {string} params.description - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     */
    classificationsStandardsCreate(params: { code: string, hasFeatures: boolean, name: string, description?: string, idempotencyKey?: string }): Promise<Models.Standard>;
    /**
     * Add a standard of the tenant's own (variant 3). It lives in the classification service, seen and used by this tenant alone; its releases are loaded there from the service's CSV template (uploaded to the gateway directly). Its code may not be one the platform or the tenant already uses.
     *
     * @param {string} code - 
     * @param {boolean} hasFeatures - 
     * @param {string} name - 
     * @param {string} description - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsCreate(code: string, hasFeatures: boolean, name: string, description?: string, idempotencyKey?: string): Promise<Models.Standard>;
    classificationsStandardsCreate(
        paramsOrFirst: { code: string, hasFeatures: boolean, name: string, description?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Standard> {
        let params: { code: string, hasFeatures: boolean, name: string, description?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, hasFeatures: boolean, name: string, description?: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                hasFeatures: rest[0] as boolean,
                name: rest[1] as string,
                description: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const code = params.code;
        const hasFeatures = params.hasFeatures;
        const name = params.name;
        const description = params.description;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof hasFeatures === 'undefined') {
            throw new RevenexxException('Missing required parameter: "hasFeatures"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/classifications/standards';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof hasFeatures !== 'undefined') {
            apiPayload['has_features'] = hasFeatures;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
     * Every licence request this tenant made for a licensed standard, with its state (requested, granted, rejected, revoked, withdrawn) and the reason revenexx gave.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: object[] }>}
     */
    classificationsStandardsRequests(): Promise<{ items?: object[] }> {

        const apiPath = '/v1/classifications/standards/requests';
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
     * Take back an open licence request. Takes no body.
     *
     * @param {string} params.requestId - The request, as the request list names it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<object>}
     */
    classificationsStandardsWithdraw(params: { requestId: string, idempotencyKey?: string }): Promise<object>;
    /**
     * Take back an open licence request. Takes no body.
     *
     * @param {string} requestId - The request, as the request list names it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<object>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsWithdraw(requestId: string, idempotencyKey?: string): Promise<object>;
    classificationsStandardsWithdraw(
        paramsOrFirst: { requestId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<object> {
        let params: { requestId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { requestId: string, idempotencyKey?: string };
        } else {
            params = {
                requestId: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const requestId = params.requestId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof requestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "requestId"');
        }

        const apiPath = '/v1/classifications/standards/requests/{request_id}/withdraw'.replace('{request_id}', encodeURIComponent(Client.simpleValue(requestId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * Remove an own standard from the classification service, and with it every adaptation this app keeps for it (labels, hidden entries, own classes and features, mappings from or to it). Lookup table rows stay: the codes may still be on products. A platform standard is refused by the service.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ adaptations_removed?: number; deleted?: string }>}
     */
    classificationsStandardsDelete(params: { system: string, idempotencyKey?: string }): Promise<{ adaptations_removed?: number; deleted?: string }>;
    /**
     * Remove an own standard from the classification service, and with it every adaptation this app keeps for it (labels, hidden entries, own classes and features, mappings from or to it). Lookup table rows stay: the codes may still be on products. A platform standard is refused by the service.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ adaptations_removed?: number; deleted?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsDelete(system: string, idempotencyKey?: string): Promise<{ adaptations_removed?: number; deleted?: string }>;
    classificationsStandardsDelete(
        paramsOrFirst: { system: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ adaptations_removed?: number; deleted?: string }> {
        let params: { system: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const system = params.system;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/standards/{system}'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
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
     * One standard as the catalogue answers it, with this tenant's adaptation counts.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     */
    classificationsStandardsGet(params: { system: string }): Promise<Models.Standard>;
    /**
     * One standard as the catalogue answers it, with this tenant's adaptation counts.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsGet(system: string): Promise<Models.Standard>;
    classificationsStandardsGet(
        paramsOrFirst: { system: string } | string    
    ): Promise<Models.Standard> {
        let params: { system: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string };
        } else {
            params = {
                system: paramsOrFirst as string            
            };
        }
        
        const system = params.system;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/standards/{system}'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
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
     * Change the name, the description or whether an own standard carries features. The code never changes. A platform standard is refused by the service.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.description - 
     * @param {boolean} params.hasFeatures - 
     * @param {string} params.name - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     */
    classificationsStandardsUpdate(params: { system: string, description?: string, hasFeatures?: boolean, name?: string, idempotencyKey?: string }): Promise<Models.Standard>;
    /**
     * Change the name, the description or whether an own standard carries features. The code never changes. A platform standard is refused by the service.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} description - 
     * @param {boolean} hasFeatures - 
     * @param {string} name - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsUpdate(system: string, description?: string, hasFeatures?: boolean, name?: string, idempotencyKey?: string): Promise<Models.Standard>;
    classificationsStandardsUpdate(
        paramsOrFirst: { system: string, description?: string, hasFeatures?: boolean, name?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (string)?]    
    ): Promise<Models.Standard> {
        let params: { system: string, description?: string, hasFeatures?: boolean, name?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, description?: string, hasFeatures?: boolean, name?: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                description: rest[0] as string,
                hasFeatures: rest[1] as boolean,
                name: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const system = params.system;
        const description = params.description;
        const hasFeatures = params.hasFeatures;
        const name = params.name;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/standards/{system}'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof hasFeatures !== 'undefined') {
            apiPayload['has_features'] = hasFeatures;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * The releases of one standard on offer to this tenant, newest as the service orders them, each with its version, the languages it holds and whether it is the one in use — for the release picker of "use a standard".
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: ({ id?: string; in_use?: boolean; label?: string; languages?: string[]; own_licence?: boolean; published_on?: string | null; version?: string })[]; system?: string }>}
     */
    classificationsStandardsReleases(params: { system: string }): Promise<{ items?: ({ id?: string; in_use?: boolean; label?: string; languages?: string[]; own_licence?: boolean; published_on?: string | null; version?: string })[]; system?: string }>;
    /**
     * The releases of one standard on offer to this tenant, newest as the service orders them, each with its version, the languages it holds and whether it is the one in use — for the release picker of "use a standard".
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: ({ id?: string; in_use?: boolean; label?: string; languages?: string[]; own_licence?: boolean; published_on?: string | null; version?: string })[]; system?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsReleases(system: string): Promise<{ items?: ({ id?: string; in_use?: boolean; label?: string; languages?: string[]; own_licence?: boolean; published_on?: string | null; version?: string })[]; system?: string }>;
    classificationsStandardsReleases(
        paramsOrFirst: { system: string } | string    
    ): Promise<{ items?: ({ id?: string; in_use?: boolean; label?: string; languages?: string[]; own_licence?: boolean; published_on?: string | null; version?: string })[]; system?: string }> {
        let params: { system: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string };
        } else {
            params = {
                system: paramsOrFirst as string            
            };
        }
        
        const system = params.system;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/standards/{system}/releases'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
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
     * Remove a release this tenant loaded itself (an own standard's, or one under its own licence). A release in use is refused: choose another first.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.release - The release, by its id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; release?: string; system?: string }>}
     */
    classificationsStandardsReleaseRemove(params: { system: string, release: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; release?: string; system?: string }>;
    /**
     * Remove a release this tenant loaded itself (an own standard's, or one under its own licence). A release in use is refused: choose another first.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} release - The release, by its id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; release?: string; system?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsReleaseRemove(system: string, release: string, idempotencyKey?: string): Promise<{ deleted?: boolean; release?: string; system?: string }>;
    classificationsStandardsReleaseRemove(
        paramsOrFirst: { system: string, release: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ deleted?: boolean; release?: string; system?: string }> {
        let params: { system: string, release: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, release: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                release: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const system = params.system;
        const release = params.release;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }
        if (typeof release === 'undefined') {
            throw new RevenexxException('Missing required parameter: "release"');
        }

        const apiPath = '/v1/classifications/standards/{system}/releases/{release}'.replace('{system}', encodeURIComponent(Client.simpleValue(system))).replace('{release}', encodeURIComponent(Client.simpleValue(release)));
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
     * The languages "use this release" offers, each with its name in German and English, instead of a typed list (decision E18). The languages of the tenant's markets (the markets app's `GET /v1/markets/locale-policy`, read as the caller) that the release holds come with `in_release: true`, under the code the release holds them in; a market language the release lacks comes with `in_release: false`, shown but not to be chosen, and again in `missing`. A language the release holds that no market sells in is not offered. Where the markets app does not answer (`market_languages: null`) or names no language (`market_languages: []`), every language the release holds is offered. A release is read in some of these languages, never in one it does not hold.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.release - The release, by its id or its version.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: { code?: string; in_release?: boolean; label?: Record<string, string> }[]; market_languages?: string[] | null; missing?: { code?: string; label?: Record<string, string> }[]; release?: object; system?: string }>}
     */
    classificationsStandardsReleaseLanguages(params: { system: string, release: string }): Promise<{ items?: { code?: string; in_release?: boolean; label?: Record<string, string> }[]; market_languages?: string[] | null; missing?: { code?: string; label?: Record<string, string> }[]; release?: object; system?: string }>;
    /**
     * The languages "use this release" offers, each with its name in German and English, instead of a typed list (decision E18). The languages of the tenant's markets (the markets app's `GET /v1/markets/locale-policy`, read as the caller) that the release holds come with `in_release: true`, under the code the release holds them in; a market language the release lacks comes with `in_release: false`, shown but not to be chosen, and again in `missing`. A language the release holds that no market sells in is not offered. Where the markets app does not answer (`market_languages: null`) or names no language (`market_languages: []`), every language the release holds is offered. A release is read in some of these languages, never in one it does not hold.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} release - The release, by its id or its version.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: { code?: string; in_release?: boolean; label?: Record<string, string> }[]; market_languages?: string[] | null; missing?: { code?: string; label?: Record<string, string> }[]; release?: object; system?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsReleaseLanguages(system: string, release: string): Promise<{ items?: { code?: string; in_release?: boolean; label?: Record<string, string> }[]; market_languages?: string[] | null; missing?: { code?: string; label?: Record<string, string> }[]; release?: object; system?: string }>;
    classificationsStandardsReleaseLanguages(
        paramsOrFirst: { system: string, release: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ items?: { code?: string; in_release?: boolean; label?: Record<string, string> }[]; market_languages?: string[] | null; missing?: { code?: string; label?: Record<string, string> }[]; release?: object; system?: string }> {
        let params: { system: string, release: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, release: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                release: rest[0] as string            
            };
        }
        
        const system = params.system;
        const release = params.release;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }
        if (typeof release === 'undefined') {
            throw new RevenexxException('Missing required parameter: "release"');
        }

        const apiPath = '/v1/classifications/standards/{system}/releases/{release}/languages'.replace('{system}', encodeURIComponent(Client.simpleValue(system))).replace('{release}', encodeURIComponent(Client.simpleValue(release)));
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
     * Ask revenexx to unlock a licensed standard for this tenant, with the evidence that the tenant holds the licence (a contract, a membership number) and an optional comment. revenexx reviews it and grants (possibly until a date) or rejects with a reason. An evidence FILE (PDF or image) is attached by sending the same request multipart to the gateway's /v1/classification-standards/systems/{system}/requests directly — a function does not carry files.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.evidence - 
     * @param {string} params.comment - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<object>}
     */
    classificationsStandardsRequest(params: { system: string, evidence: string, comment?: string, idempotencyKey?: string }): Promise<object>;
    /**
     * Ask revenexx to unlock a licensed standard for this tenant, with the evidence that the tenant holds the licence (a contract, a membership number) and an optional comment. revenexx reviews it and grants (possibly until a date) or rejects with a reason. An evidence FILE (PDF or image) is attached by sending the same request multipart to the gateway's /v1/classification-standards/systems/{system}/requests directly — a function does not carry files.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} evidence - 
     * @param {string} comment - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<object>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsRequest(system: string, evidence: string, comment?: string, idempotencyKey?: string): Promise<object>;
    classificationsStandardsRequest(
        paramsOrFirst: { system: string, evidence: string, comment?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<object> {
        let params: { system: string, evidence: string, comment?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, evidence: string, comment?: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                evidence: rest[0] as string,
                comment: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const system = params.system;
        const evidence = params.evidence;
        const comment = params.comment;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }
        if (typeof evidence === 'undefined') {
            throw new RevenexxException('Missing required parameter: "evidence"');
        }

        const apiPath = '/v1/classifications/standards/{system}/requests'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        if (typeof comment !== 'undefined') {
            apiPayload['comment'] = comment;
        }
        if (typeof evidence !== 'undefined') {
            apiPayload['evidence'] = evidence;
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
     * This tenant no longer uses the standard. Its adaptations and its lookup table rows stay — the codes may still be on products.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ in_use?: null; system?: string }>}
     */
    classificationsStandardsStop(params: { system: string, idempotencyKey?: string }): Promise<{ in_use?: null; system?: string }>;
    /**
     * This tenant no longer uses the standard. Its adaptations and its lookup table rows stay — the codes may still be on products.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ in_use?: null; system?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsStop(system: string, idempotencyKey?: string): Promise<{ in_use?: null; system?: string }>;
    classificationsStandardsStop(
        paramsOrFirst: { system: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ in_use?: null; system?: string }> {
        let params: { system: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const system = params.system;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/standards/{system}/use'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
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
     * Make a release the one this tenant reads the standard in, and choose the languages it is read in (the languages of the tenant's markets). Every adapted read without an explicit `release` reads this one. A licensed standard needs its licence first.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string[]} params.languages - 
     * @param {string} params.release - The release, by its id or its version.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     */
    classificationsStandardsUse(params: { system: string, languages: string[], release: string, idempotencyKey?: string }): Promise<Models.Standard>;
    /**
     * Make a release the one this tenant reads the standard in, and choose the languages it is read in (the languages of the tenant's markets). Every adapted read without an explicit `release` reads this one. A licensed standard needs its licence first.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string[]} languages - 
     * @param {string} release - The release, by its id or its version.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Standard>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsStandardsUse(system: string, languages: string[], release: string, idempotencyKey?: string): Promise<Models.Standard>;
    classificationsStandardsUse(
        paramsOrFirst: { system: string, languages: string[], release: string, idempotencyKey?: string } | string,
        ...rest: [(string[])?, (string)?, (string)?]    
    ): Promise<Models.Standard> {
        let params: { system: string, languages: string[], release: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, languages: string[], release: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                languages: rest[0] as string[],
                release: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const system = params.system;
        const languages = params.languages;
        const release = params.release;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }
        if (typeof languages === 'undefined') {
            throw new RevenexxException('Missing required parameter: "languages"');
        }
        if (typeof release === 'undefined') {
            throw new RevenexxException('Missing required parameter: "release"');
        }

        const apiPath = '/v1/classifications/standards/{system}/use'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        if (typeof languages !== 'undefined') {
            apiPayload['languages'] = languages;
        }
        if (typeof release !== 'undefined') {
            apiPayload['release'] = release;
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
