import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AudienceReachRequestChannel } from '../enums/audience-reach-request-channel';

export class AudiencesMembers {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Members per market (largest first, at most eight named, the rest summed, members without a market last — they are reached in every market, which is no error) and per source (rule, import, by hand), each with its share. Labels follow Accept-Language (de or en).
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceComposition>}
     */
    audiencesMembersComposition(params: { id: string }): Promise<Models.AudienceComposition> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/composition'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Each row names a contact id or a mail address of an existing contact. A row that matches nobody is refused with its reason rather than creating a person. At most 1000 rows per call.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.emails - Addresses separated by lines, commas or semicolons — what a form field sends. Used when `rows` is absent.
     * @param {string} params.filename - 
     * @param {{ contact_id?: string; email?: string }[]} params.rows - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceImport>}
     */
    audiencesImport(params: { id: string, emails?: string, filename?: string, rows?: { contact_id?: string; email?: string }[], idempotencyKey?: string }): Promise<Models.AudienceImport> {
        Client.onlyParams(arguments, ['id', 'emails', 'filename', 'rows', 'idempotencyKey']);
        const id = params?.id;
        const emails = params?.emails;
        const filename = params?.filename;
        const rows = params?.rows;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/import'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof emails !== 'undefined') {
            apiPayload['emails'] = emails;
        }
        if (typeof filename !== 'undefined') {
            apiPayload['filename'] = filename;
        }
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"contactId":{"wire":"contact_id","children":null}});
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
     * The page a send reads: members in contact-id order after `cursor`. Hand `next_cursor` back until `done`. Stable while a recompute runs — a page never repeats or skips a member who stays.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.cursor - The `next_cursor` of the previous page. Omitted: the first page.
     * @param {number} params.limit - Page size (default 200, max 500).
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceMemberPage>}
     */
    audiencesMembersRead(params: { id: string, cursor?: string, limit?: number }): Promise<Models.AudienceMemberPage> {
        Client.onlyParams(arguments, ['id', 'cursor', 'limit']);
        const id = params?.id;
        const cursor = params?.cursor;
        const limit = params?.limit;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/members'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "cursor", cursor);
        Client.appendQuery(uri, "limit", limit);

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
     * Hand-picked members — also what a journey's "add to audience" step calls. At most 500 contacts per call; a contact that does not exist is refused with its reason.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.contactId - 
     * @param {string[]} params.contactIds - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceMembersAdded>}
     */
    audiencesMembersAdd(params: { id: string, contactId?: string, contactIds?: string[], idempotencyKey?: string }): Promise<Models.AudienceMembersAdded> {
        Client.onlyParams(arguments, ['id', 'contactId', 'contactIds', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const contactIds = params?.contactIds;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/members'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof contactIds !== 'undefined') {
            apiPayload['contact_ids'] = contactIds;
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
     * Takes one contact out of a static audience. The contact itself is not deleted. The removal is recorded in the join and leave history with reason `manual`, the member counts are updated and a removal event is sent. An active audience is refused with 409 `active_audience`, and an audience in the trash with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.contactId - The contact to take out.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceMemberRemoved>}
     */
    audiencesMembersRemove(params: { id: string, contactId: string, idempotencyKey?: string }): Promise<Models.AudienceMemberRemoved> {
        Client.onlyParams(arguments, ['id', 'contactId', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/members/{contact_id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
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
     * Joins and leaves per day in Europe/Berlin, from the first change to the last with every day between, at most the latest 90 days. Counted from the join/leave history; `capped` says the history was longer than one read covers.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceTimeline>}
     */
    audiencesMembersTimeline(params: { id: string }): Promise<Models.AudienceTimeline> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/timeline'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Every import into a static audience, with its counts and refused rows.
     *
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.audienceId - Keep only rows whose `audience_id` equals this.
     * @param {string} params.filename - Keep only rows whose `filename` equals this.
     * @param {string} params.rows - Keep only rows whose `rows` equals this.
     * @param {string} params.accepted - Keep only rows whose `accepted` equals this.
     * @param {string} params.rejected - Keep only rows whose `rejected` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AudienceImport[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    audiencesImportsList(params?: { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, filename?: string, rows?: string, accepted?: string, rejected?: string, state?: string }): Promise<{ items?: Models.AudienceImport[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'audienceId', 'filename', 'rows', 'accepted', 'rejected', 'state']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const audienceId = params?.audienceId;
        const filename = params?.filename;
        const rows = params?.rows;
        const accepted = params?.accepted;
        const rejected = params?.rejected;
        const state = params?.state;


        const apiPath = '/v1/audiences/imports';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "audience_id", audienceId);
        Client.appendQuery(uri, "filename", filename);
        Client.appendQuery(uri, "rows", rows);
        Client.appendQuery(uri, "accepted", accepted);
        Client.appendQuery(uri, "rejected", rejected);
        Client.appendQuery(uri, "state", state);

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
     * Returns the record of one import into a static audience: how many rows it carried, how many were accepted and rejected, and each rejected row with its reason. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceImport>}
     */
    audiencesImportsGet(params: { id: string }): Promise<Models.AudienceImport> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/imports/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The join/leave history; filter `?audience_id=` or `?contact_id=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.audienceId - Keep only rows whose `audience_id` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.source - Keep only rows whose `source` equals this.
     * @param {string} params.reason - Keep only rows whose `reason` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AudienceMemberEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    audiencesMemberEventsList(params?: { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, contactId?: string, kind?: string, source?: string, reason?: string }): Promise<{ items?: Models.AudienceMemberEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'audienceId', 'contactId', 'kind', 'source', 'reason']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const audienceId = params?.audienceId;
        const contactId = params?.contactId;
        const kind = params?.kind;
        const source = params?.source;
        const reason = params?.reason;


        const apiPath = '/v1/audiences/member-events';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "audience_id", audienceId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "reason", reason);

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
     * Returns one entry of the join and leave history: which contact joined or left which audience, when, from which source and, for a leave, why. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceMemberEvent>}
     */
    audiencesMemberEventsGet(params: { id: string }): Promise<Models.AudienceMemberEvent> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/member-events/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Membership rows across audiences; filter `?audience_id=` or `?contact_id=`. For a send, read GET /audiences/audiences/{id}/members instead.
     *
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.audienceId - Keep only rows whose `audience_id` equals this.
     * @param {string} params.audienceCode - Keep only rows whose `audience_code` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.email - Keep only rows whose `email` equals this.
     * @param {string} params.locale - Keep only rows whose `locale` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.eligible - Keep only rows whose `eligible` equals this.
     * @param {string} params.source - Keep only rows whose `source` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AudienceMember[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    audiencesMembersList(params?: { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, audienceCode?: string, contactId?: string, organizationId?: string, email?: string, locale?: string, market?: string, eligible?: string, source?: string }): Promise<{ items?: Models.AudienceMember[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'audienceId', 'audienceCode', 'contactId', 'organizationId', 'email', 'locale', 'market', 'eligible', 'source']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const audienceId = params?.audienceId;
        const audienceCode = params?.audienceCode;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;
        const email = params?.email;
        const locale = params?.locale;
        const market = params?.market;
        const eligible = params?.eligible;
        const source = params?.source;


        const apiPath = '/v1/audiences/members';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "audience_id", audienceId);
        Client.appendQuery(uri, "audience_code", audienceCode);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "locale", locale);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "eligible", eligible);
        Client.appendQuery(uri, "source", source);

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
     * Returns one membership row: the audience, the contact, how and when the contact joined, and the email, locale and market copied from it. The `id` is that of the row, not of the contact. The row is deleted when the contact leaves, and the call then answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceMember>}
     */
    audiencesMembersGet(params: { id: string }): Promise<Models.AudienceMember> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/members/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the storefront's personalisation: the active audiences one logged-in contact belongs to, by id and by code.
     *
     * @param {string} params.contactId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceMemberships>}
     */
    audiencesMembersMemberships(params: { contactId: string, idempotencyKey?: string }): Promise<Models.AudienceMemberships> {
        Client.onlyParams(arguments, ['contactId', 'idempotencyKey']);
        const contactId = params?.contactId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/audiences/memberships';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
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
     * The union of 1 to 50 audiences without duplicates: `members` are distinct contacts, `reachable` those among them whose member row says they may get marketing mail (customers' consent flag at each audience's last recompute). A person in two audiences counts once — the reachable size of a campaign with several equal-ranked audiences. An audience in the trash counts nobody and says `in_trash`; an unknown id is listed in `missing`. When nobody is reachable, `reason` says why (`no_audiences`, `no_members`, `consents_without_contact` with `count` and a `link` to the consent list „Ohne Kontakt“, `no_consents`, `members_without_consent`, `consents_unknown`), in the language of Accept-Language. A planning figure: whoever sends still asks marketing-consents per batch. Each audience is counted in full; the union of several reads at most 100,000 member rows in all, and says `capped` when it stopped there.
     *
     * @param {string[]} params.audienceIds - The audiences; duplicates are ignored.
     * @param {AudienceReachRequestChannel} params.channel - Only email is counted (the default).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceReach>}
     */
    audiencesMembersReach(params: { audienceIds: string[], channel?: AudienceReachRequestChannel, idempotencyKey?: string }): Promise<Models.AudienceReach> {
        Client.onlyParams(arguments, ['audienceIds', 'channel', 'idempotencyKey']);
        const audienceIds = params?.audienceIds;
        const channel = params?.channel;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof audienceIds === 'undefined') {
            throw new RevenexxException('Missing required parameter: "audienceIds"');
        }

        const apiPath = '/v1/audiences/reach';
        const apiPayload: Payload = {};
        if (typeof audienceIds !== 'undefined') {
            apiPayload['audience_ids'] = audienceIds;
        }
        if (typeof channel !== 'undefined') {
            apiPayload['channel'] = channel;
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
}
