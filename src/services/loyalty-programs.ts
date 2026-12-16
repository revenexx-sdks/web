import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Trashed } from '../enums/trashed';
import { LoyaltyProgramsCreateKind } from '../enums/loyalty-programs-create-kind';
import { Holder } from '../enums/holder';
import { Period } from '../enums/period';
import { Order } from '../enums/order';
import { Lang } from '../enums/lang';

export class LoyaltyPrograms {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every programme of this tenant. Filter `?kind=turnover_bonus` for the B2B bonus programmes, `?active=true` for those running.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} params.trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.code - Keep only rows whose `code` equals this.
     * @param {string} params.description - Keep only rows whose `description` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.holder - Keep only rows whose `holder` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.period - Keep only rows whose `period` equals this.
     * @param {string} params.autoEnroll - Keep only rows whose `auto_enroll` equals this.
     * @param {string} params.active - Keep only rows whose `active` equals this.
     * @param {string} params.memberCount - Keep only rows whose `member_count` equals this.
     * @param {string} params.externalId - Keep only rows whose `external_id` equals this.
     * @param {string} params.deletedBy - Keep only rows whose `deleted_by` equals this.
     * @param {string} params.deletedById - Keep only rows whose `deleted_by_id` equals this.
     * @param {string} params.trashBatch - Keep only rows whose `trash_batch` equals this.
     * @param {string} params.purgeBlockedReason - Keep only rows whose `purge_blocked_reason` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.LoyaltyProgram[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    loyaltyProgramsList(params?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, description?: string, kind?: string, holder?: string, currency?: string, period?: string, autoEnroll?: string, active?: string, memberCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string }): Promise<{ items?: Models.LoyaltyProgram[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every programme of this tenant. Filter `?kind=turnover_bonus` for the B2B bonus programmes, `?active=true` for those running.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {Trashed} trashed - `exclude` (default) leaves the trash out, `only` is the trash itself, `include` lists both.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} code - Keep only rows whose `code` equals this.
     * @param {string} description - Keep only rows whose `description` equals this.
     * @param {string} kind - Keep only rows whose `kind` equals this.
     * @param {string} holder - Keep only rows whose `holder` equals this.
     * @param {string} currency - Keep only rows whose `currency` equals this.
     * @param {string} period - Keep only rows whose `period` equals this.
     * @param {string} autoEnroll - Keep only rows whose `auto_enroll` equals this.
     * @param {string} active - Keep only rows whose `active` equals this.
     * @param {string} memberCount - Keep only rows whose `member_count` equals this.
     * @param {string} externalId - Keep only rows whose `external_id` equals this.
     * @param {string} deletedBy - Keep only rows whose `deleted_by` equals this.
     * @param {string} deletedById - Keep only rows whose `deleted_by_id` equals this.
     * @param {string} trashBatch - Keep only rows whose `trash_batch` equals this.
     * @param {string} purgeBlockedReason - Keep only rows whose `purge_blocked_reason` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.LoyaltyProgram[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsList(limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, description?: string, kind?: string, holder?: string, currency?: string, period?: string, autoEnroll?: string, active?: string, memberCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string): Promise<{ items?: Models.LoyaltyProgram[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    loyaltyProgramsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, description?: string, kind?: string, holder?: string, currency?: string, period?: string, autoEnroll?: string, active?: string, memberCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string } | number,
        ...rest: [(number)?, (string)?, (Trashed)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.LoyaltyProgram[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, description?: string, kind?: string, holder?: string, currency?: string, period?: string, autoEnroll?: string, active?: string, memberCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, trashed?: Trashed, id?: string, code?: string, description?: string, kind?: string, holder?: string, currency?: string, period?: string, autoEnroll?: string, active?: string, memberCount?: string, externalId?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeBlockedReason?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                trashed: rest[2] as Trashed,
                id: rest[3] as string,
                code: rest[4] as string,
                description: rest[5] as string,
                kind: rest[6] as string,
                holder: rest[7] as string,
                currency: rest[8] as string,
                period: rest[9] as string,
                autoEnroll: rest[10] as string,
                active: rest[11] as string,
                memberCount: rest[12] as string,
                externalId: rest[13] as string,
                deletedBy: rest[14] as string,
                deletedById: rest[15] as string,
                trashBatch: rest[16] as string,
                purgeBlockedReason: rest[17] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const trashed = params.trashed;
        const id = params.id;
        const code = params.code;
        const description = params.description;
        const kind = params.kind;
        const holder = params.holder;
        const currency = params.currency;
        const period = params.period;
        const autoEnroll = params.autoEnroll;
        const active = params.active;
        const memberCount = params.memberCount;
        const externalId = params.externalId;
        const deletedBy = params.deletedBy;
        const deletedById = params.deletedById;
        const trashBatch = params.trashBatch;
        const purgeBlockedReason = params.purgeBlockedReason;


        const apiPath = '/v1/loyalty/programs';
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
        Client.appendQuery(uri, "holder", holder);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "period", period);
        Client.appendQuery(uri, "auto_enroll", autoEnroll);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "member_count", memberCount);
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
     *
     * @param {LoyaltyProgramsCreateKind} params.kind - `points` (points per order, rewards) or `turnover_bonus` (a yearly bonus agreement per company). Fixed once created.
     * @param {any} params.labels - What it is called, as `{ de, en }`. A bare string is taken for both.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and is not offered.
     * @param {boolean} params.autoEnroll - When on, a customer becomes a member with their first credited order (and a contact on registration), without being enrolled by hand.
     * @param {string} params.code - The short identifier of the programme, unique per tenant, e.g. premium or club.
     * @param {string} params.currency - The currency thresholds and bonuses are stated in.
     * @param {string} params.description - What it is, in the merchant own words.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {Holder} params.holder - Who collects: `contact` (one person) or `organization` (a company whose orders all count together). A turnover bonus is always `organization`. Fixed once created.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {Period} params.period - The window tiers are measured over: `calendar_year` (resets on 1 January), `rolling_12m`, `anniversary` (resets on the day the member joined) or `never` (all points ever earned). Left out on create, a points programme takes the tenant setting `tier_reset`. A turnover bonus runs per calendar year.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyProgram>}
     */
    loyaltyProgramsCreate(params: { kind: LoyaltyProgramsCreateKind, labels: any, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.LoyaltyProgram>;
    /**
     *
     * @param {LoyaltyProgramsCreateKind} kind - `points` (points per order, rewards) or `turnover_bonus` (a yearly bonus agreement per company). Fixed once created.
     * @param {any} labels - What it is called, as `{ de, en }`. A bare string is taken for both.
     * @param {boolean} active - Switched on. A switched-off row stays for its history and is not offered.
     * @param {boolean} autoEnroll - When on, a customer becomes a member with their first credited order (and a contact on registration), without being enrolled by hand.
     * @param {string} code - The short identifier of the programme, unique per tenant, e.g. premium or club.
     * @param {string} currency - The currency thresholds and bonuses are stated in.
     * @param {string} description - What it is, in the merchant own words.
     * @param {string} externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {Holder} holder - Who collects: `contact` (one person) or `organization` (a company whose orders all count together). A turnover bonus is always `organization`. Fixed once created.
     * @param {any} metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {Period} period - The window tiers are measured over: `calendar_year` (resets on 1 January), `rolling_12m`, `anniversary` (resets on the day the member joined) or `never` (all points ever earned). Left out on create, a points programme takes the tenant setting `tier_reset`. A turnover bonus runs per calendar year.
     * @param {any} sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyProgram>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsCreate(kind: LoyaltyProgramsCreateKind, labels: any, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string): Promise<Models.LoyaltyProgram>;
    loyaltyProgramsCreate(
        paramsOrFirst: { kind: LoyaltyProgramsCreateKind, labels: any, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string } | LoyaltyProgramsCreateKind,
        ...rest: [(any)?, (boolean)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (any)?, (Holder)?, (any)?, (Period)?, (any)?, (string)?, (string)?]    
    ): Promise<Models.LoyaltyProgram> {
        let params: { kind: LoyaltyProgramsCreateKind, labels: any, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('kind' in paramsOrFirst || 'labels' in paramsOrFirst || 'active' in paramsOrFirst || 'autoEnroll' in paramsOrFirst || 'code' in paramsOrFirst || 'currency' in paramsOrFirst || 'description' in paramsOrFirst || 'externalId' in paramsOrFirst || 'externalRefs' in paramsOrFirst || 'holder' in paramsOrFirst || 'metadata' in paramsOrFirst || 'period' in paramsOrFirst || 'sourceData' in paramsOrFirst || 'sourceSyncedAt' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { kind: LoyaltyProgramsCreateKind, labels: any, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                kind: paramsOrFirst as LoyaltyProgramsCreateKind,
                labels: rest[0] as any,
                active: rest[1] as boolean,
                autoEnroll: rest[2] as boolean,
                code: rest[3] as string,
                currency: rest[4] as string,
                description: rest[5] as string,
                externalId: rest[6] as string,
                externalRefs: rest[7] as any,
                holder: rest[8] as Holder,
                metadata: rest[9] as any,
                period: rest[10] as Period,
                sourceData: rest[11] as any,
                sourceSyncedAt: rest[12] as string,
                idempotencyKey: rest[13] as string            
            };
        }
        
        const kind = params.kind;
        const labels = params.labels;
        const active = params.active;
        const autoEnroll = params.autoEnroll;
        const code = params.code;
        const currency = params.currency;
        const description = params.description;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const holder = params.holder;
        const metadata = params.metadata;
        const period = params.period;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof kind === 'undefined') {
            throw new RevenexxException('Missing required parameter: "kind"');
        }
        if (typeof labels === 'undefined') {
            throw new RevenexxException('Missing required parameter: "labels"');
        }

        const apiPath = '/v1/loyalty/programs';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof autoEnroll !== 'undefined') {
            apiPayload['auto_enroll'] = autoEnroll;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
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
        if (typeof holder !== 'undefined') {
            apiPayload['holder'] = holder;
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
        if (typeof period !== 'undefined') {
            apiPayload['period'] = period;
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
     * Every programme in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     */
    loyaltyProgramsEmptyTrash(params?: { idempotencyKey?: string }): Promise<Models.TrashEmptyResult>;
    /**
     * Every programme in the trash is deleted for good on its own terms. One that something still blocks stays in the trash and is named with its reason, so a partial success says exactly what remained. Not for a storefront contact.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashEmptyResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsEmptyTrash(idempotencyKey?: string): Promise<Models.TrashEmptyResult>;
    loyaltyProgramsEmptyTrash(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.TrashEmptyResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/loyalty/programs/trash/empty';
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
     * What the nightly purge does, callable by hand: every programme in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     */
    loyaltyProgramsPurge(params?: { idempotencyKey?: string }): Promise<Models.TrashPurgeResult>;
    /**
     * What the nightly purge does, callable by hand: every programme in the trash for longer than the tenant trash retention (90 days unless the tenant set another) is deleted for good through the same rules as a second delete. A blocked one stays and carries its reason. When the retention cannot be read, nothing is deleted. Also the cron schedule.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashPurgeResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsPurge(idempotencyKey?: string): Promise<Models.TrashPurgeResult>;
    loyaltyProgramsPurge(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.TrashPurgeResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/loyalty/programs/trash/purge';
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
     * The first DELETE moves the programme into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. A programme with members or agreements is refused (`trash_blocked`, blocker `has_members`) — deactivate it instead. Its tiers and rewards go into the trash with it and come back with it. A DELETE on a programme already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     */
    loyaltyProgramsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashDeleteResult>;
    /**
     * The first DELETE moves the programme into the trash: it stays, with everything hanging off it, and counts nowhere until it is restored. A programme with members or agreements is refused (`trash_blocked`, blocker `has_members`) — deactivate it instead. Its tiers and rewards go into the trash with it and come back with it. A DELETE on a programme already in the trash deletes it for good — refused while something still needs it, and not for a storefront contact.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsDelete(id: string, idempotencyKey?: string): Promise<Models.TrashDeleteResult>;
    loyaltyProgramsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TrashDeleteResult> {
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

        const apiPath = '/v1/loyalty/programs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyProgram>}
     */
    loyaltyProgramsGet(params: { id: string }): Promise<Models.LoyaltyProgram>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyProgram>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsGet(id: string): Promise<Models.LoyaltyProgram>;
    loyaltyProgramsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.LoyaltyProgram> {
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

        const apiPath = '/v1/loyalty/programs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {boolean} params.active - Switched on. A switched-off row stays for its history and is not offered.
     * @param {boolean} params.autoEnroll - When on, a customer becomes a member with their first credited order (and a contact on registration), without being enrolled by hand.
     * @param {string} params.code - The short identifier of the programme, unique per tenant, e.g. premium or club.
     * @param {string} params.currency - The currency thresholds and bonuses are stated in.
     * @param {string} params.description - What it is, in the merchant own words.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {Holder} params.holder - Who collects: `contact` (one person) or `organization` (a company whose orders all count together). A turnover bonus is always `organization`. Fixed once created.
     * @param {LoyaltyProgramsCreateKind} params.kind - `points` (points per order, rewards) or `turnover_bonus` (a yearly bonus agreement per company). Fixed once created.
     * @param {any} params.labels - What it is called, as `{ de, en }`. A bare string is taken for both.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {Period} params.period - The window tiers are measured over: `calendar_year` (resets on 1 January), `rolling_12m`, `anniversary` (resets on the day the member joined) or `never` (all points ever earned). Left out on create, a points programme takes the tenant setting `tier_reset`. A turnover bonus runs per calendar year.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyProgram>}
     */
    loyaltyProgramsUpdate(params: { id: string, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, kind?: LoyaltyProgramsCreateKind, labels?: any, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.LoyaltyProgram>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {boolean} active - Switched on. A switched-off row stays for its history and is not offered.
     * @param {boolean} autoEnroll - When on, a customer becomes a member with their first credited order (and a contact on registration), without being enrolled by hand.
     * @param {string} code - The short identifier of the programme, unique per tenant, e.g. premium or club.
     * @param {string} currency - The currency thresholds and bonuses are stated in.
     * @param {string} description - What it is, in the merchant own words.
     * @param {string} externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {Holder} holder - Who collects: `contact` (one person) or `organization` (a company whose orders all count together). A turnover bonus is always `organization`. Fixed once created.
     * @param {LoyaltyProgramsCreateKind} kind - `points` (points per order, rewards) or `turnover_bonus` (a yearly bonus agreement per company). Fixed once created.
     * @param {any} labels - What it is called, as `{ de, en }`. A bare string is taken for both.
     * @param {any} metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {Period} period - The window tiers are measured over: `calendar_year` (resets on 1 January), `rolling_12m`, `anniversary` (resets on the day the member joined) or `never` (all points ever earned). Left out on create, a points programme takes the tenant setting `tier_reset`. A turnover bonus runs per calendar year.
     * @param {any} sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyProgram>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsUpdate(id: string, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, kind?: LoyaltyProgramsCreateKind, labels?: any, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string): Promise<Models.LoyaltyProgram>;
    loyaltyProgramsUpdate(
        paramsOrFirst: { id: string, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, kind?: LoyaltyProgramsCreateKind, labels?: any, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (any)?, (Holder)?, (LoyaltyProgramsCreateKind)?, (any)?, (any)?, (Period)?, (any)?, (string)?, (string)?]    
    ): Promise<Models.LoyaltyProgram> {
        let params: { id: string, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, kind?: LoyaltyProgramsCreateKind, labels?: any, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, autoEnroll?: boolean, code?: string, currency?: string, description?: string, externalId?: string, externalRefs?: any, holder?: Holder, kind?: LoyaltyProgramsCreateKind, labels?: any, metadata?: any, period?: Period, sourceData?: any, sourceSyncedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                autoEnroll: rest[1] as boolean,
                code: rest[2] as string,
                currency: rest[3] as string,
                description: rest[4] as string,
                externalId: rest[5] as string,
                externalRefs: rest[6] as any,
                holder: rest[7] as Holder,
                kind: rest[8] as LoyaltyProgramsCreateKind,
                labels: rest[9] as any,
                metadata: rest[10] as any,
                period: rest[11] as Period,
                sourceData: rest[12] as any,
                sourceSyncedAt: rest[13] as string,
                idempotencyKey: rest[14] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const autoEnroll = params.autoEnroll;
        const code = params.code;
        const currency = params.currency;
        const description = params.description;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const holder = params.holder;
        const kind = params.kind;
        const labels = params.labels;
        const metadata = params.metadata;
        const period = params.period;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/programs/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof autoEnroll !== 'undefined') {
            apiPayload['auto_enroll'] = autoEnroll;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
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
        if (typeof holder !== 'undefined') {
            apiPayload['holder'] = holder;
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
        if (typeof period !== 'undefined') {
            apiPayload['period'] = period;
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
     * "Startklar?": one item per thing a running programme needs — kind and participants, currency, an active tier, a threshold above the entry tier, a bonus percentage on every turnover tier, rewards for a points programme, members or enrolment by first order, the bonus year. `state` is `ok`, `error` (blocks the start), `warning` (does not block) or `unknown`; an unset value is never `ok`. Every gap carries one `action` `{ label, route }` to the form that fills it. Texts in the caller's language. The start route refuses with the same blocking items.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: ({ action?: { label?: string; route?: string }; key?: string; label?: string; message?: string; state?: 'ok' | 'error' | 'warning' | 'unknown' })[]; program_id?: string; ready?: boolean }>}
     */
    loyaltyProgramsChecklist(params: { id: string }): Promise<{ items?: ({ action?: { label?: string; route?: string }; key?: string; label?: string; message?: string; state?: 'ok' | 'error' | 'warning' | 'unknown' })[]; program_id?: string; ready?: boolean }>;
    /**
     * "Startklar?": one item per thing a running programme needs — kind and participants, currency, an active tier, a threshold above the entry tier, a bonus percentage on every turnover tier, rewards for a points programme, members or enrolment by first order, the bonus year. `state` is `ok`, `error` (blocks the start), `warning` (does not block) or `unknown`; an unset value is never `ok`. Every gap carries one `action` `{ label, route }` to the form that fills it. Texts in the caller's language. The start route refuses with the same blocking items.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: ({ action?: { label?: string; route?: string }; key?: string; label?: string; message?: string; state?: 'ok' | 'error' | 'warning' | 'unknown' })[]; program_id?: string; ready?: boolean }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsChecklist(id: string): Promise<{ items?: ({ action?: { label?: string; route?: string }; key?: string; label?: string; message?: string; state?: 'ok' | 'error' | 'warning' | 'unknown' })[]; program_id?: string; ready?: boolean }>;
    loyaltyProgramsChecklist(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ items?: ({ action?: { label?: string; route?: string }; key?: string; label?: string; message?: string; state?: 'ok' | 'error' | 'warning' | 'unknown' })[]; program_id?: string; ready?: boolean }> {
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

        const apiPath = '/v1/loyalty/programs/{id}/checklist'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Active members per tier, the highest tier first and members without a tier last, each with its share; the total is a `footer` row. No active member answers no rows.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<{ program_id?: string; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>}
     */
    loyaltyProgramsFigures(params: { id: string }): Promise<{ program_id?: string; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>;
    /**
     * Active members per tier, the highest tier first and members without a tier last, each with its share; the total is a `footer` row. No active member answers no rows.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<{ program_id?: string; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsFigures(id: string): Promise<{ program_id?: string; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>;
    loyaltyProgramsFigures(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ program_id?: string; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }> {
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

        const apiPath = '/v1/loyalty/programs/{id}/figures'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The same reading as the preview, as rows: every holder whose distance to the next tier is within the gap, closest first (`order=gap.asc`, the default); `order=figure.desc` puts the biggest first. The source an audience reads for "just below the next tier" — the company or the person, its figure, the next tier and what is missing.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.period - The calendar year whose orders are read, from 2000 to this year (default: this year). Ignored by a points programme measuring over the last twelve months or over all time.
     * @param {number} params.gap - How far below the next tier counts as near. Default: within 20 % of its threshold.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {Order} params.order - Sort by what is missing (`gap`, the default, closest first) or by the figure; `.asc` or `.desc`.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: ({ contact_id?: string | null; figure?: number; gap?: number; holder?: 'contact' | 'organization'; next_tier_code?: string; next_tier_id?: string; organization_id?: string | null; reached_tier_code?: string | null })[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number }; partial?: boolean; period?: string; program_id?: string }>}
     */
    loyaltyProgramsNearNextTier(params: { id: string, period?: string, gap?: number, limit?: number, offset?: number, order?: Order }): Promise<{ items?: ({ contact_id?: string | null; figure?: number; gap?: number; holder?: 'contact' | 'organization'; next_tier_code?: string; next_tier_id?: string; organization_id?: string | null; reached_tier_code?: string | null })[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number }; partial?: boolean; period?: string; program_id?: string }>;
    /**
     * The same reading as the preview, as rows: every holder whose distance to the next tier is within the gap, closest first (`order=gap.asc`, the default); `order=figure.desc` puts the biggest first. The source an audience reads for "just below the next tier" — the company or the person, its figure, the next tier and what is missing.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} period - The calendar year whose orders are read, from 2000 to this year (default: this year). Ignored by a points programme measuring over the last twelve months or over all time.
     * @param {number} gap - How far below the next tier counts as near. Default: within 20 % of its threshold.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {Order} order - Sort by what is missing (`gap`, the default, closest first) or by the figure; `.asc` or `.desc`.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: ({ contact_id?: string | null; figure?: number; gap?: number; holder?: 'contact' | 'organization'; next_tier_code?: string; next_tier_id?: string; organization_id?: string | null; reached_tier_code?: string | null })[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number }; partial?: boolean; period?: string; program_id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsNearNextTier(id: string, period?: string, gap?: number, limit?: number, offset?: number, order?: Order): Promise<{ items?: ({ contact_id?: string | null; figure?: number; gap?: number; holder?: 'contact' | 'organization'; next_tier_code?: string; next_tier_id?: string; organization_id?: string | null; reached_tier_code?: string | null })[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number }; partial?: boolean; period?: string; program_id?: string }>;
    loyaltyProgramsNearNextTier(
        paramsOrFirst: { id: string, period?: string, gap?: number, limit?: number, offset?: number, order?: Order } | string,
        ...rest: [(string)?, (number)?, (number)?, (number)?, (Order)?]    
    ): Promise<{ items?: ({ contact_id?: string | null; figure?: number; gap?: number; holder?: 'contact' | 'organization'; next_tier_code?: string; next_tier_id?: string; organization_id?: string | null; reached_tier_code?: string | null })[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number }; partial?: boolean; period?: string; program_id?: string }> {
        let params: { id: string, period?: string, gap?: number, limit?: number, offset?: number, order?: Order };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, period?: string, gap?: number, limit?: number, offset?: number, order?: Order };
        } else {
            params = {
                id: paramsOrFirst as string,
                period: rest[0] as string,
                gap: rest[1] as number,
                limit: rest[2] as number,
                offset: rest[3] as number,
                order: rest[4] as Order            
            };
        }
        
        const id = params.id;
        const period = params.period;
        const gap = params.gap;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/programs/{id}/near-next-tier'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "period", period);
        Client.appendQuery(uri, "gap", gap);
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
     * Opens one agreement per active member for the year (default: this year), each with its base derived from last year. Members who already have one keep it.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.period - The calendar year, e.g. 2027.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ existing?: number; opened?: number; period?: string; program_id?: string }>}
     */
    loyaltyProgramsOpenPeriod(params: { id: string, period?: string, idempotencyKey?: string }): Promise<{ existing?: number; opened?: number; period?: string; program_id?: string }>;
    /**
     * Opens one agreement per active member for the year (default: this year), each with its base derived from last year. Members who already have one keep it.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} period - The calendar year, e.g. 2027.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ existing?: number; opened?: number; period?: string; program_id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsOpenPeriod(id: string, period?: string, idempotencyKey?: string): Promise<{ existing?: number; opened?: number; period?: string; program_id?: string }>;
    loyaltyProgramsOpenPeriod(
        paramsOrFirst: { id: string, period?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ existing?: number; opened?: number; period?: string; program_id?: string }> {
        let params: { id: string, period?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, period?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                period: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const period = params.period;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/programs/{id}/open-period'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof period !== 'undefined') {
            apiPayload['period'] = period;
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
     * Reads the shop's credited orders of the programme's window from the orders app — one calendar year, or for a points programme measuring over the last twelve months or over all time that window — adds them up per holder (the company of a company programme, the person of a person programme) and puts every holder against the tier ladder with the arithmetic the running programme uses. Turnover counts for a turnover bonus, points (per order: net turnover × the tenant's points rate, floored, no multipliers) for a points programme; an order with no net turnover counts for nothing, and every completed return takes back its share of its order. A tier measured against last year takes each company's base as an agreement opened today would: last year's closed agreement, else last year's completed orders; a company without any reaches only the entry tier. Answers in the caller's language: `tiers` as bar rows (holders per tier, the threshold and what customers get in `sub`), `summary` as label → sentence pairs (the programme explained in customer language, the basis, the expected cost, the holders just below the next tier). Writes nothing — no membership, no agreement. `basis.partial` says the read stopped at its page cap and the figures are a lower bound.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.period - The calendar year whose orders are read, from 2000 to this year (default: this year, up to today). A points programme measuring over the last twelve months or over all time reads that instead and ignores it.
     * @param {number} params.gap - How far below the next tier counts as near, in the programme's unit (money or points). Default: within 20 % of the next tier's threshold.
     * @throws {RevenexxException}
     * @returns {Promise<{ basis?: { from?: string; orders_read?: number; partial?: boolean; previous_year_read?: boolean; returns_deducted?: number; to?: string }; cost?: { amount?: number; currency?: string; points?: number; share_of_revenue?: number }; currency?: string; holder?: string; holders?: number; kind?: string; kpis?: ({ currency?: string; format?: 'number' | 'money' | 'percent'; info?: string; key?: string; label?: string; pending?: string; sub?: string; value?: number | null })[]; near_next?: { count?: number; gap?: number | null; gap_rule?: 'share_of_next_threshold' | 'absolute'; share?: number }; period?: string; program_id?: string; revenue?: number; summary?: Record<string, string>; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>}
     */
    loyaltyProgramsPreview(params: { id: string, period?: string, gap?: number }): Promise<{ basis?: { from?: string; orders_read?: number; partial?: boolean; previous_year_read?: boolean; returns_deducted?: number; to?: string }; cost?: { amount?: number; currency?: string; points?: number; share_of_revenue?: number }; currency?: string; holder?: string; holders?: number; kind?: string; kpis?: ({ currency?: string; format?: 'number' | 'money' | 'percent'; info?: string; key?: string; label?: string; pending?: string; sub?: string; value?: number | null })[]; near_next?: { count?: number; gap?: number | null; gap_rule?: 'share_of_next_threshold' | 'absolute'; share?: number }; period?: string; program_id?: string; revenue?: number; summary?: Record<string, string>; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>;
    /**
     * Reads the shop's credited orders of the programme's window from the orders app — one calendar year, or for a points programme measuring over the last twelve months or over all time that window — adds them up per holder (the company of a company programme, the person of a person programme) and puts every holder against the tier ladder with the arithmetic the running programme uses. Turnover counts for a turnover bonus, points (per order: net turnover × the tenant's points rate, floored, no multipliers) for a points programme; an order with no net turnover counts for nothing, and every completed return takes back its share of its order. A tier measured against last year takes each company's base as an agreement opened today would: last year's closed agreement, else last year's completed orders; a company without any reaches only the entry tier. Answers in the caller's language: `tiers` as bar rows (holders per tier, the threshold and what customers get in `sub`), `summary` as label → sentence pairs (the programme explained in customer language, the basis, the expected cost, the holders just below the next tier). Writes nothing — no membership, no agreement. `basis.partial` says the read stopped at its page cap and the figures are a lower bound.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} period - The calendar year whose orders are read, from 2000 to this year (default: this year, up to today). A points programme measuring over the last twelve months or over all time reads that instead and ignores it.
     * @param {number} gap - How far below the next tier counts as near, in the programme's unit (money or points). Default: within 20 % of the next tier's threshold.
     * @throws {RevenexxException}
     * @returns {Promise<{ basis?: { from?: string; orders_read?: number; partial?: boolean; previous_year_read?: boolean; returns_deducted?: number; to?: string }; cost?: { amount?: number; currency?: string; points?: number; share_of_revenue?: number }; currency?: string; holder?: string; holders?: number; kind?: string; kpis?: ({ currency?: string; format?: 'number' | 'money' | 'percent'; info?: string; key?: string; label?: string; pending?: string; sub?: string; value?: number | null })[]; near_next?: { count?: number; gap?: number | null; gap_rule?: 'share_of_next_threshold' | 'absolute'; share?: number }; period?: string; program_id?: string; revenue?: number; summary?: Record<string, string>; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsPreview(id: string, period?: string, gap?: number): Promise<{ basis?: { from?: string; orders_read?: number; partial?: boolean; previous_year_read?: boolean; returns_deducted?: number; to?: string }; cost?: { amount?: number; currency?: string; points?: number; share_of_revenue?: number }; currency?: string; holder?: string; holders?: number; kind?: string; kpis?: ({ currency?: string; format?: 'number' | 'money' | 'percent'; info?: string; key?: string; label?: string; pending?: string; sub?: string; value?: number | null })[]; near_next?: { count?: number; gap?: number | null; gap_rule?: 'share_of_next_threshold' | 'absolute'; share?: number }; period?: string; program_id?: string; revenue?: number; summary?: Record<string, string>; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }>;
    loyaltyProgramsPreview(
        paramsOrFirst: { id: string, period?: string, gap?: number } | string,
        ...rest: [(string)?, (number)?]    
    ): Promise<{ basis?: { from?: string; orders_read?: number; partial?: boolean; previous_year_read?: boolean; returns_deducted?: number; to?: string }; cost?: { amount?: number; currency?: string; points?: number; share_of_revenue?: number }; currency?: string; holder?: string; holders?: number; kind?: string; kpis?: ({ currency?: string; format?: 'number' | 'money' | 'percent'; info?: string; key?: string; label?: string; pending?: string; sub?: string; value?: number | null })[]; near_next?: { count?: number; gap?: number | null; gap_rule?: 'share_of_next_threshold' | 'absolute'; share?: number }; period?: string; program_id?: string; revenue?: number; summary?: Record<string, string>; tiers?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[] }> {
        let params: { id: string, period?: string, gap?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, period?: string, gap?: number };
        } else {
            params = {
                id: paramsOrFirst as string,
                period: rest[0] as string,
                gap: rest[1] as number            
            };
        }
        
        const id = params.id;
        const period = params.period;
        const gap = params.gap;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/programs/{id}/preview'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "period", period);
        Client.appendQuery(uri, "gap", gap);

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
     * Clears the trash marks on the programme. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     */
    loyaltyProgramsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.TrashRestoreResult>;
    /**
     * Clears the trash marks on the programme. Its parts were never touched, so they come back with it, in the state it was in. The same right as deleting.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TrashRestoreResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsRestore(id: string, idempotencyKey?: string): Promise<Models.TrashRestoreResult>;
    loyaltyProgramsRestore(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.TrashRestoreResult> {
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

        const apiPath = '/v1/loyalty/programs/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Switches the programme on and says in words what happens now (members collect from now on; a turnover bonus needs its year opened). Refused while the checklist has a blocking item. Starting a running programme changes nothing and says so.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; already_active?: boolean; message?: string; program_id?: string; started?: boolean }>}
     */
    loyaltyProgramsStart(params: { id: string, data: object, idempotencyKey?: string }): Promise<{ active?: boolean; already_active?: boolean; message?: string; program_id?: string; started?: boolean }>;
    /**
     * Switches the programme on and says in words what happens now (members collect from now on; a turnover bonus needs its year opened). Refused while the checklist has a blocking item. Starting a running programme changes nothing and says so.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; already_active?: boolean; message?: string; program_id?: string; started?: boolean }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsStart(id: string, data: object, idempotencyKey?: string): Promise<{ active?: boolean; already_active?: boolean; message?: string; program_id?: string; started?: boolean }>;
    loyaltyProgramsStart(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<{ active?: boolean; already_active?: boolean; message?: string; program_id?: string; started?: boolean }> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/loyalty/programs/{id}/start'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * For the Cockpit's marketing start page „Was steht an?“: the programmes switched on and outside the trash, their active members and — where a points programme exists — the points earned this month (orders and awards) as KPIs; yearly bonuses calculated and waiting for approval as something that needs attention. Reads only; not cut by market. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; its month is the month the points are counted for (default: this month).
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltySummary>}
     */
    loyaltyProgramsSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.LoyaltySummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: the programmes switched on and outside the trash, their active members and — where a points programme exists — the points earned this month (orders and awards) as KPIs; yearly bonuses calculated and waiting for approval as something that needs attention. Reads only; not cut by market. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - Start of the start page's window; its month is the month the points are counted for (default: this month).
     * @param {string} to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltySummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyProgramsSummary(lang?: Lang, from?: string, to?: string): Promise<Models.LoyaltySummary>;
    loyaltyProgramsSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.LoyaltySummary> {
        let params: { lang?: Lang, from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('lang' in paramsOrFirst || 'from' in paramsOrFirst || 'to' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { lang?: Lang, from?: string, to?: string };
        } else {
            params = {
                lang: paramsOrFirst as Lang,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const lang = params.lang;
        const from = params.from;
        const to = params.to;


        const apiPath = '/v1/loyalty/summary';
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
}
