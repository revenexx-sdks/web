import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class AdsVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.VocabularyIndex>}
     */
    adsVocabulariesList(): Promise<Models.VocabularyIndex> {

        const apiPath = '/v1/ads/vocabularies';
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
     * @param {string} params.name - e.g. conversion-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vocabulary>}
     */
    adsVocabulariesGet(params: { name: string }): Promise<Models.Vocabulary>;
    /**
     *
     * @param {string} name - e.g. conversion-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    adsVocabulariesGet(name: string): Promise<Models.Vocabulary>;
    adsVocabulariesGet(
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

        const apiPath = '/v1/ads/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
