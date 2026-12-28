import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { ApprovalRuleCreateRequestCondition } from '../enums/approval-rule-create-request-condition';
import { ApprovalRuleCreateRequestEffect } from '../enums/approval-rule-create-request-effect';
import { ApprovalRuleCreateRequestApproverType } from '../enums/approval-rule-create-request-approver-type';
import { ApprovalRuleUpdateRequestApproverType } from '../enums/approval-rule-update-request-approver-type';
import { ApprovalRuleUpdateRequestCondition } from '../enums/approval-rule-update-request-condition';
import { ApprovalRuleUpdateRequestEffect } from '../enums/approval-rule-update-request-effect';
import { PurchaseRequestItemCreateRequestType } from '../enums/purchase-request-item-create-request-type';
import { PurchaseRequestItemUpdateRequestType } from '../enums/purchase-request-item-update-request-type';
import { PurchaseRequestImportRequestUnmatched } from '../enums/purchase-request-import-request-unmatched';
import { PurchaseRequestUpdateRequestBudgetBasis } from '../enums/purchase-request-update-request-budget-basis';
import { ProcurementVocabulariesGetName } from '../enums/procurement-vocabularies-get-name';

export class Procurement {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Returns the approval rules, inactive ones included, one page at a time. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementApprovalRulesList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/procurement/approval-rules';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Adds an approval rule that applies from the next checkout submission. A rule without `cost_center_id` applies to every cart; with one, only to carts that book to that cost centre. An `approver_type` of `role` needs `approver_role`, and `contact` needs `approver_contact_id` (400 `approver_missing`). A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {ApprovalRuleCreateRequestCondition} params.condition - 
     * @param {ApprovalRuleCreateRequestEffect} params.effect - 
     * @param {string} params.name - 
     * @param {boolean} params.active - 
     * @param {string} params.approverContactId - 
     * @param {string} params.approverRole - 
     * @param {ApprovalRuleCreateRequestApproverType} params.approverType - 
     * @param {object} params.conditionParameters - 
     * @param {string} params.costCenterId - 
     * @param {object} params.effectParameters - 
     * @param {object} params.metadata - 
     * @param {number} params.sequence - 
     * @param {boolean} params.showCondition - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     */
    procurementApprovalRulesCreate(params: { condition: ApprovalRuleCreateRequestCondition, effect: ApprovalRuleCreateRequestEffect, name: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApprovalRuleCreateRequestApproverType, conditionParameters?: object, costCenterId?: string, effectParameters?: object, metadata?: object, sequence?: number, showCondition?: boolean, idempotencyKey?: string }): Promise<Models.ApprovalRule> {
        Client.onlyParams(arguments, ['condition', 'effect', 'name', 'active', 'approverContactId', 'approverRole', 'approverType', 'conditionParameters', 'costCenterId', 'effectParameters', 'metadata', 'sequence', 'showCondition', 'idempotencyKey']);
        const condition = params?.condition;
        const effect = params?.effect;
        const name = params?.name;
        const active = params?.active;
        const approverContactId = params?.approverContactId;
        const approverRole = params?.approverRole;
        const approverType = params?.approverType;
        const conditionParameters = params?.conditionParameters;
        const costCenterId = params?.costCenterId;
        const effectParameters = params?.effectParameters;
        const metadata = params?.metadata;
        const sequence = params?.sequence;
        const showCondition = params?.showCondition;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof condition === 'undefined') {
            throw new RevenexxException('Missing required parameter: "condition"');
        }
        if (typeof effect === 'undefined') {
            throw new RevenexxException('Missing required parameter: "effect"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/procurement/approval-rules';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof approverContactId !== 'undefined') {
            apiPayload['approver_contact_id'] = approverContactId;
        }
        if (typeof approverRole !== 'undefined') {
            apiPayload['approver_role'] = approverRole;
        }
        if (typeof approverType !== 'undefined') {
            apiPayload['approver_type'] = approverType;
        }
        if (typeof condition !== 'undefined') {
            apiPayload['condition'] = condition;
        }
        if (typeof conditionParameters !== 'undefined') {
            apiPayload['condition_parameters'] = conditionParameters;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof effect !== 'undefined') {
            apiPayload['effect'] = effect;
        }
        if (typeof effectParameters !== 'undefined') {
            apiPayload['effect_parameters'] = effectParameters;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof showCondition !== 'undefined') {
            apiPayload['show_condition'] = showCondition;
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
     * Removes the rule for good. Approvals it already created stay as they are. Set `active: false` to switch a rule off instead. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the approval rule.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    procurementApprovalRulesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/approval-rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one approval rule with its condition, effect and approver. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the approval rule.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     */
    procurementApprovalRulesGet(params: { id: string }): Promise<Models.ApprovalRule> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/approval-rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. The rule that results must still name the approver its `approver_type` needs (400 `approver_missing`). Approvals already created keep their approver. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the approval rule.
     * @param {boolean} params.active - 
     * @param {string} params.approverContactId - 
     * @param {string} params.approverRole - 
     * @param {ApprovalRuleUpdateRequestApproverType} params.approverType - 
     * @param {ApprovalRuleUpdateRequestCondition} params.condition - 
     * @param {object} params.conditionParameters - 
     * @param {string} params.costCenterId - 
     * @param {ApprovalRuleUpdateRequestEffect} params.effect - 
     * @param {object} params.effectParameters - 
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {number} params.sequence - 
     * @param {boolean} params.showCondition - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     */
    procurementApprovalRulesUpdate(params: { id: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApprovalRuleUpdateRequestApproverType, condition?: ApprovalRuleUpdateRequestCondition, conditionParameters?: object, costCenterId?: string, effect?: ApprovalRuleUpdateRequestEffect, effectParameters?: object, metadata?: object, name?: string, sequence?: number, showCondition?: boolean, idempotencyKey?: string }): Promise<Models.ApprovalRule> {
        Client.onlyParams(arguments, ['id', 'active', 'approverContactId', 'approverRole', 'approverType', 'condition', 'conditionParameters', 'costCenterId', 'effect', 'effectParameters', 'metadata', 'name', 'sequence', 'showCondition', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const approverContactId = params?.approverContactId;
        const approverRole = params?.approverRole;
        const approverType = params?.approverType;
        const condition = params?.condition;
        const conditionParameters = params?.conditionParameters;
        const costCenterId = params?.costCenterId;
        const effect = params?.effect;
        const effectParameters = params?.effectParameters;
        const metadata = params?.metadata;
        const name = params?.name;
        const sequence = params?.sequence;
        const showCondition = params?.showCondition;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/approval-rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof approverContactId !== 'undefined') {
            apiPayload['approver_contact_id'] = approverContactId;
        }
        if (typeof approverRole !== 'undefined') {
            apiPayload['approver_role'] = approverRole;
        }
        if (typeof approverType !== 'undefined') {
            apiPayload['approver_type'] = approverType;
        }
        if (typeof condition !== 'undefined') {
            apiPayload['condition'] = condition;
        }
        if (typeof conditionParameters !== 'undefined') {
            apiPayload['condition_parameters'] = conditionParameters;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof effect !== 'undefined') {
            apiPayload['effect'] = effect;
        }
        if (typeof effectParameters !== 'undefined') {
            apiPayload['effect_parameters'] = effectParameters;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof showCondition !== 'undefined') {
            apiPayload['show_condition'] = showCondition;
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
     * Returns the records of budget given back for cancelled or returned orders, with their state. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementBudgetReleasesList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/procurement/budget-releases';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Returns one budget release with its order, scope, state and what was released or skipped. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the budget release.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetRelease>}
     */
    procurementBudgetReleasesGet(params: { id: string }): Promise<Models.BudgetRelease> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/budget-releases/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Tries again to give the budget back. Only a `pending` or `refused` record is accepted (409). The record in the answer shows the result: `released`, `skipped`, `refused`, or `pending` when the order's budget is not booked yet or the call failed for a passing reason. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the budget release.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetReleaseResult>}
     */
    procurementBudgetReleasesRetry(params: { id: string, idempotencyKey?: string }): Promise<Models.BudgetReleaseResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/budget-releases/{id}/retry'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Closes a `refused` release by hand, so the budget stays booked. `note` is required (400). Any other state is refused with 409. An acting contact needs `revenexx.customers.organizations.manage` (403); a call acting for no contact is accepted.
     *
     * @param {string} params.id - Id of the budget release.
     * @param {string} params.note - Required free-text reason, kept on the record.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetReleaseResult>}
     */
    procurementBudgetReleasesSettle(params: { id: string, note: string, idempotencyKey?: string }): Promise<Models.BudgetReleaseResult> {
        Client.onlyParams(arguments, ['id', 'note', 'idempotencyKey']);
        const id = params?.id;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof note === 'undefined') {
            throw new RevenexxException('Missing required parameter: "note"');
        }

        const apiPath = '/v1/procurement/budget-releases/{id}/settle'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
     * Returns the records of checkouts that became an order without approval, with the state of their budget booking. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementDirectOrdersList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/procurement/direct-orders';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Returns one direct order record with its cart, order, amount and booking state. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the direct order record, not of the order.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrder>}
     */
    procurementDirectOrdersGet(params: { id: string }): Promise<Models.DirectOrder> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/direct-orders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Books the budget again, with the amounts recorded at checkout. Only a `commit_pending` or `commit_refused` record is accepted (409). A failure still answers 200, with `budget_pending: true` and the reason in `budget_error`. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the direct order record, not of the order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrderResult>}
     */
    procurementDirectOrdersCommit(params: { id: string, idempotencyKey?: string }): Promise<Models.DirectOrderResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/direct-orders/{id}/commit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Closes a `commit_refused` record by hand, so its budget is never booked. `note` is required (400). Any other state is refused with 409. An acting contact needs `revenexx.customers.organizations.manage` (403); a call acting for no contact is accepted.
     *
     * @param {string} params.id - Id of the direct order record, not of the order.
     * @param {string} params.note - Required free-text reason, kept on the record.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrderResult>}
     */
    procurementDirectOrdersSettle(params: { id: string, note: string, idempotencyKey?: string }): Promise<Models.DirectOrderResult> {
        Client.onlyParams(arguments, ['id', 'note', 'idempotencyKey']);
        const id = params?.id;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof note === 'undefined') {
            throw new RevenexxException('Missing required parameter: "note"');
        }

        const apiPath = '/v1/procurement/direct-orders/{id}/settle'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
     * The lines of purchase requests still going somewhere — waiting, or approved and not yet ordered — that name one product. Asked before a product is deleted for good (RAD-247): a request that names it would become an order line pointing at nothing. `status` widens or narrows which request states count. Each line carries its request's `request_number` and `request_status`; lines are ordered by request number, then position. Not narrowed for a storefront contact, like every read address here. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.productId - The product whose open request lines to list. Required; 400 without it or when it is not a uuid.
     * @param {string} params.status - Purchase-request states separated by commas (default `pending,approved`); one of pending, approved, ordered, declined, cancelled each, 400 otherwise.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpenRequestItemList>}
     */
    procurementPurchaseRequestItemsOpen(params: { productId: string, status?: string, limit?: number, offset?: number }): Promise<Models.OpenRequestItemList> {
        Client.onlyParams(arguments, ['productId', 'status', 'limit', 'offset']);
        const productId = params?.productId;
        const status = params?.status;
        const limit = params?.limit;
        const offset = params?.offset;

        if (typeof productId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "productId"');
        }

        const apiPath = '/v1/procurement/open-request-items';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "product_id", productId);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     * Returns approvals in every state, not only open ones. Filter by `status=pending` for those still open, or `purchase_request_id` for those of one request. A buyer's own call is answered with their company's approvals, or with those naming them when it filters by their own `approver_contact_id`. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPendingApprovalsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/procurement/pending-approvals';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Returns one approval with its approver, state and, once decided, who decided it and why. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the approval.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PendingApproval>}
     */
    procurementPendingApprovalsGet(params: { id: string }): Promise<Models.PendingApproval> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/pending-approvals/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Approves one layer for the acting contact, who must hold `revenexx.orders.approve` and be the contact or role the approval names, if it names one (403). With separation of duties switched on, the requester is refused with 403 `separation_of_duties`. Refused with 409 when the approval or request is already decided, or an earlier layer of the same cost centre is open. The last approval marks the request `approved`, then places the order and confirms the budget. If the order cannot be placed yet, the answer carries `order_pending: true`.
     *
     * @param {string} params.id - Id of the approval.
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPendingApprovalsApprove(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/pending-approvals/{id}/approve'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Declines the request as a whole for the acting contact, who must hold `revenexx.orders.approve` and be the contact or role this approval names, if it names one (403). Every other open approval is cancelled and the budget reservation is withdrawn. Refused with 409 when the approval or request is already decided, or an earlier layer of the same cost centre is open. If the budget cannot be released yet, the answer carries `budget_pending: true`.
     *
     * @param {string} params.id - Id of the approval.
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPendingApprovalsDecline(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/pending-approvals/{id}/decline'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns the recorded outcomes of purchase requests, such as requested, approved or ordered, one page at a time. Filter by `purchase_request_id` to follow one request; a buyer's own call must (400 `purchase_request_required`). The app writes them; callers only read. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPurchaseRequestEventsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/procurement/purchase-request-events';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Returns one recorded outcome with its name, acting party and a snapshot of the request. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the outcome record.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestEvent>}
     */
    procurementPurchaseRequestEventsGet(params: { id: string }): Promise<Models.PurchaseRequestEvent> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-request-events/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns lines of purchase requests, one page at a time. Filter by `purchase_request_id` for the lines of one request; a buyer's own call must (400 `purchase_request_required`). Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.externalId - Exact-match filter on the key the system that owns or mirrors the purchase request line knows it by — how an import finds the row it wrote last run instead of opening a second one. Unique per tenant, so this answers at most one purchase request line; one nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPurchaseRequestItemsList(params?: { limit?: number, offset?: number, order?: string, externalId?: string }): Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'externalId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const externalId = params?.externalId;


        const apiPath = '/v1/procurement/purchase-request-items';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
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
     * Adds a line to a `pending` request; any other state is refused with 409 `request_settled`. The budget reservation is moved first, and a refusal there leaves the request unchanged. The request's `item_count` and totals are then calculated again. Send `line_total` and `tax_amount`: they are not calculated for the stored line. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.name - 
     * @param {string} params.purchaseRequestId - 
     * @param {number} params.quantity - 
     * @param {object} params.configuration - 
     * @param {string} params.costCenter - 
     * @param {string} params.externalId - The key this purchase request line has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request line with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request line, not the spend.
     * @param {object} params.externalRefs - Every OTHER system that knows this purchase request line, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} params.lineTotal - What the line costs, net: its quantity at its unit price. A total written beside them is taken as far as the rounding of the unit price explains the difference, and not read otherwise.
     * @param {object} params.metadata - 
     * @param {number} params.position - The number the line stands at on the request and on its order. A line added without one stands after the last. The orders app refuses two lines at one number, so lines that share one are told apart when the request is approved, unless a discount or a charge is put on that number.
     * @param {string} params.positionText - 
     * @param {object} params.product - 
     * @param {string} params.productId - 
     * @param {string} params.sku - 
     * @param {object} params.sourceData - What the source said about this purchase request line, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} params.sourceSyncedAt - When this purchase request line was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} params.taxAmount - 
     * @param {number} params.taxRate - 
     * @param {PurchaseRequestItemCreateRequestType} params.type - 
     * @param {string} params.unit - 
     * @param {number} params.unitPrice - 
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     */
    procurementPurchaseRequestItemsCreate(params: { name: string, purchaseRequestId: string, quantity: number, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, position?: number, positionText?: string, product?: object, productId?: string, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: PurchaseRequestItemCreateRequestType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string }): Promise<Models.PurchaseRequestItem> {
        Client.onlyParams(arguments, ['name', 'purchaseRequestId', 'quantity', 'configuration', 'costCenter', 'externalId', 'externalRefs', 'lineTotal', 'metadata', 'position', 'positionText', 'product', 'productId', 'sku', 'sourceData', 'sourceSyncedAt', 'taxAmount', 'taxRate', 'type', 'unit', 'unitPrice', 'userData', 'idempotencyKey']);
        const name = params?.name;
        const purchaseRequestId = params?.purchaseRequestId;
        const quantity = params?.quantity;
        const configuration = params?.configuration;
        const costCenter = params?.costCenter;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const lineTotal = params?.lineTotal;
        const metadata = params?.metadata;
        const position = params?.position;
        const positionText = params?.positionText;
        const product = params?.product;
        const productId = params?.productId;
        const sku = params?.sku;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const taxAmount = params?.taxAmount;
        const taxRate = params?.taxRate;
        const type = params?.type;
        const unit = params?.unit;
        const unitPrice = params?.unitPrice;
        const userData = params?.userData;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }
        if (typeof quantity === 'undefined') {
            throw new RevenexxException('Missing required parameter: "quantity"');
        }

        const apiPath = '/v1/procurement/purchase-request-items';
        const apiPayload: Payload = {};
        if (typeof configuration !== 'undefined') {
            apiPayload['configuration'] = configuration;
        }
        if (typeof costCenter !== 'undefined') {
            apiPayload['cost_center'] = costCenter;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof lineTotal !== 'undefined') {
            apiPayload['line_total'] = lineTotal;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof positionText !== 'undefined') {
            apiPayload['position_text'] = positionText;
        }
        if (typeof product !== 'undefined') {
            apiPayload['product'] = product;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof taxAmount !== 'undefined') {
            apiPayload['tax_amount'] = taxAmount;
        }
        if (typeof taxRate !== 'undefined') {
            apiPayload['tax_rate'] = taxRate;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * Removes a line from a `pending` request and recalculates the request's totals; any other state is refused with 409 `request_settled`. The budget reservation is reduced to what the remaining lines book. Removing the last amount booked to a cost centre releases the whole reservation, and the request cannot reserve again (409). An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the purchase request line.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    procurementPurchaseRequestItemsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-request-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one purchase request line. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the purchase request line.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     */
    procurementPurchaseRequestItemsGet(params: { id: string }): Promise<Models.PurchaseRequestItem> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-request-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names on a line of a `pending` request, then moves the budget reservation and recalculates the request's totals. A line counts with its stored `line_total` and `tax_amount`, so send new ones when the quantity, price or tax rate changes. A decided request accepts only origin fields (409 `request_settled`). Moving a line to another request is refused with 400 `line_request_fixed`. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the purchase request line.
     * @param {object} params.configuration - 
     * @param {string} params.costCenter - 
     * @param {string} params.externalId - The key this purchase request line has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request line with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request line, not the spend.
     * @param {object} params.externalRefs - Every OTHER system that knows this purchase request line, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} params.lineTotal - What the line costs, net: its quantity at its unit price. A total written beside them is taken as far as the rounding of the unit price explains the difference, and not read otherwise.
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {number} params.position - The number the line stands at on the request and on its order. A line added without one stands after the last. The orders app refuses two lines at one number, so lines that share one are told apart when the request is approved, unless a discount or a charge is put on that number.
     * @param {string} params.positionText - 
     * @param {object} params.product - 
     * @param {string} params.productId - 
     * @param {string} params.purchaseRequestId - 
     * @param {number} params.quantity - 
     * @param {string} params.sku - 
     * @param {object} params.sourceData - What the source said about this purchase request line, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} params.sourceSyncedAt - When this purchase request line was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} params.taxAmount - 
     * @param {number} params.taxRate - 
     * @param {PurchaseRequestItemUpdateRequestType} params.type - 
     * @param {string} params.unit - 
     * @param {number} params.unitPrice - 
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     */
    procurementPurchaseRequestItemsUpdate(params: { id: string, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, name?: string, position?: number, positionText?: string, product?: object, productId?: string, purchaseRequestId?: string, quantity?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: PurchaseRequestItemUpdateRequestType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string }): Promise<Models.PurchaseRequestItem> {
        Client.onlyParams(arguments, ['id', 'configuration', 'costCenter', 'externalId', 'externalRefs', 'lineTotal', 'metadata', 'name', 'position', 'positionText', 'product', 'productId', 'purchaseRequestId', 'quantity', 'sku', 'sourceData', 'sourceSyncedAt', 'taxAmount', 'taxRate', 'type', 'unit', 'unitPrice', 'userData', 'idempotencyKey']);
        const id = params?.id;
        const configuration = params?.configuration;
        const costCenter = params?.costCenter;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const lineTotal = params?.lineTotal;
        const metadata = params?.metadata;
        const name = params?.name;
        const position = params?.position;
        const positionText = params?.positionText;
        const product = params?.product;
        const productId = params?.productId;
        const purchaseRequestId = params?.purchaseRequestId;
        const quantity = params?.quantity;
        const sku = params?.sku;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const taxAmount = params?.taxAmount;
        const taxRate = params?.taxRate;
        const type = params?.type;
        const unit = params?.unit;
        const unitPrice = params?.unitPrice;
        const userData = params?.userData;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-request-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof configuration !== 'undefined') {
            apiPayload['configuration'] = configuration;
        }
        if (typeof costCenter !== 'undefined') {
            apiPayload['cost_center'] = costCenter;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof lineTotal !== 'undefined') {
            apiPayload['line_total'] = lineTotal;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof positionText !== 'undefined') {
            apiPayload['position_text'] = positionText;
        }
        if (typeof product !== 'undefined') {
            apiPayload['product'] = product;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof taxAmount !== 'undefined') {
            apiPayload['tax_amount'] = taxAmount;
        }
        if (typeof taxRate !== 'undefined') {
            apiPayload['tax_rate'] = taxRate;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * Returns the tenant's purchase requests, one page at a time, in every state. A buyer's own call is answered with their company's requests only; a filter naming another company is refused with 400 `buyer_mismatch`. Every column doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.externalId - Exact-match filter on the key the system that owns or mirrors the purchase request knows it by — how an import finds the row it wrote last run instead of opening a second one. Unique per tenant, so this answers at most one purchase request; one nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPurchaseRequestsList(params?: { limit?: number, offset?: number, order?: string, externalId?: string }): Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'externalId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const externalId = params?.externalId;


        const apiPath = '/v1/procurement/purchase-requests';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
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
     * What the Cockpit's CSV import of purchase requests calls (RAD-433). Each row finds a request by the first of `id`, `number`, `external_id` it carries and is held to every rule of the correction address: the state columns and their stamps, what the request was submitted for, the settled spend of a decided request and the addresses of an ordered one are refused with that address's codes. A row whose key names no request fails with `request_not_found` (a purchase request is created by submitting a cart, where its rules, approvals and budget are decided), unless the run sends `unmatched: "history"`: then it is taken over as a request that ended in another system — ordered, declined or cancelled, with its own number, stamps and totals, marked `imported_at` — and nothing a submission or a decision does follows (no budget, no approval, no order, no announcement). A row that says what is stored is `unchanged`. One row per request per batch (`duplicate_in_batch`). 1 to 100 rows per call (400 `batch_too_large` / `invalid_batch`); rows the call has no time left for are answered `not_processed`. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {({ external_id?: string | null; id?: string | null; number?: string | null })[]} params.rows - The rows, answered in this order. A row is an object of purchase-request columns as a file carries them: an empty cell keeps the stored value, a jsonb column is its JSON text, a boolean is true or false. A column the request has not got fails the row (unknown_field); `updated_at` is ignored.
     * @param {boolean} params.dryRun - True: answer what would happen, write nothing.
     * @param {PurchaseRequestImportRequestUnmatched} params.unmatched - What a row whose key names no request does. reject: it fails with request_not_found. history: it is taken over as a request that ended in another system — status ordered, declined or cancelled, its number required — written with its own number, stamps and totals and marked imported_at. A request from history reserves no budget, opens no approval, places no order, announces nothing, and the reconciliation sweep passes it by.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestImportResult>}
     */
    procurementPurchaseRequestsImport(params: { rows: ({ external_id?: string | null; id?: string | null; number?: string | null })[], dryRun?: boolean, unmatched?: PurchaseRequestImportRequestUnmatched, idempotencyKey?: string }): Promise<Models.PurchaseRequestImportResult> {
        Client.onlyParams(arguments, ['rows', 'dryRun', 'unmatched', 'idempotencyKey']);
        const rows = params?.rows;
        const dryRun = params?.dryRun;
        const unmatched = params?.unmatched;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof rows === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rows"');
        }

        const apiPath = '/v1/procurement/purchase-requests/import';
        const apiPayload: Payload = {};
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"externalId":{"wire":"external_id","children":null}});
        }
        if (typeof unmatched !== 'undefined') {
            apiPayload['unmatched'] = unmatched;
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
     * Removes a request that holds no lines and no approvals — one nothing was submitted, reserved or signed for (RAD-427). A request with lines or approvals is refused with 409 `request_has_lines` / `request_has_approvals`, `details: { lines, approvals }`: cancel it instead. Answers `{ deleted: true, id }`. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the purchase request.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    procurementPurchaseRequestsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one purchase request with its state, totals and address snapshots. Its lines and approvals are separate lists, filtered by `purchase_request_id`. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the purchase request.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequest>}
     */
    procurementPurchaseRequestsGet(params: { id: string }): Promise<Models.PurchaseRequest> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Corrects a stored request and moves no budget. While it is `pending`, spend fields can be corrected; afterwards only references, snapshots, notes and origin fields (409 `request_settled`), and no addresses once it is `ordered` (409 `address_handed_over`). State fields are refused with 400 `lifecycle_column`, and what the request was submitted with with 400 `submission_column`. A field sent exactly as stored is ignored. An unknown id answers 404. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the purchase request.
     * @param {object} params.billingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {PurchaseRequestUpdateRequestBudgetBasis} params.budgetBasis - What its budget is booked at: `discounted` is the goods after their promotions, `with_charges` those and the charges the company pays on top. Null on one submitted before promotions were kept, which is booked at its list price.
     * @param {object} params.buyer - 
     * @param {string} params.cartId - 
     * @param {string} params.channelId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {string} params.customerOrderNumber - 
     * @param {boolean} params.discountIncludesZeroRated - 
     * @param {object} params.discounts - 
     * @param {string} params.externalId - The key this purchase request has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request, not the spend.
     * @param {string} params.externalRef - 
     * @param {object} params.externalRefs - Every OTHER system that knows this purchase request, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} params.grandTotal - 
     * @param {string} params.importedAt - 
     * @param {number} params.itemCount - 
     * @param {object} params.metadata - 
     * @param {string} params.number - 
     * @param {string} params.organizationId - 
     * @param {object} params.payment - 
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the request goes abroad, none at home. Omit it and the sender country the request was submitted for counts (for a request stored without one, the market's). Used to print, not stored. Anything that is not a country's code is a 400.
     * @param {object} params.shipping - 
     * @param {object} params.shippingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {number} params.shippingTotal - 
     * @param {object} params.sourceData - What the source said about this purchase request, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} params.sourceSyncedAt - When this purchase request was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} params.subtotal - 
     * @param {number} params.taxTotal - 
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequest>}
     */
    procurementPurchaseRequestsUpdate(params: { id: string, billingAddress?: object, budgetBasis?: PurchaseRequestUpdateRequestBudgetBasis, buyer?: object, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discountIncludesZeroRated?: boolean, discounts?: object, externalId?: string, externalRef?: string, externalRefs?: object, grandTotal?: number, importedAt?: string, itemCount?: number, metadata?: object, number?: string, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, subtotal?: number, taxTotal?: number, userData?: object, idempotencyKey?: string }): Promise<Models.PurchaseRequest> {
        Client.onlyParams(arguments, ['id', 'billingAddress', 'budgetBasis', 'buyer', 'cartId', 'channelId', 'contactId', 'currency', 'customerOrderNumber', 'discountIncludesZeroRated', 'discounts', 'externalId', 'externalRef', 'externalRefs', 'grandTotal', 'importedAt', 'itemCount', 'metadata', 'number', 'organizationId', 'payment', 'senderCountry', 'shipping', 'shippingAddress', 'shippingTotal', 'sourceData', 'sourceSyncedAt', 'subtotal', 'taxTotal', 'userData', 'idempotencyKey']);
        const id = params?.id;
        const billingAddress = params?.billingAddress;
        const budgetBasis = params?.budgetBasis;
        const buyer = params?.buyer;
        const cartId = params?.cartId;
        const channelId = params?.channelId;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const customerOrderNumber = params?.customerOrderNumber;
        const discountIncludesZeroRated = params?.discountIncludesZeroRated;
        const discounts = params?.discounts;
        const externalId = params?.externalId;
        const externalRef = params?.externalRef;
        const externalRefs = params?.externalRefs;
        const grandTotal = params?.grandTotal;
        const importedAt = params?.importedAt;
        const itemCount = params?.itemCount;
        const metadata = params?.metadata;
        const number = params?.number;
        const organizationId = params?.organizationId;
        const payment = params?.payment;
        const senderCountry = params?.senderCountry;
        const shipping = params?.shipping;
        const shippingAddress = params?.shippingAddress;
        const shippingTotal = params?.shippingTotal;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const subtotal = params?.subtotal;
        const taxTotal = params?.taxTotal;
        const userData = params?.userData;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = billingAddress;
        }
        if (typeof budgetBasis !== 'undefined') {
            apiPayload['budget_basis'] = budgetBasis;
        }
        if (typeof buyer !== 'undefined') {
            apiPayload['buyer'] = buyer;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof discountIncludesZeroRated !== 'undefined') {
            apiPayload['discount_includes_zero_rated'] = discountIncludesZeroRated;
        }
        if (typeof discounts !== 'undefined') {
            apiPayload['discounts'] = discounts;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRef !== 'undefined') {
            apiPayload['external_ref'] = externalRef;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof grandTotal !== 'undefined') {
            apiPayload['grand_total'] = grandTotal;
        }
        if (typeof importedAt !== 'undefined') {
            apiPayload['imported_at'] = importedAt;
        }
        if (typeof itemCount !== 'undefined') {
            apiPayload['item_count'] = itemCount;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof number !== 'undefined') {
            apiPayload['number'] = number;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payment !== 'undefined') {
            apiPayload['payment'] = payment;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shipping !== 'undefined') {
            apiPayload['shipping'] = shipping;
        }
        if (typeof shippingAddress !== 'undefined') {
            apiPayload['shipping_address'] = shippingAddress;
        }
        if (typeof shippingTotal !== 'undefined') {
            apiPayload['shipping_total'] = shippingTotal;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof subtotal !== 'undefined') {
            apiPayload['subtotal'] = subtotal;
        }
        if (typeof taxTotal !== 'undefined') {
            apiPayload['tax_total'] = taxTotal;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * Approves all open layers of a `pending` request at once, then places the order. A contact needs `revenexx.customers.organizations.manage` and `revenexx.orders.approve` (403); a call acting for no contact is accepted. With separation of duties switched on, the requester is refused with 403 `separation_of_duties`. A request that is not `pending` is refused with 409.
     *
     * @param {string} params.id - Id of the purchase request.
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPurchaseRequestsApprove(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}/approve'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Cancels a `pending` request, closes its open approvals and withdraws its budget reservation; any other state is refused with 409. A contact may cancel their own request, or any request with `revenexx.customers.organizations.manage` (403). A call acting for no contact is accepted. If the budget cannot be released yet, the answer carries `budget_pending: true`.
     *
     * @param {string} params.id - Id of the purchase request.
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPurchaseRequestsCancel(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}/cancel'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Places the order for an `approved` request and confirms its budget, for use when this did not finish at approval. It does not place a second order, and an `ordered` request is answered again. While the order waits for its own approval, the answer carries `order_pending: true`. An order called off before it was placed cancels the request. A `pending`, `declined` or `cancelled` request is refused with 409. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {string} params.id - Id of the purchase request.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPurchaseRequestsOrder(params: { id: string, idempotencyKey?: string }): Promise<Models.ResolutionResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}/order'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Finishes what earlier calls left open: orders for approved requests, budget withdrawals and commits, missing outcome records and budget releases. It also looks for cancelled and returned orders whose budget is due back. It handles up to `limit` records per state and lists failures in `failed` without stopping. It runs hourly by itself, so a call is needed only to run it early. A buyer's own call is refused with 403 `buyer_not_permitted`.
     *
     * @param {number} params.limit - How many records of one status are read at a time (default 50, max 200). Of what is still to be finished that is one pass, and the next one goes on. Requests that changed within the last week are read to the end, up to 1000 per status.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReconcileResult>}
     */
    procurementReconcile(params?: { limit?: number, idempotencyKey?: string }): Promise<Models.ReconcileResult> {
        Client.onlyParams(arguments, ['limit', 'idempotencyKey']);
        const limit = params?.limit;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/procurement/reconcile';
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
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
     * Checks a cart against the approval rules and answers 201 with either an order or a purchase request with its approvals. It answers 409 when a rule blocks the cart (`prevent`), a cost centre has no active budget (`no_budget`), currencies differ (`currency_mismatch`) or the cart's request was declined or cancelled (`decided`). A repeat for the same `cart_id` answers 200 and finishes what is missing. When the budget cannot be moved after creation, the answer carries `budget_pending: true`. A refusal by another app is answered with 502. A buyer submits for themselves: a body naming somebody else is refused with 400 `buyer_mismatch`.
     *
     * @param {string} params.cartId - Idempotency key — a re-submit for the same cart returns the existing PR/Order; a cart whose request was declined or cancelled is refused (409).
     * @param {Models.SubmitItem[]} params.items - 
     * @param {object} params.billingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {object} params.buyer - 
     * @param {string} params.channelId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the line amounts are stated in. It travels with every question and every movement put to cost-centers; a cost centre or personal limit holding another currency refuses the submission (409, outcome `currency_mismatch`). Omit to be read in the record's own currency.
     * @param {string} params.customerOrderNumber - 
     * @param {string} params.externalRef - 
     * @param {object} params.metadata - 
     * @param {string} params.organizationId - 
     * @param {object} params.payment - 
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the request goes abroad, none at home. Omit it and the market's ship-from country counts, else the market code when it is a country's code (de, at); otherwise nothing but the country line is in capitals. Stored on the request as what it was submitted for, with the market; the order an approval places is handed it and placed in that market. Anything that is not a country's code is a 400.
     * @param {object} params.shipping - 
     * @param {object} params.shippingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {object[]} params.charges - What apps added to the cart, each as orders takes it: `code`, `provider`, `label`, a net `amount` and its `tax_rate`, and for one on a line `line_position`, the line's 1-based place in `items`. Handed to the order; a purchase request keeps them and states the booked ones in its totals. They move no budget.
     * @param {object[]} params.surcharges - What a promotion adds to the order, each as orders takes it: `promotion_id`, `promotion_name`, a net `amount` and its `tax_rate`. Handed to the order; a purchase request keeps them and states them in its totals. They move no budget.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubmitResult>}
     */
    procurementSubmit(params: { cartId: string, items: Models.SubmitItem[], billingAddress?: object, buyer?: object, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, externalRef?: string, metadata?: object, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, userData?: object, idempotencyKey?: string, charges?: object[], surcharges?: object[] }): Promise<Models.SubmitResult> {
        Client.onlyParams(arguments, ['cartId', 'items', 'billingAddress', 'buyer', 'channelId', 'contactId', 'currency', 'customerOrderNumber', 'externalRef', 'metadata', 'organizationId', 'payment', 'senderCountry', 'shipping', 'shippingAddress', 'userData', 'idempotencyKey', 'charges', 'surcharges']);
        const cartId = params?.cartId;
        const items = params?.items;
        const billingAddress = params?.billingAddress;
        const buyer = params?.buyer;
        const channelId = params?.channelId;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const customerOrderNumber = params?.customerOrderNumber;
        const externalRef = params?.externalRef;
        const metadata = params?.metadata;
        const organizationId = params?.organizationId;
        const payment = params?.payment;
        const senderCountry = params?.senderCountry;
        const shipping = params?.shipping;
        const shippingAddress = params?.shippingAddress;
        const userData = params?.userData;
        const idempotencyKey = params?.idempotencyKey;
        const charges = params?.charges;
        const surcharges = params?.surcharges;

        if (typeof cartId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cartId"');
        }
        if (typeof items === 'undefined') {
            throw new RevenexxException('Missing required parameter: "items"');
        }

        const apiPath = '/v1/procurement/submit';
        const apiPayload: Payload = {};
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = billingAddress;
        }
        if (typeof buyer !== 'undefined') {
            apiPayload['buyer'] = buyer;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof charges !== 'undefined') {
            apiPayload['charges'] = charges;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof externalRef !== 'undefined') {
            apiPayload['external_ref'] = externalRef;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"costCenter":{"wire":"cost_center","children":null},"positionText":{"wire":"position_text","children":null},"productId":{"wire":"product_id","children":null},"taxAmount":{"wire":"tax_amount","children":null},"taxRate":{"wire":"tax_rate","children":null},"unitPrice":{"wire":"unit_price","children":null},"userData":{"wire":"user_data","children":null}});
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payment !== 'undefined') {
            apiPayload['payment'] = payment;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shipping !== 'undefined') {
            apiPayload['shipping'] = shipping;
        }
        if (typeof shippingAddress !== 'undefined') {
            apiPayload['shipping_address'] = shippingAddress;
        }
        if (typeof surcharges !== 'undefined') {
            apiPayload['surcharges'] = surcharges;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * The checkout that takes no amounts. Staff and integrations name a cart: it is read from carts and decided as /procurement/submit decides it. A buyer's app names the calculation the orders app worked out for it. The approval rules and the budgets are held against that calculation: the goods after promotions, and the charges the company pays, its ERP's own included. What nothing holds is ordered from the calculation at once (`direct`). What a rule holds, what the buyer may not order alone, and a purchase whose price is provisional in a shop with approval rules becomes a purchase request that keeps the whole calculation (`approval`), and is ordered from it once it is approved. One purchase leads to one order or one request. A client that got no answer hands the same calculation in again and is told what became of it, by 200 instead of 201. What the orders app refuses is answered with its status, `code`, `message` and `details`.
     *
     * @param {string} params.cartId - The cart to check out, for staff and integrations. It must be active (409 `cart_not_active` otherwise); a re-submit answers the order or request already made for it. A buyer who names one is refused (400 `calculation_required`).
     * @param {string} params.costCenterId - The cost centre lines book to. A cart line names none, so for a cart that is every line. For a calculation it is every line without a centre of its own, and it has to be one of the buyer's company that is in use (400 `unknown_cost_center`).
     * @param {string} params.customerOrderNumber - The buyer's own order number.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @param {string} params.calculationId - The calculation of the purchase, as the orders app answered it. It holds for some minutes; one that ran out is worked out again, and only another total is refused (409 `total_changed`). The same purchase handed in again is answered with what it became.
     * @param {object} params.metadata - With a `calculation_id` only: free-form data, carried to the order.
     * @param {string} params.placedByRep - With a `calculation_id` only: the code of the sales rep the purchase is made through. The orders app decides who may name one.
     * @param {object} params.userData - With a `calculation_id` only: free-form data of the ordering side, carried to the order.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubmitCartResult>}
     */
    procurementSubmitCart(params?: { cartId?: string, costCenterId?: string, customerOrderNumber?: string, idempotencyKey?: string, calculationId?: string, metadata?: object, placedByRep?: string, userData?: object }): Promise<Models.SubmitCartResult> {
        Client.onlyParams(arguments, ['cartId', 'costCenterId', 'customerOrderNumber', 'idempotencyKey', 'calculationId', 'metadata', 'placedByRep', 'userData']);
        const cartId = params?.cartId;
        const costCenterId = params?.costCenterId;
        const customerOrderNumber = params?.customerOrderNumber;
        const idempotencyKey = params?.idempotencyKey;
        const calculationId = params?.calculationId;
        const metadata = params?.metadata;
        const placedByRep = params?.placedByRep;
        const userData = params?.userData;


        const apiPath = '/v1/procurement/submit-cart';
        const apiPayload: Payload = {};
        if (typeof calculationId !== 'undefined') {
            apiPayload['calculation_id'] = calculationId;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof placedByRep !== 'undefined') {
            apiPayload['placed_by_rep'] = placedByRep;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * Returns the names and titles of the closed value sets this app uses, without their values. Read one by name for its values.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.ProcurementVocabularyIndex>}
     */
    procurementVocabulariesList(): Promise<Models.ProcurementVocabularyIndex> {

        const apiPath = '/v1/procurement/vocabularies';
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
     * Returns every value of one set with its title and badge tone, in the order a select should offer them. An unknown name answers 404.
     *
     * @param {ProcurementVocabulariesGetName} params.name - Which vocabulary to read — the part after the dot in `procurement.<name>`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ProcurementVocabulary>}
     */
    procurementVocabulariesGet(params: { name: ProcurementVocabulariesGetName }): Promise<Models.ProcurementVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/procurement/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
