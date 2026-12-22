import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsTasksListOrder } from '../enums/visits-tasks-list-order';
import { VisitsTasksListState } from '../enums/visits-tasks-list-state';
import { VisitsTasksListSource } from '../enums/visits-tasks-list-source';
import { TaskCreateLinkKind } from '../enums/task-create-link-kind';
import { TaskUpdateLinkKind } from '../enums/task-update-link-kind';

export class VisitsTasks {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The one task list: a sales user's own and those in the scope of their right to read tasks; a Cockpit user all. `reassign=true` is the queue to re-assign.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsTasksListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.assignee - Only this assignee.
     * @param {VisitsTasksListState} params.state - Only this state.
     * @param {string} params.organizationId - Only this customer.
     * @param {string} params.contactId - Only this contact.
     * @param {string} params.linkKind - Only this link kind.
     * @param {string} params.linkId - Only this linked record.
     * @param {VisitsTasksListSource} params.source - Only this source.
     * @param {boolean} params.reassign - The queue to re-assign.
     * @param {string} params.contactEventId - The task of this timeline follow-up.
     * @param {string} params.dueBefore - Due at or before this moment.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TaskList>}
     */
    visitsTasksList(params?: { limit?: number, offset?: number, order?: VisitsTasksListOrder, assignee?: string, state?: VisitsTasksListState, organizationId?: string, contactId?: string, linkKind?: string, linkId?: string, source?: VisitsTasksListSource, reassign?: boolean, contactEventId?: string, dueBefore?: string }): Promise<Models.TaskList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'assignee', 'state', 'organizationId', 'contactId', 'linkKind', 'linkId', 'source', 'reassign', 'contactEventId', 'dueBefore']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const assignee = params?.assignee;
        const state = params?.state;
        const organizationId = params?.organizationId;
        const contactId = params?.contactId;
        const linkKind = params?.linkKind;
        const linkId = params?.linkId;
        const source = params?.source;
        const reassign = params?.reassign;
        const contactEventId = params?.contactEventId;
        const dueBefore = params?.dueBefore;


        const apiPath = '/v1/visits/tasks';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "assignee", assignee);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "link_kind", linkKind);
        Client.appendQuery(uri, "link_id", linkId);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "reassign", reassign);
        Client.appendQuery(uri, "contact_event_id", contactEventId);
        Client.appendQuery(uri, "due_before", dueBefore);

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
     * A task for oneself, or with the assign right for another person, who is told. A task naming a contact files one plain line in the customer timeline.
     *
     * @param {string} params.title - The title.
     * @param {string} params.assignee - The assignee; default the caller. Another person needs the assign right.
     * @param {string} params.clientId - A UUID the device made.
     * @param {string} params.contactId - The contact; files a line in the customer timeline.
     * @param {string} params.contactName - The contact's name.
     * @param {string} params.dueAt - When it is due.
     * @param {string} params.linkId - The id it points at.
     * @param {TaskCreateLinkKind} params.linkKind - What the task points at.
     * @param {string} params.note - A note.
     * @param {string} params.organizationId - The customer.
     * @param {string} params.remindAt - When to remind.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Task>}
     */
    visitsTasksCreate(params: { title: string, assignee?: string, clientId?: string, contactId?: string, contactName?: string, dueAt?: string, linkId?: string, linkKind?: TaskCreateLinkKind, note?: string, organizationId?: string, remindAt?: string, idempotencyKey?: string }): Promise<Models.Task> {
        Client.onlyParams(arguments, ['title', 'assignee', 'clientId', 'contactId', 'contactName', 'dueAt', 'linkId', 'linkKind', 'note', 'organizationId', 'remindAt', 'idempotencyKey']);
        const title = params?.title;
        const assignee = params?.assignee;
        const clientId = params?.clientId;
        const contactId = params?.contactId;
        const contactName = params?.contactName;
        const dueAt = params?.dueAt;
        const linkId = params?.linkId;
        const linkKind = params?.linkKind;
        const note = params?.note;
        const organizationId = params?.organizationId;
        const remindAt = params?.remindAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/visits/tasks';
        const apiPayload: Payload = {};
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof contactName !== 'undefined') {
            apiPayload['contact_name'] = contactName;
        }
        if (typeof dueAt !== 'undefined') {
            apiPayload['due_at'] = dueAt;
        }
        if (typeof linkId !== 'undefined') {
            apiPayload['link_id'] = linkId;
        }
        if (typeof linkKind !== 'undefined') {
            apiPayload['link_kind'] = linkKind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof remindAt !== 'undefined') {
            apiPayload['remind_at'] = remindAt;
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
     * One task in reach.
     *
     * @param {string} params.id - The task.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Task>}
     */
    visitsTasksGet(params: { id: string }): Promise<Models.Task> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/tasks/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes title, note, dates or link, based on the version read. A done task is refused with 409 task_done: done wins.
     *
     * @param {string} params.id - The task.
     * @param {string} params.assignee - The assignee; default the caller. Another person needs the assign right.
     * @param {string} params.clientId - A UUID the device made.
     * @param {string} params.contactId - The contact; files a line in the customer timeline.
     * @param {string} params.contactName - The contact's name.
     * @param {string} params.dueAt - When it is due.
     * @param {string} params.linkId - The id it points at.
     * @param {TaskUpdateLinkKind} params.linkKind - What the task points at.
     * @param {string} params.note - A note.
     * @param {string} params.organizationId - The customer.
     * @param {string} params.remindAt - When to remind.
     * @param {string} params.title - The title.
     * @param {number} params.version - The version this change was based on; an outdated one answers 409 version_conflict. Without it the change applies to the record as it is now (a Cockpit form).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Task>}
     */
    visitsTasksUpdate(params: { id: string, assignee?: string, clientId?: string, contactId?: string, contactName?: string, dueAt?: string, linkId?: string, linkKind?: TaskUpdateLinkKind, note?: string, organizationId?: string, remindAt?: string, title?: string, version?: number, idempotencyKey?: string }): Promise<Models.Task> {
        Client.onlyParams(arguments, ['id', 'assignee', 'clientId', 'contactId', 'contactName', 'dueAt', 'linkId', 'linkKind', 'note', 'organizationId', 'remindAt', 'title', 'version', 'idempotencyKey']);
        const id = params?.id;
        const assignee = params?.assignee;
        const clientId = params?.clientId;
        const contactId = params?.contactId;
        const contactName = params?.contactName;
        const dueAt = params?.dueAt;
        const linkId = params?.linkId;
        const linkKind = params?.linkKind;
        const note = params?.note;
        const organizationId = params?.organizationId;
        const remindAt = params?.remindAt;
        const title = params?.title;
        const version = params?.version;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/tasks/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof contactName !== 'undefined') {
            apiPayload['contact_name'] = contactName;
        }
        if (typeof dueAt !== 'undefined') {
            apiPayload['due_at'] = dueAt;
        }
        if (typeof linkId !== 'undefined') {
            apiPayload['link_id'] = linkId;
        }
        if (typeof linkKind !== 'undefined') {
            apiPayload['link_kind'] = linkKind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof remindAt !== 'undefined') {
            apiPayload['remind_at'] = remindAt;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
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
     * Sets the assignee (a person reference; null sends it to the queue, Cockpit users only). The new assignee is told unless they assigned it themselves.
     *
     * @param {string} params.id - The task.
     * @param {string | null} params.assignee - The new assignee.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Task>}
     */
    visitsTasksAssign(params: { id: string, assignee: string | null, idempotencyKey?: string }): Promise<Models.Task> {
        Client.onlyParams(arguments, ['id', 'assignee', 'idempotencyKey']);
        const id = params?.id;
        const assignee = params?.assignee;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof assignee === 'undefined') {
            throw new RevenexxException('Missing required parameter: "assignee"');
        }

        const apiPath = '/v1/visits/tasks/{id}/assign'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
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
     * Idempotent; publishes task.done; ticks the timeline follow-up the task was adopted from.
     *
     * @param {string} params.id - The task.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Task>}
     */
    visitsTasksDone(params: { id: string, idempotencyKey?: string }): Promise<Models.Task> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/tasks/{id}/done'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Open again, without a done time.
     *
     * @param {string} params.id - The task.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Task>}
     */
    visitsTasksReopen(params: { id: string, idempotencyKey?: string }): Promise<Models.Task> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/tasks/{id}/reopen'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
