import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Condition } from '../enums/condition';
import { Effect } from '../enums/effect';
import { ApproverType } from '../enums/approver-type';
import { ProcurementPurchaseRequestItemsCreateType } from '../enums/procurement-purchase-request-items-create-type';
import { Unmatched } from '../enums/unmatched';
import { BudgetBasis } from '../enums/budget-basis';
import { ProcurementVocabulariesGetName } from '../enums/procurement-vocabularies-get-name';

export class Procurement {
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
     * @returns {Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementApprovalRulesList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementApprovalRulesList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementApprovalRulesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.ApprovalRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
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


        const apiPath = '/v1/procurement/approval-rules';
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
     * @param {Condition} params.condition - 
     * @param {Effect} params.effect - 
     * @param {string} params.name - 
     * @param {boolean} params.active - 
     * @param {string} params.approverContactId - 
     * @param {string} params.approverRole - 
     * @param {ApproverType} params.approverType - 
     * @param {object} params.conditionParameters - 
     * @param {string} params.costCenterId - 
     * @param {object} params.effectParameters - 
     * @param {object} params.metadata - 
     * @param {number} params.sequence - 
     * @param {boolean} params.showCondition - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     */
    procurementApprovalRulesCreate(params: { condition: Condition, effect: Effect, name: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, conditionParameters?: object, costCenterId?: string, effectParameters?: object, metadata?: object, sequence?: number, showCondition?: boolean, idempotencyKey?: string }): Promise<Models.ApprovalRule>;
    /**
     *
     * @param {Condition} condition - 
     * @param {Effect} effect - 
     * @param {string} name - 
     * @param {boolean} active - 
     * @param {string} approverContactId - 
     * @param {string} approverRole - 
     * @param {ApproverType} approverType - 
     * @param {object} conditionParameters - 
     * @param {string} costCenterId - 
     * @param {object} effectParameters - 
     * @param {object} metadata - 
     * @param {number} sequence - 
     * @param {boolean} showCondition - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementApprovalRulesCreate(condition: Condition, effect: Effect, name: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, conditionParameters?: object, costCenterId?: string, effectParameters?: object, metadata?: object, sequence?: number, showCondition?: boolean, idempotencyKey?: string): Promise<Models.ApprovalRule>;
    procurementApprovalRulesCreate(
        paramsOrFirst: { condition: Condition, effect: Effect, name: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, conditionParameters?: object, costCenterId?: string, effectParameters?: object, metadata?: object, sequence?: number, showCondition?: boolean, idempotencyKey?: string } | Condition,
        ...rest: [(Effect)?, (string)?, (boolean)?, (string)?, (string)?, (ApproverType)?, (object)?, (string)?, (object)?, (object)?, (number)?, (boolean)?, (string)?]    
    ): Promise<Models.ApprovalRule> {
        let params: { condition: Condition, effect: Effect, name: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, conditionParameters?: object, costCenterId?: string, effectParameters?: object, metadata?: object, sequence?: number, showCondition?: boolean, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('condition' in paramsOrFirst || 'effect' in paramsOrFirst || 'name' in paramsOrFirst || 'active' in paramsOrFirst || 'approverContactId' in paramsOrFirst || 'approverRole' in paramsOrFirst || 'approverType' in paramsOrFirst || 'conditionParameters' in paramsOrFirst || 'costCenterId' in paramsOrFirst || 'effectParameters' in paramsOrFirst || 'metadata' in paramsOrFirst || 'sequence' in paramsOrFirst || 'showCondition' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { condition: Condition, effect: Effect, name: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, conditionParameters?: object, costCenterId?: string, effectParameters?: object, metadata?: object, sequence?: number, showCondition?: boolean, idempotencyKey?: string };
        } else {
            params = {
                condition: paramsOrFirst as Condition,
                effect: rest[0] as Effect,
                name: rest[1] as string,
                active: rest[2] as boolean,
                approverContactId: rest[3] as string,
                approverRole: rest[4] as string,
                approverType: rest[5] as ApproverType,
                conditionParameters: rest[6] as object,
                costCenterId: rest[7] as string,
                effectParameters: rest[8] as object,
                metadata: rest[9] as object,
                sequence: rest[10] as number,
                showCondition: rest[11] as boolean,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const condition = params.condition;
        const effect = params.effect;
        const name = params.name;
        const active = params.active;
        const approverContactId = params.approverContactId;
        const approverRole = params.approverRole;
        const approverType = params.approverType;
        const conditionParameters = params.conditionParameters;
        const costCenterId = params.costCenterId;
        const effectParameters = params.effectParameters;
        const metadata = params.metadata;
        const sequence = params.sequence;
        const showCondition = params.showCondition;
        const idempotencyKey = params.idempotencyKey;

        if (typeof condition === 'undefined') {
            throw new RevenexxException('Missing required parameter: "condition"');
        }
        if (typeof effect === 'undefined') {
            throw new RevenexxException('Missing required parameter: "effect"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/procurement/approval-rules';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof approverContactId !== 'undefined') {
            apiPayload['approver_contact_id'] = approverContactId;
        }
        if (typeof approverRole !== 'undefined') {
            apiPayload['approver_role'] = approverRole;
        }
        if (typeof approverType !== 'undefined') {
            apiPayload['approver_type'] = approverType;
        }
        if (typeof condition !== 'undefined') {
            apiPayload['condition'] = condition;
        }
        if (typeof conditionParameters !== 'undefined') {
            apiPayload['condition_parameters'] = conditionParameters;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof effect !== 'undefined') {
            apiPayload['effect'] = effect;
        }
        if (typeof effectParameters !== 'undefined') {
            apiPayload['effect_parameters'] = effectParameters;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof showCondition !== 'undefined') {
            apiPayload['show_condition'] = showCondition;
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
    procurementApprovalRulesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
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
    procurementApprovalRulesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    procurementApprovalRulesDelete(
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

        const apiPath = '/v1/procurement/approval-rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @returns {Promise<Models.ApprovalRule>}
     */
    procurementApprovalRulesGet(params: { id: string }): Promise<Models.ApprovalRule>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementApprovalRulesGet(id: string): Promise<Models.ApprovalRule>;
    procurementApprovalRulesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ApprovalRule> {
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

        const apiPath = '/v1/procurement/approval-rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.approverContactId - 
     * @param {string} params.approverRole - 
     * @param {ApproverType} params.approverType - 
     * @param {Condition} params.condition - 
     * @param {object} params.conditionParameters - 
     * @param {string} params.costCenterId - 
     * @param {Effect} params.effect - 
     * @param {object} params.effectParameters - 
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {number} params.sequence - 
     * @param {boolean} params.showCondition - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     */
    procurementApprovalRulesUpdate(params: { id: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, condition?: Condition, conditionParameters?: object, costCenterId?: string, effect?: Effect, effectParameters?: object, metadata?: object, name?: string, sequence?: number, showCondition?: boolean, idempotencyKey?: string }): Promise<Models.ApprovalRule>;
    /**
     *
     * @param {string} id - 
     * @param {boolean} active - 
     * @param {string} approverContactId - 
     * @param {string} approverRole - 
     * @param {ApproverType} approverType - 
     * @param {Condition} condition - 
     * @param {object} conditionParameters - 
     * @param {string} costCenterId - 
     * @param {Effect} effect - 
     * @param {object} effectParameters - 
     * @param {object} metadata - 
     * @param {string} name - 
     * @param {number} sequence - 
     * @param {boolean} showCondition - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ApprovalRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementApprovalRulesUpdate(id: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, condition?: Condition, conditionParameters?: object, costCenterId?: string, effect?: Effect, effectParameters?: object, metadata?: object, name?: string, sequence?: number, showCondition?: boolean, idempotencyKey?: string): Promise<Models.ApprovalRule>;
    procurementApprovalRulesUpdate(
        paramsOrFirst: { id: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, condition?: Condition, conditionParameters?: object, costCenterId?: string, effect?: Effect, effectParameters?: object, metadata?: object, name?: string, sequence?: number, showCondition?: boolean, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (string)?, (ApproverType)?, (Condition)?, (object)?, (string)?, (Effect)?, (object)?, (object)?, (string)?, (number)?, (boolean)?, (string)?]    
    ): Promise<Models.ApprovalRule> {
        let params: { id: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, condition?: Condition, conditionParameters?: object, costCenterId?: string, effect?: Effect, effectParameters?: object, metadata?: object, name?: string, sequence?: number, showCondition?: boolean, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, approverContactId?: string, approverRole?: string, approverType?: ApproverType, condition?: Condition, conditionParameters?: object, costCenterId?: string, effect?: Effect, effectParameters?: object, metadata?: object, name?: string, sequence?: number, showCondition?: boolean, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                approverContactId: rest[1] as string,
                approverRole: rest[2] as string,
                approverType: rest[3] as ApproverType,
                condition: rest[4] as Condition,
                conditionParameters: rest[5] as object,
                costCenterId: rest[6] as string,
                effect: rest[7] as Effect,
                effectParameters: rest[8] as object,
                metadata: rest[9] as object,
                name: rest[10] as string,
                sequence: rest[11] as number,
                showCondition: rest[12] as boolean,
                idempotencyKey: rest[13] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const approverContactId = params.approverContactId;
        const approverRole = params.approverRole;
        const approverType = params.approverType;
        const condition = params.condition;
        const conditionParameters = params.conditionParameters;
        const costCenterId = params.costCenterId;
        const effect = params.effect;
        const effectParameters = params.effectParameters;
        const metadata = params.metadata;
        const name = params.name;
        const sequence = params.sequence;
        const showCondition = params.showCondition;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/approval-rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof approverContactId !== 'undefined') {
            apiPayload['approver_contact_id'] = approverContactId;
        }
        if (typeof approverRole !== 'undefined') {
            apiPayload['approver_role'] = approverRole;
        }
        if (typeof approverType !== 'undefined') {
            apiPayload['approver_type'] = approverType;
        }
        if (typeof condition !== 'undefined') {
            apiPayload['condition'] = condition;
        }
        if (typeof conditionParameters !== 'undefined') {
            apiPayload['condition_parameters'] = conditionParameters;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof effect !== 'undefined') {
            apiPayload['effect'] = effect;
        }
        if (typeof effectParameters !== 'undefined') {
            apiPayload['effect_parameters'] = effectParameters;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof sequence !== 'undefined') {
            apiPayload['sequence'] = sequence;
        }
        if (typeof showCondition !== 'undefined') {
            apiPayload['show_condition'] = showCondition;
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
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementBudgetReleasesList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementBudgetReleasesList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementBudgetReleasesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.BudgetRelease[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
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


        const apiPath = '/v1/procurement/budget-releases';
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
     * @returns {Promise<Models.BudgetRelease>}
     */
    procurementBudgetReleasesGet(params: { id: string }): Promise<Models.BudgetRelease>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetRelease>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementBudgetReleasesGet(id: string): Promise<Models.BudgetRelease>;
    procurementBudgetReleasesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.BudgetRelease> {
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

        const apiPath = '/v1/procurement/budget-releases/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetReleaseResult>}
     */
    procurementBudgetReleasesRetry(params: { id: string, idempotencyKey?: string }): Promise<Models.BudgetReleaseResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetReleaseResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementBudgetReleasesRetry(id: string, idempotencyKey?: string): Promise<Models.BudgetReleaseResult>;
    procurementBudgetReleasesRetry(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.BudgetReleaseResult> {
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

        const apiPath = '/v1/procurement/budget-releases/{id}/retry'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.note - Required free-text reason, kept on the record.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetReleaseResult>}
     */
    procurementBudgetReleasesSettle(params: { id: string, note: string, idempotencyKey?: string }): Promise<Models.BudgetReleaseResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} note - Required free-text reason, kept on the record.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BudgetReleaseResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementBudgetReleasesSettle(id: string, note: string, idempotencyKey?: string): Promise<Models.BudgetReleaseResult>;
    procurementBudgetReleasesSettle(
        paramsOrFirst: { id: string, note: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.BudgetReleaseResult> {
        let params: { id: string, note: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, note: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                note: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof note === 'undefined') {
            throw new RevenexxException('Missing required parameter: "note"');
        }

        const apiPath = '/v1/procurement/budget-releases/{id}/settle'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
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
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementDirectOrdersList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementDirectOrdersList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementDirectOrdersList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.DirectOrder[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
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


        const apiPath = '/v1/procurement/direct-orders';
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
     * @returns {Promise<Models.DirectOrder>}
     */
    procurementDirectOrdersGet(params: { id: string }): Promise<Models.DirectOrder>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrder>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementDirectOrdersGet(id: string): Promise<Models.DirectOrder>;
    procurementDirectOrdersGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.DirectOrder> {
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

        const apiPath = '/v1/procurement/direct-orders/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrderResult>}
     */
    procurementDirectOrdersCommit(params: { id: string, idempotencyKey?: string }): Promise<Models.DirectOrderResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrderResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementDirectOrdersCommit(id: string, idempotencyKey?: string): Promise<Models.DirectOrderResult>;
    procurementDirectOrdersCommit(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.DirectOrderResult> {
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

        const apiPath = '/v1/procurement/direct-orders/{id}/commit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.note - Required free-text reason, kept on the record.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrderResult>}
     */
    procurementDirectOrdersSettle(params: { id: string, note: string, idempotencyKey?: string }): Promise<Models.DirectOrderResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} note - Required free-text reason, kept on the record.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DirectOrderResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementDirectOrdersSettle(id: string, note: string, idempotencyKey?: string): Promise<Models.DirectOrderResult>;
    procurementDirectOrdersSettle(
        paramsOrFirst: { id: string, note: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.DirectOrderResult> {
        let params: { id: string, note: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, note: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                note: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof note === 'undefined') {
            throw new RevenexxException('Missing required parameter: "note"');
        }

        const apiPath = '/v1/procurement/direct-orders/{id}/settle'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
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
     * The lines of purchase requests still going somewhere — waiting, or approved and not yet ordered — that name one product. Asked before a product is deleted for good (RAD-247): a request that names it would become an order line pointing at nothing. `status` widens or narrows which request states count. Each line carries its request's `request_number` and `request_status`; lines are ordered by request number, then position. Not narrowed for a storefront contact, like every read address here.
     *
     * @param {string} params.productId - The product whose open request lines to list. Required; 400 without it or when it is not a uuid.
     * @param {string} params.status - Purchase-request states separated by commas (default `pending,approved`); one of pending, approved, ordered, declined, cancelled each, 400 otherwise.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpenRequestItemList>}
     */
    procurementPurchaseRequestItemsOpen(params: { productId: string, status?: string, limit?: number, offset?: number }): Promise<Models.OpenRequestItemList>;
    /**
     * The lines of purchase requests still going somewhere — waiting, or approved and not yet ordered — that name one product. Asked before a product is deleted for good (RAD-247): a request that names it would become an order line pointing at nothing. `status` widens or narrows which request states count. Each line carries its request's `request_number` and `request_status`; lines are ordered by request number, then position. Not narrowed for a storefront contact, like every read address here.
     *
     * @param {string} productId - The product whose open request lines to list. Required; 400 without it or when it is not a uuid.
     * @param {string} status - Purchase-request states separated by commas (default `pending,approved`); one of pending, approved, ordered, declined, cancelled each, 400 otherwise.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @throws {RevenexxException}
     * @returns {Promise<Models.OpenRequestItemList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestItemsOpen(productId: string, status?: string, limit?: number, offset?: number): Promise<Models.OpenRequestItemList>;
    procurementPurchaseRequestItemsOpen(
        paramsOrFirst: { productId: string, status?: string, limit?: number, offset?: number } | string,
        ...rest: [(string)?, (number)?, (number)?]    
    ): Promise<Models.OpenRequestItemList> {
        let params: { productId: string, status?: string, limit?: number, offset?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { productId: string, status?: string, limit?: number, offset?: number };
        } else {
            params = {
                productId: paramsOrFirst as string,
                status: rest[0] as string,
                limit: rest[1] as number,
                offset: rest[2] as number            
            };
        }
        
        const productId = params.productId;
        const status = params.status;
        const limit = params.limit;
        const offset = params.offset;

        if (typeof productId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "productId"');
        }

        const apiPath = '/v1/procurement/open-request-items';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "product_id", productId);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);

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
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPendingApprovalsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPendingApprovalsList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementPendingApprovalsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.PendingApproval[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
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


        const apiPath = '/v1/procurement/pending-approvals';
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
     * @returns {Promise<Models.PendingApproval>}
     */
    procurementPendingApprovalsGet(params: { id: string }): Promise<Models.PendingApproval>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.PendingApproval>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPendingApprovalsGet(id: string): Promise<Models.PendingApproval>;
    procurementPendingApprovalsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PendingApproval> {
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

        const apiPath = '/v1/procurement/pending-approvals/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPendingApprovalsApprove(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPendingApprovalsApprove(id: string, reason?: string, idempotencyKey?: string): Promise<Models.ResolutionResult>;
    procurementPendingApprovalsApprove(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.ResolutionResult> {
        let params: { id: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/pending-approvals/{id}/approve'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPendingApprovalsDecline(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPendingApprovalsDecline(id: string, reason?: string, idempotencyKey?: string): Promise<Models.ResolutionResult>;
    procurementPendingApprovalsDecline(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.ResolutionResult> {
        let params: { id: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/pending-approvals/{id}/decline'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * @returns {Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPurchaseRequestEventsList(params?: { limit?: number, offset?: number, order?: string }): Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestEventsList(limit?: number, offset?: number, order?: string): Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementPurchaseRequestEventsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string } | number,
        ...rest: [(number)?, (string)?]    
    ): Promise<{ items?: Models.PurchaseRequestEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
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


        const apiPath = '/v1/procurement/purchase-request-events';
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
     * @returns {Promise<Models.PurchaseRequestEvent>}
     */
    procurementPurchaseRequestEventsGet(params: { id: string }): Promise<Models.PurchaseRequestEvent>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestEvent>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestEventsGet(id: string): Promise<Models.PurchaseRequestEvent>;
    procurementPurchaseRequestEventsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PurchaseRequestEvent> {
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

        const apiPath = '/v1/procurement/purchase-request-events/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.externalId - Exact-match filter on the key the system that owns or mirrors the purchase request line knows it by — how an import finds the row it wrote last run instead of opening a second one. Unique per tenant, so this answers at most one purchase request line; one nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPurchaseRequestItemsList(params?: { limit?: number, offset?: number, order?: string, externalId?: string }): Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} externalId - Exact-match filter on the key the system that owns or mirrors the purchase request line knows it by — how an import finds the row it wrote last run instead of opening a second one. Unique per tenant, so this answers at most one purchase request line; one nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestItemsList(limit?: number, offset?: number, order?: string, externalId?: string): Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementPurchaseRequestItemsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, externalId?: string } | number,
        ...rest: [(number)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.PurchaseRequestItem[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, externalId?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, externalId?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                externalId: rest[2] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const externalId = params.externalId;


        const apiPath = '/v1/procurement/purchase-request-items';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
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
     * @param {string} params.name - 
     * @param {string} params.purchaseRequestId - 
     * @param {number} params.quantity - 
     * @param {object} params.configuration - 
     * @param {string} params.costCenter - 
     * @param {string} params.externalId - The key this purchase request line has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request line with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request line, not the spend.
     * @param {object} params.externalRefs - Every OTHER system that knows this purchase request line, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} params.lineTotal - 
     * @param {object} params.metadata - 
     * @param {number} params.position - 
     * @param {string} params.positionText - 
     * @param {object} params.product - 
     * @param {string} params.productId - 
     * @param {string} params.sku - 
     * @param {object} params.sourceData - What the source said about this purchase request line, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} params.sourceSyncedAt - When this purchase request line was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} params.taxAmount - 
     * @param {number} params.taxRate - 
     * @param {ProcurementPurchaseRequestItemsCreateType} params.type - 
     * @param {string} params.unit - 
     * @param {number} params.unitPrice - 
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     */
    procurementPurchaseRequestItemsCreate(params: { name: string, purchaseRequestId: string, quantity: number, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, position?: number, positionText?: string, product?: object, productId?: string, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string }): Promise<Models.PurchaseRequestItem>;
    /**
     *
     * @param {string} name - 
     * @param {string} purchaseRequestId - 
     * @param {number} quantity - 
     * @param {object} configuration - 
     * @param {string} costCenter - 
     * @param {string} externalId - The key this purchase request line has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request line with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request line, not the spend.
     * @param {object} externalRefs - Every OTHER system that knows this purchase request line, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} lineTotal - 
     * @param {object} metadata - 
     * @param {number} position - 
     * @param {string} positionText - 
     * @param {object} product - 
     * @param {string} productId - 
     * @param {string} sku - 
     * @param {object} sourceData - What the source said about this purchase request line, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} sourceSyncedAt - When this purchase request line was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} taxAmount - 
     * @param {number} taxRate - 
     * @param {ProcurementPurchaseRequestItemsCreateType} type - 
     * @param {string} unit - 
     * @param {number} unitPrice - 
     * @param {object} userData - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestItemsCreate(name: string, purchaseRequestId: string, quantity: number, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, position?: number, positionText?: string, product?: object, productId?: string, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string): Promise<Models.PurchaseRequestItem>;
    procurementPurchaseRequestItemsCreate(
        paramsOrFirst: { name: string, purchaseRequestId: string, quantity: number, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, position?: number, positionText?: string, product?: object, productId?: string, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (object)?, (string)?, (string)?, (object)?, (number)?, (object)?, (number)?, (string)?, (object)?, (string)?, (string)?, (object)?, (string)?, (number)?, (number)?, (ProcurementPurchaseRequestItemsCreateType)?, (string)?, (number)?, (object)?, (string)?]    
    ): Promise<Models.PurchaseRequestItem> {
        let params: { name: string, purchaseRequestId: string, quantity: number, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, position?: number, positionText?: string, product?: object, productId?: string, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, purchaseRequestId: string, quantity: number, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, position?: number, positionText?: string, product?: object, productId?: string, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                purchaseRequestId: rest[0] as string,
                quantity: rest[1] as number,
                configuration: rest[2] as object,
                costCenter: rest[3] as string,
                externalId: rest[4] as string,
                externalRefs: rest[5] as object,
                lineTotal: rest[6] as number,
                metadata: rest[7] as object,
                position: rest[8] as number,
                positionText: rest[9] as string,
                product: rest[10] as object,
                productId: rest[11] as string,
                sku: rest[12] as string,
                sourceData: rest[13] as object,
                sourceSyncedAt: rest[14] as string,
                taxAmount: rest[15] as number,
                taxRate: rest[16] as number,
                type: rest[17] as ProcurementPurchaseRequestItemsCreateType,
                unit: rest[18] as string,
                unitPrice: rest[19] as number,
                userData: rest[20] as object,
                idempotencyKey: rest[21] as string            
            };
        }
        
        const name = params.name;
        const purchaseRequestId = params.purchaseRequestId;
        const quantity = params.quantity;
        const configuration = params.configuration;
        const costCenter = params.costCenter;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const lineTotal = params.lineTotal;
        const metadata = params.metadata;
        const position = params.position;
        const positionText = params.positionText;
        const product = params.product;
        const productId = params.productId;
        const sku = params.sku;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const taxAmount = params.taxAmount;
        const taxRate = params.taxRate;
        const type = params.type;
        const unit = params.unit;
        const unitPrice = params.unitPrice;
        const userData = params.userData;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }
        if (typeof purchaseRequestId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "purchaseRequestId"');
        }
        if (typeof quantity === 'undefined') {
            throw new RevenexxException('Missing required parameter: "quantity"');
        }

        const apiPath = '/v1/procurement/purchase-request-items';
        const apiPayload: Payload = {};
        if (typeof configuration !== 'undefined') {
            apiPayload['configuration'] = configuration;
        }
        if (typeof costCenter !== 'undefined') {
            apiPayload['cost_center'] = costCenter;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof lineTotal !== 'undefined') {
            apiPayload['line_total'] = lineTotal;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof positionText !== 'undefined') {
            apiPayload['position_text'] = positionText;
        }
        if (typeof product !== 'undefined') {
            apiPayload['product'] = product;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof taxAmount !== 'undefined') {
            apiPayload['tax_amount'] = taxAmount;
        }
        if (typeof taxRate !== 'undefined') {
            apiPayload['tax_rate'] = taxRate;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
    procurementPurchaseRequestItemsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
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
    procurementPurchaseRequestItemsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    procurementPurchaseRequestItemsDelete(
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

        const apiPath = '/v1/procurement/purchase-request-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @returns {Promise<Models.PurchaseRequestItem>}
     */
    procurementPurchaseRequestItemsGet(params: { id: string }): Promise<Models.PurchaseRequestItem>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestItemsGet(id: string): Promise<Models.PurchaseRequestItem>;
    procurementPurchaseRequestItemsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PurchaseRequestItem> {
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

        const apiPath = '/v1/procurement/purchase-request-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {object} params.configuration - 
     * @param {string} params.costCenter - 
     * @param {string} params.externalId - The key this purchase request line has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request line with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request line, not the spend.
     * @param {object} params.externalRefs - Every OTHER system that knows this purchase request line, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} params.lineTotal - 
     * @param {object} params.metadata - 
     * @param {string} params.name - 
     * @param {number} params.position - 
     * @param {string} params.positionText - 
     * @param {object} params.product - 
     * @param {string} params.productId - 
     * @param {string} params.purchaseRequestId - 
     * @param {number} params.quantity - 
     * @param {string} params.sku - 
     * @param {object} params.sourceData - What the source said about this purchase request line, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} params.sourceSyncedAt - When this purchase request line was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} params.taxAmount - 
     * @param {number} params.taxRate - 
     * @param {ProcurementPurchaseRequestItemsCreateType} params.type - 
     * @param {string} params.unit - 
     * @param {number} params.unitPrice - 
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     */
    procurementPurchaseRequestItemsUpdate(params: { id: string, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, name?: string, position?: number, positionText?: string, product?: object, productId?: string, purchaseRequestId?: string, quantity?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string }): Promise<Models.PurchaseRequestItem>;
    /**
     *
     * @param {string} id - 
     * @param {object} configuration - 
     * @param {string} costCenter - 
     * @param {string} externalId - The key this purchase request line has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request line with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request line, not the spend.
     * @param {object} externalRefs - Every OTHER system that knows this purchase request line, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} lineTotal - 
     * @param {object} metadata - 
     * @param {string} name - 
     * @param {number} position - 
     * @param {string} positionText - 
     * @param {object} product - 
     * @param {string} productId - 
     * @param {string} purchaseRequestId - 
     * @param {number} quantity - 
     * @param {string} sku - 
     * @param {object} sourceData - What the source said about this purchase request line, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} sourceSyncedAt - When this purchase request line was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} taxAmount - 
     * @param {number} taxRate - 
     * @param {ProcurementPurchaseRequestItemsCreateType} type - 
     * @param {string} unit - 
     * @param {number} unitPrice - 
     * @param {object} userData - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestItem>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestItemsUpdate(id: string, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, name?: string, position?: number, positionText?: string, product?: object, productId?: string, purchaseRequestId?: string, quantity?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string): Promise<Models.PurchaseRequestItem>;
    procurementPurchaseRequestItemsUpdate(
        paramsOrFirst: { id: string, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, name?: string, position?: number, positionText?: string, product?: object, productId?: string, purchaseRequestId?: string, quantity?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?, (string)?, (object)?, (number)?, (object)?, (string)?, (number)?, (string)?, (object)?, (string)?, (string)?, (number)?, (string)?, (object)?, (string)?, (number)?, (number)?, (ProcurementPurchaseRequestItemsCreateType)?, (string)?, (number)?, (object)?, (string)?]    
    ): Promise<Models.PurchaseRequestItem> {
        let params: { id: string, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, name?: string, position?: number, positionText?: string, product?: object, productId?: string, purchaseRequestId?: string, quantity?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, configuration?: object, costCenter?: string, externalId?: string, externalRefs?: object, lineTotal?: number, metadata?: object, name?: string, position?: number, positionText?: string, product?: object, productId?: string, purchaseRequestId?: string, quantity?: number, sku?: string, sourceData?: object, sourceSyncedAt?: string, taxAmount?: number, taxRate?: number, type?: ProcurementPurchaseRequestItemsCreateType, unit?: string, unitPrice?: number, userData?: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                configuration: rest[0] as object,
                costCenter: rest[1] as string,
                externalId: rest[2] as string,
                externalRefs: rest[3] as object,
                lineTotal: rest[4] as number,
                metadata: rest[5] as object,
                name: rest[6] as string,
                position: rest[7] as number,
                positionText: rest[8] as string,
                product: rest[9] as object,
                productId: rest[10] as string,
                purchaseRequestId: rest[11] as string,
                quantity: rest[12] as number,
                sku: rest[13] as string,
                sourceData: rest[14] as object,
                sourceSyncedAt: rest[15] as string,
                taxAmount: rest[16] as number,
                taxRate: rest[17] as number,
                type: rest[18] as ProcurementPurchaseRequestItemsCreateType,
                unit: rest[19] as string,
                unitPrice: rest[20] as number,
                userData: rest[21] as object,
                idempotencyKey: rest[22] as string            
            };
        }
        
        const id = params.id;
        const configuration = params.configuration;
        const costCenter = params.costCenter;
        const externalId = params.externalId;
        const externalRefs = params.externalRefs;
        const lineTotal = params.lineTotal;
        const metadata = params.metadata;
        const name = params.name;
        const position = params.position;
        const positionText = params.positionText;
        const product = params.product;
        const productId = params.productId;
        const purchaseRequestId = params.purchaseRequestId;
        const quantity = params.quantity;
        const sku = params.sku;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const taxAmount = params.taxAmount;
        const taxRate = params.taxRate;
        const type = params.type;
        const unit = params.unit;
        const unitPrice = params.unitPrice;
        const userData = params.userData;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-request-items/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof configuration !== 'undefined') {
            apiPayload['configuration'] = configuration;
        }
        if (typeof costCenter !== 'undefined') {
            apiPayload['cost_center'] = costCenter;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof lineTotal !== 'undefined') {
            apiPayload['line_total'] = lineTotal;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof positionText !== 'undefined') {
            apiPayload['position_text'] = positionText;
        }
        if (typeof product !== 'undefined') {
            apiPayload['product'] = product;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof purchaseRequestId !== 'undefined') {
            apiPayload['purchase_request_id'] = purchaseRequestId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof taxAmount !== 'undefined') {
            apiPayload['tax_amount'] = taxAmount;
        }
        if (typeof taxRate !== 'undefined') {
            apiPayload['tax_rate'] = taxRate;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * @param {string} params.externalId - Exact-match filter on the key the system that owns or mirrors the purchase request knows it by — how an import finds the row it wrote last run instead of opening a second one. Unique per tenant, so this answers at most one purchase request; one nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    procurementPurchaseRequestsList(params?: { limit?: number, offset?: number, order?: string, externalId?: string }): Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort as 'column.asc' | 'column.desc', e.g. 'created_at.desc'.
     * @param {string} externalId - Exact-match filter on the key the system that owns or mirrors the purchase request knows it by — how an import finds the row it wrote last run instead of opening a second one. Unique per tenant, so this answers at most one purchase request; one nobody imported matches nothing.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsList(limit?: number, offset?: number, order?: string, externalId?: string): Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    procurementPurchaseRequestsList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, externalId?: string } | number,
        ...rest: [(number)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.PurchaseRequest[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, externalId?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, externalId?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                externalId: rest[2] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const externalId = params.externalId;


        const apiPath = '/v1/procurement/purchase-requests';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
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
     * What the Cockpit's CSV import of purchase requests calls (RAD-433). Each row finds a request by the first of `id`, `number`, `external_id` it carries and is held to every rule of the correction address: the state columns and their stamps, what the request was submitted for, the settled spend of a decided request and the addresses of an ordered one are refused with that address's codes. A row whose key names no request fails with `request_not_found` (a purchase request is created by submitting a cart, where its rules, approvals and budget are decided), unless the run sends `unmatched: "history"`: then it is taken over as a request that ended in another system — ordered, declined or cancelled, with its own number, stamps and totals, marked `imported_at` — and nothing a submission or a decision does follows (no budget, no approval, no order, no announcement). A row that says what is stored is `unchanged`. One row per request per batch (`duplicate_in_batch`). 1 to 100 rows per call (400 `batch_too_large` / `invalid_batch`); rows the call has no time left for are answered `not_processed`.
     *
     * @param {({ external_id?: string | null; id?: string | null; number?: string | null })[]} params.rows - The rows, answered in this order. A row is an object of purchase-request columns as a file carries them: an empty cell keeps the stored value, a jsonb column is its JSON text, a boolean is true or false. A column the request has not got fails the row (unknown_field); `updated_at` is ignored.
     * @param {boolean} params.dryRun - True: answer what would happen, write nothing.
     * @param {Unmatched} params.unmatched - What a row whose key names no request does. reject: it fails with request_not_found. history: it is taken over as a request that ended in another system — status ordered, declined or cancelled, its number required — written with its own number, stamps and totals and marked imported_at. A request from history reserves no budget, opens no approval, places no order, announces nothing, and the reconciliation sweep passes it by.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestImportResult>}
     */
    procurementPurchaseRequestsImport(params: { rows: ({ external_id?: string | null; id?: string | null; number?: string | null })[], dryRun?: boolean, unmatched?: Unmatched, idempotencyKey?: string }): Promise<Models.PurchaseRequestImportResult>;
    /**
     * What the Cockpit's CSV import of purchase requests calls (RAD-433). Each row finds a request by the first of `id`, `number`, `external_id` it carries and is held to every rule of the correction address: the state columns and their stamps, what the request was submitted for, the settled spend of a decided request and the addresses of an ordered one are refused with that address's codes. A row whose key names no request fails with `request_not_found` (a purchase request is created by submitting a cart, where its rules, approvals and budget are decided), unless the run sends `unmatched: "history"`: then it is taken over as a request that ended in another system — ordered, declined or cancelled, with its own number, stamps and totals, marked `imported_at` — and nothing a submission or a decision does follows (no budget, no approval, no order, no announcement). A row that says what is stored is `unchanged`. One row per request per batch (`duplicate_in_batch`). 1 to 100 rows per call (400 `batch_too_large` / `invalid_batch`); rows the call has no time left for are answered `not_processed`.
     *
     * @param {({ external_id?: string | null; id?: string | null; number?: string | null })[]} rows - The rows, answered in this order. A row is an object of purchase-request columns as a file carries them: an empty cell keeps the stored value, a jsonb column is its JSON text, a boolean is true or false. A column the request has not got fails the row (unknown_field); `updated_at` is ignored.
     * @param {boolean} dryRun - True: answer what would happen, write nothing.
     * @param {Unmatched} unmatched - What a row whose key names no request does. reject: it fails with request_not_found. history: it is taken over as a request that ended in another system — status ordered, declined or cancelled, its number required — written with its own number, stamps and totals and marked imported_at. A request from history reserves no budget, opens no approval, places no order, announces nothing, and the reconciliation sweep passes it by.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequestImportResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsImport(rows: ({ external_id?: string | null; id?: string | null; number?: string | null })[], dryRun?: boolean, unmatched?: Unmatched, idempotencyKey?: string): Promise<Models.PurchaseRequestImportResult>;
    procurementPurchaseRequestsImport(
        paramsOrFirst: { rows: ({ external_id?: string | null; id?: string | null; number?: string | null })[], dryRun?: boolean, unmatched?: Unmatched, idempotencyKey?: string } | ({ external_id?: string | null; id?: string | null; number?: string | null })[],
        ...rest: [(boolean)?, (Unmatched)?, (string)?]    
    ): Promise<Models.PurchaseRequestImportResult> {
        let params: { rows: ({ external_id?: string | null; id?: string | null; number?: string | null })[], dryRun?: boolean, unmatched?: Unmatched, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('rows' in paramsOrFirst || 'dryRun' in paramsOrFirst || 'unmatched' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { rows: ({ external_id?: string | null; id?: string | null; number?: string | null })[], dryRun?: boolean, unmatched?: Unmatched, idempotencyKey?: string };
        } else {
            params = {
                rows: paramsOrFirst as ({ external_id?: string | null; id?: string | null; number?: string | null })[],
                dryRun: rest[0] as boolean,
                unmatched: rest[1] as Unmatched,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const rows = params.rows;
        const dryRun = params.dryRun;
        const unmatched = params.unmatched;
        const idempotencyKey = params.idempotencyKey;

        if (typeof rows === 'undefined') {
            throw new RevenexxException('Missing required parameter: "rows"');
        }

        const apiPath = '/v1/procurement/purchase-requests/import';
        const apiPayload: Payload = {};
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = Client.toWireKeys(rows, {"externalId":{"wire":"external_id","children":null}});
        }
        if (typeof unmatched !== 'undefined') {
            apiPayload['unmatched'] = unmatched;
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
     * Removes a request that holds no lines and no approvals — one nothing was submitted, reserved or signed for (RAD-427). A request with lines or approvals is refused with 409 `request_has_lines` / `request_has_approvals`, `details: { lines, approvals }`: cancel it instead. Answers `{ deleted: true, id }`.
     *
     * @param {string} params.id - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    procurementPurchaseRequestsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Removes a request that holds no lines and no approvals — one nothing was submitted, reserved or signed for (RAD-427). A request with lines or approvals is refused with 409 `request_has_lines` / `request_has_approvals`, `details: { lines, approvals }`: cancel it instead. Answers `{ deleted: true, id }`.
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    procurementPurchaseRequestsDelete(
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

        const apiPath = '/v1/procurement/purchase-requests/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @returns {Promise<Models.PurchaseRequest>}
     */
    procurementPurchaseRequestsGet(params: { id: string }): Promise<Models.PurchaseRequest>;
    /**
     *
     * @param {string} id - 
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequest>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsGet(id: string): Promise<Models.PurchaseRequest>;
    procurementPurchaseRequestsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PurchaseRequest> {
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

        const apiPath = '/v1/procurement/purchase-requests/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {object} params.billingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {BudgetBasis} params.budgetBasis - 
     * @param {object} params.buyer - 
     * @param {string} params.cartId - 
     * @param {string} params.channelId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - 
     * @param {string} params.customerOrderNumber - 
     * @param {boolean} params.discountIncludesZeroRated - 
     * @param {object} params.discounts - 
     * @param {string} params.externalId - The key this purchase request has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request, not the spend.
     * @param {string} params.externalRef - 
     * @param {object} params.externalRefs - Every OTHER system that knows this purchase request, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} params.grandTotal - 
     * @param {string} params.importedAt - 
     * @param {number} params.itemCount - 
     * @param {object} params.metadata - 
     * @param {string} params.number - 
     * @param {string} params.organizationId - 
     * @param {object} params.payment - 
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the request goes abroad, none at home. Omit it and the sender country the request was submitted for counts (for a request stored without one, the market's). Used to print, not stored. Anything that is not a country's code is a 400.
     * @param {object} params.shipping - 
     * @param {object} params.shippingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {number} params.shippingTotal - 
     * @param {object} params.sourceData - What the source said about this purchase request, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} params.sourceSyncedAt - When this purchase request was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} params.subtotal - 
     * @param {number} params.taxTotal - 
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequest>}
     */
    procurementPurchaseRequestsUpdate(params: { id: string, billingAddress?: object, budgetBasis?: BudgetBasis, buyer?: object, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discountIncludesZeroRated?: boolean, discounts?: object, externalId?: string, externalRef?: string, externalRefs?: object, grandTotal?: number, importedAt?: string, itemCount?: number, metadata?: object, number?: string, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, subtotal?: number, taxTotal?: number, userData?: object, idempotencyKey?: string }): Promise<Models.PurchaseRequest>;
    /**
     *
     * @param {string} id - 
     * @param {object} billingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {BudgetBasis} budgetBasis - 
     * @param {object} buyer - 
     * @param {string} cartId - 
     * @param {string} channelId - 
     * @param {string} contactId - 
     * @param {string} currency - 
     * @param {string} customerOrderNumber - 
     * @param {boolean} discountIncludesZeroRated - 
     * @param {object} discounts - 
     * @param {string} externalId - The key this purchase request has in the system that OWNS or mirrors it — rarely this app's own number. Unique per tenant where it is set (a second purchase request with the same key is a 409), so a repeated import finds the row it wrote instead of opening another; `?external_id=` on the list is how it finds it. Not `external_ref`, which is the readable document number. Writable in every state of the request: it describes the purchase request, not the spend.
     * @param {string} externalRef - 
     * @param {object} externalRefs - Every OTHER system that knows this purchase request, keyed by system name. `external_id` names the leading system; this is the rest, and the next one costs no column. Answered on read and carrying no query parameter: the store compares such a field as a WHOLE document, so a filter over part of one is refused. Look the row up by `external_id` and read this off the answer.
     * @param {number} grandTotal - 
     * @param {string} importedAt - 
     * @param {number} itemCount - 
     * @param {object} metadata - 
     * @param {string} number - 
     * @param {string} organizationId - 
     * @param {object} payment - 
     * @param {string} senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the request goes abroad, none at home. Omit it and the sender country the request was submitted for counts (for a request stored without one, the market's). Used to print, not stored. Anything that is not a country's code is a 400.
     * @param {object} shipping - 
     * @param {object} shippingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {number} shippingTotal - 
     * @param {object} sourceData - What the source said about this purchase request, kept as it said it: `{"system": …, "etag": …, "raw": {…}}`. The `etag` is what a write-back has to send back in `If-Match`; `raw` holds the source fields this app does not model, so a correction here does not throw them away. Replaced wholesale, never merged.
     * @param {string} sourceSyncedAt - When this purchase request was last confirmed against its source. A delta run asks the source for what changed since it. An edit made HERE does not touch it — it records when the source was last seen, not when the row changed.
     * @param {number} subtotal - 
     * @param {number} taxTotal - 
     * @param {object} userData - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PurchaseRequest>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsUpdate(id: string, billingAddress?: object, budgetBasis?: BudgetBasis, buyer?: object, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discountIncludesZeroRated?: boolean, discounts?: object, externalId?: string, externalRef?: string, externalRefs?: object, grandTotal?: number, importedAt?: string, itemCount?: number, metadata?: object, number?: string, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, subtotal?: number, taxTotal?: number, userData?: object, idempotencyKey?: string): Promise<Models.PurchaseRequest>;
    procurementPurchaseRequestsUpdate(
        paramsOrFirst: { id: string, billingAddress?: object, budgetBasis?: BudgetBasis, buyer?: object, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discountIncludesZeroRated?: boolean, discounts?: object, externalId?: string, externalRef?: string, externalRefs?: object, grandTotal?: number, importedAt?: string, itemCount?: number, metadata?: object, number?: string, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, subtotal?: number, taxTotal?: number, userData?: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (BudgetBasis)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (object)?, (string)?, (string)?, (object)?, (number)?, (string)?, (number)?, (object)?, (string)?, (string)?, (object)?, (string)?, (object)?, (object)?, (number)?, (object)?, (string)?, (number)?, (number)?, (object)?, (string)?]    
    ): Promise<Models.PurchaseRequest> {
        let params: { id: string, billingAddress?: object, budgetBasis?: BudgetBasis, buyer?: object, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discountIncludesZeroRated?: boolean, discounts?: object, externalId?: string, externalRef?: string, externalRefs?: object, grandTotal?: number, importedAt?: string, itemCount?: number, metadata?: object, number?: string, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, subtotal?: number, taxTotal?: number, userData?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, billingAddress?: object, budgetBasis?: BudgetBasis, buyer?: object, cartId?: string, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, discountIncludesZeroRated?: boolean, discounts?: object, externalId?: string, externalRef?: string, externalRefs?: object, grandTotal?: number, importedAt?: string, itemCount?: number, metadata?: object, number?: string, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, shippingTotal?: number, sourceData?: object, sourceSyncedAt?: string, subtotal?: number, taxTotal?: number, userData?: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                billingAddress: rest[0] as object,
                budgetBasis: rest[1] as BudgetBasis,
                buyer: rest[2] as object,
                cartId: rest[3] as string,
                channelId: rest[4] as string,
                contactId: rest[5] as string,
                currency: rest[6] as string,
                customerOrderNumber: rest[7] as string,
                discountIncludesZeroRated: rest[8] as boolean,
                discounts: rest[9] as object,
                externalId: rest[10] as string,
                externalRef: rest[11] as string,
                externalRefs: rest[12] as object,
                grandTotal: rest[13] as number,
                importedAt: rest[14] as string,
                itemCount: rest[15] as number,
                metadata: rest[16] as object,
                number: rest[17] as string,
                organizationId: rest[18] as string,
                payment: rest[19] as object,
                senderCountry: rest[20] as string,
                shipping: rest[21] as object,
                shippingAddress: rest[22] as object,
                shippingTotal: rest[23] as number,
                sourceData: rest[24] as object,
                sourceSyncedAt: rest[25] as string,
                subtotal: rest[26] as number,
                taxTotal: rest[27] as number,
                userData: rest[28] as object,
                idempotencyKey: rest[29] as string            
            };
        }
        
        const id = params.id;
        const billingAddress = params.billingAddress;
        const budgetBasis = params.budgetBasis;
        const buyer = params.buyer;
        const cartId = params.cartId;
        const channelId = params.channelId;
        const contactId = params.contactId;
        const currency = params.currency;
        const customerOrderNumber = params.customerOrderNumber;
        const discountIncludesZeroRated = params.discountIncludesZeroRated;
        const discounts = params.discounts;
        const externalId = params.externalId;
        const externalRef = params.externalRef;
        const externalRefs = params.externalRefs;
        const grandTotal = params.grandTotal;
        const importedAt = params.importedAt;
        const itemCount = params.itemCount;
        const metadata = params.metadata;
        const number = params.number;
        const organizationId = params.organizationId;
        const payment = params.payment;
        const senderCountry = params.senderCountry;
        const shipping = params.shipping;
        const shippingAddress = params.shippingAddress;
        const shippingTotal = params.shippingTotal;
        const sourceData = params.sourceData;
        const sourceSyncedAt = params.sourceSyncedAt;
        const subtotal = params.subtotal;
        const taxTotal = params.taxTotal;
        const userData = params.userData;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = billingAddress;
        }
        if (typeof budgetBasis !== 'undefined') {
            apiPayload['budget_basis'] = budgetBasis;
        }
        if (typeof buyer !== 'undefined') {
            apiPayload['buyer'] = buyer;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof discountIncludesZeroRated !== 'undefined') {
            apiPayload['discount_includes_zero_rated'] = discountIncludesZeroRated;
        }
        if (typeof discounts !== 'undefined') {
            apiPayload['discounts'] = discounts;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof externalRef !== 'undefined') {
            apiPayload['external_ref'] = externalRef;
        }
        if (typeof externalRefs !== 'undefined') {
            apiPayload['external_refs'] = externalRefs;
        }
        if (typeof grandTotal !== 'undefined') {
            apiPayload['grand_total'] = grandTotal;
        }
        if (typeof importedAt !== 'undefined') {
            apiPayload['imported_at'] = importedAt;
        }
        if (typeof itemCount !== 'undefined') {
            apiPayload['item_count'] = itemCount;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof number !== 'undefined') {
            apiPayload['number'] = number;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payment !== 'undefined') {
            apiPayload['payment'] = payment;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shipping !== 'undefined') {
            apiPayload['shipping'] = shipping;
        }
        if (typeof shippingAddress !== 'undefined') {
            apiPayload['shipping_address'] = shippingAddress;
        }
        if (typeof shippingTotal !== 'undefined') {
            apiPayload['shipping_total'] = shippingTotal;
        }
        if (typeof sourceData !== 'undefined') {
            apiPayload['source_data'] = sourceData;
        }
        if (typeof sourceSyncedAt !== 'undefined') {
            apiPayload['source_synced_at'] = sourceSyncedAt;
        }
        if (typeof subtotal !== 'undefined') {
            apiPayload['subtotal'] = subtotal;
        }
        if (typeof taxTotal !== 'undefined') {
            apiPayload['tax_total'] = taxTotal;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPurchaseRequestsApprove(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsApprove(id: string, reason?: string, idempotencyKey?: string): Promise<Models.ResolutionResult>;
    procurementPurchaseRequestsApprove(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.ResolutionResult> {
        let params: { id: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}/approve'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * @param {string} params.reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPurchaseRequestsCancel(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.ResolutionResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} reason - Free-text note (decline/cancel reason, approval remark).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsCancel(id: string, reason?: string, idempotencyKey?: string): Promise<Models.ResolutionResult>;
    procurementPurchaseRequestsCancel(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.ResolutionResult> {
        let params: { id: string, reason?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/procurement/purchase-requests/{id}/cancel'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * @returns {Promise<Models.ResolutionResult>}
     */
    procurementPurchaseRequestsOrder(params: { id: string, idempotencyKey?: string }): Promise<Models.ResolutionResult>;
    /**
     *
     * @param {string} id - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ResolutionResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementPurchaseRequestsOrder(id: string, idempotencyKey?: string): Promise<Models.ResolutionResult>;
    procurementPurchaseRequestsOrder(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.ResolutionResult> {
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

        const apiPath = '/v1/procurement/purchase-requests/{id}/order'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {number} params.limit - Records examined per status (default 50, max 200).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReconcileResult>}
     */
    procurementReconcile(params?: { limit?: number, idempotencyKey?: string }): Promise<Models.ReconcileResult>;
    /**
     *
     * @param {number} limit - Records examined per status (default 50, max 200).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ReconcileResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementReconcile(limit?: number, idempotencyKey?: string): Promise<Models.ReconcileResult>;
    procurementReconcile(
        paramsOrFirst?: { limit?: number, idempotencyKey?: string } | number,
        ...rest: [(string)?]    
    ): Promise<Models.ReconcileResult> {
        let params: { limit?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, idempotencyKey?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const limit = params.limit;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/procurement/reconcile';
        const apiPayload: Payload = {};
        if (typeof limit !== 'undefined') {
            apiPayload['limit'] = limit;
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
     * @param {string} params.cartId - Idempotency key — a re-submit for the same cart returns the existing PR/Order; a cart whose request was declined or cancelled is refused (409).
     * @param {Models.SubmitItem[]} params.items - 
     * @param {object} params.billingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {object} params.buyer - 
     * @param {string} params.channelId - 
     * @param {string} params.contactId - 
     * @param {string} params.currency - ISO 4217 code the line amounts are stated in. It travels with every question and every movement put to cost-centers; a cost centre or personal limit holding another currency refuses the submission (409, outcome `currency_mismatch`). Omit to be read in the record's own currency.
     * @param {string} params.customerOrderNumber - 
     * @param {string} params.externalRef - 
     * @param {object} params.metadata - 
     * @param {string} params.organizationId - 
     * @param {object} params.payment - 
     * @param {string} params.senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the request goes abroad, none at home. Omit it and the market's ship-from country counts, else the market code when it is a country's code (de, at); otherwise nothing but the country line is in capitals. Stored on the request as what it was submitted for, with the market; the order an approval places is handed it and placed in that market. Anything that is not a country's code is a 400.
     * @param {object} params.shipping - 
     * @param {object} params.shippingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {object} params.userData - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubmitResult>}
     */
    procurementSubmit(params: { cartId: string, items: Models.SubmitItem[], billingAddress?: object, buyer?: object, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, externalRef?: string, metadata?: object, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, userData?: object, idempotencyKey?: string }): Promise<Models.SubmitResult>;
    /**
     *
     * @param {string} cartId - Idempotency key — a re-submit for the same cart returns the existing PR/Order; a cart whose request was declined or cancelled is refused (409).
     * @param {Models.SubmitItem[]} items - 
     * @param {object} billingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {object} buyer - 
     * @param {string} channelId - 
     * @param {string} contactId - 
     * @param {string} currency - ISO 4217 code the line amounts are stated in. It travels with every question and every movement put to cost-centers; a cost centre or personal limit holding another currency refuses the submission (409, outcome `currency_mismatch`). Omit to be read in the record's own currency.
     * @param {string} customerOrderNumber - 
     * @param {string} externalRef - 
     * @param {object} metadata - 
     * @param {string} organizationId - 
     * @param {object} payment - 
     * @param {string} senderCountry - The country the goods are sent from, ISO 3166-1 alpha-2 (DE). It decides what the frozen address lines print in capitals: a destination's capitalised fields when the request goes abroad, none at home. Omit it and the market's ship-from country counts, else the market code when it is a country's code (de, at); otherwise nothing but the country line is in capitals. Stored on the request as what it was submitted for, with the market; the order an approval places is handed it and placed in that market. Anything that is not a country's code is a 400.
     * @param {object} shipping - 
     * @param {object} shippingAddress - An address of the platform address type (customers, https://schemas.revenexx.com/apps/customers/address/). The old flat shape (street, zip, city, country, …) and the storefront shape (companyName, contactName, postalCode, id) are accepted and stored as the type; an `id` becomes `source_address_id`; an invalid address is refused (400) naming the field. From submission on it carries `formatted` (the lines as printed) and `source_address_id`. Reads answer the type plus the old flat keys derived from it, until the storefront moves. Not correctable once the request is ordered (409).
     * @param {object} userData - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubmitResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementSubmit(cartId: string, items: Models.SubmitItem[], billingAddress?: object, buyer?: object, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, externalRef?: string, metadata?: object, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, userData?: object, idempotencyKey?: string): Promise<Models.SubmitResult>;
    procurementSubmit(
        paramsOrFirst: { cartId: string, items: Models.SubmitItem[], billingAddress?: object, buyer?: object, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, externalRef?: string, metadata?: object, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, userData?: object, idempotencyKey?: string } | string,
        ...rest: [(Models.SubmitItem[])?, (object)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (object)?, (string)?, (object)?, (string)?, (object)?, (object)?, (object)?, (string)?]    
    ): Promise<Models.SubmitResult> {
        let params: { cartId: string, items: Models.SubmitItem[], billingAddress?: object, buyer?: object, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, externalRef?: string, metadata?: object, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, userData?: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cartId: string, items: Models.SubmitItem[], billingAddress?: object, buyer?: object, channelId?: string, contactId?: string, currency?: string, customerOrderNumber?: string, externalRef?: string, metadata?: object, organizationId?: string, payment?: object, senderCountry?: string, shipping?: object, shippingAddress?: object, userData?: object, idempotencyKey?: string };
        } else {
            params = {
                cartId: paramsOrFirst as string,
                items: rest[0] as Models.SubmitItem[],
                billingAddress: rest[1] as object,
                buyer: rest[2] as object,
                channelId: rest[3] as string,
                contactId: rest[4] as string,
                currency: rest[5] as string,
                customerOrderNumber: rest[6] as string,
                externalRef: rest[7] as string,
                metadata: rest[8] as object,
                organizationId: rest[9] as string,
                payment: rest[10] as object,
                senderCountry: rest[11] as string,
                shipping: rest[12] as object,
                shippingAddress: rest[13] as object,
                userData: rest[14] as object,
                idempotencyKey: rest[15] as string            
            };
        }
        
        const cartId = params.cartId;
        const items = params.items;
        const billingAddress = params.billingAddress;
        const buyer = params.buyer;
        const channelId = params.channelId;
        const contactId = params.contactId;
        const currency = params.currency;
        const customerOrderNumber = params.customerOrderNumber;
        const externalRef = params.externalRef;
        const metadata = params.metadata;
        const organizationId = params.organizationId;
        const payment = params.payment;
        const senderCountry = params.senderCountry;
        const shipping = params.shipping;
        const shippingAddress = params.shippingAddress;
        const userData = params.userData;
        const idempotencyKey = params.idempotencyKey;

        if (typeof cartId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cartId"');
        }
        if (typeof items === 'undefined') {
            throw new RevenexxException('Missing required parameter: "items"');
        }

        const apiPath = '/v1/procurement/submit';
        const apiPayload: Payload = {};
        if (typeof billingAddress !== 'undefined') {
            apiPayload['billing_address'] = billingAddress;
        }
        if (typeof buyer !== 'undefined') {
            apiPayload['buyer'] = buyer;
        }
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
        }
        if (typeof externalRef !== 'undefined') {
            apiPayload['external_ref'] = externalRef;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"costCenter":{"wire":"cost_center","children":null},"positionText":{"wire":"position_text","children":null},"productId":{"wire":"product_id","children":null},"taxAmount":{"wire":"tax_amount","children":null},"taxRate":{"wire":"tax_rate","children":null},"unitPrice":{"wire":"unit_price","children":null},"userData":{"wire":"user_data","children":null}});
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof payment !== 'undefined') {
            apiPayload['payment'] = payment;
        }
        if (typeof senderCountry !== 'undefined') {
            apiPayload['sender_country'] = senderCountry;
        }
        if (typeof shipping !== 'undefined') {
            apiPayload['shipping'] = shipping;
        }
        if (typeof shippingAddress !== 'undefined') {
            apiPayload['shipping_address'] = shippingAddress;
        }
        if (typeof userData !== 'undefined') {
            apiPayload['user_data'] = userData;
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
     * @param {string} params.cartId - The cart to check out. It must be active (409 `cart_not_active` otherwise); a re-submit answers the order or request already made for it.
     * @param {string} params.costCenterId - The cost centre every line books to. A cart line names none, so without one no budget moves.
     * @param {string} params.customerOrderNumber - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubmitCartResult>}
     */
    procurementSubmitCart(params: { cartId: string, costCenterId?: string, customerOrderNumber?: string, idempotencyKey?: string }): Promise<Models.SubmitCartResult>;
    /**
     *
     * @param {string} cartId - The cart to check out. It must be active (409 `cart_not_active` otherwise); a re-submit answers the order or request already made for it.
     * @param {string} costCenterId - The cost centre every line books to. A cart line names none, so without one no budget moves.
     * @param {string} customerOrderNumber - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubmitCartResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementSubmitCart(cartId: string, costCenterId?: string, customerOrderNumber?: string, idempotencyKey?: string): Promise<Models.SubmitCartResult>;
    procurementSubmitCart(
        paramsOrFirst: { cartId: string, costCenterId?: string, customerOrderNumber?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.SubmitCartResult> {
        let params: { cartId: string, costCenterId?: string, customerOrderNumber?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cartId: string, costCenterId?: string, customerOrderNumber?: string, idempotencyKey?: string };
        } else {
            params = {
                cartId: paramsOrFirst as string,
                costCenterId: rest[0] as string,
                customerOrderNumber: rest[1] as string,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const cartId = params.cartId;
        const costCenterId = params.costCenterId;
        const customerOrderNumber = params.customerOrderNumber;
        const idempotencyKey = params.idempotencyKey;

        if (typeof cartId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "cartId"');
        }

        const apiPath = '/v1/procurement/submit-cart';
        const apiPayload: Payload = {};
        if (typeof cartId !== 'undefined') {
            apiPayload['cart_id'] = cartId;
        }
        if (typeof costCenterId !== 'undefined') {
            apiPayload['cost_center_id'] = costCenterId;
        }
        if (typeof customerOrderNumber !== 'undefined') {
            apiPayload['customer_order_number'] = customerOrderNumber;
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
     * @returns {Promise<Models.ProcurementVocabularyIndex>}
     */
    procurementVocabulariesList(): Promise<Models.ProcurementVocabularyIndex> {

        const apiPath = '/v1/procurement/vocabularies';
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
     * @param {ProcurementVocabulariesGetName} params.name - Which vocabulary to read — the part after the dot in `procurement.<name>`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ProcurementVocabulary>}
     */
    procurementVocabulariesGet(params: { name: ProcurementVocabulariesGetName }): Promise<Models.ProcurementVocabulary>;
    /**
     *
     * @param {ProcurementVocabulariesGetName} name - Which vocabulary to read — the part after the dot in `procurement.<name>`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ProcurementVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    procurementVocabulariesGet(name: ProcurementVocabulariesGetName): Promise<Models.ProcurementVocabulary>;
    procurementVocabulariesGet(
        paramsOrFirst: { name: ProcurementVocabulariesGetName } | ProcurementVocabulariesGetName    
    ): Promise<Models.ProcurementVocabulary> {
        let params: { name: ProcurementVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: ProcurementVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as ProcurementVocabulariesGetName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/procurement/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
