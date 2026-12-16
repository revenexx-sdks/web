import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CampaignsSpend {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List booked days of ad spend
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} params.budgetId - Keep only rows whose `budget_id` equals this.
     * @param {string} params.platform - Keep only rows whose `platform` equals this.
     * @param {string} params.spendDate - Keep only rows whose `spend_date` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.impressions - Keep only rows whose `impressions` equals this.
     * @param {string} params.clicks - Keep only rows whose `clicks` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CampaignSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    campaignsSpendList(params?: { limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, budgetId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string }): Promise<{ items?: Models.CampaignSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * List booked days of ad spend
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} budgetId - Keep only rows whose `budget_id` equals this.
     * @param {string} platform - Keep only rows whose `platform` equals this.
     * @param {string} spendDate - Keep only rows whose `spend_date` equals this.
     * @param {string} currency - Keep only rows whose `currency` equals this.
     * @param {string} impressions - Keep only rows whose `impressions` equals this.
     * @param {string} clicks - Keep only rows whose `clicks` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CampaignSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsSpendList(limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, budgetId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string): Promise<{ items?: Models.CampaignSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    campaignsSpendList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, budgetId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.CampaignSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, budgetId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, campaignId?: string, budgetId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                campaignId: rest[3] as string,
                budgetId: rest[4] as string,
                platform: rest[5] as string,
                spendDate: rest[6] as string,
                currency: rest[7] as string,
                impressions: rest[8] as string,
                clicks: rest[9] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const campaignId = params.campaignId;
        const budgetId = params.budgetId;
        const platform = params.platform;
        const spendDate = params.spendDate;
        const currency = params.currency;
        const impressions = params.impressions;
        const clicks = params.clicks;


        const apiPath = '/v1/campaigns/spend';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "campaign_id", campaignId);
        Client.appendQuery(uri, "budget_id", budgetId);
        Client.appendQuery(uri, "platform", platform);
        Client.appendQuery(uri, "spend_date", spendDate);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "impressions", impressions);
        Client.appendQuery(uri, "clicks", clicks);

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
     * At most 500 rows. Each books one day of one platform into the campaign ads budget line, created on first use; booking a day again replaces it.
     *
     * @param {{ campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[]} params.rows - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ booked?: number; rejected?: { index?: number; reason?: string }[]; replaced?: number }>}
     */
    campaignsSpendImport(params: { rows: { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[], idempotencyKey?: string }): Promise<{ booked?: number; rejected?: { index?: number; reason?: string }[]; replaced?: number }>;
    /**
     * At most 500 rows. Each books one day of one platform into the campaign ads budget line, created on first use; booking a day again replaces it.
     *
     * @param {{ campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[]} rows - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ booked?: number; rejected?: { index?: number; reason?: string }[]; replaced?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsSpendImport(rows: { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[], idempotencyKey?: string): Promise<{ booked?: number; rejected?: { index?: number; reason?: string }[]; replaced?: number }>;
    campaignsSpendImport(
        paramsOrFirst: { rows: { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[], idempotencyKey?: string } | { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[],
        ...rest: [(string)?]    
    ): Promise<{ booked?: number; rejected?: { index?: number; reason?: string }[]; replaced?: number }> {
        let params: { rows: { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('rows' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rows: { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[], idempotencyKey?: string };
        } else {
            params = {
                rows: paramsOrFirst as { campaign_id: string; clicks?: number; currency: string; date: string; impressions?: number; platform: string; spend: number }[],
                idempotencyKey: rest[0] as string            
            };
        }
        
        const rows = params.rows;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rows === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rows"');
        }

        const apiPath = '/v1/campaigns/spend';
        const apiPayload: Payload = {};
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"campaignId":{"wire":"campaign_id","children":null}});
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
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignSpendDay>}
     */
    campaignsSpendGet(params: { id: string }): Promise<Models.CampaignSpendDay>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignSpendDay>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsSpendGet(id: string): Promise<Models.CampaignSpendDay>;
    campaignsSpendGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CampaignSpendDay> {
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

        const apiPath = '/v1/campaigns/spend/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
