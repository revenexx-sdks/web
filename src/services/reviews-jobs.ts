import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class ReviewsJobs {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The same run as the hourly schedule: expires review links past their date and names the product on up to 2000 reviews written without SKU or name (as `POST /reviews/reviews/backfill-products` does). It continues from the cursor the previous run stored, whether that was the hourly schedule or this route, so consecutive runs cover every review once per pass; a run that reaches the end completes the pass and the next one starts from the beginning. Naming is best effort: a products app that does not answer keeps the cursor before the reviews it could not look up.
     *
     * @param {object} params.data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    reviewsJobsMaintain(params: { data: object }): Promise<{}>;
    /**
     * The same run as the hourly schedule: expires review links past their date and names the product on up to 2000 reviews written without SKU or name (as `POST /reviews/reviews/backfill-products` does). It continues from the cursor the previous run stored, whether that was the hourly schedule or this route, so consecutive runs cover every review once per pass; a run that reaches the end completes the pass and the next one starts from the beginning. Naming is best effort: a products app that does not answer keeps the cursor before the reviews it could not look up.
     *
     * @param {object} data - Request body
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsJobsMaintain(data: object): Promise<{}>;
    reviewsJobsMaintain(
        paramsOrFirst: { data: object } | object    
    ): Promise<{}> {
        let params: { data: object };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object };
        } else {
            params = {
                data: paramsOrFirst as object            
            };
        }
        
        const data = params.data;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/reviews/maintenance/run';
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
}
