import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class MailingsVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingsVocabularyIndex>}
     */
    mailingsVocabulariesList(): Promise<Models.MailingsVocabularyIndex> {

        const apiPath = '/v1/mailings/vocabularies';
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
     * @param {string} params.name - e.g. outcomes
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingsVocabulary>}
     */
    mailingsVocabulariesGet(params: { name: string }): Promise<Models.MailingsVocabulary>;
    /**
     *
     * @param {string} name - e.g. outcomes
     * @throws {RevenexxException}
     * @returns {Promise<Models.MailingsVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    mailingsVocabulariesGet(name: string): Promise<Models.MailingsVocabulary>;
    mailingsVocabulariesGet(
        paramsOrFirst: { name: string } | string    
    ): Promise<Models.MailingsVocabulary> {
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

        const apiPath = '/v1/mailings/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
