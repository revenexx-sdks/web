import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { ValueBasis } from '../enums/value-basis';
import { WonRule } from '../enums/won-rule';

export class PipelinePipelines {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Seeds once what an installation seeds: one default pipeline (qualified 20, needs clarified 40, quote sent 60 reached by "quote sent", negotiation 80, won, lost) and the loss reasons. A second call adds nothing.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Seeded>}
     */
    pipelinePipelinesSeed(params?: { idempotencyKey?: string }): Promise<Models.Seeded>;
    /**
     * Seeds once what an installation seeds: one default pipeline (qualified 20, needs clarified 40, quote sent 60 reached by "quote sent", negotiation 80, won, lost) and the loss reasons. A second call adds nothing.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Seeded>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesSeed(idempotencyKey?: string): Promise<Models.Seeded>;
    pipelinePipelinesSeed(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.Seeded> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/pipeline/defaults';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * The pipelines with their stages and the open opportunities in the caller's reach. A sales user gets the active pipelines with their active stages; a Cockpit user all, or `active=true|false`.
     *
     * @param {boolean} params.active - Cockpit users: only active or only switched-off pipelines.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PipelineList>}
     */
    pipelinePipelinesList(params?: { active?: boolean }): Promise<Models.PipelineList>;
    /**
     * The pipelines with their stages and the open opportunities in the caller's reach. A sales user gets the active pipelines with their active stages; a Cockpit user all, or `active=true|false`.
     *
     * @param {boolean} active - Cockpit users: only active or only switched-off pipelines.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PipelineList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesList(active?: boolean): Promise<Models.PipelineList>;
    pipelinePipelinesList(
        paramsOrFirst?: { active?: boolean } | boolean    
    ): Promise<Models.PipelineList> {
        let params: { active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean };
        } else {
            params = {
                active: paramsOrFirst as boolean            
            };
        }
        
        const active = params.active;


        const apiPath = '/v1/pipeline/pipelines';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);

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
     * Creates a pipeline with its open stages; it gets one won and one lost stage after them. The first pipeline of a tenant is the default.
     *
     * @param {string} params.name - The name.
     * @param {string} params.code - A code; made from the name when absent.
     * @param {string} params.defaultCurrency - ISO 4217 code for new opportunities (default EUR).
     * @param {string} params.description - A description.
     * @param {boolean} params.isDefault - Make it the default pipeline.
     * @param {object} params.labels - Names per language.
     * @param {number} params.position - Order.
     * @param {Models.OpenStage[]} params.stages - Its open stages, in order.
     * @param {number} params.staleAfterDays - Stuck after these days (default 30).
     * @param {ValueBasis} params.valueBasis - Which quote figure is the value.
     * @param {WonRule} params.wonRule - When the app wins by itself.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     */
    pipelinePipelinesCreate(params: { name: string, code?: string, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, position?: number, stages?: Models.OpenStage[], staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string }): Promise<Models.Pipeline>;
    /**
     * Creates a pipeline with its open stages; it gets one won and one lost stage after them. The first pipeline of a tenant is the default.
     *
     * @param {string} name - The name.
     * @param {string} code - A code; made from the name when absent.
     * @param {string} defaultCurrency - ISO 4217 code for new opportunities (default EUR).
     * @param {string} description - A description.
     * @param {boolean} isDefault - Make it the default pipeline.
     * @param {object} labels - Names per language.
     * @param {number} position - Order.
     * @param {Models.OpenStage[]} stages - Its open stages, in order.
     * @param {number} staleAfterDays - Stuck after these days (default 30).
     * @param {ValueBasis} valueBasis - Which quote figure is the value.
     * @param {WonRule} wonRule - When the app wins by itself.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesCreate(name: string, code?: string, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, position?: number, stages?: Models.OpenStage[], staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string): Promise<Models.Pipeline>;
    pipelinePipelinesCreate(
        paramsOrFirst: { name: string, code?: string, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, position?: number, stages?: Models.OpenStage[], staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (boolean)?, (object)?, (number)?, (Models.OpenStage[])?, (number)?, (ValueBasis)?, (WonRule)?, (string)?]    
    ): Promise<Models.Pipeline> {
        let params: { name: string, code?: string, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, position?: number, stages?: Models.OpenStage[], staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, code?: string, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, position?: number, stages?: Models.OpenStage[], staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                code: rest[0] as string,
                defaultCurrency: rest[1] as string,
                description: rest[2] as string,
                isDefault: rest[3] as boolean,
                labels: rest[4] as object,
                position: rest[5] as number,
                stages: rest[6] as Models.OpenStage[],
                staleAfterDays: rest[7] as number,
                valueBasis: rest[8] as ValueBasis,
                wonRule: rest[9] as WonRule,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const name = params.name;
        const code = params.code;
        const defaultCurrency = params.defaultCurrency;
        const description = params.description;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const position = params.position;
        const stages = params.stages;
        const staleAfterDays = params.staleAfterDays;
        const valueBasis = params.valueBasis;
        const wonRule = params.wonRule;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/pipeline/pipelines';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof defaultCurrency !== 'undefined') {
            apiPayload['default_currency'] = defaultCurrency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof stages !== 'undefined') {
            apiPayload['stages'] = Client.toWireKeys(stages, {"reachedBy":{"wire":"reached_by","children":null},"staleAfterDays":{"wire":"stale_after_days","children":null}});
        }
        if (typeof staleAfterDays !== 'undefined') {
            apiPayload['stale_after_days'] = staleAfterDays;
        }
        if (typeof valueBasis !== 'undefined') {
            apiPayload['value_basis'] = valueBasis;
        }
        if (typeof wonRule !== 'undefined') {
            apiPayload['won_rule'] = wonRule;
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
     * Deletes a pipeline that never held an opportunity, in the trash or not. Otherwise it is switched off.
     *
     * @param {string} params.id - The pipeline.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deleted>}
     */
    pipelinePipelinesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.Deleted>;
    /**
     * Deletes a pipeline that never held an opportunity, in the trash or not. Otherwise it is switched off.
     *
     * @param {string} id - The pipeline.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesDelete(id: string, idempotencyKey?: string): Promise<Models.Deleted>;
    pipelinePipelinesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Deleted> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One pipeline with its stages, open ones in order, then won, then lost.
     *
     * @param {string} params.id - The pipeline.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     */
    pipelinePipelinesGet(params: { id: string }): Promise<Models.Pipeline>;
    /**
     * One pipeline with its stages, open ones in order, then won, then lost.
     *
     * @param {string} id - The pipeline.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesGet(id: string): Promise<Models.Pipeline>;
    pipelinePipelinesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Pipeline> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes the name, default currency, won rule, value basis, stuck days, order, default flag or active flag. A pipeline that holds opportunities is switched off, never deleted; the default pipeline cannot be switched off. A changed value basis re-applies to its open opportunities.
     *
     * @param {string} params.id - The pipeline.
     * @param {boolean} params.active - Switch it on or off.
     * @param {string} params.defaultCurrency - ISO 4217 code for new opportunities (default EUR).
     * @param {string} params.description - A description.
     * @param {boolean} params.isDefault - Make it the default pipeline.
     * @param {object} params.labels - Names per language.
     * @param {string} params.name - The name.
     * @param {number} params.position - Order.
     * @param {number} params.staleAfterDays - Stuck after these days (default 30).
     * @param {ValueBasis} params.valueBasis - Which quote figure is the value.
     * @param {WonRule} params.wonRule - When the app wins by itself.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     */
    pipelinePipelinesUpdate(params: { id: string, active?: boolean, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, name?: string, position?: number, staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string }): Promise<Models.Pipeline>;
    /**
     * Changes the name, default currency, won rule, value basis, stuck days, order, default flag or active flag. A pipeline that holds opportunities is switched off, never deleted; the default pipeline cannot be switched off. A changed value basis re-applies to its open opportunities.
     *
     * @param {string} id - The pipeline.
     * @param {boolean} active - Switch it on or off.
     * @param {string} defaultCurrency - ISO 4217 code for new opportunities (default EUR).
     * @param {string} description - A description.
     * @param {boolean} isDefault - Make it the default pipeline.
     * @param {object} labels - Names per language.
     * @param {string} name - The name.
     * @param {number} position - Order.
     * @param {number} staleAfterDays - Stuck after these days (default 30).
     * @param {ValueBasis} valueBasis - Which quote figure is the value.
     * @param {WonRule} wonRule - When the app wins by itself.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Pipeline>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesUpdate(id: string, active?: boolean, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, name?: string, position?: number, staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string): Promise<Models.Pipeline>;
    pipelinePipelinesUpdate(
        paramsOrFirst: { id: string, active?: boolean, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, name?: string, position?: number, staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (string)?, (boolean)?, (object)?, (string)?, (number)?, (number)?, (ValueBasis)?, (WonRule)?, (string)?]    
    ): Promise<Models.Pipeline> {
        let params: { id: string, active?: boolean, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, name?: string, position?: number, staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, defaultCurrency?: string, description?: string, isDefault?: boolean, labels?: object, name?: string, position?: number, staleAfterDays?: number, valueBasis?: ValueBasis, wonRule?: WonRule, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                defaultCurrency: rest[1] as string,
                description: rest[2] as string,
                isDefault: rest[3] as boolean,
                labels: rest[4] as object,
                name: rest[5] as string,
                position: rest[6] as number,
                staleAfterDays: rest[7] as number,
                valueBasis: rest[8] as ValueBasis,
                wonRule: rest[9] as WonRule,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const defaultCurrency = params.defaultCurrency;
        const description = params.description;
        const isDefault = params.isDefault;
        const labels = params.labels;
        const name = params.name;
        const position = params.position;
        const staleAfterDays = params.staleAfterDays;
        const valueBasis = params.valueBasis;
        const wonRule = params.wonRule;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof defaultCurrency !== 'undefined') {
            apiPayload['default_currency'] = defaultCurrency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof staleAfterDays !== 'undefined') {
            apiPayload['stale_after_days'] = staleAfterDays;
        }
        if (typeof valueBasis !== 'undefined') {
            apiPayload['value_basis'] = valueBasis;
        }
        if (typeof wonRule !== 'undefined') {
            apiPayload['won_rule'] = wonRule;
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

    /**
     * The open stages as columns in order and the won and lost stage apart as closed columns, each with its count, its sums per currency (never across currencies) and its first cards by close date. `stage_id` and `offset` read further cards of one column. With `flat=true` the cards come as one list `cards` and the column figures as `totals`, as the Cockpit's board view reads them.
     *
     * @param {string} params.id - The pipeline.
     * @param {boolean} params.closed - Include the won and lost columns (default true).
     * @param {string} params.owner - Only this owner.
     * @param {string} params.closeFrom - Expected close on or after.
     * @param {string} params.closeTo - Expected close on or before.
     * @param {string} params.stageId - Only this column.
     * @param {number} params.limit - Cards per column (default 50).
     * @param {number} params.offset - Cards skipped per column.
     * @param {boolean} params.flat - Cards as one list, figures as totals.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Board>}
     */
    pipelinePipelinesBoard(params: { id: string, closed?: boolean, owner?: string, closeFrom?: string, closeTo?: string, stageId?: string, limit?: number, offset?: number, flat?: boolean }): Promise<Models.Board>;
    /**
     * The open stages as columns in order and the won and lost stage apart as closed columns, each with its count, its sums per currency (never across currencies) and its first cards by close date. `stage_id` and `offset` read further cards of one column. With `flat=true` the cards come as one list `cards` and the column figures as `totals`, as the Cockpit's board view reads them.
     *
     * @param {string} id - The pipeline.
     * @param {boolean} closed - Include the won and lost columns (default true).
     * @param {string} owner - Only this owner.
     * @param {string} closeFrom - Expected close on or after.
     * @param {string} closeTo - Expected close on or before.
     * @param {string} stageId - Only this column.
     * @param {number} limit - Cards per column (default 50).
     * @param {number} offset - Cards skipped per column.
     * @param {boolean} flat - Cards as one list, figures as totals.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Board>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelinePipelinesBoard(id: string, closed?: boolean, owner?: string, closeFrom?: string, closeTo?: string, stageId?: string, limit?: number, offset?: number, flat?: boolean): Promise<Models.Board>;
    pipelinePipelinesBoard(
        paramsOrFirst: { id: string, closed?: boolean, owner?: string, closeFrom?: string, closeTo?: string, stageId?: string, limit?: number, offset?: number, flat?: boolean } | string,
        ...rest: [(boolean)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (boolean)?]    
    ): Promise<Models.Board> {
        let params: { id: string, closed?: boolean, owner?: string, closeFrom?: string, closeTo?: string, stageId?: string, limit?: number, offset?: number, flat?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, closed?: boolean, owner?: string, closeFrom?: string, closeTo?: string, stageId?: string, limit?: number, offset?: number, flat?: boolean };
        } else {
            params = {
                id: paramsOrFirst as string,
                closed: rest[0] as boolean,
                owner: rest[1] as string,
                closeFrom: rest[2] as string,
                closeTo: rest[3] as string,
                stageId: rest[4] as string,
                limit: rest[5] as number,
                offset: rest[6] as number,
                flat: rest[7] as boolean            
            };
        }
        
        const id = params.id;
        const closed = params.closed;
        const owner = params.owner;
        const closeFrom = params.closeFrom;
        const closeTo = params.closeTo;
        const stageId = params.stageId;
        const limit = params.limit;
        const offset = params.offset;
        const flat = params.flat;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/pipeline/pipelines/{id}/board'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "closed", closed);
        Client.appendQuery(uri, "owner", owner);
        Client.appendQuery(uri, "close_from", closeFrom);
        Client.appendQuery(uri, "close_to", closeTo);
        Client.appendQuery(uri, "stage_id", stageId);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "flat", flat);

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
