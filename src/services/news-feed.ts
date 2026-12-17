import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class NewsFeed {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The entries and announcements that address the signed-in person, pinned and unread important ones first, then newest first. `archived=true` lists the archive instead. `locale` picks a translation of an announcement where one exists. An announcement is listed while it is published and inside its validity; one whose category the person muted in the inbox is left out unless it requires acknowledgement. A buyer's inbox answers 404 `inbox_off` when the merchant switched the shop's inbox off.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {boolean} params.archived - List the archived entries instead.
     * @param {string} params.locale - The language to show announcements in, where translated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxPage>}
     */
    newsFeedList(params?: { limit?: number, offset?: number, archived?: boolean, locale?: string }): Promise<Models.InboxPage>;
    /**
     * The entries and announcements that address the signed-in person, pinned and unread important ones first, then newest first. `archived=true` lists the archive instead. `locale` picks a translation of an announcement where one exists. An announcement is listed while it is published and inside its validity; one whose category the person muted in the inbox is left out unless it requires acknowledgement. A buyer's inbox answers 404 `inbox_off` when the merchant switched the shop's inbox off.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {boolean} archived - List the archived entries instead.
     * @param {string} locale - The language to show announcements in, where translated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedList(limit?: number, offset?: number, archived?: boolean, locale?: string): Promise<Models.InboxPage>;
    newsFeedList(
        paramsOrFirst?: { limit?: number, offset?: number, archived?: boolean, locale?: string } | number,
        ...rest: [(number)?, (boolean)?, (string)?]    
    ): Promise<Models.InboxPage> {
        let params: { limit?: number, offset?: number, archived?: boolean, locale?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, archived?: boolean, locale?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                archived: rest[1] as boolean,
                locale: rest[2] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const archived = params.archived;
        const locale = params.locale;


        const apiPath = '/v1/news/my/feed';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "archived", archived);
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
     * Marks every unread entry and announcement of the caller's inbox opened, for the caller only.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReadAll>}
     */
    newsFeedReadAll(params?: { idempotencyKey?: string }): Promise<Models.ReadAll>;
    /**
     * Marks every unread entry and announcement of the caller's inbox opened, for the caller only.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReadAll>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedReadAll(idempotencyKey?: string): Promise<Models.ReadAll>;
    newsFeedReadAll(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.ReadAll> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/news/my/feed/read-all';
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
     * One entry, if it addresses the caller; 404 otherwise, whether it exists or not.
     *
     * @param {string} params.id - The entry's or the announcement's id.
     * @param {string} params.locale - The language to show it in, where translated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     */
    newsFeedGet(params: { id: string, locale?: string }): Promise<Models.InboxEntry>;
    /**
     * One entry, if it addresses the caller; 404 otherwise, whether it exists or not.
     *
     * @param {string} id - The entry's or the announcement's id.
     * @param {string} locale - The language to show it in, where translated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedGet(id: string, locale?: string): Promise<Models.InboxEntry>;
    newsFeedGet(
        paramsOrFirst: { id: string, locale?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.InboxEntry> {
        let params: { id: string, locale?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, locale?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                locale: rest[0] as string            
            };
        }
        
        const id = params.id;
        const locale = params.locale;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/news/my/feed/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Records that the caller acknowledged the announcement (and opened it). An entry caused by an event is not acknowledged: 409 `not_acknowledgeable`. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} params.id - The entry's or the announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     */
    newsFeedAcknowledge(params: { id: string, idempotencyKey?: string }): Promise<Models.InboxEntry>;
    /**
     * Records that the caller acknowledged the announcement (and opened it). An entry caused by an event is not acknowledged: 409 `not_acknowledgeable`. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} id - The entry's or the announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedAcknowledge(id: string, idempotencyKey?: string): Promise<Models.InboxEntry>;
    newsFeedAcknowledge(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.InboxEntry> {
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

        const apiPath = '/v1/news/my/feed/{id}/acknowledge'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Moves the entry to the caller's archive. The author's receipts never show it. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} params.id - The entry's or the announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     */
    newsFeedArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.InboxEntry>;
    /**
     * Moves the entry to the caller's archive. The author's receipts never show it. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} id - The entry's or the announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedArchive(id: string, idempotencyKey?: string): Promise<Models.InboxEntry>;
    newsFeedArchive(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.InboxEntry> {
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

        const apiPath = '/v1/news/my/feed/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Marks the entry opened for the caller. The first time is kept. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} params.id - The entry's or the announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     */
    newsFeedRead(params: { id: string, idempotencyKey?: string }): Promise<Models.InboxEntry>;
    /**
     * Marks the entry opened for the caller. The first time is kept. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} id - The entry's or the announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedRead(id: string, idempotencyKey?: string): Promise<Models.InboxEntry>;
    newsFeedRead(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.InboxEntry> {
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

        const apiPath = '/v1/news/my/feed/{id}/read'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Brings the entry back to the caller's inbox. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} params.id - The entry's or the announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     */
    newsFeedUnarchive(params: { id: string, idempotencyKey?: string }): Promise<Models.InboxEntry>;
    /**
     * Brings the entry back to the caller's inbox. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} id - The entry's or the announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedUnarchive(id: string, idempotencyKey?: string): Promise<Models.InboxEntry>;
    newsFeedUnarchive(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.InboxEntry> {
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

        const apiPath = '/v1/news/my/feed/{id}/unarchive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Takes the caller's opened mark back. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} params.id - The entry's or the announcement's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     */
    newsFeedUnread(params: { id: string, idempotencyKey?: string }): Promise<Models.InboxEntry>;
    /**
     * Takes the caller's opened mark back. Marks are the caller's own; nobody else's state changes.
     *
     * @param {string} id - The entry's or the announcement's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.InboxEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    newsFeedUnread(id: string, idempotencyKey?: string): Promise<Models.InboxEntry>;
    newsFeedUnread(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.InboxEntry> {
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

        const apiPath = '/v1/news/my/feed/{id}/unread'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * How many entries of the inbox are unread, and how many announcements still wait for the person's acknowledgement.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.UnreadCount>}
     */
    newsFeedUnreadCount(): Promise<Models.UnreadCount> {

        const apiPath = '/v1/news/my/unread-count';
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
