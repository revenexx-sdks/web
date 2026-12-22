import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PipelineVocabulariesGetName } from '../enums/pipeline-vocabularies-get-name';

export class PipelineVocabularies {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every value list with its active values in order: the loss reasons.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.Vocabularies>}
     */
    pipelineVocabulariesList(): Promise<Models.Vocabularies> {

        const apiPath = '/v1/pipeline/vocabularies';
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
     * The active values of one list, in order.
     *
     * @param {PipelineVocabulariesGetName} params.name - The list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PipelineVocabulary>}
     */
    pipelineVocabulariesGet(params: { name: PipelineVocabulariesGetName }): Promise<Models.PipelineVocabulary> {
        Client.onlyParams(arguments, ['name']);
        const name = params?.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/pipeline/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
