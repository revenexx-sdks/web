import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class Signals {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsCleanup>}
     */
    signalsCleanup(params: { data: object, idempotencyKey?: string }): Promise<Models.SignalsCleanup>;
    /**
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsCleanup>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsCleanup(data: object, idempotencyKey?: string): Promise<Models.SignalsCleanup>;
    signalsCleanup(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.SignalsCleanup> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/cleanup';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     *
     * @param {boolean} params.unassigned - Only the hints of customers nobody carries.
     * @param {number} params.limit - Page size (default 100).
     * @param {number} params.offset - Row offset.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsOpenHints>}
     */
    signalsHintsList(params?: { unassigned?: boolean, limit?: number, offset?: number }): Promise<Models.SignalsOpenHints>;
    /**
     *
     * @param {boolean} unassigned - Only the hints of customers nobody carries.
     * @param {number} limit - Page size (default 100).
     * @param {number} offset - Row offset.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsOpenHints>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsHintsList(unassigned?: boolean, limit?: number, offset?: number): Promise<Models.SignalsOpenHints>;
    signalsHintsList(
        paramsOrFirst?: { unassigned?: boolean, limit?: number, offset?: number } | boolean,
        ...rest: [(number)?, (number)?]    
    ): Promise<Models.SignalsOpenHints> {
        let params: { unassigned?: boolean, limit?: number, offset?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { unassigned?: boolean, limit?: number, offset?: number };
        } else {
            params = {
                unassigned: paramsOrFirst as boolean,
                limit: rest[0] as number,
                offset: rest[1] as number            
            };
        }
        
        const unassigned = params.unassigned;
        const limit = params.limit;
        const offset = params.offset;


        const apiPath = '/v1/signals/hints';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "unassigned", unassigned);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     *
     * @param {string} params.id - The id of a hint.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsHintsTake(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SignalsHint>;
    /**
     *
     * @param {string} id - The id of a hint.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsHintsTake(id: string, data: object, idempotencyKey?: string): Promise<Models.SignalsHint>;
    signalsHintsTake(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.SignalsHint> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/hints/{id}/take'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * Off until the tenant switches the setting briefing_enabled on. Without the switch or a model the text is null and the list stands alone; status says why.
     *
     * @param {string} params.locale - The language of the text, e.g. de or en (default de).
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsBriefing>}
     */
    signalsMyBriefingGet(params?: { locale?: string }): Promise<Models.SignalsBriefing>;
    /**
     * Off until the tenant switches the setting briefing_enabled on. Without the switch or a model the text is null and the list stands alone; status says why.
     *
     * @param {string} locale - The language of the text, e.g. de or en (default de).
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsBriefing>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsMyBriefingGet(locale?: string): Promise<Models.SignalsBriefing>;
    signalsMyBriefingGet(
        paramsOrFirst?: { locale?: string } | string    
    ): Promise<Models.SignalsBriefing> {
        let params: { locale?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { locale?: string };
        } else {
            params = {
                locale: paramsOrFirst as string            
            };
        }
        
        const locale = params.locale;


        const apiPath = '/v1/signals/my/briefing';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "locale", locale);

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
     * Answers a signed-in sales user, or a Cockpit user the gateway names; anyone else is refused with 403 person_unknown.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMyHints>}
     */
    signalsMyHintsList(): Promise<Models.SignalsMyHints> {

        const apiPath = '/v1/signals/my/hints';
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
     *
     * @param {string} params.id - The id of a hint.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsGet(params: { id: string }): Promise<Models.SignalsHint>;
    /**
     *
     * @param {string} id - The id of a hint.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsMyHintsGet(id: string): Promise<Models.SignalsHint>;
    signalsMyHintsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.SignalsHint> {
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

        const apiPath = '/v1/signals/my/hints/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - The id of a hint.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsDismiss(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SignalsHint>;
    /**
     *
     * @param {string} id - The id of a hint.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsMyHintsDismiss(id: string, data: object, idempotencyKey?: string): Promise<Models.SignalsHint>;
    signalsMyHintsDismiss(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.SignalsHint> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/my/hints/{id}/dismiss'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     *
     * @param {string} params.id - The id of a hint.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsDone(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.SignalsHint>;
    /**
     *
     * @param {string} id - The id of a hint.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsMyHintsDone(id: string, data: object, idempotencyKey?: string): Promise<Models.SignalsHint>;
    signalsMyHintsDone(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.SignalsHint> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/my/hints/{id}/done'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     *
     * @param {string} params.id - The id of a hint.
     * @param {number} params.hours - Or how many hours from now.
     * @param {string} params.until - When the hint comes back.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     */
    signalsMyHintsSnooze(params: { id: string, hours?: number, until?: string, idempotencyKey?: string }): Promise<Models.SignalsHint>;
    /**
     *
     * @param {string} id - The id of a hint.
     * @param {number} hours - Or how many hours from now.
     * @param {string} until - When the hint comes back.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsHint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsMyHintsSnooze(id: string, hours?: number, until?: string, idempotencyKey?: string): Promise<Models.SignalsHint>;
    signalsMyHintsSnooze(
        paramsOrFirst: { id: string, hours?: number, until?: string, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?, (string)?]    
    ): Promise<Models.SignalsHint> {
        let params: { id: string, hours?: number, until?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, hours?: number, until?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                hours: rest[0] as number,
                until: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const hours = params.hours;
        const until = params.until;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/signals/my/hints/{id}/snooze'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof hours !== 'undefined') {
            apiPayload['hours'] = hours;
        }
        if (typeof until !== 'undefined') {
            apiPayload['until'] = until;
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
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMutes>}
     */
    signalsMyMutesGet(): Promise<Models.SignalsMutes> {

        const apiPath = '/v1/signals/my/mutes';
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
     *
     * @param {string[]} params.rules - The rule keys to mute; the rest are unmuted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMutes>}
     */
    signalsMyMutesUpdate(params: { rules: string[], idempotencyKey?: string }): Promise<Models.SignalsMutes>;
    /**
     *
     * @param {string[]} rules - The rule keys to mute; the rest are unmuted.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsMutes>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsMyMutesUpdate(rules: string[], idempotencyKey?: string): Promise<Models.SignalsMutes>;
    signalsMyMutesUpdate(
        paramsOrFirst: { rules: string[], idempotencyKey?: string } | string[],
        ...rest: [(string)?]    
    ): Promise<Models.SignalsMutes> {
        let params: { rules: string[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rules: string[], idempotencyKey?: string };
        } else {
            params = {
                rules: paramsOrFirst as string[],
                idempotencyKey: rest[0] as string            
            };
        }
        
        const rules = params.rules;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rules === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rules"');
        }

        const apiPath = '/v1/signals/my/mutes';
        const apiPayload: Payload = {};
        if (typeof rules !== 'undefined') {
            apiPayload['rules'] = rules;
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

    /**
     * Seeds the ten rules when the tenant has none. A rule whose app is not installed, or whose read the tenant did not consent to, is answered as unavailable with the app it needs.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRuleList>}
     */
    signalsRulesList(): Promise<Models.SignalsRuleList> {

        const apiPath = '/v1/signals/rules';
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
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRulesSeeded>}
     */
    signalsRulesDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.SignalsRulesSeeded>;
    /**
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRulesSeeded>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsRulesDefaults(data: object, idempotencyKey?: string): Promise<Models.SignalsRulesSeeded>;
    signalsRulesDefaults(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.SignalsRulesSeeded> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/rules/defaults';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * The write of the Cockpit form Signals › Rules › one rule. A null for a threshold the rule does not have is dropped (the form nulls the fields it hides); a value for one is refused (400 not_a_threshold_of_this_rule), so is one out of range (400 invalid_threshold) and a rule other than the row's (400 rule_mismatch). Answers the row as stored.
     *
     * @param {string} params.id - The id of a stored rule row (rule_settings).
     * @param {number} params.days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {boolean} params.enabled - On or off.
     * @param {number} params.factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} params.minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} params.minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} params.percent - Percent below the next bonus tier (rule 5).
     * @param {number} params.priority - 1 to 99; 1 is the highest.
     * @param {string} params.rule - The row's rule key; read only.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRuleSettings>}
     */
    signalsRulesSettingsUpdate(params: { id: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, rule?: string, idempotencyKey?: string }): Promise<Models.SignalsRuleSettings>;
    /**
     * The write of the Cockpit form Signals › Rules › one rule. A null for a threshold the rule does not have is dropped (the form nulls the fields it hides); a value for one is refused (400 not_a_threshold_of_this_rule), so is one out of range (400 invalid_threshold) and a rule other than the row's (400 rule_mismatch). Answers the row as stored.
     *
     * @param {string} id - The id of a stored rule row (rule_settings).
     * @param {number} days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {boolean} enabled - On or off.
     * @param {number} factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} percent - Percent below the next bonus tier (rule 5).
     * @param {number} priority - 1 to 99; 1 is the highest.
     * @param {string} rule - The row's rule key; read only.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRuleSettings>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsRulesSettingsUpdate(id: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, rule?: string, idempotencyKey?: string): Promise<Models.SignalsRuleSettings>;
    signalsRulesSettingsUpdate(
        paramsOrFirst: { id: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, rule?: string, idempotencyKey?: string } | string,
        ...rest: [(number)?, (boolean)?, (number)?, (number)?, (number)?, (number)?, (number)?, (string)?, (string)?]    
    ): Promise<Models.SignalsRuleSettings> {
        let params: { id: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, rule?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, rule?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                days: rest[0] as number,
                enabled: rest[1] as boolean,
                factor: rest[2] as number,
                minOrders: rest[3] as number,
                minValue: rest[4] as number,
                percent: rest[5] as number,
                priority: rest[6] as number,
                rule: rest[7] as string,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const days = params.days;
        const enabled = params.enabled;
        const factor = params.factor;
        const minOrders = params.minOrders;
        const minValue = params.minValue;
        const percent = params.percent;
        const priority = params.priority;
        const rule = params.rule;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/signals/rules/{id}/settings'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof days !== 'undefined') {
            apiPayload['days'] = days;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof minOrders !== 'undefined') {
            apiPayload['min_orders'] = minOrders;
        }
        if (typeof minValue !== 'undefined') {
            apiPayload['min_value'] = minValue;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof rule !== 'undefined') {
            apiPayload['rule'] = rule;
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

    /**
     *
     * @param {string} params.rule - One of the ten rule keys, e.g. quote_expiring.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRule>}
     */
    signalsRulesGet(params: { rule: string }): Promise<Models.SignalsRule>;
    /**
     *
     * @param {string} rule - One of the ten rule keys, e.g. quote_expiring.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsRulesGet(rule: string): Promise<Models.SignalsRule>;
    signalsRulesGet(
        paramsOrFirst: { rule: string } | string    
    ): Promise<Models.SignalsRule> {
        let params: { rule: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rule: string };
        } else {
            params = {
                rule: paramsOrFirst as string            
            };
        }
        
        const rule = params.rule;

        if (typeof rule === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rule"');
        }

        const apiPath = '/v1/signals/rules/{rule}'.replace('{rule}', encodeURIComponent(Client.simpleValue(rule)));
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
     * A threshold the rule does not have is refused (400 not_a_threshold_of_this_rule), and so is one out of range (400 invalid_threshold).
     *
     * @param {string} params.rule - One of the ten rule keys, e.g. quote_expiring.
     * @param {number} params.days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {boolean} params.enabled - On or off.
     * @param {number} params.factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} params.minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} params.minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} params.percent - Percent below the next bonus tier (rule 5).
     * @param {number} params.priority - 1 to 99; 1 is the highest.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRule>}
     */
    signalsRulesUpdate(params: { rule: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, idempotencyKey?: string }): Promise<Models.SignalsRule>;
    /**
     * A threshold the rule does not have is refused (400 not_a_threshold_of_this_rule), and so is one out of range (400 invalid_threshold).
     *
     * @param {string} rule - One of the ten rule keys, e.g. quote_expiring.
     * @param {number} days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {boolean} enabled - On or off.
     * @param {number} factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} percent - Percent below the next bonus tier (rule 5).
     * @param {number} priority - 1 to 99; 1 is the highest.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsRulesUpdate(rule: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, idempotencyKey?: string): Promise<Models.SignalsRule>;
    signalsRulesUpdate(
        paramsOrFirst: { rule: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (boolean)?, (number)?, (number)?, (number)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.SignalsRule> {
        let params: { rule: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rule: string, days?: number, enabled?: boolean, factor?: number, minOrders?: number, minValue?: number, percent?: number, priority?: number, idempotencyKey?: string };
        } else {
            params = {
                rule: paramsOrFirst as string,
                days: rest[0] as number,
                enabled: rest[1] as boolean,
                factor: rest[2] as number,
                minOrders: rest[3] as number,
                minValue: rest[4] as number,
                percent: rest[5] as number,
                priority: rest[6] as number,
                idempotencyKey: rest[7] as string            
            };
        }
        
        const rule = params.rule;
        const days = params.days;
        const enabled = params.enabled;
        const factor = params.factor;
        const minOrders = params.minOrders;
        const minValue = params.minValue;
        const percent = params.percent;
        const priority = params.priority;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rule === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rule"');
        }

        const apiPath = '/v1/signals/rules/{rule}'.replace('{rule}', encodeURIComponent(Client.simpleValue(rule)));
        const apiPayload: Payload = {};
        if (typeof days !== 'undefined') {
            apiPayload['days'] = days;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof minOrders !== 'undefined') {
            apiPayload['min_orders'] = minOrders;
        }
        if (typeof minValue !== 'undefined') {
            apiPayload['min_value'] = minValue;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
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

    /**
     *
     * @param {string} params.rule - One of the ten rule keys, e.g. quote_expiring.
     * @param {number} params.days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {number} params.factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} params.minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} params.minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} params.percent - Percent below the next bonus tier (rule 5).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsDryRunResult>}
     */
    signalsRulesDryRun(params: { rule: string, days?: number, factor?: number, minOrders?: number, minValue?: number, percent?: number, idempotencyKey?: string }): Promise<Models.SignalsDryRunResult>;
    /**
     *
     * @param {string} rule - One of the ten rule keys, e.g. quote_expiring.
     * @param {number} days - Days: before expiry (rule 2), to the end of the bonus period (rule 5), working days waited (rule 8).
     * @param {number} factor - How many times the usual gap between orders counts as a break (rule 4).
     * @param {number} minOrders - Orders in the last year a customer needs before rule 4 looks at them.
     * @param {number} minValue - Lowest cart value that makes a hint (rule 3).
     * @param {number} percent - Percent below the next bonus tier (rule 5).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsDryRunResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsRulesDryRun(rule: string, days?: number, factor?: number, minOrders?: number, minValue?: number, percent?: number, idempotencyKey?: string): Promise<Models.SignalsDryRunResult>;
    signalsRulesDryRun(
        paramsOrFirst: { rule: string, days?: number, factor?: number, minOrders?: number, minValue?: number, percent?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (number)?, (number)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.SignalsDryRunResult> {
        let params: { rule: string, days?: number, factor?: number, minOrders?: number, minValue?: number, percent?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rule: string, days?: number, factor?: number, minOrders?: number, minValue?: number, percent?: number, idempotencyKey?: string };
        } else {
            params = {
                rule: paramsOrFirst as string,
                days: rest[0] as number,
                factor: rest[1] as number,
                minOrders: rest[2] as number,
                minValue: rest[3] as number,
                percent: rest[4] as number,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const rule = params.rule;
        const days = params.days;
        const factor = params.factor;
        const minOrders = params.minOrders;
        const minValue = params.minValue;
        const percent = params.percent;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rule === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rule"');
        }

        const apiPath = '/v1/signals/rules/{rule}/dry-run'.replace('{rule}', encodeURIComponent(Client.simpleValue(rule)));
        const apiPayload: Payload = {};
        if (typeof days !== 'undefined') {
            apiPayload['days'] = days;
        }
        if (typeof factor !== 'undefined') {
            apiPayload['factor'] = factor;
        }
        if (typeof minOrders !== 'undefined') {
            apiPayload['min_orders'] = minOrders;
        }
        if (typeof minValue !== 'undefined') {
            apiPayload['min_value'] = minValue;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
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
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRunReport>}
     */
    signalsRun(params: { data: object, idempotencyKey?: string }): Promise<Models.SignalsRunReport>;
    /**
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsRunReport>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    signalsRun(data: object, idempotencyKey?: string): Promise<Models.SignalsRunReport>;
    signalsRun(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.SignalsRunReport> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/signals/run';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * A sales user needs revenexx.signals.team.read: at the level all every team is answered, below it only their own team. An operator reads every team and the unassigned count.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.SignalsTeamCounts>}
     */
    signalsTeamCounts(): Promise<Models.SignalsTeamCounts> {

        const apiPath = '/v1/signals/team/counts';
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
}
