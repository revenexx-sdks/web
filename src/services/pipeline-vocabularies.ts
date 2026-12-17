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
     * @returns {Promise<Models.Vocabularies2>}
     */
    pipelineVocabulariesList(): Promise<Models.Vocabularies2> {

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
    pipelineVocabulariesGet(params: { name: PipelineVocabulariesGetName }): Promise<Models.PipelineVocabulary>;
    /**
     * The active values of one list, in order.
     *
     * @param {PipelineVocabulariesGetName} name - The list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PipelineVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineVocabulariesGet(name: PipelineVocabulariesGetName): Promise<Models.PipelineVocabulary>;
    pipelineVocabulariesGet(
        paramsOrFirst: { name: PipelineVocabulariesGetName } | PipelineVocabulariesGetName    
    ): Promise<Models.PipelineVocabulary> {
        let params: { name: PipelineVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: PipelineVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as PipelineVocabulariesGetName            
            };
        }
        
        const name = params.name;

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
