import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { VisitsActivitiesListOrder } from '../enums/visits-activities-list-order';
import { VisitsActivitiesListKind } from '../enums/visits-activities-list-kind';
import { ActivityCreateKind } from '../enums/activity-create-kind';

export class VisitsActivities {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Notes and calls, newest first: a sales user's own and those of the customers in the scope of their right to read activities; a Cockpit user all. `organization_id` gives one customer's activities for the timeline; `owner` one person's.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {VisitsActivitiesListOrder} params.order - Sort as column.asc or column.desc.
     * @param {string} params.organizationId - Only this customer.
     * @param {string} params.contactId - Only this contact.
     * @param {string} params.owner - Only this owner (person reference).
     * @param {VisitsActivitiesListKind} params.kind - Only this kind.
     * @param {string} params.from - Happened at or after this moment.
     * @param {string} params.to - Happened before this moment.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ActivityList>}
     */
    visitsActivitiesList(params?: { limit?: number, offset?: number, order?: VisitsActivitiesListOrder, organizationId?: string, contactId?: string, owner?: string, kind?: VisitsActivitiesListKind, from?: string, to?: string }): Promise<Models.ActivityList> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'organizationId', 'contactId', 'owner', 'kind', 'from', 'to']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const organizationId = params?.organizationId;
        const contactId = params?.contactId;
        const owner = params?.owner;
        const kind = params?.kind;
        const from = params?.from;
        const to = params?.to;


        const apiPath = '/v1/visits/activities';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "owner", owner);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);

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
     * Logs a note or a call without an appointment, owned by the caller (a Cockpit user may name another owner). Files one line of kind note or call in the customer timeline, and with `follow_up` one task. Safe to send twice with the same client_id: the repeat answers the activity with 200 and files what the first could not.
     *
     * @param {ActivityCreateKind} params.kind - A note or a call.
     * @param {string} params.organizationId - The customer; a sales user only one in the scope of their right to log activities.
     * @param {string} params.text - What was said or noted; the first line is the subject of the timeline line.
     * @param {string} params.clientId - A UUID the device made; the same create twice answers the activity that exists, with 200.
     * @param {string} params.contactId - The contact, if any.
     * @param {string} params.contactName - The contact's name, for the device and the Cockpit.
     * @param {{ due_at?: string | null; note?: string | null; title: string }} params.followUp - An optional follow-up: a task in the one task list, assigned to the owner and linked to the activity (link_kind activity). A sales user needs the right to manage tasks.
     * @param {string} params.occurredAt - When it happened; default now.
     * @param {string} params.owner - The owner, as a person reference. A sales user may name only themselves; a Cockpit user anybody.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Activity>}
     */
    visitsActivitiesCreate(params: { kind: ActivityCreateKind, organizationId: string, text: string, clientId?: string, contactId?: string, contactName?: string, followUp?: { due_at?: string | null; note?: string | null; title: string }, occurredAt?: string, owner?: string, idempotencyKey?: string }): Promise<Models.Activity> {
        Client.onlyParams(arguments, ['kind', 'organizationId', 'text', 'clientId', 'contactId', 'contactName', 'followUp', 'occurredAt', 'owner', 'idempotencyKey']);
        const kind = params?.kind;
        const organizationId = params?.organizationId;
        const text = params?.text;
        const clientId = params?.clientId;
        const contactId = params?.contactId;
        const contactName = params?.contactName;
        const followUp = params?.followUp;
        const occurredAt = params?.occurredAt;
        const owner = params?.owner;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof kind === 'undefined') {
            throw new RevenexxException('Missing required parameter: "kind"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }
        if (typeof text === 'undefined') {
            throw new RevenexxException('Missing required parameter: "text"');
        }

        const apiPath = '/v1/visits/activities';
        const apiPayload: Payload = {};
        if (typeof clientId !== 'undefined') {
            apiPayload['client_id'] = clientId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof contactName !== 'undefined') {
            apiPayload['contact_name'] = contactName;
        }
        if (typeof followUp !== 'undefined') {
            apiPayload['follow_up'] = Client.toWireKeys(followUp, {"dueAt":{"wire":"due_at","children":null}});
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof occurredAt !== 'undefined') {
            apiPayload['occurred_at'] = occurredAt;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof owner !== 'undefined') {
            apiPayload['owner'] = owner;
        }
        if (typeof text !== 'undefined') {
            apiPayload['text'] = text;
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
     * One activity in reach; outside the scope it does not exist (404).
     *
     * @param {string} params.id - The activity.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Activity>}
     */
    visitsActivitiesGet(params: { id: string }): Promise<Models.Activity> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/visits/activities/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
