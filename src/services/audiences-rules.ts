import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AudiencesRulesCreateChannel } from '../enums/audiences-rules-create-channel';
import { AudiencesRulesCreateKind } from '../enums/audiences-rules-create-kind';
import { MatchMode } from '../enums/match-mode';

export class AudiencesRules {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The rule rows of every active audience; filter `?audience_id=` for one audience's tree.
     *
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.audienceId - Keep only rows whose `audience_id` equals this.
     * @param {string} params.parentId - Keep only rows whose `parent_id` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.matchMode - Keep only rows whose `match_mode` equals this.
     * @param {string} params.negate - Keep only rows whose `negate` equals this.
     * @param {string} params.subject - Keep only rows whose `subject` equals this.
     * @param {string} params.field - Keep only rows whose `field` equals this.
     * @param {string} params.operator - Keep only rows whose `operator` equals this.
     * @param {string} params.windowDays - Keep only rows whose `window_days` equals this.
     * @param {string} params.channel - Keep only rows whose `channel` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AudienceRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    audiencesRulesList(params?: { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, parentId?: string, kind?: string, matchMode?: string, negate?: string, subject?: string, field?: string, operator?: string, windowDays?: string, channel?: string, position?: string }): Promise<{ items?: Models.AudienceRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * The rule rows of every active audience; filter `?audience_id=` for one audience's tree.
     *
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {string} id - Keep only rows whose `id` equals this.
     * @param {string} audienceId - Keep only rows whose `audience_id` equals this.
     * @param {string} parentId - Keep only rows whose `parent_id` equals this.
     * @param {string} kind - Keep only rows whose `kind` equals this.
     * @param {string} matchMode - Keep only rows whose `match_mode` equals this.
     * @param {string} negate - Keep only rows whose `negate` equals this.
     * @param {string} subject - Keep only rows whose `subject` equals this.
     * @param {string} field - Keep only rows whose `field` equals this.
     * @param {string} operator - Keep only rows whose `operator` equals this.
     * @param {string} windowDays - Keep only rows whose `window_days` equals this.
     * @param {string} channel - Keep only rows whose `channel` equals this.
     * @param {string} position - Keep only rows whose `position` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.AudienceRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    audiencesRulesList(limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, parentId?: string, kind?: string, matchMode?: string, negate?: string, subject?: string, field?: string, operator?: string, windowDays?: string, channel?: string, position?: string): Promise<{ items?: Models.AudienceRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    audiencesRulesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, parentId?: string, kind?: string, matchMode?: string, negate?: string, subject?: string, field?: string, operator?: string, windowDays?: string, channel?: string, position?: string } | number,
        ...rest: [(number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ items?: Models.AudienceRule[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, parentId?: string, kind?: string, matchMode?: string, negate?: string, subject?: string, field?: string, operator?: string, windowDays?: string, channel?: string, position?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, id?: string, audienceId?: string, parentId?: string, kind?: string, matchMode?: string, negate?: string, subject?: string, field?: string, operator?: string, windowDays?: string, channel?: string, position?: string };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                id: rest[2] as string,
                audienceId: rest[3] as string,
                parentId: rest[4] as string,
                kind: rest[5] as string,
                matchMode: rest[6] as string,
                negate: rest[7] as string,
                subject: rest[8] as string,
                field: rest[9] as string,
                operator: rest[10] as string,
                windowDays: rest[11] as string,
                channel: rest[12] as string,
                position: rest[13] as string            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const id = params.id;
        const audienceId = params.audienceId;
        const parentId = params.parentId;
        const kind = params.kind;
        const matchMode = params.matchMode;
        const negate = params.negate;
        const subject = params.subject;
        const field = params.field;
        const operator = params.operator;
        const windowDays = params.windowDays;
        const channel = params.channel;
        const position = params.position;


        const apiPath = '/v1/audiences/rules';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "audience_id", audienceId);
        Client.appendQuery(uri, "parent_id", parentId);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "match_mode", matchMode);
        Client.appendQuery(uri, "negate", negate);
        Client.appendQuery(uri, "subject", subject);
        Client.appendQuery(uri, "field", field);
        Client.appendQuery(uri, "operator", operator);
        Client.appendQuery(uri, "window_days", windowDays);
        Client.appendQuery(uri, "channel", channel);
        Client.appendQuery(uri, "position", position);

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
     * @param {string} params.audienceId - The audience this row belongs to. Deleting the audience deletes it.
     * @param {AudiencesRulesCreateChannel} params.channel - For a subscription question: `email`, `sms` or `whatsapp`.
     * @param {string} params.field - Which contact column, organisation figure, order window or subscription type the question reads, where the subject needs one.
     * @param {AudiencesRulesCreateKind} params.kind - `group` holds further rules; `question` asks one thing about a person.
     * @param {MatchMode} params.matchMode - For a group: `all` or `any` of its rules.
     * @param {boolean} params.negate - Turns the answer around. An unanswered question stays unanswered.
     * @param {string} params.operator - How it compares — one of GET /audiences/vocabularies/operators, limited per subject.
     * @param {string} params.parentId - The group this rule sits inside. Empty at the top level.
     * @param {number} params.position - Order among siblings, ascending; ties are ordered by id.
     * @param {string} params.subject - What the question asks about — one of the subjects in GET /audiences/vocabularies/subjects.
     * @param {any} params.value - What it compares against: a list of codes, a text or a number.
     * @param {any} params.valueTo - The upper bound of a `between`.
     * @param {number} params.windowDays - How many days back a time-bound question looks.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRule>}
     */
    audiencesRulesCreate(params: { audienceId: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string }): Promise<Models.AudienceRule>;
    /**
     *
     * @param {string} audienceId - The audience this row belongs to. Deleting the audience deletes it.
     * @param {AudiencesRulesCreateChannel} channel - For a subscription question: `email`, `sms` or `whatsapp`.
     * @param {string} field - Which contact column, organisation figure, order window or subscription type the question reads, where the subject needs one.
     * @param {AudiencesRulesCreateKind} kind - `group` holds further rules; `question` asks one thing about a person.
     * @param {MatchMode} matchMode - For a group: `all` or `any` of its rules.
     * @param {boolean} negate - Turns the answer around. An unanswered question stays unanswered.
     * @param {string} operator - How it compares — one of GET /audiences/vocabularies/operators, limited per subject.
     * @param {string} parentId - The group this rule sits inside. Empty at the top level.
     * @param {number} position - Order among siblings, ascending; ties are ordered by id.
     * @param {string} subject - What the question asks about — one of the subjects in GET /audiences/vocabularies/subjects.
     * @param {any} value - What it compares against: a list of codes, a text or a number.
     * @param {any} valueTo - The upper bound of a `between`.
     * @param {number} windowDays - How many days back a time-bound question looks.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    audiencesRulesCreate(audienceId: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string): Promise<Models.AudienceRule>;
    audiencesRulesCreate(
        paramsOrFirst: { audienceId: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string } | string,
        ...rest: [(AudiencesRulesCreateChannel)?, (string)?, (AudiencesRulesCreateKind)?, (MatchMode)?, (boolean)?, (string)?, (string)?, (number)?, (string)?, (any)?, (any)?, (number)?, (string)?]    
    ): Promise<Models.AudienceRule> {
        let params: { audienceId: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { audienceId: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string };
        } else {
            params = {
                audienceId: paramsOrFirst as string,
                channel: rest[0] as AudiencesRulesCreateChannel,
                field: rest[1] as string,
                kind: rest[2] as AudiencesRulesCreateKind,
                matchMode: rest[3] as MatchMode,
                negate: rest[4] as boolean,
                operator: rest[5] as string,
                parentId: rest[6] as string,
                position: rest[7] as number,
                subject: rest[8] as string,
                value: rest[9] as any,
                valueTo: rest[10] as any,
                windowDays: rest[11] as number,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const audienceId = params.audienceId;
        const channel = params.channel;
        const field = params.field;
        const kind = params.kind;
        const matchMode = params.matchMode;
        const negate = params.negate;
        const operator = params.operator;
        const parentId = params.parentId;
        const position = params.position;
        const subject = params.subject;
        const value = params.value;
        const valueTo = params.valueTo;
        const windowDays = params.windowDays;
        const idempotencyKey = params.idempotencyKey;

        if (typeof audienceId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "audienceId"');
        }

        const apiPath = '/v1/audiences/rules';
        const apiPayload: Payload = {};
        if (typeof audienceId !== 'undefined') {
            apiPayload['audience_id'] = audienceId;
        }
        if (typeof channel !== 'undefined') {
            apiPayload['channel'] = channel;
        }
        if (typeof field !== 'undefined') {
            apiPayload['field'] = field;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof matchMode !== 'undefined') {
            apiPayload['match_mode'] = matchMode;
        }
        if (typeof negate !== 'undefined') {
            apiPayload['negate'] = negate;
        }
        if (typeof operator !== 'undefined') {
            apiPayload['operator'] = operator;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
        }
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        if (typeof valueTo !== 'undefined') {
            apiPayload['value_to'] = valueTo;
        }
        if (typeof windowDays !== 'undefined') {
            apiPayload['window_days'] = windowDays;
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
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     */
    audiencesRulesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.DeleteResult>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    audiencesRulesDelete(id: string, idempotencyKey?: string): Promise<Models.DeleteResult>;
    audiencesRulesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.DeleteResult> {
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

        const apiPath = '/v1/audiences/rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRule>}
     */
    audiencesRulesGet(params: { id: string }): Promise<Models.AudienceRule>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    audiencesRulesGet(id: string): Promise<Models.AudienceRule>;
    audiencesRulesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.AudienceRule> {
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

        const apiPath = '/v1/audiences/rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * @param {string} params.id - The row id, as it came back from the list.
     * @param {string} params.audienceId - The audience this row belongs to. Deleting the audience deletes it.
     * @param {AudiencesRulesCreateChannel} params.channel - For a subscription question: `email`, `sms` or `whatsapp`.
     * @param {string} params.field - Which contact column, organisation figure, order window or subscription type the question reads, where the subject needs one.
     * @param {AudiencesRulesCreateKind} params.kind - `group` holds further rules; `question` asks one thing about a person.
     * @param {MatchMode} params.matchMode - For a group: `all` or `any` of its rules.
     * @param {boolean} params.negate - Turns the answer around. An unanswered question stays unanswered.
     * @param {string} params.operator - How it compares — one of GET /audiences/vocabularies/operators, limited per subject.
     * @param {string} params.parentId - The group this rule sits inside. Empty at the top level.
     * @param {number} params.position - Order among siblings, ascending; ties are ordered by id.
     * @param {string} params.subject - What the question asks about — one of the subjects in GET /audiences/vocabularies/subjects.
     * @param {any} params.value - What it compares against: a list of codes, a text or a number.
     * @param {any} params.valueTo - The upper bound of a `between`.
     * @param {number} params.windowDays - How many days back a time-bound question looks.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRule>}
     */
    audiencesRulesUpdate(params: { id: string, audienceId?: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string }): Promise<Models.AudienceRule>;
    /**
     *
     * @param {string} id - The row id, as it came back from the list.
     * @param {string} audienceId - The audience this row belongs to. Deleting the audience deletes it.
     * @param {AudiencesRulesCreateChannel} channel - For a subscription question: `email`, `sms` or `whatsapp`.
     * @param {string} field - Which contact column, organisation figure, order window or subscription type the question reads, where the subject needs one.
     * @param {AudiencesRulesCreateKind} kind - `group` holds further rules; `question` asks one thing about a person.
     * @param {MatchMode} matchMode - For a group: `all` or `any` of its rules.
     * @param {boolean} negate - Turns the answer around. An unanswered question stays unanswered.
     * @param {string} operator - How it compares — one of GET /audiences/vocabularies/operators, limited per subject.
     * @param {string} parentId - The group this rule sits inside. Empty at the top level.
     * @param {number} position - Order among siblings, ascending; ties are ordered by id.
     * @param {string} subject - What the question asks about — one of the subjects in GET /audiences/vocabularies/subjects.
     * @param {any} value - What it compares against: a list of codes, a text or a number.
     * @param {any} valueTo - The upper bound of a `between`.
     * @param {number} windowDays - How many days back a time-bound question looks.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AudienceRule>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    audiencesRulesUpdate(id: string, audienceId?: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string): Promise<Models.AudienceRule>;
    audiencesRulesUpdate(
        paramsOrFirst: { id: string, audienceId?: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (AudiencesRulesCreateChannel)?, (string)?, (AudiencesRulesCreateKind)?, (MatchMode)?, (boolean)?, (string)?, (string)?, (number)?, (string)?, (any)?, (any)?, (number)?, (string)?]    
    ): Promise<Models.AudienceRule> {
        let params: { id: string, audienceId?: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, audienceId?: string, channel?: AudiencesRulesCreateChannel, field?: string, kind?: AudiencesRulesCreateKind, matchMode?: MatchMode, negate?: boolean, operator?: string, parentId?: string, position?: number, subject?: string, value?: any, valueTo?: any, windowDays?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                audienceId: rest[0] as string,
                channel: rest[1] as AudiencesRulesCreateChannel,
                field: rest[2] as string,
                kind: rest[3] as AudiencesRulesCreateKind,
                matchMode: rest[4] as MatchMode,
                negate: rest[5] as boolean,
                operator: rest[6] as string,
                parentId: rest[7] as string,
                position: rest[8] as number,
                subject: rest[9] as string,
                value: rest[10] as any,
                valueTo: rest[11] as any,
                windowDays: rest[12] as number,
                idempotencyKey: rest[13] as string            
            };
        }
        
        const id = params.id;
        const audienceId = params.audienceId;
        const channel = params.channel;
        const field = params.field;
        const kind = params.kind;
        const matchMode = params.matchMode;
        const negate = params.negate;
        const operator = params.operator;
        const parentId = params.parentId;
        const position = params.position;
        const subject = params.subject;
        const value = params.value;
        const valueTo = params.valueTo;
        const windowDays = params.windowDays;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/audiences/rules/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof audienceId !== 'undefined') {
            apiPayload['audience_id'] = audienceId;
        }
        if (typeof channel !== 'undefined') {
            apiPayload['channel'] = channel;
        }
        if (typeof field !== 'undefined') {
            apiPayload['field'] = field;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof matchMode !== 'undefined') {
            apiPayload['match_mode'] = matchMode;
        }
        if (typeof negate !== 'undefined') {
            apiPayload['negate'] = negate;
        }
        if (typeof operator !== 'undefined') {
            apiPayload['operator'] = operator;
        }
        if (typeof parentId !== 'undefined') {
            apiPayload['parent_id'] = parentId;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
        }
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        if (typeof valueTo !== 'undefined') {
            apiPayload['value_to'] = valueTo;
        }
        if (typeof windowDays !== 'undefined') {
            apiPayload['window_days'] = windowDays;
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
