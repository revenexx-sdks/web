import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { BonusAgreementPatchTurnoverSource } from '../enums/bonus-agreement-patch-turnover-source';

export class LoyaltyBonus {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?organization_id=`, `?period=2026`, `?state=calculated` for the year-end queue.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.programId - Keep only rows whose `program_id` equals this.
     * @param {string} params.membershipId - Keep only rows whose `membership_id` equals this.
     * @param {string} params.organizationId - Keep only rows whose `organization_id` equals this.
     * @param {string} params.period - Keep only rows whose `period` equals this.
     * @param {string} params.periodStart - Keep only rows whose `period_start` equals this.
     * @param {string} params.periodEnd - Keep only rows whose `period_end` equals this.
     * @param {string} params.baseSource - Keep only rows whose `base_source` equals this.
     * @param {string} params.turnoverSource - Keep only rows whose `turnover_source` equals this.
     * @param {string} params.reachedTierId - Keep only rows whose `reached_tier_id` equals this.
     * @param {string} params.reachedTierCode - Keep only rows whose `reached_tier_code` equals this.
     * @param {string} params.projectedTierCode - Keep only rows whose `projected_tier_code` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @param {string} params.receivablesCleared - Keep only rows whose `receivables_cleared` equals this.
     * @param {string} params.receivablesCheckedBy - Keep only rows whose `receivables_checked_by` equals this.
     * @param {string} params.forfeitReason - Keep only rows whose `forfeit_reason` equals this.
     * @param {string} params.documentRef - Keep only rows whose `document_ref` equals this.
     * @param {string} params.payoutRef - Keep only rows whose `payout_ref` equals this.
     * @param {string} params.approvedBy - Keep only rows whose `approved_by` equals this.
     * @param {string} params.externalId - Keep only rows whose `external_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BonusAgreement[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    loyaltyBonusList(params?: { limit?: number, offset?: number, order?: string, id?: string, programId?: string, membershipId?: string, organizationId?: string, period?: string, periodStart?: string, periodEnd?: string, baseSource?: string, turnoverSource?: string, reachedTierId?: string, reachedTierCode?: string, projectedTierCode?: string, currency?: string, state?: string, receivablesCleared?: string, receivablesCheckedBy?: string, forfeitReason?: string, documentRef?: string, payoutRef?: string, approvedBy?: string, externalId?: string }): Promise<{ items?: Models.BonusAgreement[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'programId', 'membershipId', 'organizationId', 'period', 'periodStart', 'periodEnd', 'baseSource', 'turnoverSource', 'reachedTierId', 'reachedTierCode', 'projectedTierCode', 'currency', 'state', 'receivablesCleared', 'receivablesCheckedBy', 'forfeitReason', 'documentRef', 'payoutRef', 'approvedBy', 'externalId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const programId = params?.programId;
        const membershipId = params?.membershipId;
        const organizationId = params?.organizationId;
        const period = params?.period;
        const periodStart = params?.periodStart;
        const periodEnd = params?.periodEnd;
        const baseSource = params?.baseSource;
        const turnoverSource = params?.turnoverSource;
        const reachedTierId = params?.reachedTierId;
        const reachedTierCode = params?.reachedTierCode;
        const projectedTierCode = params?.projectedTierCode;
        const currency = params?.currency;
        const state = params?.state;
        const receivablesCleared = params?.receivablesCleared;
        const receivablesCheckedBy = params?.receivablesCheckedBy;
        const forfeitReason = params?.forfeitReason;
        const documentRef = params?.documentRef;
        const payoutRef = params?.payoutRef;
        const approvedBy = params?.approvedBy;
        const externalId = params?.externalId;


        const apiPath = '/v1/loyalty/bonus-agreements';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "program_id", programId);
        Client.appendQuery(uri, "membership_id", membershipId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "period", period);
        Client.appendQuery(uri, "period_start", periodStart);
        Client.appendQuery(uri, "period_end", periodEnd);
        Client.appendQuery(uri, "base_source", baseSource);
        Client.appendQuery(uri, "turnover_source", turnoverSource);
        Client.appendQuery(uri, "reached_tier_id", reachedTierId);
        Client.appendQuery(uri, "reached_tier_code", reachedTierCode);
        Client.appendQuery(uri, "projected_tier_code", projectedTierCode);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "receivables_cleared", receivablesCleared);
        Client.appendQuery(uri, "receivables_checked_by", receivablesCheckedBy);
        Client.appendQuery(uri, "forfeit_reason", forfeitReason);
        Client.appendQuery(uri, "document_ref", documentRef);
        Client.appendQuery(uri, "payout_ref", payoutRef);
        Client.appendQuery(uri, "approved_by", approvedBy);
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
     * Enrols the company if needed, freezes the programme tiers against the base, and reads the year so far from orders. Without `base_turnover` the base is last year: the previous agreement, else last year completed orders.
     *
     * @param {string} params.organizationId - 
     * @param {string} params.programId - 
     * @param {number} params.baseTurnover - 
     * @param {string} params.contactId - 
     * @param {string} params.documentRef - 
     * @param {string} params.period - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusCreate(params: { organizationId: string, programId: string, baseTurnover?: number, contactId?: string, documentRef?: string, period?: string, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['organizationId', 'programId', 'baseTurnover', 'contactId', 'documentRef', 'period', 'idempotencyKey']);
        const organizationId = params?.organizationId;
        const programId = params?.programId;
        const baseTurnover = params?.baseTurnover;
        const contactId = params?.contactId;
        const documentRef = params?.documentRef;
        const period = params?.period;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }
        if (typeof programId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "programId"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements';
        const apiPayload: Payload = {};
        if (typeof baseTurnover !== 'undefined') {
            apiPayload['base_turnover'] = baseTurnover;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof documentRef !== 'undefined') {
            apiPayload['document_ref'] = documentRef;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof period !== 'undefined') {
            apiPayload['period'] = period;
        }
        if (typeof programId !== 'undefined') {
            apiPayload['program_id'] = programId;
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
     * Returns one bonus agreement with its base, its frozen tiers, its state and the figures last computed (`computed_at`). Use the progress operation for the figures as of today. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusGet(params: { id: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changing the base re-prices the frozen tiers; only while the year runs. Everything else on an agreement is kept by this app.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.baseTurnover - 
     * @param {string} params.documentRef - 
     * @param {any} params.metadata - Free-form data kept with the agreement, stored as given.
     * @param {BonusAgreementPatchTurnoverSource} params.turnoverSource - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusUpdate(params: { id: string, baseTurnover?: number, documentRef?: string, metadata?: any, turnoverSource?: BonusAgreementPatchTurnoverSource, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id', 'baseTurnover', 'documentRef', 'metadata', 'turnoverSource', 'idempotencyKey']);
        const id = params?.id;
        const baseTurnover = params?.baseTurnover;
        const documentRef = params?.documentRef;
        const metadata = params?.metadata;
        const turnoverSource = params?.turnoverSource;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof baseTurnover !== 'undefined') {
            apiPayload['base_turnover'] = baseTurnover;
        }
        if (typeof documentRef !== 'undefined') {
            apiPayload['document_ref'] = documentRef;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof turnoverSource !== 'undefined') {
            apiPayload['turnover_source'] = turnoverSource;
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
     * Approves a calculated bonus and records who approved it and when. Unless the shop settings waive it, `receivables_cleared` must be true (409 `receivables_unconfirmed`). Any other state than `calculated` is refused with 409 `not_calculated`. An approved agreement takes no more turnover. No money is paid by this call.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.checkedBy - 
     * @param {boolean} params.receivablesCleared - All receivables due at settlement are paid.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusApprove(params: { id: string, checkedBy?: string, receivablesCleared?: boolean, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id', 'checkedBy', 'receivablesCleared', 'idempotencyKey']);
        const id = params?.id;
        const checkedBy = params?.checkedBy;
        const receivablesCleared = params?.receivablesCleared;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}/approve'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof checkedBy !== 'undefined') {
            apiPayload['checked_by'] = checkedBy;
        }
        if (typeof receivablesCleared !== 'undefined') {
            apiPayload['receivables_cleared'] = receivablesCleared;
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
     * Final turnover, reached tier and bonus (that tier percentage of the whole year). Announces bonus_agreement.calculated. A calculated agreement may be calculated again after a late return.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusCalculate(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id', 'data', 'idempotencyKey']);
        const id = params?.id;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}/calculate'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Forfeits a bonus that is calculated or approved. The state becomes `forfeited`, the bonus amount is set to 0 and the reason is kept. Without a `reason` the call is refused with 400 `reason_required`, and in any other state with 409 `not_calculated`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.reason - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusForfeit(params: { id: string, reason: string, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}/forfeit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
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
     * What is recorded follows the tenant setting `bonus_payout`: the reference (`reference`, the default), the reference and the amount paid (`amount`), or nothing (`off`: the payout is recorded outside and the route refuses).
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {number} params.paidAmount - The amount paid out. Required when the payout is recorded with its amount, refused otherwise.
     * @param {string} params.payoutRef - The credit note or payment.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusPay(params: { id: string, paidAmount?: number, payoutRef?: string, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id', 'paidAmount', 'payoutRef', 'idempotencyKey']);
        const id = params?.id;
        const paidAmount = params?.paidAmount;
        const payoutRef = params?.payoutRef;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}/pay'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof paidAmount !== 'undefined') {
            apiPayload['paid_amount'] = paidAmount;
        }
        if (typeof payoutRef !== 'undefined') {
            apiPayload['payout_ref'] = payoutRef;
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
     * Turnover so far, projection to year end, every tier with its range, the tier reached, the gap to the next with its projected date, the bonus now and the expected bonus — the storefront Premium page and the cockpit panel read it. `bars` carries the tiers as rows of label and value, worded in the caller language, with the year gone and the bonus now as `footer` rows.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusProgress>}
     */
    loyaltyBonusProgress(params: { id: string }): Promise<Models.BonusProgress> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}/progress'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Adds every completed order of the year not yet counted; an order already counted is not counted twice. Not for agreements fed by ERP imports.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BonusAgreement>}
     */
    loyaltyBonusRebuild(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.BonusAgreement> {
        Client.onlyParams(arguments, ['id', 'data', 'idempotencyKey']);
        const id = params?.id;
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/loyalty/bonus-agreements/{id}/rebuild'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Filter `?agreement_id=`, `?source=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.agreementId - Keep only rows whose `agreement_id` equals this.
     * @param {string} params.entryKey - Keep only rows whose `entry_key` equals this.
     * @param {string} params.source - Keep only rows whose `source` equals this.
     * @param {string} params.ref - Keep only rows whose `ref` equals this.
     * @param {string} params.orderId - Keep only rows whose `order_id` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.TurnoverEntry[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    loyaltyBonusEntriesList(params?: { limit?: number, offset?: number, order?: string, id?: string, agreementId?: string, entryKey?: string, source?: string, ref?: string, orderId?: string }): Promise<{ items?: Models.TurnoverEntry[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'agreementId', 'entryKey', 'source', 'ref', 'orderId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const agreementId = params?.agreementId;
        const entryKey = params?.entryKey;
        const source = params?.source;
        const ref = params?.ref;
        const orderId = params?.orderId;


        const apiPath = '/v1/loyalty/turnover-entries';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "agreement_id", agreementId);
        Client.appendQuery(uri, "entry_key", entryKey);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "ref", ref);
        Client.appendQuery(uri, "order_id", orderId);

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
     * A signed correction line with a reason (`ref`). A `key` makes a retry book once.
     *
     * @param {string} params.agreementId - 
     * @param {number} params.amount - 
     * @param {string} params.ref - 
     * @param {string} params.at - 
     * @param {string} params.key - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TurnoverEntry>}
     */
    loyaltyBonusEntriesCorrect(params: { agreementId: string, amount: number, ref: string, at?: string, key?: string, idempotencyKey?: string }): Promise<Models.TurnoverEntry> {
        Client.onlyParams(arguments, ['agreementId', 'amount', 'ref', 'at', 'key', 'idempotencyKey']);
        const agreementId = params?.agreementId;
        const amount = params?.amount;
        const ref = params?.ref;
        const at = params?.at;
        const key = params?.key;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof agreementId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "agreementId"');
        }
        if (typeof amount === 'undefined') {
            throw new RevenexxException('Missing required parameter: "amount"');
        }
        if (typeof ref === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ref"');
        }

        const apiPath = '/v1/loyalty/turnover-entries';
        const apiPayload: Payload = {};
        if (typeof agreementId !== 'undefined') {
            apiPayload['agreement_id'] = agreementId;
        }
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof at !== 'undefined') {
            apiPayload['at'] = at;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof ref !== 'undefined') {
            apiPayload['ref'] = ref;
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
     * Returns one turnover line of an agreement: its source, reference, signed amount and date. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TurnoverEntry>}
     */
    loyaltyBonusEntriesGet(params: { id: string }): Promise<Models.TurnoverEntry> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/loyalty/turnover-entries/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * At most 500 rows, each one line under its own reference. An agreement counting shop orders switches on its first imported line: to imported lines only, or to both when the tenant setting `turnover_counting` is `both`. When the tenant counts shop orders only, such a line is refused (`counts_shop_orders`). A line may name the shop order it invoices (`order_id`); counting both, that order then counts once, as the ERP states it.
     *
     * @param {{ agreement_id?: string; amount: number; at?: string; order_id?: string; organization_id?: string; period?: string; program_id?: string; ref: string }[]} params.rows - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ agreements?: number; booked?: number; duplicates?: number; rejected?: { index?: number; reason?: string }[] }>}
     */
    loyaltyBonusImport(params: { rows: { agreement_id?: string; amount: number; at?: string; order_id?: string; organization_id?: string; period?: string; program_id?: string; ref: string }[], idempotencyKey?: string }): Promise<{ agreements?: number; booked?: number; duplicates?: number; rejected?: { index?: number; reason?: string }[] }> {
        Client.onlyParams(arguments, ['rows', 'idempotencyKey']);
        const rows = params?.rows;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof rows === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rows"');
        }

        const apiPath = '/v1/loyalty/turnover-imports';
        const apiPayload: Payload = {};
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"agreementId":{"wire":"agreement_id","children":null},"orderId":{"wire":"order_id","children":null},"organizationId":{"wire":"organization_id","children":null},"programId":{"wire":"program_id","children":null}});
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
