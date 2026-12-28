import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CampaignsVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Lists the closed value sets this app uses, such as campaign statuses and goal metrics, with their titles in English and German. Read one by name for its values.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignsVocabularyIndex>}
     */
    campaignsVocabulariesList(): Promise<Models.CampaignsVocabularyIndex> {

        const apiPath = '/v1/campaigns/vocabularies';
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
     * Returns every value of one set with its title in English and German, a tone and whether the value is final. An unknown name answers 404.
     *
     * @param {string} params.name - e.g. effective-states
     * @throws {RevenexxException}
     * @returns {Promise<Models.CampaignsVocabulary>}
     */
    campaignsVocabulariesGet(params: { name: string }): Promise<Models.CampaignsVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/campaigns/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
