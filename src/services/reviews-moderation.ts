import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Lang } from '../enums/lang';

export class ReviewsModeration {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The batch approval of the review inbox ("Alle 5-Sterne freigeben"): publishes the reviews that wait for approval with exactly this rating, oldest first, at most 200 per call, leaving reviews in the trash alone. Each product's figures are recomputed once, also when the batch breaks off. A review rejected or trashed after it was read is skipped. `remaining` is true when more wait, `waiting` says how many; call again.
     *
     * @param {number} params.rating - The star rating to publish: a JSON number in the body, or a single digit as `?rating=`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PublishPendingResult>}
     */
    reviewsModerationPublishPending(params: { rating: number }): Promise<Models.PublishPendingResult>;
    /**
     * The batch approval of the review inbox ("Alle 5-Sterne freigeben"): publishes the reviews that wait for approval with exactly this rating, oldest first, at most 200 per call, leaving reviews in the trash alone. Each product's figures are recomputed once, also when the batch breaks off. A review rejected or trashed after it was read is skipped. `remaining` is true when more wait, `waiting` says how many; call again.
     *
     * @param {number} rating - The star rating to publish: a JSON number in the body, or a single digit as `?rating=`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PublishPendingResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsModerationPublishPending(rating: number): Promise<Models.PublishPendingResult>;
    reviewsModerationPublishPending(
        paramsOrFirst: { rating: number } | number    
    ): Promise<Models.PublishPendingResult> {
        let params: { rating: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rating: number };
        } else {
            params = {
                rating: paramsOrFirst as number            
            };
        }
        
        const rating = params.rating;

        if (typeof rating === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rating"');
        }

        const apiPath = '/v1/reviews/reviews/publish-pending';
        const apiPayload: Payload = {};
        if (typeof rating !== 'undefined') {
            apiPayload['rating'] = rating;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Shows it in the shop and recomputes the product figures. Publishing a published review answers it unchanged.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {object} params.data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     */
    reviewsModerationPublish(params: { id: string, data: object }): Promise<Models.Review>;
    /**
     * Shows it in the shop and recomputes the product figures. Publishing a published review answers it unchanged.
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {object} data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsModerationPublish(id: string, data: object): Promise<Models.Review>;
    reviewsModerationPublish(
        paramsOrFirst: { id: string, data: object } | string,
        ...rest: [(object)?]    
    ): Promise<Models.Review> {
        let params: { id: string, data: object };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object            
            };
        }
        
        const id = params.id;
        const data = params.data;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/reviews/reviews/{id}/publish'.replace('{id}', String(id));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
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
     * @param {string} params.reason - Why the merchant will not quote.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     */
    reviewsModerationReject(params: { id: string, reason: string }): Promise<Models.Review>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} reason - Why the merchant will not quote.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsModerationReject(id: string, reason: string): Promise<Models.Review>;
    reviewsModerationReject(
        paramsOrFirst: { id: string, reason: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Review> {
        let params: { id: string, reason: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/reviews/reviews/{id}/reject'.replace('{id}', String(id));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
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
     * @param {string} params.reply - Empty or null removes the answer.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     */
    reviewsModerationReply(params: { id: string, reply?: string }): Promise<Models.Review>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} reply - Empty or null removes the answer.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Review>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsModerationReply(id: string, reply?: string): Promise<Models.Review>;
    reviewsModerationReply(
        paramsOrFirst: { id: string, reply?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Review> {
        let params: { id: string, reply?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reply?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reply: rest[0] as string            
            };
        }
        
        const id = params.id;
        const reply = params.reply;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/reviews/reviews/{id}/reply'.replace('{id}', String(id));
        const apiPayload: Payload = {};
        if (typeof reply !== 'undefined') {
            apiPayload['reply'] = reply;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * For the Cockpit's marketing start page „Was steht an?“: reviews waiting for moderation (outside the trash, with how long the oldest waits) and the average stars over every published review of every market as KPIs; waiting reviews (a warning once the oldest waits over seven days) and published one- and two-star reviews of the last 30 days without an answer as something that needs attention. Reads only; not cut by market. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; not used.
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewsSummary>}
     */
    reviewsModerationSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.ReviewsSummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: reviews waiting for moderation (outside the trash, with how long the oldest waits) and the average stars over every published review of every market as KPIs; waiting reviews (a warning once the oldest waits over seven days) and published one- and two-star reviews of the last 30 days without an answer as something that needs attention. Reads only; not cut by market. Plain strings in the language of `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - Start of the start page's window; not used.
     * @param {string} to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewsSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsModerationSummary(lang?: Lang, from?: string, to?: string): Promise<Models.ReviewsSummary>;
    reviewsModerationSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.ReviewsSummary> {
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


        const apiPath = '/v1/reviews/summary';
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
