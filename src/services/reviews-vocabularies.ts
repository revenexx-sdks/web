import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class ReviewsVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewsVocabularyIndex>}
     */
    reviewsVocabulariesList(): Promise<Models.ReviewsVocabularyIndex> {

        const apiPath = '/v1/reviews/vocabularies';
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
     *
     * @param {string} params.name - e.g. review-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewsVocabulary>}
     */
    reviewsVocabulariesGet(params: { name: string }): Promise<Models.ReviewsVocabulary>;
    /**
     *
     * @param {string} name - e.g. review-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReviewsVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    reviewsVocabulariesGet(name: string): Promise<Models.ReviewsVocabulary>;
    reviewsVocabulariesGet(
        paramsOrFirst: { name: string } | string    
    ): Promise<Models.ReviewsVocabulary> {
        let params: { name: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string };
        } else {
            params = {
                name: paramsOrFirst as string            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/reviews/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
