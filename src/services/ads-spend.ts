import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Model } from '../enums/model';
import { Lang } from '../enums/lang';

export class AdsSpend {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Spend per day, clicks and consented conversions per day, from the first active day to the last with every day between, at most the latest 60; and spend per ad campaign, largest first. Spend in the account's currency only; words in the caller's language. Reads only.
     *
     * @param {string} params.id - The ad account.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AccountFigures>}
     */
    adsSpendFigures(params: { id: string }): Promise<Models.AccountFigures>;
    /**
     * Spend per day, clicks and consented conversions per day, from the first active day to the last with every day between, at most the latest 60; and spend per ad campaign, largest first. Spend in the account's currency only; words in the caller's language. Reads only.
     *
     * @param {string} id - The ad account.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AccountFigures>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendFigures(id: string): Promise<Models.AccountFigures>;
    adsSpendFigures(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.AccountFigures> {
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

        const apiPath = '/v1/ads/accounts/{id}/figures'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The same figures for up to 100 campaigns at once, for a list: one item per requested id in request order, zeros when a campaign has no spend. Reads only.
     *
     * @param {string} params.campaignIds - Comma-separated campaign ids, at most 100.
     * @param {string} params.from - First day counted (inclusive).
     * @param {string} params.to - Last day counted (inclusive).
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignsSpend>}
     */
    adsSpendCampaigns(params: { campaignIds: string, from?: string, to?: string }): Promise<Models.CampaignsSpend>;
    /**
     * The same figures for up to 100 campaigns at once, for a list: one item per requested id in request order, zeros when a campaign has no spend. Reads only.
     *
     * @param {string} campaignIds - Comma-separated campaign ids, at most 100.
     * @param {string} from - First day counted (inclusive).
     * @param {string} to - Last day counted (inclusive).
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignsSpend>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendCampaigns(campaignIds: string, from?: string, to?: string): Promise<Models.CampaignsSpend>;
    adsSpendCampaigns(
        paramsOrFirst: { campaignIds: string, from?: string, to?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.CampaignsSpend> {
        let params: { campaignIds: string, from?: string, to?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { campaignIds: string, from?: string, to?: string };
        } else {
            params = {
                campaignIds: paramsOrFirst as string,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const campaignIds = params.campaignIds;
        const from = params.from;
        const to = params.to;

        if (typeof campaignIds === 'undefined') {
            throw new RevenexxException('Missing required parameter: "campaignIds"');
        }

        const apiPath = '/v1/ads/campaigns/spend';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "campaign_ids", campaignIds);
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
     * Revenue as campaigns attributes it under the model, divided by the ad spend booked here in the campaign's currency, with spend per platform.
     *
     * @param {string} params.campaignId - The campaign.
     * @param {Model} params.model - Default last_touch.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Roas>}
     */
    adsSpendRoas(params: { campaignId: string, model?: Model }): Promise<Models.Roas>;
    /**
     * Revenue as campaigns attributes it under the model, divided by the ad spend booked here in the campaign's currency, with spend per platform.
     *
     * @param {string} campaignId - The campaign.
     * @param {Model} model - Default last_touch.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Roas>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendRoas(campaignId: string, model?: Model): Promise<Models.Roas>;
    adsSpendRoas(
        paramsOrFirst: { campaignId: string, model?: Model } | string,
        ...rest: [(Model)?]    
    ): Promise<Models.Roas> {
        let params: { campaignId: string, model?: Model };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { campaignId: string, model?: Model };
        } else {
            params = {
                campaignId: paramsOrFirst as string,
                model: rest[0] as Model            
            };
        }
        
        const campaignId = params.campaignId;
        const model = params.model;

        if (typeof campaignId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "campaignId"');
        }

        const apiPath = '/v1/ads/campaigns/{campaign_id}/roas'.replace('{campaign_id}', encodeURIComponent(Client.simpleValue(campaignId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "model", model);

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
     * The ad channel of a campaign: imported spend, impressions and clicks per platform and currency, largest first, with the days still waiting to be booked; totals in the currency with the most spend; and whether any ad account is connected. Reads only, never calls campaigns. An unknown campaign answers zeros.
     *
     * @param {string} params.campaignId - The campaign.
     * @param {string} params.from - First day counted (inclusive).
     * @param {string} params.to - Last day counted (inclusive).
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignSpend>}
     */
    adsSpendCampaign(params: { campaignId: string, from?: string, to?: string }): Promise<Models.CampaignSpend>;
    /**
     * The ad channel of a campaign: imported spend, impressions and clicks per platform and currency, largest first, with the days still waiting to be booked; totals in the currency with the most spend; and whether any ad account is connected. Reads only, never calls campaigns. An unknown campaign answers zeros.
     *
     * @param {string} campaignId - The campaign.
     * @param {string} from - First day counted (inclusive).
     * @param {string} to - Last day counted (inclusive).
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignSpend>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendCampaign(campaignId: string, from?: string, to?: string): Promise<Models.CampaignSpend>;
    adsSpendCampaign(
        paramsOrFirst: { campaignId: string, from?: string, to?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.CampaignSpend> {
        let params: { campaignId: string, from?: string, to?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { campaignId: string, from?: string, to?: string };
        } else {
            params = {
                campaignId: paramsOrFirst as string,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const campaignId = params.campaignId;
        const from = params.from;
        const to = params.to;

        if (typeof campaignId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "campaignId"');
        }

        const apiPath = '/v1/ads/campaigns/{campaign_id}/spend'.replace('{campaign_id}', encodeURIComponent(Client.simpleValue(campaignId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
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
     * Filter `?campaign_id=`, `?ad_account_id=`, `?booking_state=unlinked`, `?spend_date=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.adAccountId - Keep only rows whose `ad_account_id` equals this.
     * @param {string} params.externalCampaignId - Keep only rows whose `external_campaign_id` equals this.
     * @param {string} params.linkId - Keep only rows whose `link_id` equals this.
     * @param {string} params.campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} params.platform - Keep only rows whose `platform` equals this.
     * @param {string} params.spendDate - Keep only rows whose `spend_date` equals this.
     * @param {string} params.currency - Keep only rows whose `currency` equals this.
     * @param {string} params.impressions - Keep only rows whose `impressions` equals this.
     * @param {string} params.clicks - Keep only rows whose `clicks` equals this.
     * @param {string} params.bookingState - Keep only rows whose `booking_state` equals this.
     * @param {string} params.bookingError - Keep only rows whose `booking_error` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AdSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    adsSpendList(params?: { limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, externalCampaignId?: string, linkId?: string, campaignId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string, bookingState?: string, bookingError?: string }): Promise<{ items?: Models.AdSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Filter `?campaign_id=`, `?ad_account_id=`, `?booking_state=unlinked`, `?spend_date=`.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} adAccountId - Keep only rows whose `ad_account_id` equals this.
     * @param {string} externalCampaignId - Keep only rows whose `external_campaign_id` equals this.
     * @param {string} linkId - Keep only rows whose `link_id` equals this.
     * @param {string} campaignId - Keep only rows whose `campaign_id` equals this.
     * @param {string} platform - Keep only rows whose `platform` equals this.
     * @param {string} spendDate - Keep only rows whose `spend_date` equals this.
     * @param {string} currency - Keep only rows whose `currency` equals this.
     * @param {string} impressions - Keep only rows whose `impressions` equals this.
     * @param {string} clicks - Keep only rows whose `clicks` equals this.
     * @param {string} bookingState - Keep only rows whose `booking_state` equals this.
     * @param {string} bookingError - Keep only rows whose `booking_error` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AdSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendList(limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, externalCampaignId?: string, linkId?: string, campaignId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string, bookingState?: string, bookingError?: string): Promise<{ items?: Models.AdSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    adsSpendList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, externalCampaignId?: string, linkId?: string, campaignId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string, bookingState?: string, bookingError?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.AdSpendDay[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, externalCampaignId?: string, linkId?: string, campaignId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string, bookingState?: string, bookingError?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, adAccountId?: string, externalCampaignId?: string, linkId?: string, campaignId?: string, platform?: string, spendDate?: string, currency?: string, impressions?: string, clicks?: string, bookingState?: string, bookingError?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                adAccountId: rest[3] as string,
                externalCampaignId: rest[4] as string,
                linkId: rest[5] as string,
                campaignId: rest[6] as string,
                platform: rest[7] as string,
                spendDate: rest[8] as string,
                currency: rest[9] as string,
                impressions: rest[10] as string,
                clicks: rest[11] as string,
                bookingState: rest[12] as string,
                bookingError: rest[13] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const adAccountId = params.adAccountId;
        const externalCampaignId = params.externalCampaignId;
        const linkId = params.linkId;
        const campaignId = params.campaignId;
        const platform = params.platform;
        const spendDate = params.spendDate;
        const currency = params.currency;
        const impressions = params.impressions;
        const clicks = params.clicks;
        const bookingState = params.bookingState;
        const bookingError = params.bookingError;


        const apiPath = '/v1/ads/spend';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "ad_account_id", adAccountId);
        Client.appendQuery(uri, "external_campaign_id", externalCampaignId);
        Client.appendQuery(uri, "link_id", linkId);
        Client.appendQuery(uri, "campaign_id", campaignId);
        Client.appendQuery(uri, "platform", platform);
        Client.appendQuery(uri, "spend_date", spendDate);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "impressions", impressions);
        Client.appendQuery(uri, "clicks", clicks);
        Client.appendQuery(uri, "booking_state", bookingState);
        Client.appendQuery(uri, "booking_error", bookingError);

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
     * Called by the daily spend workflow. Each row is kept per account, ad campaign and day; a second import of a day replaces it. Mapped spend is booked into the campaign budget, summed per campaign, platform and day.
     *
     * @param {{ ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[]} params.rows - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SpendImportResult>}
     */
    adsSpendImport(params: { rows: { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[], idempotencyKey?: string }): Promise<Models.SpendImportResult>;
    /**
     * Called by the daily spend workflow. Each row is kept per account, ad campaign and day; a second import of a day replaces it. Mapped spend is booked into the campaign budget, summed per campaign, platform and day.
     *
     * @param {{ ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[]} rows - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SpendImportResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendImport(rows: { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[], idempotencyKey?: string): Promise<Models.SpendImportResult>;
    adsSpendImport(
        paramsOrFirst: { rows: { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[], idempotencyKey?: string } | { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[],
        ...rest: [(string)?]    
    ): Promise<Models.SpendImportResult> {
        let params: { rows: { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('rows' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rows: { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[], idempotencyKey?: string };
        } else {
            params = {
                rows: paramsOrFirst as { ad_account_id: string; clicks?: number; currency?: string; date: string; external_campaign_id: string; external_name?: string; impressions?: number; spend: number }[],
                idempotencyKey: rest[0] as string            
            };
        }
        
        const rows = params.rows;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rows === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rows"');
        }

        const apiPath = '/v1/ads/spend';
        const apiPayload: Payload = {};
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"adAccountId":{"wire":"ad_account_id","children":null},"externalCampaignId":{"wire":"external_campaign_id","children":null},"externalName":{"wire":"external_name","children":null}});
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
     * @returns {Promise<Models.AdSpendDay>}
     */
    adsSpendGet(params: { id: string }): Promise<Models.AdSpendDay>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdSpendDay>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendGet(id: string): Promise<Models.AdSpendDay>;
    adsSpendGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.AdSpendDay> {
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

        const apiPath = '/v1/ads/spend/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the Cockpit's marketing start page „Was steht an?“: the ad campaigns with spend in the month and that spend (money in the currency with the most spend days — amounts in different currencies are never compared — other currencies named in `sub`; a month without spend takes the currency most ad accounts bill in, and with no account the figure is a plain 0) as KPIs; ad accounts outside the trash reporting a connection error, and ad campaigns whose spend (above 0) waits for a campaign mapping, as something that needs attention. Spend is as fresh as the last daily import. Reads only. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; its month is the month the spend is summed for (default: this month).
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdsSummary>}
     */
    adsSpendSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.AdsSummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: the ad campaigns with spend in the month and that spend (money in the currency with the most spend days — amounts in different currencies are never compared — other currencies named in `sub`; a month without spend takes the currency most ad accounts bill in, and with no account the figure is a plain 0) as KPIs; ad accounts outside the trash reporting a connection error, and ad campaigns whose spend (above 0) waits for a campaign mapping, as something that needs attention. Spend is as fresh as the last daily import. Reads only. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - Start of the start page's window; its month is the month the spend is summed for (default: this month).
     * @param {string} to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdsSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsSpendSummary(lang?: Lang, from?: string, to?: string): Promise<Models.AdsSummary>;
    adsSpendSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.AdsSummary> {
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


        const apiPath = '/v1/ads/summary';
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
