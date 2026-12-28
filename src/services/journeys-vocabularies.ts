import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Lists the closed lists this app enforces, such as journey statuses, triggers and step kinds. The values are not included; read one list by name for them.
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
     * Returns one list with its values in display order, each with its stored key, its titles and a tone. An unknown name answers 404.
     *
     * @param {string} params.name - e.g. step-kinds
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneysVocabulary>}
     */
    journeysVocabulariesGet(params: { name: string }): Promise<Models.JourneysVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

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
