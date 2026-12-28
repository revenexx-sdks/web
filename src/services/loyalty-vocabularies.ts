import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class LoyaltyVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Lists the closed value sets of this app, such as programme kinds and agreement states, with their names and titles. Read one by name for its values.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyVocabularyIndex>}
     */
    loyaltyVocabulariesList(): Promise<Models.LoyaltyVocabularyIndex> {

        const apiPath = '/v1/loyalty/vocabularies';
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
     * Returns one value set: every value with its title, description, tone and whether it is final. An unknown name answers 404.
     *
     * @param {string} params.name - e.g. agreement-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.LoyaltyVocabulary>}
     */
    loyaltyVocabulariesGet(params: { name: string }): Promise<Models.LoyaltyVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/loyalty/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
