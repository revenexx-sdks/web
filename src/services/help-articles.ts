import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpSurface } from '../enums/help-surface';
import { HelpStatus } from '../enums/help-status';
import { HelpAudience } from '../enums/help-audience';
import { HelpArticleWriteAudience } from '../enums/help-article-write-audience';
import { HelpArticleWriteSurface } from '../enums/help-article-write-surface';
import { HelpArticleChangeAudience } from '../enums/help-article-change-audience';
import { HelpArticleChangeSurface } from '../enums/help-article-change-surface';

export class HelpArticles {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The merchant's articles in every state.
     *
     * @param {HelpSurface} params.surface - Only this surface.
     * @param {HelpStatus} params.status - Only this status.
     * @param {HelpAudience} params.audience - Only this audience.
     * @param {string} params.key - Only this key.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticlePage>}
     */
    helpArticlesList(params?: { surface?: HelpSurface, status?: HelpStatus, audience?: HelpAudience, key?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpArticlePage> {
        Client.onlyParams(arguments, ['surface', 'status', 'audience', 'key', 'limit', 'offset', 'order']);
        const surface = params?.surface;
        const status = params?.status;
        const audience = params?.audience;
        const key = params?.key;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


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
     * @param {HelpArticleWriteAudience} params.audience - Everyone, or signed-in people only.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string[]} params.keywords - Further words the search finds it by.
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {HelpArticleWriteSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.tourKey - A tour that shows the same thing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesCreate(params: { key: string, title: Record<string, string | null> | null, audience?: HelpArticleWriteAudience, body?: Record<string, string | null>, keywords?: string[], pages?: string[], position?: number, surface?: HelpArticleWriteSurface, tourKey?: string, idempotencyKey?: string }): Promise<Models.HelpArticle> {
        Client.onlyParams(arguments, ['key', 'title', 'audience', 'body', 'keywords', 'pages', 'position', 'surface', 'tourKey', 'idempotencyKey']);
        const key = params?.key;
        const title = params?.title;
        const audience = params?.audience;
        const body = params?.body;
        const keywords = params?.keywords;
        const pages = params?.pages;
        const position = params?.position;
        const surface = params?.surface;
        const tourKey = params?.tourKey;
        const idempotencyKey = params?.idempotencyKey;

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
    helpArticlesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpArticleDeleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpArticlesGet(params: { id: string }): Promise<Models.HelpArticle> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
     * @param {HelpArticleChangeAudience} params.audience - Everyone, or signed-in people only.
     * @param {Record<string, string | null>} params.body - One text per language.
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {string[]} params.keywords - Further words the search finds it by.
     * @param {string[]} params.pages - The pages it belongs to: shown first there.
     * @param {number} params.position - The order, ascending.
     * @param {HelpArticleChangeSurface} params.surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.tourKey - A tour that shows the same thing.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpArticle>}
     */
    helpArticlesUpdate(params: { id: string, audience?: HelpArticleChangeAudience, body?: Record<string, string | null>, key?: string, keywords?: string[], pages?: string[], position?: number, surface?: HelpArticleChangeSurface, title?: Record<string, string | null>, tourKey?: string, idempotencyKey?: string }): Promise<Models.HelpArticle> {
        Client.onlyParams(arguments, ['id', 'audience', 'body', 'key', 'keywords', 'pages', 'position', 'surface', 'title', 'tourKey', 'idempotencyKey']);
        const id = params?.id;
        const audience = params?.audience;
        const body = params?.body;
        const key = params?.key;
        const keywords = params?.keywords;
        const pages = params?.pages;
        const position = params?.position;
        const surface = params?.surface;
        const title = params?.title;
        const tourKey = params?.tourKey;
        const idempotencyKey = params?.idempotencyKey;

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
    helpArticlesArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpArticle> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpArticlesPublish(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpArticle> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
