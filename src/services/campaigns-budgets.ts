import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CampaignsBudgets {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List budget lines
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} params.line - Keep only rows whose `line` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.source - Keep only rows whose `source` equals this.
     * @param {string} params.platform - Keep only rows whose `platform` equals this.
     * @param {string} params.notes - Keep only rows whose `notes` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CampaignBudget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    campaignsBudgetsList(params?: { limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, line?: string, currency?: string, source?: string, platform?: string, notes?: string }): Promise<{ items?: Models.CampaignBudget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'campaignId', 'line', 'currency', 'source', 'platform', 'notes']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const campaignId = params?.campaignId;
        const line = params?.line;
        const currency = params?.currency;
        const source = params?.source;
        const platform = params?.platform;
        const notes = params?.notes;


        const apiPath = '/v1/campaigns/budgets';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "campaign_id", campaignId);
        Client.appendQuery(uri, "line", line);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "platform", platform);
        Client.appendQuery(uri, "notes", notes);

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
     * Adds a budget line, entered by hand, to a campaign, and updates the budget totals of the campaign. `campaign_id` and `line` are required, and `currency` defaults to the currency of the campaign. A line name the campaign already uses is refused with 409 `line_taken`. A body that names a `platform` or the source `ads` is refused with 409 `budget_line_from_ads`.
     *
     * @param {string} params.campaignId - The campaign this row belongs to.
     * @param {string} params.line - The name of the line, unique within the campaign, e.g. Print or ads:meta.
     * @param {string} params.currency - Three-letter currency code, e.g. EUR.
     * @param {string} params.notes - Anything worth saying about the line.
     * @param {number} params.planned - Money planned for this line.
     * @param {number} params.spent - Money spent. For a line fed by ad spend, the sum of the booked days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignBudget>}
     */
    campaignsBudgetsCreate(params: { campaignId: string, line: string, currency?: string, notes?: string, planned?: number, spent?: number, idempotencyKey?: string }): Promise<Models.CampaignBudget> {
        Client.onlyParams(arguments, ['campaignId', 'line', 'currency', 'notes', 'planned', 'spent', 'idempotencyKey']);
        const campaignId = params?.campaignId;
        const line = params?.line;
        const currency = params?.currency;
        const notes = params?.notes;
        const planned = params?.planned;
        const spent = params?.spent;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof campaignId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "campaignId"');
        }
        if (typeof line === 'undefined') {
            throw new RevenexxException('Missing required parameter: "line"');
        }

        const apiPath = '/v1/campaigns/budgets';
        const apiPayload: Payload = {};
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof line !== 'undefined') {
            apiPayload['line'] = line;
        }
        if (typeof notes !== 'undefined') {
            apiPayload['notes'] = notes;
        }
        if (typeof planned !== 'undefined') {
            apiPayload['planned'] = planned;
        }
        if (typeof spent !== 'undefined') {
            apiPayload['spent'] = spent;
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
     * Removes a budget line for good and updates the budget totals of the campaign. A line fed by ad spend is refused with 409 `budget_line_from_ads`.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignBudgetDeleteResult>}
     */
    campaignsBudgetsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.CampaignBudgetDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Returns one budget line with its planned and spent amounts. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignBudget>}
     */
    campaignsBudgetsGet(params: { id: string }): Promise<Models.CampaignBudget> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the fields the body names and updates the budget totals of the campaign. A line fed by ad spend is refused with 409 `budget_line_from_ads`. A budget line cannot move to another campaign (400), and `planned` and `spent` cannot be negative (400).
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.campaignId - The campaign this row belongs to.
     * @param {string} params.currency - Three-letter currency code, e.g. EUR.
     * @param {string} params.line - The name of the line, unique within the campaign, e.g. Print or ads:meta.
     * @param {string} params.notes - Anything worth saying about the line.
     * @param {number} params.planned - Money planned for this line.
     * @param {number} params.spent - Money spent. For a line fed by ad spend, the sum of the booked days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignBudget>}
     */
    campaignsBudgetsUpdate(params: { id: string, campaignId?: string, currency?: string, line?: string, notes?: string, planned?: number, spent?: number, idempotencyKey?: string }): Promise<Models.CampaignBudget> {
        Client.onlyParams(arguments, ['id', 'campaignId', 'currency', 'line', 'notes', 'planned', 'spent', 'idempotencyKey']);
        const id = params?.id;
        const campaignId = params?.campaignId;
        const currency = params?.currency;
        const line = params?.line;
        const notes = params?.notes;
        const planned = params?.planned;
        const spent = params?.spent;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/campaigns/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof line !== 'undefined') {
            apiPayload['line'] = line;
        }
        if (typeof notes !== 'undefined') {
            apiPayload['notes'] = notes;
        }
        if (typeof planned !== 'undefined') {
            apiPayload['planned'] = planned;
        }
        if (typeof spent !== 'undefined') {
            apiPayload['spent'] = spent;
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
}
