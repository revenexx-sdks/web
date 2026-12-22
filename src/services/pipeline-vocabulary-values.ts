import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { PipelineVocabularyValuesListVocabulary } from '../enums/pipeline-vocabulary-values-list-vocabulary';
import { ValueCreateVocabulary } from '../enums/value-create-vocabulary';

export class PipelineVocabularyValues {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The values, switched-off ones too for Cockpit users.
     *
     * @param {PipelineVocabularyValuesListVocabulary} params.vocabulary - Only this list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VocabularyValues>}
     */
    pipelineVocabularyValuesList(params?: { vocabulary?: PipelineVocabularyValuesListVocabulary }): Promise<Models.VocabularyValues> {
        Client.onlyParams(arguments, ['vocabulary']);
        const vocabulary = params?.vocabulary;


        const apiPath = '/v1/pipeline/vocabulary-values';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "vocabulary", vocabulary);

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
     * Adds a value to a list.
     *
     * @param {string} params.code - Lower case code.
     * @param {object} params.labels - Names per language; en required.
     * @param {ValueCreateVocabulary} params.vocabulary - The list.
     * @param {number} params.position - Order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VocabularyValue>}
     */
    pipelineVocabularyValuesCreate(params: { code: string, labels: object, vocabulary: ValueCreateVocabulary, position?: number, idempotencyKey?: string }): Promise<Models.VocabularyValue> {
        Client.onlyParams(arguments, ['code', 'labels', 'vocabulary', 'position', 'idempotencyKey']);
        const code = params?.code;
        const labels = params?.labels;
        const vocabulary = params?.vocabulary;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof labels === 'undefined') {
            throw new RevenexxException('Missing required parameter: "labels"');
        }
        if (typeof vocabulary === 'undefined') {
            throw new RevenexxException('Missing required parameter: "vocabulary"');
        }

        const apiPath = '/v1/pipeline/vocabulary-values';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof vocabulary !== 'undefined') {
            apiPayload['vocabulary'] = vocabulary;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Deletes a value no opportunity names; otherwise switch it off.
     *
     * @param {string} params.id - The value.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedValue>}
     */
    pipelineVocabularyValuesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeletedValue> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/vocabulary-values/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Changes the names, the order or the active flag. A switched-off value is no longer offered.
     *
     * @param {string} params.id - The value.
     * @param {boolean} params.active - Offered or not.
     * @param {object} params.labels - Names per language.
     * @param {number} params.position - Order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.VocabularyValue>}
     */
    pipelineVocabularyValuesUpdate(params: { id: string, active?: boolean, labels?: object, position?: number, idempotencyKey?: string }): Promise<Models.VocabularyValue> {
        Client.onlyParams(arguments, ['id', 'active', 'labels', 'position', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const labels = params?.labels;
        const position = params?.position;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/vocabulary-values/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
