import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpItemWriteDoneWhen } from '../enums/help-item-write-done-when';
import { HelpItemChangeDoneWhen } from '../enums/help-item-change-done-when';
import { HelpSurface } from '../enums/help-surface';
import { HelpStatus } from '../enums/help-status';
import { HelpChecklistWriteSurface } from '../enums/help-checklist-write-surface';
import { HelpChecklistChangeSurface } from '../enums/help-checklist-change-surface';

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
    helpChecklistsItemsList(params?: { checklistId?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpItemPage> {
        Client.onlyParams(arguments, ['checklistId', 'limit', 'offset', 'order']);
        const checklistId = params?.checklistId;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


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
     * @param {HelpItemWriteDoneWhen} params.doneWhen - What completes the item.
     * @param {string} params.xpath - A page of the surface.
     * @param {number} params.position - The order, ascending.
     * @param {string} params.tourId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpItem>}
     */
    helpChecklistsItemsCreate(params: { checklistId: string, title: Record<string, string | null> | null, doneWhen?: HelpItemWriteDoneWhen, xpath?: string, position?: number, tourId?: string, idempotencyKey?: string }): Promise<Models.HelpItem> {
        Client.onlyParams(arguments, ['checklistId', 'title', 'doneWhen', 'xpath', 'position', 'tourId', 'idempotencyKey']);
        const checklistId = params?.checklistId;
        const title = params?.title;
        const doneWhen = params?.doneWhen;
        const xpath = params?.xpath;
        const position = params?.position;
        const tourId = params?.tourId;
        const idempotencyKey = params?.idempotencyKey;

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
    helpChecklistsItemsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpItemDeleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpChecklistsItemsGet(params: { id: string }): Promise<Models.HelpItem> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
     * @param {HelpItemChangeDoneWhen} params.doneWhen - What completes the item.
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
    helpChecklistsItemsUpdate(params: { id: string, checklistId?: string, doneWhen?: HelpItemChangeDoneWhen, xpath?: string, position?: number, title?: Record<string, string | null>, tourId?: string, idempotencyKey?: string }): Promise<Models.HelpItem> {
        Client.onlyParams(arguments, ['id', 'checklistId', 'doneWhen', 'xpath', 'position', 'title', 'tourId', 'idempotencyKey']);
        const id = params?.id;
        const checklistId = params?.checklistId;
        const doneWhen = params?.doneWhen;
        const xpath = params?.xpath;
        const position = params?.position;
        const title = params?.title;
        const tourId = params?.tourId;
        const idempotencyKey = params?.idempotencyKey;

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
     * @param {HelpSurface} params.surface - Only this surface.
     * @param {HelpStatus} params.status - Only this status.
     * @param {string} params.key - Only this key.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort as 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklistPage>}
     */
    helpChecklistsList(params?: { surface?: HelpSurface, status?: HelpStatus, key?: string, limit?: number, offset?: number, order?: string }): Promise<Models.HelpChecklistPage> {
        Client.onlyParams(arguments, ['surface', 'status', 'key', 'limit', 'offset', 'order']);
        const surface = params?.surface;
        const status = params?.status;
        const key = params?.key;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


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
     * @param {HelpChecklistWriteSurface} params.surface - Where it is shown. Chosen once.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsCreate(params: { key: string, title: Record<string, string | null> | null, surface?: HelpChecklistWriteSurface, idempotencyKey?: string }): Promise<Models.HelpChecklist> {
        Client.onlyParams(arguments, ['key', 'title', 'surface', 'idempotencyKey']);
        const key = params?.key;
        const title = params?.title;
        const surface = params?.surface;
        const idempotencyKey = params?.idempotencyKey;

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
    helpChecklistsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpChecklistDeleted> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpChecklistsGet(params: { id: string }): Promise<Models.HelpChecklist> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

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
     * @param {HelpChecklistChangeSurface} params.surface - Where it is shown. Chosen once.
     * @param {Record<string, string | null>} params.title - One text per language.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpChecklist>}
     */
    helpChecklistsUpdate(params: { id: string, key?: string, surface?: HelpChecklistChangeSurface, title?: Record<string, string | null>, idempotencyKey?: string }): Promise<Models.HelpChecklist> {
        Client.onlyParams(arguments, ['id', 'key', 'surface', 'title', 'idempotencyKey']);
        const id = params?.id;
        const key = params?.key;
        const surface = params?.surface;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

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
    helpChecklistsArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpChecklist> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
    helpChecklistsPublish(params: { id: string, idempotencyKey?: string }): Promise<Models.HelpChecklist> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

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
