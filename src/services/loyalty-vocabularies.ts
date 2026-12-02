import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class LoyaltyVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.VocabularyIndex>}
     */
    loyaltyVocabulariesList(): Promise<Models.VocabularyIndex> {

        const apiPath = '/v1/loyalty/vocabularies';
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
     *
     * @param {string} params.name - e.g. agreement-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vocabulary>}
     */
    loyaltyVocabulariesGet(params: { name: string }): Promise<Models.Vocabulary>;
    /**
     *
     * @param {string} name - e.g. agreement-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    loyaltyVocabulariesGet(name: string): Promise<Models.Vocabulary>;
    loyaltyVocabulariesGet(
        paramsOrFirst: { name: string } | string    
    ): Promise<Models.Vocabulary> {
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

        const apiPath = '/v1/loyalty/vocabularies/{name}'.replace('{name}', String(name));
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
}
