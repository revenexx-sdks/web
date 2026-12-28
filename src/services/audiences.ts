import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { AudienceWriteKind } from '../enums/audience-write-kind';
import { AudienceWriteRuleMatch } from '../enums/audience-write-rule-match';
import { AudiencePatchKind } from '../enums/audience-patch-kind';
import { AudiencePatchRuleMatch } from '../enums/audience-patch-rule-match';
import { AudiencePreviewRequestRuleMatch } from '../enums/audience-preview-request-rule-match';
import { Lang } from '../enums/lang';

export class Audiences {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every audience of this tenant, active and static, with its member count and how many of them someone may write to.
     *
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.description - Keep only rows whose `description` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.ruleMatch - Keep only rows whose `rule_match` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @param {string} params.memberCount - Keep only rows whose `member_count` equals this.
     * @param {string} params.eligibleCount - Keep only rows whose `eligible_count` equals this.
     * @param {string} params.rulesSummary - Keep only rows whose `rules_summary` equals this.
     * @param {string} params.recomputeState - Keep only rows whose `recompute_state` equals this.
     * @param {string} params.recomputeError - Keep only rows whose `recompute_error` equals this.
     * @param {string} params.frozenFromId - Keep only rows whose `frozen_from_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Audience[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    audiencesList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, description?: string, kind?: string, ruleMatch?: string, active?: string, memberCount?: string, eligibleCount?: string, rulesSummary?: string, recomputeState?: string, recomputeError?: string, frozenFromId?: string }): Promise<{ items?: Models.Audience[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'trashed', 'id', 'code', 'description', 'kind', 'ruleMatch', 'active', 'memberCount', 'eligibleCount', 'rulesSummary', 'recomputeState', 'recomputeError', 'frozenFromId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const trashed = params?.trashed;
        const id = params?.id;
        const code = params?.code;
        const description = params?.description;
        const kind = params?.kind;
        const ruleMatch = params?.ruleMatch;
        const active = params?.active;
        const memberCount = params?.memberCount;
        const eligibleCount = params?.eligibleCount;
        const rulesSummary = params?.rulesSummary;
        const recomputeState = params?.recomputeState;
        const recomputeError = params?.recomputeError;
        const frozenFromId = params?.frozenFromId;


        const apiPath = '/v1/audiences/audiences';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "rule_match", ruleMatch);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "member_count", memberCount);
        Client.appendQuery(uri, "eligible_count", eligibleCount);
        Client.appendQuery(uri, "rules_summary", rulesSummary);
        Client.appendQuery(uri, "recompute_state", recomputeState);
        Client.appendQuery(uri, "recompute_error", recomputeError);
        Client.appendQuery(uri, "frozen_from_id", frozenFromId);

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
     * Creates an audience, `active` unless `kind` says `static`. A new one has no members: an active one gets them when it is recomputed, a static one by import or by hand. Without `code` one is made from the name in `labels`, and without both the call is refused with 400 `invalid_audience`. A `code` you choose that is taken is refused with 409 `code_taken`, or `in_trash` when the audience holding it is in the trash.
     *
     * @param {boolean} params.active - An inactive audience is not recomputed and is left out of a person's memberships; its members stay as they are.
     * @param {string} params.code - The stable identifier other apps and the storefront refer to the audience by. Unique per tenant, and fixed once created. Left out, it is made from the name (labels.de, else another language): lower-case with dashes, a number appended when taken.
     * @param {string} params.description - What the audience is for, in the merchant's own words.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {AudienceWriteKind} params.kind - `active` — defined by rules and recomputed; `static` — holds an import, a hand-picked list or a frozen copy. Fixed once created.
     * @param {any} params.labels - Display text per locale, e.g. `{"de": "Newsletter DE", "en": "Newsletter DE"}`.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {AudienceWriteRuleMatch} params.ruleMatch - How the top-level rules of an active audience are held together: `all` or `any`.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Audience>}
     */
    audiencesCreate(params?: { active?: boolean, code?: string, description?: string, externalId?: string, externalRefs?: any, kind?: AudienceWriteKind, labels?: any, metadata?: any, ruleMatch?: AudienceWriteRuleMatch, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.Audience> {
        Client.onlyParams(arguments, ['active', 'code', 'description', 'externalId', 'externalRefs', 'kind', 'labels', 'metadata', 'ruleMatch', 'sourceData', 'sourceSyncedAt', 'idempotencyKey']);
        const active = params?.active;
        const code = params?.code;
        const description = params?.description;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const kind = params?.kind;
        const labels = params?.labels;
        const metadata = params?.metadata;
        const ruleMatch = params?.ruleMatch;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/audiences/audiences';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof ruleMatch !== 'undefined') {
            apiPayload['rule_match'] = ruleMatch;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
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
     * What the hourly schedule runs, by hand: every active audience, unfinished passes first, one shared budget. One audience failing does not stop the others.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRecomputeAll>}
     */
    audiencesRecomputeAll(params?: { idempotencyKey?: string }): Promise<Models.AudienceRecomputeAll> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/audiences/audiences/recompute-all';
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
     * Every audience in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    audiencesEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/audiences/audiences/trash/empty';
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
     * What the nightly purge does, callable by hand: every audience in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    audiencesPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/audiences/audiences/trash/purge';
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
     * The first DELETE moves the audience into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. An audience another audience asks for members of is refused (`trash_blocked`, blocker `audience_in_use` with `audience_ids`) — change their rules first. Its rules and members stay with it. A DELETE on a audience already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    audiencesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one audience with its kind, its rule match, its member counts and the state of its last recompute. An audience in the trash is returned too, with `deleted_at` set. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Audience>}
     */
    audiencesGet(params: { id: string }): Promise<Models.Audience> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. `kind` and `code` cannot change (409 `kind_immutable`, `code_immutable`), and calculated fields such as the counts are ignored. A new `rule_match`, or switching an active audience back on, makes it due for a recompute. A body with nothing to change is refused with 400 `empty_update`, and an audience in the trash with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - An inactive audience is not recomputed and is left out of a person's memberships; its members stay as they are.
     * @param {string} params.code - The stable identifier other apps and the storefront refer to the audience by. Unique per tenant, and fixed once created.
     * @param {string} params.description - What the audience is for, in the merchant's own words.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {AudiencePatchKind} params.kind - `active` — defined by rules and recomputed; `static` — holds an import, a hand-picked list or a frozen copy. Fixed once created.
     * @param {any} params.labels - Display text per locale, e.g. `{"de": "Newsletter DE", "en": "Newsletter DE"}`.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {AudiencePatchRuleMatch} params.ruleMatch - How the top-level rules of an active audience are held together: `all` or `any`.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Audience>}
     */
    audiencesUpdate(params: { id: string, active?: boolean, code?: string, description?: string, externalId?: string, externalRefs?: any, kind?: AudiencePatchKind, labels?: any, metadata?: any, ruleMatch?: AudiencePatchRuleMatch, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.Audience> {
        Client.onlyParams(arguments, ['id', 'active', 'code', 'description', 'externalId', 'externalRefs', 'kind', 'labels', 'metadata', 'ruleMatch', 'sourceData', 'sourceSyncedAt', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const code = params?.code;
        const description = params?.description;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const kind = params?.kind;
        const labels = params?.labels;
        const metadata = params?.metadata;
        const ruleMatch = params?.ruleMatch;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof ruleMatch !== 'undefined') {
            apiPayload['rule_match'] = ruleMatch;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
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
     * Creates a static audience holding exactly who is in the active one now, so a big send's list does not move. Chunked: an unfinished copy answers `done: false` with the new audience's id, and a call naming it in `target_id` continues.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.code - The new audience's code. Required on the first call.
     * @param {string} params.description - 
     * @param {object} params.labels - 
     * @param {string} params.targetId - Continue an unfinished freeze into this audience.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceFreezeResult>}
     */
    audiencesFreeze(params: { id: string, code?: string, description?: string, labels?: object, targetId?: string, idempotencyKey?: string }): Promise<Models.AudienceFreezeResult> {
        Client.onlyParams(arguments, ['id', 'code', 'description', 'labels', 'targetId', 'idempotencyKey']);
        const id = params?.id;
        const code = params?.code;
        const description = params?.description;
        const labels = params?.labels;
        const targetId = params?.targetId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/freeze'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof targetId !== 'undefined') {
            apiPayload['target_id'] = targetId;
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
     * Evaluates the stored rules — or a candidate tree sent in `rules`, for a form not yet saved — over the tenant's contacts and counts the matches. Bounded by a short budget: when the population does not fit, the answer says how many were examined and estimates the rest. Nothing is written.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {AudiencePreviewRequestRuleMatch} params.ruleMatch - 
     * @param {({ channel?: string | null; children?: object[]; field?: string | null; kind?: 'group' | 'question'; match_mode?: ('all' | 'any') | null; negate?: boolean; operator?: string | null; subject?: string | null; value?: any; value_to?: any; window_days?: number | null })[]} params.rules - A candidate rule tree. Omitted: the stored rules.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudiencePreview>}
     */
    audiencesPreview(params: { id: string, ruleMatch?: AudiencePreviewRequestRuleMatch, rules?: ({ channel?: string | null; children?: object[]; field?: string | null; kind?: 'group' | 'question'; match_mode?: ('all' | 'any') | null; negate?: boolean; operator?: string | null; subject?: string | null; value?: any; value_to?: any; window_days?: number | null })[], idempotencyKey?: string }): Promise<Models.AudiencePreview> {
        Client.onlyParams(arguments, ['id', 'ruleMatch', 'rules', 'idempotencyKey']);
        const id = params?.id;
        const ruleMatch = params?.ruleMatch;
        const rules = params?.rules;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/preview'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof ruleMatch !== 'undefined') {
            apiPayload['rule_match'] = ruleMatch;
        }
        if (typeof rules !== 'undefined') {
            apiPayload['rules'] = Client.toWireKeys(rules, {"matchMode":{"wire":"match_mode","children":null},"valueTo":{"wire":"value_to","children":null},"windowDays":{"wire":"window_days","children":null}});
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
     * The reach of one audience in the shape of `audiences.members.reach`, plus what its page shows: `kpis` (Erreichbar per Mail first, then members and the ones not yet reachable), `rule_sentence` (the rule as one sentence), `rows` for a panel and `checks` (a warning with a link when nobody is reachable). Texts follow Accept-Language (de or en). An audience in the trash answers too.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OneAudienceReach>}
     */
    audiencesReach(params: { id: string }): Promise<Models.OneAudienceReach> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/reach'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Evaluates the rules over the tenant's contacts and writes who joined and who left, for as long as the tenant's budget allows. An unfinished pass answers `done: false` and continues on the next call. `restart: true` drops an unfinished pass and starts over.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.restart - Start a fresh pass even if one is unfinished.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRecomputeResult>}
     */
    audiencesRecompute(params: { id: string, restart?: boolean, idempotencyKey?: string }): Promise<Models.AudienceRecomputeResult> {
        Client.onlyParams(arguments, ['id', 'restart', 'idempotencyKey']);
        const id = params?.id;
        const restart = params?.restart;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/recompute'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof restart !== 'undefined') {
            apiPayload['restart'] = restart;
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
     * Clears the trash marks on the audience. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    audiencesRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * „Verwendet in“: campaigns naming the audience in `audience_ids` (or `audience_id`), mails addressed to it, and journeys entering people by it or adding them to it — read from those apps with the caller's identity. An app that is not installed contributes nothing; one that did not answer is named in `unverifiable`, so the list may be incomplete. `rows` are ready for a panel, in the language of Accept-Language.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceUsage>}
     */
    audiencesUsage(params: { id: string }): Promise<Models.AudienceUsage> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/audiences/{id}/usage'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the Cockpit's marketing start page „Was steht an?“: the switched-on audiences outside the trash as a KPI (how many update themselves, how many are fixed lists), and as something that needs attention the audiences whose last recompute failed and those with members of whom nobody may get marketing mail — named up to three, counted beyond. Read from the counts of the last recompute. Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect: an audience has no date to plan.
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; not used.
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceSummary>}
     */
    audiencesSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.AudienceSummary> {
        Client.onlyParams(arguments, ['lang', 'from', 'to']);
        const lang = params?.lang;
        const from = params?.from;
        const to = params?.to;


        const apiPath = '/v1/audiences/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);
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
     * Lists the closed lists this app works with, such as audience kinds, rule subjects and operators, each with its name and title. Read one by name for its values.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceVocabularyIndex>}
     */
    audiencesVocabulariesList(): Promise<Models.AudienceVocabularyIndex> {

        const apiPath = '/v1/audiences/vocabularies';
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
     * Returns one list with its values in display order, each with a key, a title and a display tone. The `subjects` list also says which operators each subject takes. An unknown name answers 404.
     *
     * @param {string} params.name - The vocabulary, e.g. `subjects` or `operators`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceVocabulary>}
     */
    audiencesVocabulariesGet(params: { name: string }): Promise<Models.AudienceVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/audiences/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
