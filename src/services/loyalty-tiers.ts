import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { LoyaltyTierWriteThresholdKind } from '../enums/loyalty-tier-write-threshold-kind';
import { LoyaltyTierPatchThresholdKind } from '../enums/loyalty-tier-patch-threshold-kind';

export class LoyaltyTiers {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?program_id=` for one programme, `?code=` to find a tier by the code a promotion or an audience names.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.programId - Keep only rows whose `program_id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @param {string} params.thresholdKind - Keep only rows whose `threshold_kind` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @param {string} params.externalId - Keep only rows whose `external_id` equals this.
     * @param {string} params.deletedBy - Keep only rows whose `deleted_by` equals this.
     * @param {string} params.deletedById - Keep only rows whose `deleted_by_id` equals this.
     * @param {string} params.trashBatch - Keep only rows whose `trash_batch` equals this.
     * @param {string} params.purgeBlockedReason - Keep only rows whose `purge_blocked_reason` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.LoyaltyTier[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    loyaltyTiersList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, programId?: string, code?: string, position?: string, thresholdKind?: string, active?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string }): Promise<{ items?: Models.LoyaltyTier[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'trashed', 'id', 'programId', 'code', 'position', 'thresholdKind', 'active', 'externalId', 'deletedBy', 'deletedById', 'trashBatch', 'purgeBlockedReason']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const trashed = params?.trashed;
        const id = params?.id;
        const programId = params?.programId;
        const code = params?.code;
        const position = params?.position;
        const thresholdKind = params?.thresholdKind;
        const active = params?.active;
        const externalId = params?.externalId;
        const deletedBy = params?.deletedBy;
        const deletedById = params?.deletedById;
        const trashBatch = params?.trashBatch;
        const purgeBlockedReason = params?.purgeBlockedReason;


        const apiPath = '/v1/loyalty/tiers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "trashed", trashed);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "program_id", programId);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "threshold_kind", thresholdKind);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "deleted_by", deletedBy);
        Client.appendQuery(uri, "deleted_by_id", deletedById);
        Client.appendQuery(uri, "trash_batch", trashBatch);
        Client.appendQuery(uri, "purge_blocked_reason", purgeBlockedReason);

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
     * Adds a tier to a programme. `program_id` and `labels` are required, and without a `code` one is made from the name. A new tier is by default an active `absolute` tier with threshold 0, which every member holds. `relative_to_base` thresholds are only for turnover bonus programmes. A code already used in the programme is refused with 409 `code_taken`, or `in_trash` when a tier or programme in the trash is in the way.
     *
     * @param {any} params.labels - What it is called, as `{ de, en }`. A bare string is taken for both.
     * @param {string} params.programId - The programme this row belongs to.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and is not offered.
     * @param {number} params.bonusPercent - Turnover bonus: the percentage of the whole year turnover paid at this tier. Not cumulative.
     * @param {string} params.code - The tier code, unique within the programme. This is what a promotion condition and an audience rule name.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {any} params.perks - What the tier stands for, as a list of `{ de, en }` texts the storefront shows. The perk itself is a promotion.
     * @param {number} params.pointsMultiplier - Points programme: earnings are multiplied by this while a member holds the tier.
     * @param {number} params.position - Order among tiers with the same threshold.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {LoyaltyTierWriteThresholdKind} params.thresholdKind - `absolute`: points earned in the period, or turnover in the programme currency. `relative_to_base`: a percentage of an agreement base turnover (100 = last year reached).
     * @param {number} params.thresholdValue - The threshold. 0 makes an entry tier every member holds.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyTier>}
     */
    loyaltyTiersCreate(params: { labels: any, programId: string, active?: boolean, bonusPercent?: number, code?: string, externalId?: string, externalRefs?: any, metadata?: any, perks?: any, pointsMultiplier?: number, position?: number, sourceData?: any, sourceSyncedAt?: string, thresholdKind?: LoyaltyTierWriteThresholdKind, thresholdValue?: number, idempotencyKey?: string }): Promise<Models.LoyaltyTier> {
        Client.onlyParams(arguments, ['labels', 'programId', 'active', 'bonusPercent', 'code', 'externalId', 'externalRefs', 'metadata', 'perks', 'pointsMultiplier', 'position', 'sourceData', 'sourceSyncedAt', 'thresholdKind', 'thresholdValue', 'idempotencyKey']);
        const labels = params?.labels;
        const programId = params?.programId;
        const active = params?.active;
        const bonusPercent = params?.bonusPercent;
        const code = params?.code;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const metadata = params?.metadata;
        const perks = params?.perks;
        const pointsMultiplier = params?.pointsMultiplier;
        const position = params?.position;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const thresholdKind = params?.thresholdKind;
        const thresholdValue = params?.thresholdValue;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof labels === 'undefined') {
            throw new RevenexxException('Missing required parameter: "labels"');
        }
        if (typeof programId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "programId"');
        }

        const apiPath = '/v1/loyalty/tiers';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof bonusPercent !== 'undefined') {
            apiPayload['bonus_percent'] = bonusPercent;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof perks !== 'undefined') {
            apiPayload['perks'] = perks;
        }
        if (typeof pointsMultiplier !== 'undefined') {
            apiPayload['points_multiplier'] = pointsMultiplier;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof programId !== 'undefined') {
            apiPayload['program_id'] = programId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof thresholdKind !== 'undefined') {
            apiPayload['threshold_kind'] = thresholdKind;
        }
        if (typeof thresholdValue !== 'undefined') {
            apiPayload['threshold_value'] = thresholdValue;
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
     * Every tier in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    loyaltyTiersEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/loyalty/tiers/trash/empty';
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
     * What the nightly purge does, callable by hand: every tier in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    loyaltyTiersPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/loyalty/tiers/trash/purge';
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
     * The first DELETE moves the tier into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. A tier active members hold is refused (`trash_blocked`, blocker `tier_in_use`). Restoring waits for its programme to be restored (`parent_in_trash`). A DELETE on a tier already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    loyaltyTiersDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/tiers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one tier with its threshold, bonus percentage, points multiplier and perks. A tier in the trash is still returned, with `deleted_at` set. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyTier>}
     */
    loyaltyTiersGet(params: { id: string }): Promise<Models.LoyaltyTier> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/tiers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. A tier cannot move to another programme. A new `code` is also written to every membership that holds the tier. Bonus agreements already opened keep the tiers they were opened with. A code already used in the programme is refused with 409 `code_taken`. A record in the trash is refused with 409 `in_trash`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and is not offered.
     * @param {number} params.bonusPercent - Turnover bonus: the percentage of the whole year turnover paid at this tier. Not cumulative.
     * @param {string} params.code - The tier code, unique within the programme. This is what a promotion condition and an audience rule name.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {any} params.labels - What it is called, as `{ de, en }`. A bare string is taken for both.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {any} params.perks - What the tier stands for, as a list of `{ de, en }` texts the storefront shows. The perk itself is a promotion.
     * @param {number} params.pointsMultiplier - Points programme: earnings are multiplied by this while a member holds the tier.
     * @param {number} params.position - Order among tiers with the same threshold.
     * @param {string} params.programId - The programme this row belongs to.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {LoyaltyTierPatchThresholdKind} params.thresholdKind - `absolute`: points earned in the period, or turnover in the programme currency. `relative_to_base`: a percentage of an agreement base turnover (100 = last year reached).
     * @param {number} params.thresholdValue - The threshold. 0 makes an entry tier every member holds.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyTier>}
     */
    loyaltyTiersUpdate(params: { id: string, active?: boolean, bonusPercent?: number, code?: string, externalId?: string, externalRefs?: any, labels?: any, metadata?: any, perks?: any, pointsMultiplier?: number, position?: number, programId?: string, sourceData?: any, sourceSyncedAt?: string, thresholdKind?: LoyaltyTierPatchThresholdKind, thresholdValue?: number, idempotencyKey?: string }): Promise<Models.LoyaltyTier> {
        Client.onlyParams(arguments, ['id', 'active', 'bonusPercent', 'code', 'externalId', 'externalRefs', 'labels', 'metadata', 'perks', 'pointsMultiplier', 'position', 'programId', 'sourceData', 'sourceSyncedAt', 'thresholdKind', 'thresholdValue', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const bonusPercent = params?.bonusPercent;
        const code = params?.code;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const labels = params?.labels;
        const metadata = params?.metadata;
        const perks = params?.perks;
        const pointsMultiplier = params?.pointsMultiplier;
        const position = params?.position;
        const programId = params?.programId;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const thresholdKind = params?.thresholdKind;
        const thresholdValue = params?.thresholdValue;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/tiers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof bonusPercent !== 'undefined') {
            apiPayload['bonus_percent'] = bonusPercent;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof perks !== 'undefined') {
            apiPayload['perks'] = perks;
        }
        if (typeof pointsMultiplier !== 'undefined') {
            apiPayload['points_multiplier'] = pointsMultiplier;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof programId !== 'undefined') {
            apiPayload['program_id'] = programId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof thresholdKind !== 'undefined') {
            apiPayload['threshold_kind'] = thresholdKind;
        }
        if (typeof thresholdValue !== 'undefined') {
            apiPayload['threshold_value'] = thresholdValue;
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
     * Clears the trash marks on the tier. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    loyaltyTiersRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/tiers/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
