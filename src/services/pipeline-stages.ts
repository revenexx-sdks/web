import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { StageCreateReachedBy } from '../enums/stage-create-reached-by';
import { StageUpdateReachedBy } from '../enums/stage-update-reached-by';

export class PipelineStages {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Adds an open stage before the won and lost stage. A pipeline keeps exactly one won and one lost stage.
     *
     * @param {string} params.id - The pipeline.
     * @param {string} params.name - The name.
     * @param {number} params.probability - Percent; fixed at 100 for won and 0 for lost.
     * @param {object} params.labels - Names per language.
     * @param {number} params.position - Order among the open stages.
     * @param {StageCreateReachedBy} params.reachedBy - The fact that moves an opportunity here; at most one stage per fact.
     * @param {number} params.staleAfterDays - Overrides the pipeline's stuck days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Stage>}
     */
    pipelineStagesCreate(params: { id: string, name: string, probability: number, labels?: object, position?: number, reachedBy?: StageCreateReachedBy, staleAfterDays?: number, idempotencyKey?: string }): Promise<Models.Stage> {
        Client.onlyParams(arguments, ['id', 'name', 'probability', 'labels', 'position', 'reachedBy', 'staleAfterDays', 'idempotencyKey']);
        const id = params?.id;
        const name = params?.name;
        const probability = params?.probability;
        const labels = params?.labels;
        const position = params?.position;
        const reachedBy = params?.reachedBy;
        const staleAfterDays = params?.staleAfterDays;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof probability === 'undefined') {
            throw new RevenexxException('Missing required parameter: "probability"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}/stages'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof probability !== 'undefined') {
            apiPayload['probability'] = probability;
        }
        if (typeof reachedBy !== 'undefined') {
            apiPayload['reached_by'] = reachedBy;
        }
        if (typeof staleAfterDays !== 'undefined') {
            apiPayload['stale_after_days'] = staleAfterDays;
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
     * Takes every open stage of the pipeline once, in the new order. Won and lost stay after them.
     *
     * @param {string} params.id - The pipeline.
     * @param {string[]} params.stageIds - The open stages in their new order.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     */
    pipelineStagesOrder(params: { id: string, stageIds: string[], idempotencyKey?: string }): Promise<Models.Pipeline> {
        Client.onlyParams(arguments, ['id', 'stageIds', 'idempotencyKey']);
        const id = params?.id;
        const stageIds = params?.stageIds;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof stageIds === 'undefined') {
            throw new RevenexxException('Missing required parameter: "stageIds"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}/stages/order'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof stageIds !== 'undefined') {
            apiPayload['stage_ids'] = stageIds;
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
     * Deletes an open stage no opportunity and no history row names. Otherwise it is switched off.
     *
     * @param {string} params.id - The pipeline.
     * @param {string} params.stageId - The stage.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedStage>}
     */
    pipelineStagesDelete(params: { id: string, stageId: string, idempotencyKey?: string }): Promise<Models.DeletedStage> {
        Client.onlyParams(arguments, ['id', 'stageId', 'idempotencyKey']);
        const id = params?.id;
        const stageId = params?.stageId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof stageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "stageId"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}/stages/{stage_id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{stage_id}', encodeURIComponent(Client.simpleValue(stageId)));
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
     * Changes a stage's name, probability, fact, stuck days or active flag. A changed probability applies to the open opportunities in the stage; their history keeps the probability at entry. Won and lost keep their probability and cannot be switched off.
     *
     * @param {string} params.id - The pipeline.
     * @param {string} params.stageId - The stage.
     * @param {boolean} params.active - Switch it on or off.
     * @param {object} params.labels - Names per language.
     * @param {string} params.name - The name.
     * @param {number} params.probability - Percent; fixed at 100 for won and 0 for lost.
     * @param {StageUpdateReachedBy} params.reachedBy - The fact that moves an opportunity here; at most one stage per fact.
     * @param {number} params.staleAfterDays - Overrides the pipeline's stuck days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Stage>}
     */
    pipelineStagesUpdate(params: { id: string, stageId: string, active?: boolean, labels?: object, name?: string, probability?: number, reachedBy?: StageUpdateReachedBy, staleAfterDays?: number, idempotencyKey?: string }): Promise<Models.Stage> {
        Client.onlyParams(arguments, ['id', 'stageId', 'active', 'labels', 'name', 'probability', 'reachedBy', 'staleAfterDays', 'idempotencyKey']);
        const id = params?.id;
        const stageId = params?.stageId;
        const active = params?.active;
        const labels = params?.labels;
        const name = params?.name;
        const probability = params?.probability;
        const reachedBy = params?.reachedBy;
        const staleAfterDays = params?.staleAfterDays;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof stageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "stageId"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}/stages/{stage_id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{stage_id}', encodeURIComponent(Client.simpleValue(stageId)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof probability !== 'undefined') {
            apiPayload['probability'] = probability;
        }
        if (typeof reachedBy !== 'undefined') {
            apiPayload['reached_by'] = reachedBy;
        }
        if (typeof staleAfterDays !== 'undefined') {
            apiPayload['stale_after_days'] = staleAfterDays;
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
