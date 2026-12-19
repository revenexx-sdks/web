import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { DoneWhen } from '../enums/done-when';
import { HelpAnchorsListSurface } from '../enums/help-anchors-list-surface';
import { HelpArticlesListStatus } from '../enums/help-articles-list-status';

export class HelpChecklists {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The merchant's items in every state.
     *
     * @param {string} params.checklistId - Only this checklist_id.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItemPage>}
     */
    helpChecklistsItemsList(params?: { checklistId?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpItemPage>;
    /**
     * The merchant's items in every state.
     *
     * @param {string} checklistId - Only this checklist_id.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItemPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsItemsList(checklistId?: string, limit?: number, offset?: number, order?: string): Promise<Models.HelpItemPage>;
    helpChecklistsItemsList(
        paramsOrFirst?: { checklistId?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(number)?, (number)?, (string)?]    
    ): Promise<Models.HelpItemPage> {
        let params: { checklistId?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { checklistId?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                checklistId: paramsOrFirst as string,
                limit: rest[0] as number,
                offset: rest[1] as number,
                order: rest[2] as string            
            };
        }
        
        const checklistId = params.checklistId;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/help/checklist-items';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "checklist_id", checklistId);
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
     * @param {string} params.checklistId - 
     * @param {Record<string, string | null> | null} params.title - One text per language.
     * @param {DoneWhen} params.doneWhen - What completes the item.
     * @param {string} params.xpath - A page of the surface.
     * @param {number} params.position - The order, ascending.
     * @param {string} params.tourId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     */
    helpChecklistsItemsCreate(params: { checklistId: string, title: Record<string, string | null> | null, doneWhen?: DoneWhen, xpath?: string, position?: number, tourId?: string, idempotencyKey?: string }): Promise<Models.HelpItem>;
    /**
     * Added at the end unless a position is given.
     *
     * @param {string} checklistId - 
     * @param {Record<string, string | null> | null} title - One text per language.
     * @param {DoneWhen} doneWhen - What completes the item.
     * @param {string} xpath - A page of the surface.
     * @param {number} position - The order, ascending.
     * @param {string} tourId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsItemsCreate(checklistId: string, title: Record<string, string | null> | null, doneWhen?: DoneWhen, xpath?: string, position?: number, tourId?: string, idempotencyKey?: string): Promise<Models.HelpItem>;
    helpChecklistsItemsCreate(
        paramsOrFirst: { checklistId: string, title: Record<string, string | null> | null, doneWhen?: DoneWhen, xpath?: string, position?: number, tourId?: string, idempotencyKey?: string } | string,
        ...rest: [(Record<string, string | null> | null)?, (DoneWhen)?, (string)?, (number)?, (string)?, (string)?]    
    ): Promise<Models.HelpItem> {
        let params: { checklistId: string, title: Record<string, string | null> | null, doneWhen?: DoneWhen, xpath?: string, position?: number, tourId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { checklistId: string, title: Record<string, string | null> | null, doneWhen?: DoneWhen, xpath?: string, position?: number, tourId?: string, idempotencyKey?: string };
        } else {
            params = {
                checklistId: paramsOrFirst as string,
                title: rest[0] as Record<string, string | null> | null,
                doneWhen: rest[1] as DoneWhen,
                xpath: rest[2] as string,
                position: rest[3] as number,
                tourId: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const checklistId = params.checklistId;
        const title = params.title;
        const doneWhen = params.doneWhen;
        const xpath = params.xpath;
        const position = params.position;
        const tourId = params.tourId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof checklistId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "checklistId"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/help/checklist-items';
        const apiPayload: Payload = {};
        if (typeof checklistId !== 'undefined') {
            apiPayload['checklist_id'] = checklistId;
        }
        if (typeof doneWhen !== 'undefined') {
            apiPayload['done_when'] = doneWhen;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tourId !== 'undefined') {
            apiPayload['tour_id'] = tourId;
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
     * @param {string} params.id - The item's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItemDeleted>}
     */
    helpChecklistsItemsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpItemDeleted>;
    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} id - The item's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItemDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsItemsDelete(id: string, idempotencyKey?: string): Promise<Models.HelpItemDeleted>;
    helpChecklistsItemsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpItemDeleted> {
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

        const apiPath = '/v1/help/checklist-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One item as the merchant wrote it, in every language.
     *
     * @param {string} params.id - The item's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     */
    helpChecklistsItemsGet(params: { id: string }): Promise<Models.HelpItem>;
    /**
     * One item as the merchant wrote it, in every language.
     *
     * @param {string} id - The item's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsItemsGet(id: string): Promise<Models.HelpItem>;
    helpChecklistsItemsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.HelpItem> {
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

        const apiPath = '/v1/help/checklist-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - The item's id.
     * @param {string} params.checklistId - 
     * @param {DoneWhen} params.doneWhen - What completes the item.
     * @param {string} params.xpath - A page of the surface.
     * @param {number} params.position - The order, ascending.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.tourId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     */
    helpChecklistsItemsUpdate(params: { id: string, checklistId?: string, doneWhen?: DoneWhen, xpath?: string, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string }): Promise<Models.HelpItem>;
    /**
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} id - The item's id.
     * @param {string} checklistId - 
     * @param {DoneWhen} doneWhen - What completes the item.
     * @param {string} xpath - A page of the surface.
     * @param {number} position - The order, ascending.
     * @param {Record<string, string | null>} title - One text per language.
     * @param {string} tourId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsItemsUpdate(id: string, checklistId?: string, doneWhen?: DoneWhen, xpath?: string, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string): Promise<Models.HelpItem>;
    helpChecklistsItemsUpdate(
        paramsOrFirst: { id: string, checklistId?: string, doneWhen?: DoneWhen, xpath?: string, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (DoneWhen)?, (string)?, (number)?, (Record<string, string | null>)?, (string)?, (string)?]    
    ): Promise<Models.HelpItem> {
        let params: { id: string, checklistId?: string, doneWhen?: DoneWhen, xpath?: string, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, checklistId?: string, doneWhen?: DoneWhen, xpath?: string, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                checklistId: rest[0] as string,
                doneWhen: rest[1] as DoneWhen,
                xpath: rest[2] as string,
                position: rest[3] as number,
                title: rest[4] as Record<string, string | null>,
                tourId: rest[5] as string,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const id = params.id;
        const checklistId = params.checklistId;
        const doneWhen = params.doneWhen;
        const xpath = params.xpath;
        const position = params.position;
        const title = params.title;
        const tourId = params.tourId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/checklist-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof checklistId !== 'undefined') {
            apiPayload['checklist_id'] = checklistId;
        }
        if (typeof doneWhen !== 'undefined') {
            apiPayload['done_when'] = doneWhen;
        }
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof tourId !== 'undefined') {
            apiPayload['tour_id'] = tourId;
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
     * The merchant's checklists in every state.
     *
     * @param {HelpAnchorsListSurface} params.surface - Only this surface.
     * @param {HelpArticlesListStatus} params.status - Only this status.
     * @param {string} params.key - Only this key.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklistPage>}
     */
    helpChecklistsList(params?: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, key?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpChecklistPage>;
    /**
     * The merchant's checklists in every state.
     *
     * @param {HelpAnchorsListSurface} surface - Only this surface.
     * @param {HelpArticlesListStatus} status - Only this status.
     * @param {string} key - Only this key.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklistPage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsList(surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, key?: string, limit?: number, offset?: number, order?: string): Promise<Models.HelpChecklistPage>;
    helpChecklistsList(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, key?: string, limit?: number, offset?: number, order?: string } | HelpAnchorsListSurface,
        ...rest: [(HelpArticlesListStatus)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<Models.HelpChecklistPage> {
        let params: { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, key?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst || 'status' in paramsOrFirst || 'key' in paramsOrFirst || 'limit' in paramsOrFirst || 'offset' in paramsOrFirst || 'order' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface, status?: HelpArticlesListStatus, key?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface,
                status: rest[0] as HelpArticlesListStatus,
                key: rest[1] as string,
                limit: rest[2] as number,
                offset: rest[3] as number,
                order: rest[4] as string            
            };
        }
        
        const surface = params.surface;
        const status = params.status;
        const key = params.key;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/help/checklists';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "status", status);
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
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsCreate(params: { key: string, title: Record<string, string | null> | null, surface?: HelpAnchorsListSurface, idempotencyKey?: string }): Promise<Models.HelpChecklist>;
    /**
     * Created as a draft.
     *
     * @param {string} key - Names the record in links and progress. Chosen once.
     * @param {Record<string, string | null> | null} title - One text per language.
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsCreate(key: string, title: Record<string, string | null> | null, surface?: HelpAnchorsListSurface, idempotencyKey?: string): Promise<Models.HelpChecklist>;
    helpChecklistsCreate(
        paramsOrFirst: { key: string, title: Record<string, string | null> | null, surface?: HelpAnchorsListSurface, idempotencyKey?: string } | string,
        ...rest: [(Record<string, string | null> | null)?, (HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.HelpChecklist> {
        let params: { key: string, title: Record<string, string | null> | null, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, title: Record<string, string | null> | null, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                title: rest[0] as Record<string, string | null> | null,
                surface: rest[1] as HelpAnchorsListSurface,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const key = params.key;
        const title = params.title;
        const surface = params.surface;
        const idempotencyKey = params.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/help/checklists';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * @param {string} params.id - The checklist's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklistDeleted>}
     */
    helpChecklistsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpChecklistDeleted>;
    /**
     * Deleted for good, with what belongs to it. Standard content does not come back.
     *
     * @param {string} id - The checklist's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklistDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsDelete(id: string, idempotencyKey?: string): Promise<Models.HelpChecklistDeleted>;
    helpChecklistsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpChecklistDeleted> {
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

        const apiPath = '/v1/help/checklists/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One checklist as the merchant wrote it, in every language.
     *
     * @param {string} params.id - The checklist's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsGet(params: { id: string }): Promise<Models.HelpChecklist>;
    /**
     * One checklist as the merchant wrote it, in every language.
     *
     * @param {string} id - The checklist's id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsGet(id: string): Promise<Models.HelpChecklist>;
    helpChecklistsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.HelpChecklist> {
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

        const apiPath = '/v1/help/checklists/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - The checklist's id.
     * @param {string} params.key - Names the record in links and progress. Chosen once.
     * @param {HelpAnchorsListSurface} params.surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsUpdate(params: { id: string, key?: string, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string }): Promise<Models.HelpChecklist>;
    /**
     * Only what the body names changes; a text is replaced with all its languages.
     *
     * @param {string} id - The checklist's id.
     * @param {string} key - Names the record in links and progress. Chosen once.
     * @param {HelpAnchorsListSurface} surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} title - One text per language.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsUpdate(id: string, key?: string, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string): Promise<Models.HelpChecklist>;
    helpChecklistsUpdate(
        paramsOrFirst: { id: string, key?: string, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string } | string,
        ...rest: [(string)?, (HelpAnchorsListSurface)?, (Record<string, string | null>)?, (string)?]    
    ): Promise<Models.HelpChecklist> {
        let params: { id: string, key?: string, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, key?: string, surface?: HelpAnchorsListSurface, title?: Record<string, string | null>, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                key: rest[0] as string,
                surface: rest[1] as HelpAnchorsListSurface,
                title: rest[2] as Record<string, string | null>,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const key = params.key;
        const surface = params.surface;
        const title = params.title;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/help/checklists/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * No longer shown.
     *
     * @param {string} params.id - The checklist's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpChecklist>;
    /**
     * No longer shown.
     *
     * @param {string} id - The checklist's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsArchive(id: string, idempotencyKey?: string): Promise<Models.HelpChecklist>;
    helpChecklistsArchive(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpChecklist> {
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

        const apiPath = '/v1/help/checklists/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * It takes over from the one that was live on the same surface.
     *
     * @param {string} params.id - The checklist's id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsPublish(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpChecklist>;
    /**
     * It takes over from the one that was live on the same surface.
     *
     * @param {string} id - The checklist's id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpChecklistsPublish(id: string, idempotencyKey?: string): Promise<Models.HelpChecklist>;
    helpChecklistsPublish(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.HelpChecklist> {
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

        const apiPath = '/v1/help/checklists/{id}/publish'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
