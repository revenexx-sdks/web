import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneysVocabularyIndex>}
     */
    journeysVocabulariesList(): Promise<Models.JourneysVocabularyIndex> {

        const apiPath = '/v1/journeys/vocabularies';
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
     * @param {string} params.name - e.g. step-kinds
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneysVocabulary>}
     */
    journeysVocabulariesGet(params: { name: string }): Promise<Models.JourneysVocabulary>;
    /**
     *
     * @param {string} name - e.g. step-kinds
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneysVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysVocabulariesGet(name: string): Promise<Models.JourneysVocabulary>;
    journeysVocabulariesGet(
        paramsOrFirst: { name: string } | string    
    ): Promise<Models.JourneysVocabulary> {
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

        const apiPath = '/v1/journeys/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
