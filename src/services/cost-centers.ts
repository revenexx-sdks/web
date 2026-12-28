import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { CostCentersBudgetsListDiscarded } from '../enums/cost-centers-budgets-list-discarded';
import { CostCenterCreateRequestBudgetType } from '../enums/cost-center-create-request-budget-type';
import { CostCenterUpdateRequestBudgetType } from '../enums/cost-center-update-request-budget-type';
import { EvaluateRequestConditions } from '../enums/evaluate-request-conditions';
import { CostCenterRestrictionCreateRequestType } from '../enums/cost-center-restriction-create-request-type';
import { CostCenterRestrictionUpdateRequestType } from '../enums/cost-center-restriction-update-request-type';
import { CostCentersVocabularyName } from '../enums/cost-centers-vocabulary-name';

export class CostCenters {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Returns the entries that moved budget money: openings, reservations, orders, adjustments and rollovers. Entries are never changed or removed. Filter by `budget_id`, `cost_center_id`, `purchase_request_id` or `order_id` to follow one of them. Every column that is not a JSON field doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersBudgetChangesList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/cost-centers/budget-changes';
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
     * Returns one entry with the balance before and after it, the signed amount, the reason and, where there is one, the purchase request or order behind it. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the budget change.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetChange>}
     */
    costCentersBudgetChangesGet(params: { id: string }): Promise<Models.BudgetChange> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/budget-changes/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns budgets, one page at a time. Filter by `cost_center_id` for the budgets of one centre. Discarded drafts are left out unless `discarded` asks for them. Every column that is not a JSON field doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {CostCentersBudgetsListDiscarded} params.discarded - Discarded drafts are left out by default. 'include' lists them among the rest, 'only' lists nothing else. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersBudgetsList(params?: { limit?: number, offset?: number, order?: string, discarded?: CostCentersBudgetsListDiscarded }): Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'discarded']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const discarded = params?.discarded;


        const apiPath = '/v1/cost-centers/budgets';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "discarded", discarded);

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
     * Opens a budget on a cost centre and writes its first entry, which sets `remaining_value` to `initial_value`. For a budget with a period, name `period_start` and `period_length` in months; `period_end` is calculated from them. With `recurring: true` the next period opens by itself once this one has ended, and `takeover` decides what carries over: `never` (the default), `always`, or `limited` with a `limit`. A tracking-only centre takes no budget (409 `tracking_only`).
     *
     * @param {string} params.costCenterId - 
     * @param {string} params.name - 
     * @param {boolean} params.active - 
     * @param {number} params.initialValue - 
     * @param {object} params.metadata - 
     * @param {number} params.periodLength - 
     * @param {string} params.periodStart - 
     * @param {boolean} params.recurring - 
     * @param {number} params.sequence - 
     * @param {object} params.takeover - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     */
    costCentersBudgetsCreate(params: { costCenterId: string, name: string, active?: boolean, initialValue?: number, metadata?: object, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string }): Promise<Models.Budget> {
        Client.onlyParams(arguments, ['costCenterId', 'name', 'active', 'initialValue', 'metadata', 'periodLength', 'periodStart', 'recurring', 'sequence', 'takeover', 'idempotencyKey']);
        const costCenterId = params?.costCenterId;
        const name = params?.name;
        const active = params?.active;
        const initialValue = params?.initialValue;
        const metadata = params?.metadata;
        const periodLength = params?.periodLength;
        const periodStart = params?.periodStart;
        const recurring = params?.recurring;
        const sequence = params?.sequence;
        const takeover = params?.takeover;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof costCenterId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "costCenterId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/cost-centers/budgets';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof initialValue !== 'undefined') {
            apiPayload['initial_value'] = initialValue;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof periodLength !== 'undefined') {
            apiPayload['period_length'] = periodLength;
        }
        if (typeof periodStart !== 'undefined') {
            apiPayload['period_start'] = periodStart;
        }
        if (typeof recurring !== 'undefined') {
            apiPayload['recurring'] = recurring;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof takeover !== 'undefined') {
            apiPayload['takeover'] = takeover;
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
     * Closes every recurring budget whose period has ended and opens the next period. What `takeover` allows is moved to the new budget and the unspent rest is written off; an overspend stays on the period that ended. The platform runs this on a schedule, so a call is needed only to run it early or for a given `today`. A period already rolled is skipped. A period that ended longer ago than it lasted is not rolled and is listed under `stale`.
     *
     * @param {string} params.today - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetRolloverResult>}
     */
    costCentersBudgetsRollover(params?: { today?: string, idempotencyKey?: string }): Promise<Models.BudgetRolloverResult> {
        Client.onlyParams(arguments, ['today', 'idempotencyKey']);
        const today = params?.today;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/cost-centers/budgets/rollover/run';
        const apiPayload: Payload = {};
        if (typeof today !== 'undefined') {
            apiPayload['today'] = today;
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
     * Returns one budget with its allowance (`initial_value`) and what is left of it (`remaining_value`). Amounts are in the currency of the cost centre. An unknown id answers 404; a discarded budget is still returned.
     *
     * @param {string} params.id - Id of the budget.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     */
    costCentersBudgetsGet(params: { id: string }): Promise<Models.Budget> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. `remaining_value` cannot be written; use the adjust operation. `initial_value` can be corrected, but the balance does not move with it. The period, `recurring` and `takeover` can be changed only while nothing but the opening entry exists and the budget does not follow an earlier one (409 `budget_in_use`). A discarded budget takes no change (409 `budget_discarded`). A budget cannot be deleted: set `active: false` to retire it.
     *
     * @param {string} params.id - Id of the budget.
     * @param {boolean} params.active - 
     * @param {string} params.costCenterId - 
     * @param {number} params.initialValue - 
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {number} params.periodLength - 
     * @param {string} params.periodStart - 
     * @param {boolean} params.recurring - 
     * @param {number} params.sequence - 
     * @param {object} params.takeover - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     */
    costCentersBudgetsUpdate(params: { id: string, active?: boolean, costCenterId?: string, initialValue?: number, metadata?: object, name?: string, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string }): Promise<Models.Budget> {
        Client.onlyParams(arguments, ['id', 'active', 'costCenterId', 'initialValue', 'metadata', 'name', 'periodLength', 'periodStart', 'recurring', 'sequence', 'takeover', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const costCenterId = params?.costCenterId;
        const initialValue = params?.initialValue;
        const metadata = params?.metadata;
        const name = params?.name;
        const periodLength = params?.periodLength;
        const periodStart = params?.periodStart;
        const recurring = params?.recurring;
        const sequence = params?.sequence;
        const takeover = params?.takeover;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof initialValue !== 'undefined') {
            apiPayload['initial_value'] = initialValue;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof periodLength !== 'undefined') {
            apiPayload['period_length'] = periodLength;
        }
        if (typeof periodStart !== 'undefined') {
            apiPayload['period_start'] = periodStart;
        }
        if (typeof recurring !== 'undefined') {
            apiPayload['recurring'] = recurring;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof takeover !== 'undefined') {
            apiPayload['takeover'] = takeover;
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
     * Corrects what is left on a budget by hand. Send exactly one of `amount`, which is added to the balance and may be negative, or `target`, the balance to end on. `actor` is required and is recorded with the entry. A discarded budget is refused with 409 `budget_discarded`.
     *
     * @param {string} params.id - Id of the budget.
     * @param {string} params.actor - 
     * @param {number} params.amount - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {number} params.target - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetAdjustResult>}
     */
    costCentersBudgetsAdjust(params: { id: string, actor: string, amount?: number, currency?: string, note?: string, target?: number, idempotencyKey?: string }): Promise<Models.BudgetAdjustResult> {
        Client.onlyParams(arguments, ['id', 'actor', 'amount', 'currency', 'note', 'target', 'idempotencyKey']);
        const id = params?.id;
        const actor = params?.actor;
        const amount = params?.amount;
        const currency = params?.currency;
        const note = params?.note;
        const target = params?.target;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof actor === 'undefined') {
            throw new RevenexxException('Missing required parameter: "actor"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}/adjust'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof target !== 'undefined') {
            apiPayload['target'] = target;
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
     * Sets aside a budget nobody has used. Its balance is written to zero, and the budget becomes inactive and keeps its entries; it cannot be reopened. Only a budget with nothing but its opening entry, and no period before or after it, can be discarded. Any other is refused with 409 `budget_in_use`, and one already discarded with 409 `budget_discarded`.
     *
     * @param {string} params.id - Id of the budget.
     * @param {string} params.actor - 
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetAdjustResult>}
     */
    costCentersBudgetsDiscard(params: { id: string, actor?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetAdjustResult> {
        Client.onlyParams(arguments, ['id', 'actor', 'note', 'idempotencyKey']);
        const id = params?.id;
        const actor = params?.actor;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}/discard'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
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
     * Books an order that never had a reservation against the budgets of its cost centres. An allocation that cannot be booked refuses the whole call before anything moves. Tracking-only centres are listed under `skipped`. A repeat for the same `order_id` books nothing again and answers `idempotent: true`.
     *
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {boolean} params.dryRun - true runs the pre-flight (currency, no active budget, tracking-only centres) and answers as the real call would — same status, skipped and refusal — while writing nothing and claiming no key. The purchase request / order id may then be omitted.
     * @param {string} params.note - 
     * @param {string} params.orderId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersCommit(params: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, orderId?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult> {
        Client.onlyParams(arguments, ['allocations', 'contactId', 'currency', 'dryRun', 'note', 'orderId', 'idempotencyKey']);
        const allocations = params?.allocations;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const dryRun = params?.dryRun;
        const note = params?.note;
        const orderId = params?.orderId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof allocations === 'undefined') {
            throw new RevenexxException('Missing required parameter: "allocations"');
        }

        const apiPath = '/v1/cost-centers/commit';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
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
     * Turns the reservation of a purchase request into a booked order. The money already moved when it was reserved, so the balance stays the same and an entry records the `order_id`. A repeat answers `idempotent: true`. Refused with 409 when the reservation was withdrawn or nothing is reserved. A request booked only to tracking-only centres never holds anything: name its centres in `allocations` and the call succeeds without an entry.
     *
     * @param {string} params.purchaseRequestId - 
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - Optional: the request's allocations (the reserve's shape; an empty array is the same as none, and only cost_center_id is read), used only to classify its cost centres by budget type. A request holding no reservation whose every centre is tracking-only is then settled with nothing written; one naming a monetary centre, or naming none, is refused with 409 as before. Amounts are read from the ledger, never from here.
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.orderId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersConfirm(params: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, orderId?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult> {
        Client.onlyParams(arguments, ['purchaseRequestId', 'allocations', 'currency', 'note', 'orderId', 'idempotencyKey']);
        const purchaseRequestId = params?.purchaseRequestId;
        const allocations = params?.allocations;
        const currency = params?.currency;
        const note = params?.note;
        const orderId = params?.orderId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }

        const apiPath = '/v1/cost-centers/confirm';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     * Returns the personal spending limits of contacts. Filter by `contact_id` for the limit of one contact. Every column that is not a JSON field doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersContactLimitsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/cost-centers/contact-limits';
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
     * Sets the personal limit of a contact; a contact has at most one. The evaluate operation compares a single spend with `monetary_limit`. The limit is a threshold and is not used up by spending. Without a `currency` it takes the tenant's `default_currency`. A contact without a limit is not restricted.
     *
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {object} params.metadata - 
     * @param {number} params.monetaryLimit - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     */
    costCentersContactLimitsCreate(params: { contactId: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string }): Promise<Models.ContactLimit> {
        Client.onlyParams(arguments, ['contactId', 'currency', 'metadata', 'monetaryLimit', 'idempotencyKey']);
        const contactId = params?.contactId;
        const currency = params?.currency;
        const metadata = params?.metadata;
        const monetaryLimit = params?.monetaryLimit;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/cost-centers/contact-limits';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof monetaryLimit !== 'undefined') {
            apiPayload['monetary_limit'] = monetaryLimit;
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
     * Removes the personal limit for good. The contact is then not restricted by one.
     *
     * @param {string} params.id - Id of the personal limit.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    costCentersContactLimitsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/contact-limits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one personal limit with its amount and currency. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the personal limit.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     */
    costCentersContactLimitsGet(params: { id: string }): Promise<Models.ContactLimit> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/contact-limits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names, for example a new `monetary_limit`. The next evaluation uses the new value.
     *
     * @param {string} params.id - Id of the personal limit.
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {object} params.metadata - 
     * @param {number} params.monetaryLimit - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     */
    costCentersContactLimitsUpdate(params: { id: string, contactId?: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string }): Promise<Models.ContactLimit> {
        Client.onlyParams(arguments, ['id', 'contactId', 'currency', 'metadata', 'monetaryLimit', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const metadata = params?.metadata;
        const monetaryLimit = params?.monetaryLimit;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/contact-limits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof monetaryLimit !== 'undefined') {
            apiPayload['monetary_limit'] = monetaryLimit;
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
     * Returns the tenant's cost centres, one page at a time, inactive ones included. Every column that is not a JSON field doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200. With `punchout_account_code` the page leaves out the centres that punchout session may not book to, and `total` counts only what is left.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.punchoutAccountCode - Code of the punchout account the list is read for. Centres a punchout restriction keeps out of reach of that account are left out (and the total counts only what is returned). Omit for the administrative list, which holds nothing back. A value that is not a non-empty string is refused with 400.
     * @param {string} params.externalId - Exact-match filter on the key the system that OWNS the centre knows it by — how an import finds the row it wrote last run instead of opening a second centre and splitting a budget across the two. Unique per tenant, so this answers at most one centre; a centre nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersList(params?: { limit?: number, offset?: number, order?: string, punchoutAccountCode?: string, externalId?: string }): Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'punchoutAccountCode', 'externalId']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const punchoutAccountCode = params?.punchoutAccountCode;
        const externalId = params?.externalId;


        const apiPath = '/v1/cost-centers/cost-centers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "punchout_account_code", punchoutAccountCode);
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
     * Opens a cost centre for one organisation. `organization_id` is required (400 `organization_required`). Without a `currency` the centre takes the tenant's `default_currency`; without a `budget_type` it is `monetary`. The budget type is chosen here and cannot be changed later. A `monetary` centre needs a budget before anything can be booked to it.
     *
     * @param {string} params.code - 
     * @param {string} params.name - 
     * @param {string} params.organizationId - 
     * @param {string} params.accountableContactId - 
     * @param {boolean} params.active - 
     * @param {CostCenterCreateRequestBudgetType} params.budgetType - 
     * @param {string} params.currency - 
     * @param {string} params.externalId - The key this cost centre has in the system that OWNS it — the dimension value an ERP books against, which is rarely the `code` a controller types here. Unique per tenant where it is set, so a repeated import upserts on it instead of matching on a name; a centre opened in the Cockpit carries none and never will.
     * @param {object} params.externalRefs - Every OTHER system that knows this cost centre, keyed by system name — a second ERP, the procurement platform a punchout session comes from, the shop this tenant migrated off. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the centre up by `external_id` and read this off the answer.
     * @param {object} params.metadata - 
     * @param {object} params.sourceData - What the source said about this cost centre, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model — a responsible department, an account range — so an edit here does not silently throw them away.
     * @param {string} params.sourceSyncedAt - When this cost centre was last confirmed against its source. A delta run asks the source for what changed since it, and a controller reads it to see that a feed has gone quiet. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed — so a stale value beside a fresh `updated_at` means somebody is maintaining by hand what the ERP has stopped delivering.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersCreate(params: { code: string, name: string, organizationId: string, accountableContactId?: string, active?: boolean, budgetType?: CostCenterCreateRequestBudgetType, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.CostCenter> {
        Client.onlyParams(arguments, ['code', 'name', 'organizationId', 'accountableContactId', 'active', 'budgetType', 'currency', 'externalId', 'externalRefs', 'metadata', 'sourceData', 'sourceSyncedAt', 'idempotencyKey']);
        const code = params?.code;
        const name = params?.name;
        const organizationId = params?.organizationId;
        const accountableContactId = params?.accountableContactId;
        const active = params?.active;
        const budgetType = params?.budgetType;
        const currency = params?.currency;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const metadata = params?.metadata;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/cost-centers/cost-centers';
        const apiPayload: Payload = {};
        if (typeof accountableContactId !== 'undefined') {
            apiPayload['accountable_contact_id'] = accountableContactId;
        }
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof budgetType !== 'undefined') {
            apiPayload['budget_type'] = budgetType;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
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
     * Deletes a cost centre that never held a budget, together with its restrictions. A centre with any budget, a discarded one included, is refused with 409 `cost_center_has_budgets`, which lists the budgets in the way; archive that centre instead.
     *
     * @param {string} params.id - Id of the cost centre.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    costCentersDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one cost centre with its currency, its budget type and the totals of its active budgets (`budget_total`, `budget_used`, `budget_remaining`, `budget_utilisation`). An unknown id answers 404.
     *
     * @param {string} params.id - Id of the cost centre.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersGet(params: { id: string }): Promise<Models.CostCenter> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names and leaves the rest as they are. A different `budget_type` is refused with 409 `budget_type_immutable`, and a different `currency` with 409 `currency_mismatch` once the centre holds money. The budget totals are calculated and cannot be written.
     *
     * @param {string} params.id - Id of the cost centre.
     * @param {string} params.accountableContactId - 
     * @param {boolean} params.active - 
     * @param {CostCenterUpdateRequestBudgetType} params.budgetType - 
     * @param {string} params.code - 
     * @param {string} params.currency - 
     * @param {string} params.externalId - The key this cost centre has in the system that OWNS it — the dimension value an ERP books against, which is rarely the `code` a controller types here. Unique per tenant where it is set, so a repeated import upserts on it instead of matching on a name; a centre opened in the Cockpit carries none and never will.
     * @param {object} params.externalRefs - Every OTHER system that knows this cost centre, keyed by system name — a second ERP, the procurement platform a punchout session comes from, the shop this tenant migrated off. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the centre up by `external_id` and read this off the answer.
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {string} params.organizationId - 
     * @param {object} params.sourceData - What the source said about this cost centre, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model — a responsible department, an account range — so an edit here does not silently throw them away.
     * @param {string} params.sourceSyncedAt - When this cost centre was last confirmed against its source. A delta run asks the source for what changed since it, and a controller reads it to see that a feed has gone quiet. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed — so a stale value beside a fresh `updated_at` means somebody is maintaining by hand what the ERP has stopped delivering.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersUpdate(params: { id: string, accountableContactId?: string, active?: boolean, budgetType?: CostCenterUpdateRequestBudgetType, code?: string, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, name?: string, organizationId?: string, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.CostCenter> {
        Client.onlyParams(arguments, ['id', 'accountableContactId', 'active', 'budgetType', 'code', 'currency', 'externalId', 'externalRefs', 'metadata', 'name', 'organizationId', 'sourceData', 'sourceSyncedAt', 'idempotencyKey']);
        const id = params?.id;
        const accountableContactId = params?.accountableContactId;
        const active = params?.active;
        const budgetType = params?.budgetType;
        const code = params?.code;
        const currency = params?.currency;
        const externalId = params?.externalId;
        const externalRefs = params?.externalRefs;
        const metadata = params?.metadata;
        const name = params?.name;
        const organizationId = params?.organizationId;
        const sourceData = params?.sourceData;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof accountableContactId !== 'undefined') {
            apiPayload['accountable_contact_id'] = accountableContactId;
        }
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof budgetType !== 'undefined') {
            apiPayload['budget_type'] = budgetType;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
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
     * Sets the cost centre inactive, so it is no longer offered to buyers. Its budgets and their entries stay as they are. Archiving an archived centre answers with the centre unchanged. To reopen it, update it with `active: true`.
     *
     * @param {string} params.id - Id of the cost centre.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.CostCenter> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Spends an amount directly against the centre's active budgets, in `sequence` order. Each budget gives what it has left; the last one takes the remainder and may go negative. Every budget touched gets an entry in the budget changes. The call is not idempotent: a repeat spends again. Use the reserve or commit operations for a purchase request or an order. Refused with 409 `tracking_only` for a tracking-only centre and 409 `no_active_budget` when there is nothing to spend from.
     *
     * @param {string} params.id - Id of the cost centre.
     * @param {number} params.amount - 
     * @param {string} params.actor - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.orderId - 
     * @param {string} params.purchaseRequestId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterConsumeResult>}
     */
    costCentersConsume(params: { id: string, amount: number, actor?: string, currency?: string, note?: string, orderId?: string, purchaseRequestId?: string, idempotencyKey?: string }): Promise<Models.CostCenterConsumeResult> {
        Client.onlyParams(arguments, ['id', 'amount', 'actor', 'currency', 'note', 'orderId', 'purchaseRequestId', 'idempotencyKey']);
        const id = params?.id;
        const amount = params?.amount;
        const actor = params?.actor;
        const currency = params?.currency;
        const note = params?.note;
        const orderId = params?.orderId;
        const purchaseRequestId = params?.purchaseRequestId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof amount === 'undefined') {
            throw new RevenexxException('Missing required parameter: "amount"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}/consume'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     * Checks an amount against the budget of a cost centre (`availableBudget`), the personal limit of a contact (`personalLimit`), or both when `conditions` is omitted. `availableBudget` needs a `cost_center_id`. A contact without a limit satisfies `personalLimit`, and a tracking-only centre satisfies `availableBudget`. The answer states facts and approves nothing. A centre the punchout session may not book to is refused with 409 `punchout_restricted`. Nothing is written.
     *
     * @param {number} params.amount - 
     * @param {EvaluateRequestConditions[]} params.conditions - 
     * @param {string} params.contactId - 
     * @param {string} params.costCenterId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.punchoutAccountCode - Code of the punchout account the request is made in. Omit outside a punchout session: a cost centre restricted with mode 'only' is then out of reach, and one restricted with 'except' is offered. A value that is not a non-empty string is refused with 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EvaluateResult>}
     */
    costCentersEvaluate(params: { amount: number, conditions?: EvaluateRequestConditions[], contactId?: string, costCenterId?: string, currency?: string, punchoutAccountCode?: string, idempotencyKey?: string }): Promise<Models.EvaluateResult> {
        Client.onlyParams(arguments, ['amount', 'conditions', 'contactId', 'costCenterId', 'currency', 'punchoutAccountCode', 'idempotencyKey']);
        const amount = params?.amount;
        const conditions = params?.conditions;
        const contactId = params?.contactId;
        const costCenterId = params?.costCenterId;
        const currency = params?.currency;
        const punchoutAccountCode = params?.punchoutAccountCode;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof amount === 'undefined') {
            throw new RevenexxException('Missing required parameter: "amount"');
        }

        const apiPath = '/v1/cost-centers/evaluate';
        const apiPayload: Payload = {};
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof punchoutAccountCode !== 'undefined') {
            apiPayload['punchout_account_code'] = punchoutAccountCode;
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
     * Gives back the budget a cancelled order booked, in full or, with `allocations`, up to an amount per cost centre. Each cancellation has its own `key`: a repeat under the same key gives nothing back again, and a new key can give back what is still booked. A budget whose period has closed gets nothing back and is listed under `skipped`.
     *
     * @param {string} params.key - Idempotency key of this cancellation within the order (e.g. the cancellation id, or cancellation_id:item_id for one item). A repeat under the same key gives nothing back again.
     * @param {string} params.orderId - 
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - Optional: the amount to give back per cost centre, capped at what the order booked there. Omit to give back everything still booked for the order.
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersRelease(params: { key: string, orderId: string, allocations?: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult> {
        Client.onlyParams(arguments, ['key', 'orderId', 'allocations', 'contactId', 'currency', 'note', 'idempotencyKey']);
        const key = params?.key;
        const orderId = params?.orderId;
        const allocations = params?.allocations;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof orderId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "orderId"');
        }

        const apiPath = '/v1/cost-centers/release';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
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
     * Holds budget for a purchase request, so the balance already reflects it before there is an order. An allocation that cannot be held refuses the whole call before anything moves. Tracking-only centres are listed under `skipped`. A repeat for the same `purchase_request_id` changes nothing and answers `idempotent: true`. Confirm the reservation when the order is placed, or withdraw it when the request is declined.
     *
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {boolean} params.dryRun - true runs the pre-flight (currency, no active budget, tracking-only centres) and answers as the real call would — same status, skipped and refusal — while writing nothing and claiming no key. The purchase request / order id may then be omitted.
     * @param {string} params.note - 
     * @param {string} params.purchaseRequestId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersReserve(params: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, purchaseRequestId?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult> {
        Client.onlyParams(arguments, ['allocations', 'contactId', 'currency', 'dryRun', 'note', 'purchaseRequestId', 'idempotencyKey']);
        const allocations = params?.allocations;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const dryRun = params?.dryRun;
        const note = params?.note;
        const purchaseRequestId = params?.purchaseRequestId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof allocations === 'undefined') {
            throw new RevenexxException('Missing required parameter: "allocations"');
        }

        const apiPath = '/v1/cost-centers/reserve';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     * Changes the amount held for a purchase request. `allocations` describes the whole reservation as it should be afterwards: only the difference moves, and a cost centre it does not name is released. A request that holds nothing yet is reserved at the new amounts. A confirmed or withdrawn reservation is refused with 409.
     *
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - 
     * @param {string} params.purchaseRequestId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersReserveAdjust(params: { allocations: { amount: number; cost_center_id: string }[], purchaseRequestId: string, contactId?: string, currency?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult> {
        Client.onlyParams(arguments, ['allocations', 'purchaseRequestId', 'contactId', 'currency', 'note', 'idempotencyKey']);
        const allocations = params?.allocations;
        const purchaseRequestId = params?.purchaseRequestId;
        const contactId = params?.contactId;
        const currency = params?.currency;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof allocations === 'undefined') {
            throw new RevenexxException('Missing required parameter: "allocations"');
        }
        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }

        const apiPath = '/v1/cost-centers/reserve/adjust';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     * Returns the restrictions that decide who may book to which cost centre, and for what. Filter by `cost_center_id` for the restrictions of one centre. Every column that is not a JSON field doubles as an exact-match query filter; an unknown query key is refused with 400 `unknown_filter`. A `limit` above 200 is read as 200.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersRestrictionsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/cost-centers/restrictions';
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
     * Restricts a cost centre by `contact`, `role`, `product`, `category`, `catalog` or `punchout`. A centre without restrictions is open to everyone. Restrictions of the same type widen each other, and different types must all match. `parameters` depends on the type: `contact_ids`, `roles`, `product_ids`, `category_ids` or `catalog_ids` as a list, and for `punchout` a `mode` (`only` or `except`) with `account_codes`. An incomplete punchout restriction is refused with 400 `punchout_restriction_invalid`.
     *
     * @param {string} params.costCenterId - 
     * @param {object} params.parameters - 
     * @param {CostCenterRestrictionCreateRequestType} params.type - 
     * @param {boolean} params.active - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     */
    costCentersRestrictionsCreate(params: { costCenterId: string, parameters: object, type: CostCenterRestrictionCreateRequestType, active?: boolean, idempotencyKey?: string }): Promise<Models.CostCenterRestriction> {
        Client.onlyParams(arguments, ['costCenterId', 'parameters', 'type', 'active', 'idempotencyKey']);
        const costCenterId = params?.costCenterId;
        const parameters = params?.parameters;
        const type = params?.type;
        const active = params?.active;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof costCenterId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "costCenterId"');
        }
        if (typeof parameters === 'undefined') {
            throw new RevenexxException('Missing required parameter: "parameters"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/cost-centers/restrictions';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof parameters !== 'undefined') {
            apiPayload['parameters'] = parameters;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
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
     * Removes the restriction for good. The cost centre is then open in that respect, unless another active restriction of the same type remains. Set `active: false` to suspend a restriction instead.
     *
     * @param {string} params.id - Id of the restriction.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    costCentersRestrictionsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/restrictions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one restriction with its type, its parameters and `summary`, a sentence in German that says what it restricts. An unknown id answers 404.
     *
     * @param {string} params.id - Id of the restriction.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     */
    costCentersRestrictionsGet(params: { id: string }): Promise<Models.CostCenterRestriction> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/restrictions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names. `summary` is written again from the resulting type and parameters. A punchout restriction must still name a `mode` and at least one account code afterwards (400 `punchout_restriction_invalid`).
     *
     * @param {string} params.id - Id of the restriction.
     * @param {boolean} params.active - 
     * @param {string} params.costCenterId - 
     * @param {object} params.parameters - 
     * @param {CostCenterRestrictionUpdateRequestType} params.type - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     */
    costCentersRestrictionsUpdate(params: { id: string, active?: boolean, costCenterId?: string, parameters?: object, type?: CostCenterRestrictionUpdateRequestType, idempotencyKey?: string }): Promise<Models.CostCenterRestriction> {
        Client.onlyParams(arguments, ['id', 'active', 'costCenterId', 'parameters', 'type', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const costCenterId = params?.costCenterId;
        const parameters = params?.parameters;
        const type = params?.type;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/restrictions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof parameters !== 'undefined') {
            apiPayload['parameters'] = parameters;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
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
     * Answers, for each line, which cost centres a buyer may book it to. Only active centres of the named organisation are considered, a `monetary` centre only when it has an active budget, and every restriction has to match the buyer and the line. `auto_select` names the centre when exactly one is left. The remaining balance is not checked here; use the evaluate operation for that. Nothing is written.
     *
     * @param {({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[]} params.lines - 
     * @param {string} params.organizationId - 
     * @param {string} params.contactId - 
     * @param {string} params.punchoutAccountCode - Code of the punchout account the request is made in. Omit outside a punchout session: a cost centre restricted with mode 'only' is then out of reach, and one restricted with 'except' is offered. A value that is not a non-empty string is refused with 400.
     * @param {string[]} params.roles - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.UsableResult>}
     */
    costCentersUsable(params: { lines: ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[], organizationId: string, contactId?: string, punchoutAccountCode?: string, roles?: string[], idempotencyKey?: string }): Promise<Models.UsableResult> {
        Client.onlyParams(arguments, ['lines', 'organizationId', 'contactId', 'punchoutAccountCode', 'roles', 'idempotencyKey']);
        const lines = params?.lines;
        const organizationId = params?.organizationId;
        const contactId = params?.contactId;
        const punchoutAccountCode = params?.punchoutAccountCode;
        const roles = params?.roles;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof lines === 'undefined') {
            throw new RevenexxException('Missing required parameter: "lines"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/cost-centers/usable';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof lines !== 'undefined') {
            apiPayload['lines'] = Client.toWireKeys(lines, {"catalogId":{"wire":"catalog_id","children":null},"categoryId":{"wire":"category_id","children":null},"productId":{"wire":"product_id","children":null}});
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof punchoutAccountCode !== 'undefined') {
            apiPayload['punchout_account_code'] = punchoutAccountCode;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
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
     * Lists the closed value sets this app uses, such as budget types, with their titles. Read one by name for its values.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCentersVocabularyIndex>}
     */
    costCentersVocabularies(): Promise<Models.CostCentersVocabularyIndex> {

        const apiPath = '/v1/cost-centers/vocabularies';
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
     * Returns every value of one set with its title, in the order a select should offer them. Titles come per locale. An unknown name answers 404.
     *
     * @param {CostCentersVocabularyName} params.name - Which vocabulary to read. The enum is exhaustive; anything else is a 404.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCentersVocabulary>}
     */
    costCentersVocabulary(params: { name: CostCentersVocabularyName }): Promise<Models.CostCentersVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/cost-centers/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
     * Releases the reservation of a purchase request and credits what is still held back to the same budgets. A repeat answers `idempotent: true` and credits nothing again. Refused with 409 when the reservation was confirmed (release the order instead) or nothing is reserved, unless `allocations` names only tracking-only centres.
     *
     * @param {string} params.purchaseRequestId - 
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - Optional: the request's allocations (the reserve's shape; an empty array is the same as none, and only cost_center_id is read), used only to classify its cost centres by budget type. A request holding no reservation whose every centre is tracking-only is then settled with nothing written; one naming a monetary centre, or naming none, is refused with 409 as before. Amounts are read from the ledger, never from here.
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersWithdraw(params: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult> {
        Client.onlyParams(arguments, ['purchaseRequestId', 'allocations', 'currency', 'note', 'idempotencyKey']);
        const purchaseRequestId = params?.purchaseRequestId;
        const allocations = params?.allocations;
        const currency = params?.currency;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }

        const apiPath = '/v1/cost-centers/withdraw';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
