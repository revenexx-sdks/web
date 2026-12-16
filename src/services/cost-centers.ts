import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Discarded } from '../enums/discarded';
import { BudgetType } from '../enums/budget-type';
import { Conditions } from '../enums/conditions';
import { CostCentersRestrictionsCreateType } from '../enums/cost-centers-restrictions-create-type';
import { CostCentersVocabularyName } from '../enums/cost-centers-vocabulary-name';

export class CostCenters {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersBudgetChangesList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetChangesList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    costCentersBudgetChangesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.BudgetChange[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/cost-centers/budget-changes';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetChange>}
     */
    costCentersBudgetChangesGet(params: { id: string }): Promise<Models.BudgetChange>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetChange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetChangesGet(id: string): Promise<Models.BudgetChange>;
    costCentersBudgetChangesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.BudgetChange> {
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

        const apiPath = '/v1/cost-centers/budget-changes/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {Discarded} params.discarded - Discarded drafts are left out by default. 'include' lists them among the rest, 'only' lists nothing else. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersBudgetsList(params?: { limit?: number, offset?: number, order?: string, discarded?: Discarded }): Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {Discarded} discarded - Discarded drafts are left out by default. 'include' lists them among the rest, 'only' lists nothing else. Any other value is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsList(limit?: number, offset?: number, order?: string, discarded?: Discarded): Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    costCentersBudgetsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, discarded?: Discarded } | number,
        ...rest: [(number)?, (string)?, (Discarded)?]    
    ): Promise<{ items?: Models.Budget[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, discarded?: Discarded };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, discarded?: Discarded };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                discarded: rest[2] as Discarded            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const discarded = params.discarded;


        const apiPath = '/v1/cost-centers/budgets';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "discarded", discarded);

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
     * @param {string} params.costCenterId - 
     * @param {string} params.name - 
     * @param {boolean} params.active - 
     * @param {number} params.initialValue - 
     * @param {object} params.metadata - 
     * @param {number} params.periodLength - 
     * @param {string} params.periodStart - 
     * @param {boolean} params.recurring - 
     * @param {number} params.sequence - 
     * @param {object} params.takeover - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     */
    costCentersBudgetsCreate(params: { costCenterId: string, name: string, active?: boolean, initialValue?: number, metadata?: object, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string }): Promise<Models.Budget>;
    /**
     *
     * @param {string} costCenterId - 
     * @param {string} name - 
     * @param {boolean} active - 
     * @param {number} initialValue - 
     * @param {object} metadata - 
     * @param {number} periodLength - 
     * @param {string} periodStart - 
     * @param {boolean} recurring - 
     * @param {number} sequence - 
     * @param {object} takeover - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsCreate(costCenterId: string, name: string, active?: boolean, initialValue?: number, metadata?: object, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string): Promise<Models.Budget>;
    costCentersBudgetsCreate(
        paramsOrFirst: { costCenterId: string, name: string, active?: boolean, initialValue?: number, metadata?: object, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (number)?, (object)?, (number)?, (string)?, (boolean)?, (number)?, (object)?, (string)?]    
    ): Promise<Models.Budget> {
        let params: { costCenterId: string, name: string, active?: boolean, initialValue?: number, metadata?: object, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { costCenterId: string, name: string, active?: boolean, initialValue?: number, metadata?: object, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string };
        } else {
            params = {
                costCenterId: paramsOrFirst as string,
                name: rest[0] as string,
                active: rest[1] as boolean,
                initialValue: rest[2] as number,
                metadata: rest[3] as object,
                periodLength: rest[4] as number,
                periodStart: rest[5] as string,
                recurring: rest[6] as boolean,
                sequence: rest[7] as number,
                takeover: rest[8] as object,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const costCenterId = params.costCenterId;
        const name = params.name;
        const active = params.active;
        const initialValue = params.initialValue;
        const metadata = params.metadata;
        const periodLength = params.periodLength;
        const periodStart = params.periodStart;
        const recurring = params.recurring;
        const sequence = params.sequence;
        const takeover = params.takeover;
        const idempotencyKey = params.idempotencyKey;

        if (typeof costCenterId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "costCenterId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/cost-centers/budgets';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof initialValue !== 'undefined') {
            apiPayload['initial_value'] = initialValue;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof periodLength !== 'undefined') {
            apiPayload['period_length'] = periodLength;
        }
        if (typeof periodStart !== 'undefined') {
            apiPayload['period_start'] = periodStart;
        }
        if (typeof recurring !== 'undefined') {
            apiPayload['recurring'] = recurring;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof takeover !== 'undefined') {
            apiPayload['takeover'] = takeover;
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
     *
     * @param {string} params.today - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetRolloverResult>}
     */
    costCentersBudgetsRollover(params?: { today?: string, idempotencyKey?: string }): Promise<Models.BudgetRolloverResult>;
    /**
     *
     * @param {string} today - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetRolloverResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsRollover(today?: string, idempotencyKey?: string): Promise<Models.BudgetRolloverResult>;
    costCentersBudgetsRollover(
        paramsOrFirst?: { today?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.BudgetRolloverResult> {
        let params: { today?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { today?: string, idempotencyKey?: string };
        } else {
            params = {
                today: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const today = params.today;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/cost-centers/budgets/rollover/run';
        const apiPayload: Payload = {};
        if (typeof today !== 'undefined') {
            apiPayload['today'] = today;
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
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     */
    costCentersBudgetsGet(params: { id: string }): Promise<Models.Budget>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsGet(id: string): Promise<Models.Budget>;
    costCentersBudgetsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Budget> {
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

        const apiPath = '/v1/cost-centers/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - 
     * @param {boolean} params.active - 
     * @param {string} params.costCenterId - 
     * @param {number} params.initialValue - 
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {number} params.periodLength - 
     * @param {string} params.periodStart - 
     * @param {boolean} params.recurring - 
     * @param {number} params.sequence - 
     * @param {object} params.takeover - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     */
    costCentersBudgetsUpdate(params: { id: string, active?: boolean, costCenterId?: string, initialValue?: number, metadata?: object, name?: string, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string }): Promise<Models.Budget>;
    /**
     *
     * @param {string} id - 
     * @param {boolean} active - 
     * @param {string} costCenterId - 
     * @param {number} initialValue - 
     * @param {object} metadata - 
     * @param {string} name - 
     * @param {number} periodLength - 
     * @param {string} periodStart - 
     * @param {boolean} recurring - 
     * @param {number} sequence - 
     * @param {object} takeover - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Budget>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsUpdate(id: string, active?: boolean, costCenterId?: string, initialValue?: number, metadata?: object, name?: string, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string): Promise<Models.Budget>;
    costCentersBudgetsUpdate(
        paramsOrFirst: { id: string, active?: boolean, costCenterId?: string, initialValue?: number, metadata?: object, name?: string, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (number)?, (object)?, (string)?, (number)?, (string)?, (boolean)?, (number)?, (object)?, (string)?]    
    ): Promise<Models.Budget> {
        let params: { id: string, active?: boolean, costCenterId?: string, initialValue?: number, metadata?: object, name?: string, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, costCenterId?: string, initialValue?: number, metadata?: object, name?: string, periodLength?: number, periodStart?: string, recurring?: boolean, sequence?: number, takeover?: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                costCenterId: rest[1] as string,
                initialValue: rest[2] as number,
                metadata: rest[3] as object,
                name: rest[4] as string,
                periodLength: rest[5] as number,
                periodStart: rest[6] as string,
                recurring: rest[7] as boolean,
                sequence: rest[8] as number,
                takeover: rest[9] as object,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const costCenterId = params.costCenterId;
        const initialValue = params.initialValue;
        const metadata = params.metadata;
        const name = params.name;
        const periodLength = params.periodLength;
        const periodStart = params.periodStart;
        const recurring = params.recurring;
        const sequence = params.sequence;
        const takeover = params.takeover;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof initialValue !== 'undefined') {
            apiPayload['initial_value'] = initialValue;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof periodLength !== 'undefined') {
            apiPayload['period_length'] = periodLength;
        }
        if (typeof periodStart !== 'undefined') {
            apiPayload['period_start'] = periodStart;
        }
        if (typeof recurring !== 'undefined') {
            apiPayload['recurring'] = recurring;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof takeover !== 'undefined') {
            apiPayload['takeover'] = takeover;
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
     *
     * @param {string} params.id - 
     * @param {string} params.actor - 
     * @param {number} params.amount - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {number} params.target - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetAdjustResult>}
     */
    costCentersBudgetsAdjust(params: { id: string, actor: string, amount?: number, currency?: string, note?: string, target?: number, idempotencyKey?: string }): Promise<Models.BudgetAdjustResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} actor - 
     * @param {number} amount - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} note - 
     * @param {number} target - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetAdjustResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsAdjust(id: string, actor: string, amount?: number, currency?: string, note?: string, target?: number, idempotencyKey?: string): Promise<Models.BudgetAdjustResult>;
    costCentersBudgetsAdjust(
        paramsOrFirst: { id: string, actor: string, amount?: number, currency?: string, note?: string, target?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (string)?, (string)?, (number)?, (string)?]    
    ): Promise<Models.BudgetAdjustResult> {
        let params: { id: string, actor: string, amount?: number, currency?: string, note?: string, target?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor: string, amount?: number, currency?: string, note?: string, target?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as string,
                amount: rest[1] as number,
                currency: rest[2] as string,
                note: rest[3] as string,
                target: rest[4] as number,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const amount = params.amount;
        const currency = params.currency;
        const note = params.note;
        const target = params.target;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof actor === 'undefined') {
            throw new RevenexxException('Missing required parameter: "actor"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}/adjust'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof target !== 'undefined') {
            apiPayload['target'] = target;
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
     *
     * @param {string} params.id - 
     * @param {string} params.actor - 
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetAdjustResult>}
     */
    costCentersBudgetsDiscard(params: { id: string, actor?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetAdjustResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} actor - 
     * @param {string} note - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetAdjustResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersBudgetsDiscard(id: string, actor?: string, note?: string, idempotencyKey?: string): Promise<Models.BudgetAdjustResult>;
    costCentersBudgetsDiscard(
        paramsOrFirst: { id: string, actor?: string, note?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetAdjustResult> {
        let params: { id: string, actor?: string, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, actor?: string, note?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                actor: rest[0] as string,
                note: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const actor = params.actor;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/budgets/{id}/discard'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
     *
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {boolean} params.dryRun - true runs the pre-flight (currency, no active budget, tracking-only centres) and answers as the real call would — same status, skipped and refusal — while writing nothing and claiming no key. The purchase request / order id may then be omitted.
     * @param {string} params.note - 
     * @param {string} params.orderId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersCommit(params: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, orderId?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult>;
    /**
     *
     * @param {{ amount: number; cost_center_id: string }[]} allocations - 
     * @param {string} contactId - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {boolean} dryRun - true runs the pre-flight (currency, no active budget, tracking-only centres) and answers as the real call would — same status, skipped and refusal — while writing nothing and claiming no key. The purchase request / order id may then be omitted.
     * @param {string} note - 
     * @param {string} orderId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCommit(allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, orderId?: string, idempotencyKey?: string): Promise<Models.BudgetMovementResult>;
    costCentersCommit(
        paramsOrFirst: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, orderId?: string, idempotencyKey?: string } | { amount: number; cost_center_id: string }[],
        ...rest: [(string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetMovementResult> {
        let params: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, orderId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('allocations' in paramsOrFirst || 'contactId' in paramsOrFirst || 'currency' in paramsOrFirst || 'dryRun' in paramsOrFirst || 'note' in paramsOrFirst || 'orderId' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, orderId?: string, idempotencyKey?: string };
        } else {
            params = {
                allocations: paramsOrFirst as { amount: number; cost_center_id: string }[],
                contactId: rest[0] as string,
                currency: rest[1] as string,
                dryRun: rest[2] as boolean,
                note: rest[3] as string,
                orderId: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const allocations = params.allocations;
        const contactId = params.contactId;
        const currency = params.currency;
        const dryRun = params.dryRun;
        const note = params.note;
        const orderId = params.orderId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof allocations === 'undefined') {
            throw new RevenexxException('Missing required parameter: "allocations"');
        }

        const apiPath = '/v1/cost-centers/commit';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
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
     *
     * @param {string} params.purchaseRequestId - 
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - Optional: the request's allocations (the reserve's shape; an empty array is the same as none, and only cost_center_id is read), used only to classify its cost centres by budget type. A request holding no reservation whose every centre is tracking-only is then settled with nothing written; one naming a monetary centre, or naming none, is refused with 409 as before. Amounts are read from the ledger, never from here.
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.orderId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersConfirm(params: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, orderId?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult>;
    /**
     *
     * @param {string} purchaseRequestId - 
     * @param {{ amount: number; cost_center_id: string }[]} allocations - Optional: the request's allocations (the reserve's shape; an empty array is the same as none, and only cost_center_id is read), used only to classify its cost centres by budget type. A request holding no reservation whose every centre is tracking-only is then settled with nothing written; one naming a monetary centre, or naming none, is refused with 409 as before. Amounts are read from the ledger, never from here.
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} note - 
     * @param {string} orderId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersConfirm(purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, orderId?: string, idempotencyKey?: string): Promise<Models.BudgetMovementResult>;
    costCentersConfirm(
        paramsOrFirst: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, orderId?: string, idempotencyKey?: string } | string,
        ...rest: [({ amount: number; cost_center_id: string }[])?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetMovementResult> {
        let params: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, orderId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, orderId?: string, idempotencyKey?: string };
        } else {
            params = {
                purchaseRequestId: paramsOrFirst as string,
                allocations: rest[0] as { amount: number; cost_center_id: string }[],
                currency: rest[1] as string,
                note: rest[2] as string,
                orderId: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const purchaseRequestId = params.purchaseRequestId;
        const allocations = params.allocations;
        const currency = params.currency;
        const note = params.note;
        const orderId = params.orderId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }

        const apiPath = '/v1/cost-centers/confirm';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersContactLimitsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersContactLimitsList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    costCentersContactLimitsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.ContactLimit[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/cost-centers/contact-limits';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {object} params.metadata - 
     * @param {number} params.monetaryLimit - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     */
    costCentersContactLimitsCreate(params: { contactId: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string }): Promise<Models.ContactLimit>;
    /**
     *
     * @param {string} contactId - 
     * @param {string} currency - 
     * @param {object} metadata - 
     * @param {number} monetaryLimit - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersContactLimitsCreate(contactId: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string): Promise<Models.ContactLimit>;
    costCentersContactLimitsCreate(
        paramsOrFirst: { contactId: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object)?, (number)?, (string)?]    
    ): Promise<Models.ContactLimit> {
        let params: { contactId: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { contactId: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string };
        } else {
            params = {
                contactId: paramsOrFirst as string,
                currency: rest[0] as string,
                metadata: rest[1] as object,
                monetaryLimit: rest[2] as number,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const contactId = params.contactId;
        const currency = params.currency;
        const metadata = params.metadata;
        const monetaryLimit = params.monetaryLimit;
        const idempotencyKey = params.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/cost-centers/contact-limits';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof monetaryLimit !== 'undefined') {
            apiPayload['monetary_limit'] = monetaryLimit;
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
     *
     * @param {string} params.id - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    costCentersContactLimitsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersContactLimitsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    costCentersContactLimitsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/cost-centers/contact-limits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     */
    costCentersContactLimitsGet(params: { id: string }): Promise<Models.ContactLimit>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersContactLimitsGet(id: string): Promise<Models.ContactLimit>;
    costCentersContactLimitsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ContactLimit> {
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

        const apiPath = '/v1/cost-centers/contact-limits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {object} params.metadata - 
     * @param {number} params.monetaryLimit - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     */
    costCentersContactLimitsUpdate(params: { id: string, contactId?: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string }): Promise<Models.ContactLimit>;
    /**
     *
     * @param {string} id - 
     * @param {string} contactId - 
     * @param {string} currency - 
     * @param {object} metadata - 
     * @param {number} monetaryLimit - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactLimit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersContactLimitsUpdate(id: string, contactId?: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string): Promise<Models.ContactLimit>;
    costCentersContactLimitsUpdate(
        paramsOrFirst: { id: string, contactId?: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (object)?, (number)?, (string)?]    
    ): Promise<Models.ContactLimit> {
        let params: { id: string, contactId?: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, contactId?: string, currency?: string, metadata?: object, monetaryLimit?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                contactId: rest[0] as string,
                currency: rest[1] as string,
                metadata: rest[2] as object,
                monetaryLimit: rest[3] as number,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const id = params.id;
        const contactId = params.contactId;
        const currency = params.currency;
        const metadata = params.metadata;
        const monetaryLimit = params.monetaryLimit;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/contact-limits/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof monetaryLimit !== 'undefined') {
            apiPayload['monetary_limit'] = monetaryLimit;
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
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} params.punchoutAccountCode - Code of the punchout account the list is read for. Centres a punchout restriction keeps out of reach of that account are left out (and the total counts only what is returned). Omit for the administrative list, which holds nothing back. A value that is not a non-empty string is refused with 400.
     * @param {string} params.externalId - Exact-match filter on the key the system that OWNS the centre knows it by — how an import finds the row it wrote last run instead of opening a second centre and splitting a budget across the two. Unique per tenant, so this answers at most one centre; a centre nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersCostCentersList(params?: { limit?: number, offset?: number, order?: string, punchoutAccountCode?: string, externalId?: string }): Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} punchoutAccountCode - Code of the punchout account the list is read for. Centres a punchout restriction keeps out of reach of that account are left out (and the total counts only what is returned). Omit for the administrative list, which holds nothing back. A value that is not a non-empty string is refused with 400.
     * @param {string} externalId - Exact-match filter on the key the system that OWNS the centre knows it by — how an import finds the row it wrote last run instead of opening a second centre and splitting a budget across the two. Unique per tenant, so this answers at most one centre; a centre nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersList(limit?: number, offset?: number, order?: string, punchoutAccountCode?: string, externalId?: string): Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    costCentersCostCentersList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, punchoutAccountCode?: string, externalId?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.CostCenter[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, punchoutAccountCode?: string, externalId?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, punchoutAccountCode?: string, externalId?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                punchoutAccountCode: rest[2] as string,
                externalId: rest[3] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const punchoutAccountCode = params.punchoutAccountCode;
        const externalId = params.externalId;


        const apiPath = '/v1/cost-centers/cost-centers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "punchout_account_code", punchoutAccountCode);
        Client.appendQuery(uri, "external_id", externalId);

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
     * @param {string} params.code - 
     * @param {string} params.name - 
     * @param {string} params.organizationId - 
     * @param {string} params.accountableContactId - 
     * @param {boolean} params.active - 
     * @param {BudgetType} params.budgetType - 
     * @param {string} params.currency - 
     * @param {string} params.externalId - The key this cost centre has in the system that OWNS it — the dimension value an ERP books against, which is rarely the `code` a controller types here. Unique per tenant where it is set, so a repeated import upserts on it instead of matching on a name; a centre opened in the Cockpit carries none and never will.
     * @param {object} params.externalRefs - Every OTHER system that knows this cost centre, keyed by system name — a second ERP, the procurement platform a punchout session comes from, the shop this tenant migrated off. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the centre up by `external_id` and read this off the answer.
     * @param {object} params.metadata - 
     * @param {object} params.sourceData - What the source said about this cost centre, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model — a responsible department, an account range — so an edit here does not silently throw them away.
     * @param {string} params.sourceSyncedAt - When this cost centre was last confirmed against its source. A delta run asks the source for what changed since it, and a controller reads it to see that a feed has gone quiet. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed — so a stale value beside a fresh `updated_at` means somebody is maintaining by hand what the ERP has stopped delivering.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersCostCentersCreate(params: { code: string, name: string, organizationId: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.CostCenter>;
    /**
     *
     * @param {string} code - 
     * @param {string} name - 
     * @param {string} organizationId - 
     * @param {string} accountableContactId - 
     * @param {boolean} active - 
     * @param {BudgetType} budgetType - 
     * @param {string} currency - 
     * @param {string} externalId - The key this cost centre has in the system that OWNS it — the dimension value an ERP books against, which is rarely the `code` a controller types here. Unique per tenant where it is set, so a repeated import upserts on it instead of matching on a name; a centre opened in the Cockpit carries none and never will.
     * @param {object} externalRefs - Every OTHER system that knows this cost centre, keyed by system name — a second ERP, the procurement platform a punchout session comes from, the shop this tenant migrated off. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the centre up by `external_id` and read this off the answer.
     * @param {object} metadata - 
     * @param {object} sourceData - What the source said about this cost centre, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model — a responsible department, an account range — so an edit here does not silently throw them away.
     * @param {string} sourceSyncedAt - When this cost centre was last confirmed against its source. A delta run asks the source for what changed since it, and a controller reads it to see that a feed has gone quiet. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed — so a stale value beside a fresh `updated_at` means somebody is maintaining by hand what the ERP has stopped delivering.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersCreate(code: string, name: string, organizationId: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string): Promise<Models.CostCenter>;
    costCentersCostCentersCreate(
        paramsOrFirst: { code: string, name: string, organizationId: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (boolean)?, (BudgetType)?, (string)?, (string)?, (object)?, (object)?, (object)?, (string)?, (string)?]    
    ): Promise<Models.CostCenter> {
        let params: { code: string, name: string, organizationId: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, name: string, organizationId: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                name: rest[0] as string,
                organizationId: rest[1] as string,
                accountableContactId: rest[2] as string,
                active: rest[3] as boolean,
                budgetType: rest[4] as BudgetType,
                currency: rest[5] as string,
                externalId: rest[6] as string,
                externalRefs: rest[7] as object,
                metadata: rest[8] as object,
                sourceData: rest[9] as object,
                sourceSyncedAt: rest[10] as string,
                idempotencyKey: rest[11] as string            
            };
        }
        
        const code = params.code;
        const name = params.name;
        const organizationId = params.organizationId;
        const accountableContactId = params.accountableContactId;
        const active = params.active;
        const budgetType = params.budgetType;
        const currency = params.currency;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const metadata = params.metadata;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/cost-centers/cost-centers';
        const apiPayload: Payload = {};
        if (typeof accountableContactId !== 'undefined') {
            apiPayload['accountable_contact_id'] = accountableContactId;
        }
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof budgetType !== 'undefined') {
            apiPayload['budget_type'] = budgetType;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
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
     *
     * @param {string} params.id - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    costCentersCostCentersDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    costCentersCostCentersDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/cost-centers/cost-centers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersCostCentersGet(params: { id: string }): Promise<Models.CostCenter>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersGet(id: string): Promise<Models.CostCenter>;
    costCentersCostCentersGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CostCenter> {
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

        const apiPath = '/v1/cost-centers/cost-centers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - 
     * @param {string} params.accountableContactId - 
     * @param {boolean} params.active - 
     * @param {BudgetType} params.budgetType - 
     * @param {string} params.code - 
     * @param {string} params.currency - 
     * @param {string} params.externalId - The key this cost centre has in the system that OWNS it — the dimension value an ERP books against, which is rarely the `code` a controller types here. Unique per tenant where it is set, so a repeated import upserts on it instead of matching on a name; a centre opened in the Cockpit carries none and never will.
     * @param {object} params.externalRefs - Every OTHER system that knows this cost centre, keyed by system name — a second ERP, the procurement platform a punchout session comes from, the shop this tenant migrated off. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the centre up by `external_id` and read this off the answer.
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {string} params.organizationId - 
     * @param {object} params.sourceData - What the source said about this cost centre, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model — a responsible department, an account range — so an edit here does not silently throw them away.
     * @param {string} params.sourceSyncedAt - When this cost centre was last confirmed against its source. A delta run asks the source for what changed since it, and a controller reads it to see that a feed has gone quiet. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed — so a stale value beside a fresh `updated_at` means somebody is maintaining by hand what the ERP has stopped delivering.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersCostCentersUpdate(params: { id: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, code?: string, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, name?: string, organizationId?: string, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string }): Promise<Models.CostCenter>;
    /**
     *
     * @param {string} id - 
     * @param {string} accountableContactId - 
     * @param {boolean} active - 
     * @param {BudgetType} budgetType - 
     * @param {string} code - 
     * @param {string} currency - 
     * @param {string} externalId - The key this cost centre has in the system that OWNS it — the dimension value an ERP books against, which is rarely the `code` a controller types here. Unique per tenant where it is set, so a repeated import upserts on it instead of matching on a name; a centre opened in the Cockpit carries none and never will.
     * @param {object} externalRefs - Every OTHER system that knows this cost centre, keyed by system name — a second ERP, the procurement platform a punchout session comes from, the shop this tenant migrated off. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the centre up by `external_id` and read this off the answer.
     * @param {object} metadata - 
     * @param {string} name - 
     * @param {string} organizationId - 
     * @param {object} sourceData - What the source said about this cost centre, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`, and there is nowhere else to keep it between two runs. `raw` holds the source fields this app does not model — a responsible department, an account range — so an edit here does not silently throw them away.
     * @param {string} sourceSyncedAt - When this cost centre was last confirmed against its source. A delta run asks the source for what changed since it, and a controller reads it to see that a feed has gone quiet. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed — so a stale value beside a fresh `updated_at` means somebody is maintaining by hand what the ERP has stopped delivering.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersUpdate(id: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, code?: string, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, name?: string, organizationId?: string, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string): Promise<Models.CostCenter>;
    costCentersCostCentersUpdate(
        paramsOrFirst: { id: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, code?: string, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, name?: string, organizationId?: string, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (boolean)?, (BudgetType)?, (string)?, (string)?, (string)?, (object)?, (object)?, (string)?, (string)?, (object)?, (string)?, (string)?]    
    ): Promise<Models.CostCenter> {
        let params: { id: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, code?: string, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, name?: string, organizationId?: string, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, accountableContactId?: string, active?: boolean, budgetType?: BudgetType, code?: string, currency?: string, externalId?: string, externalRefs?: object, metadata?: object, name?: string, organizationId?: string, sourceData?: object, sourceSyncedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                accountableContactId: rest[0] as string,
                active: rest[1] as boolean,
                budgetType: rest[2] as BudgetType,
                code: rest[3] as string,
                currency: rest[4] as string,
                externalId: rest[5] as string,
                externalRefs: rest[6] as object,
                metadata: rest[7] as object,
                name: rest[8] as string,
                organizationId: rest[9] as string,
                sourceData: rest[10] as object,
                sourceSyncedAt: rest[11] as string,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const id = params.id;
        const accountableContactId = params.accountableContactId;
        const active = params.active;
        const budgetType = params.budgetType;
        const code = params.code;
        const currency = params.currency;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const metadata = params.metadata;
        const name = params.name;
        const organizationId = params.organizationId;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof accountableContactId !== 'undefined') {
            apiPayload['accountable_contact_id'] = accountableContactId;
        }
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof budgetType !== 'undefined') {
            apiPayload['budget_type'] = budgetType;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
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
     *
     * @param {string} params.id - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     */
    costCentersCostCentersArchive(params: { id: string, idempotencyKey?: string }): Promise<Models.CostCenter>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenter>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersArchive(id: string, idempotencyKey?: string): Promise<Models.CostCenter>;
    costCentersCostCentersArchive(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.CostCenter> {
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

        const apiPath = '/v1/cost-centers/cost-centers/{id}/archive'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - 
     * @param {number} params.amount - 
     * @param {string} params.actor - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.orderId - 
     * @param {string} params.purchaseRequestId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterConsumeResult>}
     */
    costCentersCostCentersConsume(params: { id: string, amount: number, actor?: string, currency?: string, note?: string, orderId?: string, purchaseRequestId?: string, idempotencyKey?: string }): Promise<Models.CostCenterConsumeResult>;
    /**
     *
     * @param {string} id - 
     * @param {number} amount - 
     * @param {string} actor - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} note - 
     * @param {string} orderId - 
     * @param {string} purchaseRequestId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterConsumeResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersCostCentersConsume(id: string, amount: number, actor?: string, currency?: string, note?: string, orderId?: string, purchaseRequestId?: string, idempotencyKey?: string): Promise<Models.CostCenterConsumeResult>;
    costCentersCostCentersConsume(
        paramsOrFirst: { id: string, amount: number, actor?: string, currency?: string, note?: string, orderId?: string, purchaseRequestId?: string, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.CostCenterConsumeResult> {
        let params: { id: string, amount: number, actor?: string, currency?: string, note?: string, orderId?: string, purchaseRequestId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, amount: number, actor?: string, currency?: string, note?: string, orderId?: string, purchaseRequestId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                amount: rest[0] as number,
                actor: rest[1] as string,
                currency: rest[2] as string,
                note: rest[3] as string,
                orderId: rest[4] as string,
                purchaseRequestId: rest[5] as string,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const id = params.id;
        const amount = params.amount;
        const actor = params.actor;
        const currency = params.currency;
        const note = params.note;
        const orderId = params.orderId;
        const purchaseRequestId = params.purchaseRequestId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof amount === 'undefined') {
            throw new RevenexxException('Missing required parameter: "amount"');
        }

        const apiPath = '/v1/cost-centers/cost-centers/{id}/consume'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     *
     * @param {number} params.amount - 
     * @param {Conditions[]} params.conditions - 
     * @param {string} params.contactId - 
     * @param {string} params.costCenterId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.punchoutAccountCode - Code of the punchout account the request is made in. Omit outside a punchout session: a cost centre restricted with mode 'only' is then out of reach, and one restricted with 'except' is offered. A value that is not a non-empty string is refused with 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EvaluateResult>}
     */
    costCentersEvaluate(params: { amount: number, conditions?: Conditions[], contactId?: string, costCenterId?: string, currency?: string, punchoutAccountCode?: string, idempotencyKey?: string }): Promise<Models.EvaluateResult>;
    /**
     *
     * @param {number} amount - 
     * @param {Conditions[]} conditions - 
     * @param {string} contactId - 
     * @param {string} costCenterId - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} punchoutAccountCode - Code of the punchout account the request is made in. Omit outside a punchout session: a cost centre restricted with mode 'only' is then out of reach, and one restricted with 'except' is offered. A value that is not a non-empty string is refused with 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EvaluateResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersEvaluate(amount: number, conditions?: Conditions[], contactId?: string, costCenterId?: string, currency?: string, punchoutAccountCode?: string, idempotencyKey?: string): Promise<Models.EvaluateResult>;
    costCentersEvaluate(
        paramsOrFirst: { amount: number, conditions?: Conditions[], contactId?: string, costCenterId?: string, currency?: string, punchoutAccountCode?: string, idempotencyKey?: string } | number,
        ...rest: [(Conditions[])?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.EvaluateResult> {
        let params: { amount: number, conditions?: Conditions[], contactId?: string, costCenterId?: string, currency?: string, punchoutAccountCode?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { amount: number, conditions?: Conditions[], contactId?: string, costCenterId?: string, currency?: string, punchoutAccountCode?: string, idempotencyKey?: string };
        } else {
            params = {
                amount: paramsOrFirst as number,
                conditions: rest[0] as Conditions[],
                contactId: rest[1] as string,
                costCenterId: rest[2] as string,
                currency: rest[3] as string,
                punchoutAccountCode: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const amount = params.amount;
        const conditions = params.conditions;
        const contactId = params.contactId;
        const costCenterId = params.costCenterId;
        const currency = params.currency;
        const punchoutAccountCode = params.punchoutAccountCode;
        const idempotencyKey = params.idempotencyKey;

        if (typeof amount === 'undefined') {
            throw new RevenexxException('Missing required parameter: "amount"');
        }

        const apiPath = '/v1/cost-centers/evaluate';
        const apiPayload: Payload = {};
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof conditions !== 'undefined') {
            apiPayload['conditions'] = conditions;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof punchoutAccountCode !== 'undefined') {
            apiPayload['punchout_account_code'] = punchoutAccountCode;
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
     *
     * @param {string} params.key - Idempotency key of this cancellation within the order (e.g. the cancellation id, or cancellation_id:item_id for one item). A repeat under the same key gives nothing back again.
     * @param {string} params.orderId - 
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - Optional: the amount to give back per cost centre, capped at what the order booked there. Omit to give back everything still booked for the order.
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersRelease(params: { key: string, orderId: string, allocations?: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult>;
    /**
     *
     * @param {string} key - Idempotency key of this cancellation within the order (e.g. the cancellation id, or cancellation_id:item_id for one item). A repeat under the same key gives nothing back again.
     * @param {string} orderId - 
     * @param {{ amount: number; cost_center_id: string }[]} allocations - Optional: the amount to give back per cost centre, capped at what the order booked there. Omit to give back everything still booked for the order.
     * @param {string} contactId - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} note - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersRelease(key: string, orderId: string, allocations?: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, note?: string, idempotencyKey?: string): Promise<Models.BudgetMovementResult>;
    costCentersRelease(
        paramsOrFirst: { key: string, orderId: string, allocations?: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, note?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, ({ amount: number; cost_center_id: string }[])?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetMovementResult> {
        let params: { key: string, orderId: string, allocations?: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, orderId: string, allocations?: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, note?: string, idempotencyKey?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                orderId: rest[0] as string,
                allocations: rest[1] as { amount: number; cost_center_id: string }[],
                contactId: rest[2] as string,
                currency: rest[3] as string,
                note: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const key = params.key;
        const orderId = params.orderId;
        const allocations = params.allocations;
        const contactId = params.contactId;
        const currency = params.currency;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof orderId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "orderId"');
        }

        const apiPath = '/v1/cost-centers/release';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof orderId !== 'undefined') {
            apiPayload['order_id'] = orderId;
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
     *
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {boolean} params.dryRun - true runs the pre-flight (currency, no active budget, tracking-only centres) and answers as the real call would — same status, skipped and refusal — while writing nothing and claiming no key. The purchase request / order id may then be omitted.
     * @param {string} params.note - 
     * @param {string} params.purchaseRequestId - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersReserve(params: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, purchaseRequestId?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult>;
    /**
     *
     * @param {{ amount: number; cost_center_id: string }[]} allocations - 
     * @param {string} contactId - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {boolean} dryRun - true runs the pre-flight (currency, no active budget, tracking-only centres) and answers as the real call would — same status, skipped and refusal — while writing nothing and claiming no key. The purchase request / order id may then be omitted.
     * @param {string} note - 
     * @param {string} purchaseRequestId - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersReserve(allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, purchaseRequestId?: string, idempotencyKey?: string): Promise<Models.BudgetMovementResult>;
    costCentersReserve(
        paramsOrFirst: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, purchaseRequestId?: string, idempotencyKey?: string } | { amount: number; cost_center_id: string }[],
        ...rest: [(string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetMovementResult> {
        let params: { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, purchaseRequestId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('allocations' in paramsOrFirst || 'contactId' in paramsOrFirst || 'currency' in paramsOrFirst || 'dryRun' in paramsOrFirst || 'note' in paramsOrFirst || 'purchaseRequestId' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { allocations: { amount: number; cost_center_id: string }[], contactId?: string, currency?: string, dryRun?: boolean, note?: string, purchaseRequestId?: string, idempotencyKey?: string };
        } else {
            params = {
                allocations: paramsOrFirst as { amount: number; cost_center_id: string }[],
                contactId: rest[0] as string,
                currency: rest[1] as string,
                dryRun: rest[2] as boolean,
                note: rest[3] as string,
                purchaseRequestId: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const allocations = params.allocations;
        const contactId = params.contactId;
        const currency = params.currency;
        const dryRun = params.dryRun;
        const note = params.note;
        const purchaseRequestId = params.purchaseRequestId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof allocations === 'undefined') {
            throw new RevenexxException('Missing required parameter: "allocations"');
        }

        const apiPath = '/v1/cost-centers/reserve';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     *
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - 
     * @param {string} params.purchaseRequestId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersReserveAdjust(params: { allocations: { amount: number; cost_center_id: string }[], purchaseRequestId: string, contactId?: string, currency?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult>;
    /**
     *
     * @param {{ amount: number; cost_center_id: string }[]} allocations - 
     * @param {string} purchaseRequestId - 
     * @param {string} contactId - 
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} note - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersReserveAdjust(allocations: { amount: number; cost_center_id: string }[], purchaseRequestId: string, contactId?: string, currency?: string, note?: string, idempotencyKey?: string): Promise<Models.BudgetMovementResult>;
    costCentersReserveAdjust(
        paramsOrFirst: { allocations: { amount: number; cost_center_id: string }[], purchaseRequestId: string, contactId?: string, currency?: string, note?: string, idempotencyKey?: string } | { amount: number; cost_center_id: string }[],
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetMovementResult> {
        let params: { allocations: { amount: number; cost_center_id: string }[], purchaseRequestId: string, contactId?: string, currency?: string, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('allocations' in paramsOrFirst || 'purchaseRequestId' in paramsOrFirst || 'contactId' in paramsOrFirst || 'currency' in paramsOrFirst || 'note' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { allocations: { amount: number; cost_center_id: string }[], purchaseRequestId: string, contactId?: string, currency?: string, note?: string, idempotencyKey?: string };
        } else {
            params = {
                allocations: paramsOrFirst as { amount: number; cost_center_id: string }[],
                purchaseRequestId: rest[0] as string,
                contactId: rest[1] as string,
                currency: rest[2] as string,
                note: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const allocations = params.allocations;
        const purchaseRequestId = params.purchaseRequestId;
        const contactId = params.contactId;
        const currency = params.currency;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof allocations === 'undefined') {
            throw new RevenexxException('Missing required parameter: "allocations"');
        }
        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }

        const apiPath = '/v1/cost-centers/reserve/adjust';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    costCentersRestrictionsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersRestrictionsList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    costCentersRestrictionsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.CostCenterRestriction[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/cost-centers/restrictions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * @param {string} params.costCenterId - 
     * @param {object} params.parameters - 
     * @param {CostCentersRestrictionsCreateType} params.type - 
     * @param {boolean} params.active - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     */
    costCentersRestrictionsCreate(params: { costCenterId: string, parameters: object, type: CostCentersRestrictionsCreateType, active?: boolean, idempotencyKey?: string }): Promise<Models.CostCenterRestriction>;
    /**
     *
     * @param {string} costCenterId - 
     * @param {object} parameters - 
     * @param {CostCentersRestrictionsCreateType} type - 
     * @param {boolean} active - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersRestrictionsCreate(costCenterId: string, parameters: object, type: CostCentersRestrictionsCreateType, active?: boolean, idempotencyKey?: string): Promise<Models.CostCenterRestriction>;
    costCentersRestrictionsCreate(
        paramsOrFirst: { costCenterId: string, parameters: object, type: CostCentersRestrictionsCreateType, active?: boolean, idempotencyKey?: string } | string,
        ...rest: [(object)?, (CostCentersRestrictionsCreateType)?, (boolean)?, (string)?]    
    ): Promise<Models.CostCenterRestriction> {
        let params: { costCenterId: string, parameters: object, type: CostCentersRestrictionsCreateType, active?: boolean, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { costCenterId: string, parameters: object, type: CostCentersRestrictionsCreateType, active?: boolean, idempotencyKey?: string };
        } else {
            params = {
                costCenterId: paramsOrFirst as string,
                parameters: rest[0] as object,
                type: rest[1] as CostCentersRestrictionsCreateType,
                active: rest[2] as boolean,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const costCenterId = params.costCenterId;
        const parameters = params.parameters;
        const type = params.type;
        const active = params.active;
        const idempotencyKey = params.idempotencyKey;

        if (typeof costCenterId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "costCenterId"');
        }
        if (typeof parameters === 'undefined') {
            throw new RevenexxException('Missing required parameter: "parameters"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/cost-centers/restrictions';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof parameters !== 'undefined') {
            apiPayload['parameters'] = parameters;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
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
     *
     * @param {string} params.id - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    costCentersRestrictionsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersRestrictionsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    costCentersRestrictionsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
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

        const apiPath = '/v1/cost-centers/restrictions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     *
     * @param {string} params.id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     */
    costCentersRestrictionsGet(params: { id: string }): Promise<Models.CostCenterRestriction>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersRestrictionsGet(id: string): Promise<Models.CostCenterRestriction>;
    costCentersRestrictionsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.CostCenterRestriction> {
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

        const apiPath = '/v1/cost-centers/restrictions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - 
     * @param {boolean} params.active - 
     * @param {string} params.costCenterId - 
     * @param {object} params.parameters - 
     * @param {CostCentersRestrictionsCreateType} params.type - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     */
    costCentersRestrictionsUpdate(params: { id: string, active?: boolean, costCenterId?: string, parameters?: object, type?: CostCentersRestrictionsCreateType, idempotencyKey?: string }): Promise<Models.CostCenterRestriction>;
    /**
     *
     * @param {string} id - 
     * @param {boolean} active - 
     * @param {string} costCenterId - 
     * @param {object} parameters - 
     * @param {CostCentersRestrictionsCreateType} type - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCenterRestriction>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersRestrictionsUpdate(id: string, active?: boolean, costCenterId?: string, parameters?: object, type?: CostCentersRestrictionsCreateType, idempotencyKey?: string): Promise<Models.CostCenterRestriction>;
    costCentersRestrictionsUpdate(
        paramsOrFirst: { id: string, active?: boolean, costCenterId?: string, parameters?: object, type?: CostCentersRestrictionsCreateType, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (object)?, (CostCentersRestrictionsCreateType)?, (string)?]    
    ): Promise<Models.CostCenterRestriction> {
        let params: { id: string, active?: boolean, costCenterId?: string, parameters?: object, type?: CostCentersRestrictionsCreateType, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, costCenterId?: string, parameters?: object, type?: CostCentersRestrictionsCreateType, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                costCenterId: rest[1] as string,
                parameters: rest[2] as object,
                type: rest[3] as CostCentersRestrictionsCreateType,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const costCenterId = params.costCenterId;
        const parameters = params.parameters;
        const type = params.type;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/cost-centers/restrictions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof parameters !== 'undefined') {
            apiPayload['parameters'] = parameters;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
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
     *
     * @param {({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[]} params.lines - 
     * @param {string} params.organizationId - 
     * @param {string} params.contactId - 
     * @param {string} params.punchoutAccountCode - Code of the punchout account the request is made in. Omit outside a punchout session: a cost centre restricted with mode 'only' is then out of reach, and one restricted with 'except' is offered. A value that is not a non-empty string is refused with 400.
     * @param {string[]} params.roles - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.UsableResult>}
     */
    costCentersUsable(params: { lines: ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[], organizationId: string, contactId?: string, punchoutAccountCode?: string, roles?: string[], idempotencyKey?: string }): Promise<Models.UsableResult>;
    /**
     *
     * @param {({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[]} lines - 
     * @param {string} organizationId - 
     * @param {string} contactId - 
     * @param {string} punchoutAccountCode - Code of the punchout account the request is made in. Omit outside a punchout session: a cost centre restricted with mode 'only' is then out of reach, and one restricted with 'except' is offered. A value that is not a non-empty string is refused with 400.
     * @param {string[]} roles - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.UsableResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersUsable(lines: ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[], organizationId: string, contactId?: string, punchoutAccountCode?: string, roles?: string[], idempotencyKey?: string): Promise<Models.UsableResult>;
    costCentersUsable(
        paramsOrFirst: { lines: ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[], organizationId: string, contactId?: string, punchoutAccountCode?: string, roles?: string[], idempotencyKey?: string } | ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[],
        ...rest: [(string)?, (string)?, (string)?, (string[])?, (string)?]    
    ): Promise<Models.UsableResult> {
        let params: { lines: ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[], organizationId: string, contactId?: string, punchoutAccountCode?: string, roles?: string[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('lines' in paramsOrFirst || 'organizationId' in paramsOrFirst || 'contactId' in paramsOrFirst || 'punchoutAccountCode' in paramsOrFirst || 'roles' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { lines: ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[], organizationId: string, contactId?: string, punchoutAccountCode?: string, roles?: string[], idempotencyKey?: string };
        } else {
            params = {
                lines: paramsOrFirst as ({ catalog_id?: string | null; category_id?: string | null; price?: number | null; product_id?: string | null; ref?: string | null })[],
                organizationId: rest[0] as string,
                contactId: rest[1] as string,
                punchoutAccountCode: rest[2] as string,
                roles: rest[3] as string[],
                idempotencyKey: rest[4] as string            
            };
        }
        
        const lines = params.lines;
        const organizationId = params.organizationId;
        const contactId = params.contactId;
        const punchoutAccountCode = params.punchoutAccountCode;
        const roles = params.roles;
        const idempotencyKey = params.idempotencyKey;

        if (typeof lines === 'undefined') {
            throw new RevenexxException('Missing required parameter: "lines"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/cost-centers/usable';
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof lines !== 'undefined') {
            apiPayload['lines'] = Client.toWireKeys(lines, {"catalogId":{"wire":"catalog_id","children":null},"categoryId":{"wire":"category_id","children":null},"productId":{"wire":"product_id","children":null}});
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof punchoutAccountCode !== 'undefined') {
            apiPayload['punchout_account_code'] = punchoutAccountCode;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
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
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCentersVocabularyIndex>}
     */
    costCentersVocabularies(): Promise<Models.CostCentersVocabularyIndex> {

        const apiPath = '/v1/cost-centers/vocabularies';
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
     * @param {CostCentersVocabularyName} params.name - Which vocabulary to read. The enum is exhaustive; anything else is a 404.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCentersVocabulary>}
     */
    costCentersVocabulary(params: { name: CostCentersVocabularyName }): Promise<Models.CostCentersVocabulary>;
    /**
     *
     * @param {CostCentersVocabularyName} name - Which vocabulary to read. The enum is exhaustive; anything else is a 404.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CostCentersVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersVocabulary(name: CostCentersVocabularyName): Promise<Models.CostCentersVocabulary>;
    costCentersVocabulary(
        paramsOrFirst: { name: CostCentersVocabularyName } | CostCentersVocabularyName    
    ): Promise<Models.CostCentersVocabulary> {
        let params: { name: CostCentersVocabularyName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: CostCentersVocabularyName };
        } else {
            params = {
                name: paramsOrFirst as CostCentersVocabularyName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/cost-centers/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
     * @param {string} params.purchaseRequestId - 
     * @param {{ amount: number; cost_center_id: string }[]} params.allocations - Optional: the request's allocations (the reserve's shape; an empty array is the same as none, and only cost_center_id is read), used only to classify its cost centres by budget type. A request holding no reservation whose every centre is tracking-only is then settled with nothing written; one naming a monetary centre, or naming none, is refused with 409 as before. Amounts are read from the ledger, never from here.
     * @param {string} params.currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} params.note - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     */
    costCentersWithdraw(params: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, idempotencyKey?: string }): Promise<Models.BudgetMovementResult>;
    /**
     *
     * @param {string} purchaseRequestId - 
     * @param {{ amount: number; cost_center_id: string }[]} allocations - Optional: the request's allocations (the reserve's shape; an empty array is the same as none, and only cost_center_id is read), used only to classify its cost centres by budget type. A request holding no reservation whose every centre is tracking-only is then settled with nothing written; one naming a monetary centre, or naming none, is refused with 409 as before. Amounts are read from the ledger, never from here.
     * @param {string} currency - ISO 4217 code the amount is stated in. Omit to be read in the cost centre's (or the personal limit's) own currency; a code that differs from it is refused with 409 currency_mismatch.
     * @param {string} note - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetMovementResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    costCentersWithdraw(purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, idempotencyKey?: string): Promise<Models.BudgetMovementResult>;
    costCentersWithdraw(
        paramsOrFirst: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, idempotencyKey?: string } | string,
        ...rest: [({ amount: number; cost_center_id: string }[])?, (string)?, (string)?, (string)?]    
    ): Promise<Models.BudgetMovementResult> {
        let params: { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { purchaseRequestId: string, allocations?: { amount: number; cost_center_id: string }[], currency?: string, note?: string, idempotencyKey?: string };
        } else {
            params = {
                purchaseRequestId: paramsOrFirst as string,
                allocations: rest[0] as { amount: number; cost_center_id: string }[],
                currency: rest[1] as string,
                note: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const purchaseRequestId = params.purchaseRequestId;
        const allocations = params.allocations;
        const currency = params.currency;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }

        const apiPath = '/v1/cost-centers/withdraw';
        const apiPayload: Payload = {};
        if (typeof allocations !== 'undefined') {
            apiPayload['allocations'] = Client.toWireKeys(allocations, {"costCenterId":{"wire":"cost_center_id","children":null}});
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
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
}
