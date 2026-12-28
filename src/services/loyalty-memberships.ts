import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { LoyaltyMembershipWriteStatus } from '../enums/loyalty-membership-write-status';
import { LoyaltyMembershipPatchStatus } from '../enums/loyalty-membership-patch-status';

export class LoyaltyMemberships {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?program_id=`, `?contact_id=`, `?organization_id=`, `?tier_id=` or `?tier_code=` (what the audiences rule reads), `?status=active`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.programId - Keep only rows whose `program_id` equals this.
     * @param {string} params.holder - Keep only rows whose `holder` equals this.
     * @param {string} params.holderKey - Keep only rows whose `holder_key` equals this.
     * @param {string} params.contactId - Keep only rows whose `contact_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.tierId - Keep only rows whose `tier_id` equals this.
     * @param {string} params.tierCode - Keep only rows whose `tier_code` equals this.
     * @param {string} params.status - Keep only rows whose `status` equals this.
     * @param {string} params.pointsBalance - Keep only rows whose `points_balance` equals this.
     * @param {string} params.pointsPeriod - Keep only rows whose `points_period` equals this.
     * @param {string} params.pointsLifetime - Keep only rows whose `points_lifetime` equals this.
     * @param {string} params.market - Keep only rows whose `market` equals this.
     * @param {string} params.externalId - Keep only rows whose `external_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.LoyaltyMembership[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    loyaltyMembershipsList(params?: { limit?: number, offset?: number, order?: string, id?: string, programId?: string, holder?: string, holderKey?: string, contactId?: string, organizationId?: string, tierId?: string, tierCode?: string, status?: string, pointsBalance?: string, pointsPeriod?: string, pointsLifetime?: string, market?: string, externalId?: string }): Promise<{ items?: Models.LoyaltyMembership[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'programId', 'holder', 'holderKey', 'contactId', 'organizationId', 'tierId', 'tierCode', 'status', 'pointsBalance', 'pointsPeriod', 'pointsLifetime', 'market', 'externalId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const programId = params?.programId;
        const holder = params?.holder;
        const holderKey = params?.holderKey;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;
        const tierId = params?.tierId;
        const tierCode = params?.tierCode;
        const status = params?.status;
        const pointsBalance = params?.pointsBalance;
        const pointsPeriod = params?.pointsPeriod;
        const pointsLifetime = params?.pointsLifetime;
        const market = params?.market;
        const externalId = params?.externalId;


        const apiPath = '/v1/loyalty/memberships';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "program_id", programId);
        Client.appendQuery(uri, "holder", holder);
        Client.appendQuery(uri, "holder_key", holderKey);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "tier_id", tierId);
        Client.appendQuery(uri, "tier_code", tierCode);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "points_balance", pointsBalance);
        Client.appendQuery(uri, "points_period", pointsPeriod);
        Client.appendQuery(uri, "points_lifetime", pointsLifetime);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "external_id", externalId);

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
     * Enrols a contact or a company, whichever the programme collects for; without that id the call is refused with 400 `holder_required`. A holder who is already a member gets the existing membership back with 200, whatever its status. A new membership is `active` with no points and answers 201. Of the body only `program_id`, `contact_id`, `organization_id` and `market` are used. A programme that is switched off is refused with 409 `program_inactive`, and one in the trash with 409 `in_trash`.
     *
     * @param {string} params.programId - The programme this row belongs to.
     * @param {string} params.contactId - The person, as customers knows them.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {string} params.market - The market the member joined in, when known.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.organizationId - The company, as customers knows it.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {LoyaltyMembershipWriteStatus} params.status - `active`, `paused` (nothing earned or redeemed) or `ended` (final).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyMembership>}
     */
    loyaltyMembershipsCreate(params: { programId: string, contactId?: string, externalId?: string, externalRefs?: any, market?: string, metadata?: any, organizationId?: string, sourceData?: any, sourceSyncedAt?: string, status?: LoyaltyMembershipWriteStatus, idempotencyKey?: string }): Promise<Models.LoyaltyMembership> {
        Client.onlyParams(arguments, ['programId', 'contactId', 'externalId', 'externalRefs', 'market', 'metadata', 'organizationId', 'sourceData', 'sourceSyncedAt', 'status', 'idempotencyKey']);
        const programId = params?.programId;
        const contactId = params?.contactId;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const market = params?.market;
        const metadata = params?.metadata;
        const organizationId = params?.organizationId;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof programId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "programId"');
        }

        const apiPath = '/v1/loyalty/memberships';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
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
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * What the storefront account page and cart perk hint, the loyalty_tier condition in promotions and the loyalty_tier rule in audiences ask. A contact counts together with its company. Only active memberships of active programmes answer; `tier_codes` lists every tier held.
     *
     * @param {string} params.contactId - The person. Their company is looked up with them.
     * @param {string} params.organizationId - The company.
     * @throws {RevenexxException}
     * @returns {Promise<{ agreement?: object; contact_id?: string | null; items?: object[]; organization_id?: string | null; organization_resolved?: boolean; points_balance?: number; program?: object | null; tier?: object | null; tier_codes?: string[] }>}
     */
    loyaltyMembershipsLookup(params?: { contactId?: string, organizationId?: string }): Promise<{ agreement?: object; contact_id?: string | null; items?: object[]; organization_id?: string | null; organization_resolved?: boolean; points_balance?: number; program?: object | null; tier?: object | null; tier_codes?: string[] }> {
        Client.onlyParams(arguments, ['contactId', 'organizationId']);
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;


        const apiPath = '/v1/loyalty/memberships/lookup';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);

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
     * Deletes a membership for good and lowers the member count of its programme. A membership with point bookings, a bonus agreement or a referral code is refused with 409 `membership_in_use`; set its status to `ended` instead.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MembershipDeleteResult>}
     */
    loyaltyMembershipsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.MembershipDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/memberships/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one membership with its holder, status, tier and point balances. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyMembership>}
     */
    loyaltyMembershipsGet(params: { id: string }): Promise<Models.LoyaltyMembership> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/memberships/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes `status`, `market` or `metadata`; other fields are ignored. A paused membership earns no points or turnover from orders and cannot redeem rewards. Setting `ended` records `ended_at` and is final: a later change of status is refused with 409 `membership_ended`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.contactId - The person, as customers knows them.
     * @param {string} params.externalId - The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {any} params.externalRefs - Every OTHER system that knows this record, keyed by system name. `external_id` is the leading system; this is the rest. Not a query parameter: a jsonb column is compared as a whole document.
     * @param {string} params.market - The market the member joined in, when known.
     * @param {any} params.metadata - Free-form JSON a caller may keep on the row. Nothing here reads it.
     * @param {string} params.organizationId - The company, as customers knows it.
     * @param {string} params.programId - The programme this row belongs to.
     * @param {any} params.sourceData - The source system's own view of the record as the last sync saw it, kept for reconciliation. Nothing in this app reads it.
     * @param {string} params.sourceSyncedAt - When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {LoyaltyMembershipPatchStatus} params.status - `active`, `paused` (nothing earned or redeemed) or `ended` (final).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyMembership>}
     */
    loyaltyMembershipsUpdate(params: { id: string, contactId?: string, externalId?: string, externalRefs?: any, market?: string, metadata?: any, organizationId?: string, programId?: string, sourceData?: any, sourceSyncedAt?: string, status?: LoyaltyMembershipPatchStatus, idempotencyKey?: string }): Promise<Models.LoyaltyMembership> {
        Client.onlyParams(arguments, ['id', 'contactId', 'externalId', 'externalRefs', 'market', 'metadata', 'organizationId', 'programId', 'sourceData', 'sourceSyncedAt', 'status', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const market = params?.market;
        const metadata = params?.metadata;
        const organizationId = params?.organizationId;
        const programId = params?.programId;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/memberships/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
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
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * A credit or a debit with a reason. A debit never takes the balance below zero. A `key` makes a retry book once.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.points - Positive to credit, negative to debit.
     * @param {string} params.reason - 
     * @param {string} params.key - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PointsAdjustResult>}
     */
    loyaltyMembershipsAdjust(params: { id: string, points: number, reason: string, key?: string, idempotencyKey?: string }): Promise<Models.PointsAdjustResult> {
        Client.onlyParams(arguments, ['id', 'points', 'reason', 'key', 'idempotencyKey']);
        const id = params?.id;
        const points = params?.points;
        const reason = params?.reason;
        const key = params?.key;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof points === 'undefined') {
            throw new RevenexxException('Missing required parameter: "points"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/loyalty/memberships/{id}/adjust'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof points !== 'undefined') {
            apiPayload['points'] = points;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * Every tier of the programme, lowest first, with how far the member has come towards it: points of this period for a points programme, this year's turnover through the agreement for a turnover bonus. Reached tiers say so, the next says how much is missing. No tiers, or no agreement this year, answers no rows.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<{ agreement_id?: string; bars?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[]; kind?: string | null; membership_id?: string }>}
     */
    loyaltyMembershipsProgress(params: { id: string }): Promise<{ agreement_id?: string; bars?: { display?: string; footer?: boolean; label?: string; share?: number; sub?: string; tone?: string; value?: number }[]; kind?: string | null; membership_id?: string }> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/memberships/{id}/progress'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Answers the active code of the membership, making one on first ask. A company membership names the person who refers with `contact_id`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.contactId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReferralCode>}
     */
    loyaltyMembershipsReferralCode(params: { id: string, contactId?: string, idempotencyKey?: string }): Promise<Models.ReferralCode> {
        Client.onlyParams(arguments, ['id', 'contactId', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/memberships/{id}/referral-code'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
