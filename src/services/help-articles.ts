import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpAnchorsListSurface } from '../enums/help-anchors-list-surface';
import { HelpArticlesListStatus } from '../enums/help-articles-list-status';
import { HelpArticlesListAudience } from '../enums/help-articles-list-audience';

export class HelpArticles {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The merchant's articles in every state.
     *
     * @param {HelpAnchorsListSurface} params.surface - Only this surface.
     * @param {HelpArticlesListStatus} params.status - Only this status.
     * @param {HelpArticlesListAudience} params.audience - Only this audience.
     * @param {string} params.key - Only this key.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticlePage>}
     */
    helpArticlesList(params?: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpArticlePage>;
    /**
     * The merchant's articles in every state.
     *
     * @param {HelpAnchorsListSurface} surface - Only this surface.
     * @param {HelpArticlesListStatus} status - Only this status.
     * @param {HelpArticlesListAudience} audience - Only this audience.
     * @param {string} key - Only this key.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticlePage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesList(surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string): Promise<Models.HelpArticlePage>;
    helpArticlesList(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string } | HelpAnchorsListSurface,
        ...rest: [(HelpArticlesListStatus)?, (HelpArticlesListAudience)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.HelpArticlePage> {
        let params: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst || 'status' in paramsOrFirst || 'audience' in paramsOrFirst || 'key' in paramsOrFirst || 'limit' in paramsOrFirst || 'offset' in paramsOrFirst || 'order' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, audience?: HelpArticlesListAudience, key?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface,
                status: rest[0] as HelpArticlesListStatus,
                audience: rest[1] as HelpArticlesListAudience,
                key: rest[2] as string,
                limit: rest[3] as number,
                offset: rest[4] as number,
                order: rest[5] as string            
            };
        }
        
        const surface = params.surface;
        const status = params.status;
        const audience = params.audience;
        const key = params.key;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/help/articles';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "audience", audience);
        Client.appendQuery(uri, "key", key);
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
     * Created as a draft.
     *
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {Record<string, string | null> | null} params.title - One text per language.
     * @param {HelpArticlesListAudience} params.audience - Everyone, or signed-in people only.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string[]} params.keywords - Further words the search finds it by.
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.tourKey - A tour that shows the same thing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesCreate(params: { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, tourKey?: string, idempotencyKey?: string }): Promise<Models.HelpArticle>;
    /**
     * Created as a draft.
     *
     * @param {string} key - Names the record in links and progress. Chosen once.
     * @param {Record<string, string | null> | null} title - One text per language.
     * @param {HelpArticlesListAudience} audience - Everyone, or signed-in people only.
     * @param {Record<string, string | null>} body - One text per language.
     * @param {string[]} keywords - Further words the search finds it by.
     * @param {string[]} pages - The pages it belongs to: shown first there.
     * @param {number} position - The order, ascending.
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {string} tourKey - A tour that shows the same thing.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesCreate(key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, tourKey?: string, idempotencyKey?: string): Promise<Models.HelpArticle>;
    helpArticlesCreate(
        paramsOrFirst: { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, tourKey?: string, idempotencyKey?: string } | string,
        ...rest: [(Record<string, string | null> | null)?, (HelpArticlesListAudience)?, (Record<string, string | null>)?, (string[])?, (string[])?, (number)?, (HelpAnchorsListSurface)?, (string)?, (string)?]    
    ): Promise<Models.HelpArticle> {
        let params: { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, tourKey?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, title: Record<string, string | null> | null, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, tourKey?: string, idempotencyKey?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                title: rest[0] as Record<string, string | null> | null,
                audience: rest[1] as HelpArticlesListAudience,
                body: rest[2] as Record<string, string | null>,
                keywords: rest[3] as string[],
                pages: rest[4] as string[],
                position: rest[5] as number,
                surface: rest[6] as HelpAnchorsListSurface,
                tourKey: rest[7] as string,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const key = params.key;
        const title = params.title;
        const audience = params.audience;
        const body = params.body;
        const keywords = params.keywords;
        const pages = params.pages;
        const position = params.position;
        const surface = params.surface;
        const tourKey = params.tourKey;
        const idempotencyKey = params.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/help/articles';
        const apiPayload: Payload = {};
        if (typeof audience !== 'undefined') {
            apiPayload['audience'] = audience;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof keywords !== 'undefined') {
            apiPayload['keywords'] = keywords;
        }
        if (typeof pages !== 'undefined') {
            apiPayload['pages'] = pages;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tourKey !== 'undefined') {
            apiPayload['tour_key'] = tourKey;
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
     * @param {string} params.id - The article's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticleDeleted>}
     */
    helpArticlesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpArticleDeleted>;
    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} id - The article's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticleDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesDelete(id: string, idempotencyKey?: string): Promise<Models.HelpArticleDeleted>;
    helpArticlesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpArticleDeleted> {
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

        const apiPath = '/v1/help/articles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One article as the merchant wrote it, in every language.
     *
     * @param {string} params.id - The article's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesGet(params: { id: string }): Promise<Models.HelpArticle>;
    /**
     * One article as the merchant wrote it, in every language.
     *
     * @param {string} id - The article's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesGet(id: string): Promise<Models.HelpArticle>;
    helpArticlesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.HelpArticle> {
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

        const apiPath = '/v1/help/articles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - The article's id.
     * @param {HelpArticlesListAudience} params.audience - Everyone, or signed-in people only.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {string[]} params.keywords - Further words the search finds it by.
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.tourKey - A tour that shows the same thing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesUpdate(params: { id: string, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, key?: string, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, tourKey?: string, idempotencyKey?: string }): Promise<Models.HelpArticle>;
    /**
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} id - The article's id.
     * @param {HelpArticlesListAudience} audience - Everyone, or signed-in people only.
     * @param {Record<string, string | null>} body - One text per language.
     * @param {string} key - Names the record in links and progress. Chosen once.
     * @param {string[]} keywords - Further words the search finds it by.
     * @param {string[]} pages - The pages it belongs to: shown first there.
     * @param {number} position - The order, ascending.
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} title - One text per language.
     * @param {string} tourKey - A tour that shows the same thing.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesUpdate(id: string, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, key?: string, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, tourKey?: string, idempotencyKey?: string): Promise<Models.HelpArticle>;
    helpArticlesUpdate(
        paramsOrFirst: { id: string, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, key?: string, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, tourKey?: string, idempotencyKey?: string } | string,
        ...rest: [(HelpArticlesListAudience)?, (Record<string, string | null>)?, (string)?, (string[])?, (string[])?, (number)?, (HelpAnchorsListSurface)?, (Record<string, string | null>)?, (string)?, (string)?]    
    ): Promise<Models.HelpArticle> {
        let params: { id: string, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, key?: string, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, tourKey?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, audience?: HelpArticlesListAudience, body?: Record<string, string | null>, key?: string, keywords?: string[], pages?: string[], position?: number, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, tourKey?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                audience: rest[0] as HelpArticlesListAudience,
                body: rest[1] as Record<string, string | null>,
                key: rest[2] as string,
                keywords: rest[3] as string[],
                pages: rest[4] as string[],
                position: rest[5] as number,
                surface: rest[6] as HelpAnchorsListSurface,
                title: rest[7] as Record<string, string | null>,
                tourKey: rest[8] as string,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const id = params.id;
        const audience = params.audience;
        const body = params.body;
        const key = params.key;
        const keywords = params.keywords;
        const pages = params.pages;
        const position = params.position;
        const surface = params.surface;
        const title = params.title;
        const tourKey = params.tourKey;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/articles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof audience !== 'undefined') {
            apiPayload['audience'] = audience;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof keywords !== 'undefined') {
            apiPayload['keywords'] = keywords;
        }
        if (typeof pages !== 'undefined') {
            apiPayload['pages'] = pages;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tourKey !== 'undefined') {
            apiPayload['tour_key'] = tourKey;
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
     * No longer shown; the text stays.
     *
     * @param {string} params.id - The article's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpArticle>;
    /**
     * No longer shown; the text stays.
     *
     * @param {string} id - The article's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesArchive(id: string, idempotencyKey?: string): Promise<Models.HelpArticle>;
    helpArticlesArchive(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpArticle> {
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

        const apiPath = '/v1/help/articles/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Shown from now on.
     *
     * @param {string} params.id - The article's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesPublish(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpArticle>;
    /**
     * Shown from now on.
     *
     * @param {string} id - The article's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpArticlesPublish(id: string, idempotencyKey?: string): Promise<Models.HelpArticle>;
    helpArticlesPublish(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpArticle> {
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

        const apiPath = '/v1/help/articles/{id}/publish'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
