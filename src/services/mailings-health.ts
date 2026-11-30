import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Lang } from '../enums/lang';

export class MailingsHealth {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Sent, delivered, bounced, complained and unsubscribed over the mailings of the last 30 days, the rates, and `alert` when the complaint rate passes the setting. `bars` are the three rates as bar-list rows in the language of Accept-Language, with the counts behind them and the alert sentence on the complaint row.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingHealth>}
     */
    mailingsHealthRead(): Promise<Models.MailingHealth> {

        const apiPath = '/v1/mailings/health';
        const apiPayload: Payload = {};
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

    /**
     * For the Cockpit's marketing start page „Was steht an?“: mails sent this month (tenant time zone) as a KPI with how many are scheduled; the complaint alert of the sending health and mails that failed in the last 14 days as things that need attention; the scheduled mails whose send time lies in the window `from`…`to` (today … today + 14 days by default), dated in the tenant time zone, and mails being sent or prepared now as `ongoing`. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - First day of the window (tenant time zone); today when absent.
     * @param {string} params.to - Last day of the window; 14 days after `from` when absent.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingSummary>}
     */
    mailingsHealthSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.MailingSummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: mails sent this month (tenant time zone) as a KPI with how many are scheduled; the complaint alert of the sending health and mails that failed in the last 14 days as things that need attention; the scheduled mails whose send time lies in the window `from`…`to` (today … today + 14 days by default), dated in the tenant time zone, and mails being sent or prepared now as `ongoing`. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - First day of the window (tenant time zone); today when absent.
     * @param {string} to - Last day of the window; 14 days after `from` when absent.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    mailingsHealthSummary(lang?: Lang, from?: string, to?: string): Promise<Models.MailingSummary>;
    mailingsHealthSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.MailingSummary> {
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


        const apiPath = '/v1/mailings/summary';
        const apiPayload: Payload = {};
        if (typeof lang !== 'undefined') {
            apiPayload['lang'] = lang;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof to !== 'undefined') {
            apiPayload['to'] = to;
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
