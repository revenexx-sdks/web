import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Scope } from '../enums/scope';

export class CampaignsCalendar {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Campaign windows and due tasks from this app; mail send times, promotion windows, automation live periods and page publish dates read from their own apps on every call. Mails, promotions and automations of no campaign appear too unless `scope=campaigns` or a filter is set. With a filter (campaign, status, owner, market, `scope=campaigns`) every campaign it keeps is asked for its items whatever its window — the range applies to the items; campaign bars still show only the campaigns whose window touches the range. Every item names its `lane`; a promotion without an end and a live automation without an end are `ongoing`. A campaign still in draft inside its window carries `warning: start_missed`; two mails to one audience on one day are a `same_audience_same_day` warning. `sources` says which app answered.
     *
     * @param {string} params.from - Start of the range, a date or a time. Required.
     * @param {string} params.to - End of the range; a bare date means the whole day. At most 400 days after from.
     * @param {string} params.type - Comma-separated kinds: campaign, mailing, promotion, journey, page, task.
     * @param {string} params.market - Only campaigns in this market, or in no market.
     * @param {string} params.status - Only campaigns with this status.
     * @param {string} params.ownerId - Only campaigns of this owner.
     * @param {string} params.campaignId - Only this campaign.
     * @param {Scope} params.scope - `all` (default) adds mails, promotions and automations of no campaign; `campaigns` shows campaign activity only. A campaign, status, owner or market filter implies `campaigns`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignCalendar>}
     */
    campaignsCalendarRead(params?: { from?: string, to?: string, type?: string, market?: string, status?: string, ownerId?: string, campaignId?: string, scope?: Scope }): Promise<Models.CampaignCalendar>;
    /**
     * Campaign windows and due tasks from this app; mail send times, promotion windows, automation live periods and page publish dates read from their own apps on every call. Mails, promotions and automations of no campaign appear too unless `scope=campaigns` or a filter is set. With a filter (campaign, status, owner, market, `scope=campaigns`) every campaign it keeps is asked for its items whatever its window — the range applies to the items; campaign bars still show only the campaigns whose window touches the range. Every item names its `lane`; a promotion without an end and a live automation without an end are `ongoing`. A campaign still in draft inside its window carries `warning: start_missed`; two mails to one audience on one day are a `same_audience_same_day` warning. `sources` says which app answered.
     *
     * @param {string} from - Start of the range, a date or a time. Required.
     * @param {string} to - End of the range; a bare date means the whole day. At most 400 days after from.
     * @param {string} type - Comma-separated kinds: campaign, mailing, promotion, journey, page, task.
     * @param {string} market - Only campaigns in this market, or in no market.
     * @param {string} status - Only campaigns with this status.
     * @param {string} ownerId - Only campaigns of this owner.
     * @param {string} campaignId - Only this campaign.
     * @param {Scope} scope - `all` (default) adds mails, promotions and automations of no campaign; `campaigns` shows campaign activity only. A campaign, status, owner or market filter implies `campaigns`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignCalendar>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    campaignsCalendarRead(from?: string, to?: string, type?: string, market?: string, status?: string, ownerId?: string, campaignId?: string, scope?: Scope): Promise<Models.CampaignCalendar>;
    campaignsCalendarRead(
        paramsOrFirst?: { from?: string, to?: string, type?: string, market?: string, status?: string, ownerId?: string, campaignId?: string, scope?: Scope } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (Scope)?]    
    ): Promise<Models.CampaignCalendar> {
        let params: { from?: string, to?: string, type?: string, market?: string, status?: string, ownerId?: string, campaignId?: string, scope?: Scope };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { from?: string, to?: string, type?: string, market?: string, status?: string, ownerId?: string, campaignId?: string, scope?: Scope };
        } else {
            params = {
                from: paramsOrFirst as string,
                to: rest[0] as string,
                type: rest[1] as string,
                market: rest[2] as string,
                status: rest[3] as string,
                ownerId: rest[4] as string,
                campaignId: rest[5] as string,
                scope: rest[6] as Scope            
            };
        }
        
        const from = params.from;
        const to = params.to;
        const type = params.type;
        const market = params.market;
        const status = params.status;
        const ownerId = params.ownerId;
        const campaignId = params.campaignId;
        const scope = params.scope;


        const apiPath = '/v1/campaigns/calendar';
        const apiPayload: Payload = {};
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof to !== 'undefined') {
            apiPayload['to'] = to;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof ownerId !== 'undefined') {
            apiPayload['owner_id'] = ownerId;
        }
        if (typeof campaignId !== 'undefined') {
            apiPayload['campaign_id'] = campaignId;
        }
        if (typeof scope !== 'undefined') {
            apiPayload['scope'] = scope;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
