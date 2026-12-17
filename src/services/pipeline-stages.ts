import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { ReachedBy } from '../enums/reached-by';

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
     * @param {ReachedBy} params.reachedBy - The fact that moves an opportunity here; at most one stage per fact.
     * @param {number} params.staleAfterDays - Overrides the pipeline's stuck days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Stage>}
     */
    pipelineStagesCreate(params: { id: string, name: string, probability: number, labels?: object, position?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string }): Promise<Models.Stage>;
    /**
     * Adds an open stage before the won and lost stage. A pipeline keeps exactly one won and one lost stage.
     *
     * @param {string} id - The pipeline.
     * @param {string} name - The name.
     * @param {number} probability - Percent; fixed at 100 for won and 0 for lost.
     * @param {object} labels - Names per language.
     * @param {number} position - Order among the open stages.
     * @param {ReachedBy} reachedBy - The fact that moves an opportunity here; at most one stage per fact.
     * @param {number} staleAfterDays - Overrides the pipeline's stuck days.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Stage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineStagesCreate(id: string, name: string, probability: number, labels?: object, position?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string): Promise<Models.Stage>;
    pipelineStagesCreate(
        paramsOrFirst: { id: string, name: string, probability: number, labels?: object, position?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (object)?, (number)?, (ReachedBy)?, (number)?, (string)?]    
    ): Promise<Models.Stage> {
        let params: { id: string, name: string, probability: number, labels?: object, position?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, name: string, probability: number, labels?: object, position?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                name: rest[0] as string,
                probability: rest[1] as number,
                labels: rest[2] as object,
                position: rest[3] as number,
                reachedBy: rest[4] as ReachedBy,
                staleAfterDays: rest[5] as number,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const id = params.id;
        const name = params.name;
        const probability = params.probability;
        const labels = params.labels;
        const position = params.position;
        const reachedBy = params.reachedBy;
        const staleAfterDays = params.staleAfterDays;
        const idempotencyKey = params.idempotencyKey;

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
    pipelineStagesOrder(params: { id: string, stageIds: string[], idempotencyKey?: string }): Promise<Models.Pipeline>;
    /**
     * Takes every open stage of the pipeline once, in the new order. Won and lost stay after them.
     *
     * @param {string} id - The pipeline.
     * @param {string[]} stageIds - The open stages in their new order.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineStagesOrder(id: string, stageIds: string[], idempotencyKey?: string): Promise<Models.Pipeline>;
    pipelineStagesOrder(
        paramsOrFirst: { id: string, stageIds: string[], idempotencyKey?: string } | string,
        ...rest: [(string[])?, (string)?]    
    ): Promise<Models.Pipeline> {
        let params: { id: string, stageIds: string[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, stageIds: string[], idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                stageIds: rest[0] as string[],
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const stageIds = params.stageIds;
        const idempotencyKey = params.idempotencyKey;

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
    pipelineStagesDelete(params: { id: string, stageId: string, idempotencyKey?: string }): Promise<Models.DeletedStage>;
    /**
     * Deletes an open stage no opportunity and no history row names. Otherwise it is switched off.
     *
     * @param {string} id - The pipeline.
     * @param {string} stageId - The stage.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeletedStage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineStagesDelete(id: string, stageId: string, idempotencyKey?: string): Promise<Models.DeletedStage>;
    pipelineStagesDelete(
        paramsOrFirst: { id: string, stageId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.DeletedStage> {
        let params: { id: string, stageId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, stageId: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                stageId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const stageId = params.stageId;
        const idempotencyKey = params.idempotencyKey;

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
     * @param {ReachedBy} params.reachedBy - The fact that moves an opportunity here; at most one stage per fact.
     * @param {number} params.staleAfterDays - Overrides the pipeline's stuck days.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Stage>}
     */
    pipelineStagesUpdate(params: { id: string, stageId: string, active?: boolean, labels?: object, name?: string, probability?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string }): Promise<Models.Stage>;
    /**
     * Changes a stage's name, probability, fact, stuck days or active flag. A changed probability applies to the open opportunities in the stage; their history keeps the probability at entry. Won and lost keep their probability and cannot be switched off.
     *
     * @param {string} id - The pipeline.
     * @param {string} stageId - The stage.
     * @param {boolean} active - Switch it on or off.
     * @param {object} labels - Names per language.
     * @param {string} name - The name.
     * @param {number} probability - Percent; fixed at 100 for won and 0 for lost.
     * @param {ReachedBy} reachedBy - The fact that moves an opportunity here; at most one stage per fact.
     * @param {number} staleAfterDays - Overrides the pipeline's stuck days.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Stage>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineStagesUpdate(id: string, stageId: string, active?: boolean, labels?: object, name?: string, probability?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string): Promise<Models.Stage>;
    pipelineStagesUpdate(
        paramsOrFirst: { id: string, stageId: string, active?: boolean, labels?: object, name?: string, probability?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (object)?, (string)?, (number)?, (ReachedBy)?, (number)?, (string)?]    
    ): Promise<Models.Stage> {
        let params: { id: string, stageId: string, active?: boolean, labels?: object, name?: string, probability?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, stageId: string, active?: boolean, labels?: object, name?: string, probability?: number, reachedBy?: ReachedBy, staleAfterDays?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                stageId: rest[0] as string,
                active: rest[1] as boolean,
                labels: rest[2] as object,
                name: rest[3] as string,
                probability: rest[4] as number,
                reachedBy: rest[5] as ReachedBy,
                staleAfterDays: rest[6] as number,
                idempotencyKey: rest[7] as string            
            };
        }
        
        const id = params.id;
        const stageId = params.stageId;
        const active = params.active;
        const labels = params.labels;
        const name = params.name;
        const probability = params.probability;
        const reachedBy = params.reachedBy;
        const staleAfterDays = params.staleAfterDays;
        const idempotencyKey = params.idempotencyKey;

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
