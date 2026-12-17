import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class QuotesRanges {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The counters quote numbers are drawn from. A market points at one by its `code`; the app seeds `quote` with the prefix `ANG-`. Every range is listed, switched off or not, unless `active` asks for one kind.
     *
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {boolean} params.active - Only the ranges that are switched on (`true`) or off (`false`). Omitted lists both.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRangeList>}
     */
    quotesRangesList(params?: { limit?: number, offset?: number, order?: string, active?: boolean }): Promise<Models.NumberRangeList>;
    /**
     * The counters quote numbers are drawn from. A market points at one by its `code`; the app seeds `quote` with the prefix `ANG-`. Every range is listed, switched off or not, unless `active` asks for one kind.
     *
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. The column has to be one this entity has.
     * @param {boolean} active - Only the ranges that are switched on (`true`) or off (`false`). Omitted lists both.
     * @throws {RevenexxException}
     * @returns {Promise<Models.NumberRangeList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesRangesList(limit?: number, offset?: number, order?: string, active?: boolean): Promise<Models.NumberRangeList>;
    quotesRangesList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, active?: boolean } | number,
        ...rest: [(number)?, (string)?, (boolean)?]    
    ): Promise<Models.NumberRangeList> {
        let params: { limit?: number, offset?: number, order?: string, active?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, active?: boolean };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                active: rest[2] as boolean            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const active = params.active;


        const apiPath = '/v1/quotes/number-ranges';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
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
     * Adds a counter, so one market can number its quotes differently from another. The code is unique per tenant.
     *
     * @param {string} params.code - What a market points at to draw from this range. Unique per tenant; `quote` is the one this app seeds.
     * @param {boolean} params.active - Whether quote numbers may be drawn from this range. True by default. A quote that would draw from an inactive range is refused with 422 `number_range_inactive` — never recreated or drawn from another range. Numbers already issued stay, and seeding never switches a range back on.
     * @param {number} params.counter - The last number drawn. The next draw adds `step` and stores the result, so a number is never handed out twice.
     * @param {string} params.createdAt - When the row was written, stamped by the database.
     * @param {object} params.labels - The name per locale, keyed by locale code, e.g. `{"de": "Angebotsnummern", "en": "Quote numbers"}`. Falls back to `title` for a locale that is missing. A standard range created before names existed is given them by the next seed or draw; a name already there is never overwritten.
     * @param {string} params.nextNumber - The number the next draw will issue, formatted with this range's prefix, digits and suffix. Written by the app on every write and every draw; what the Cockpit shows as the preview. Not writable.
     * @param {number} params.padding - How many digits the counter is padded to. 6 gives `000001`.
     * @param {number} params.positionStep - How far apart position numbers sit on a new quote — 10 leaves room to insert a line later without renumbering.
     * @param {string} params.prefix - Put in front of the counter — `ANG-` produces `ANG-000001`.
     * @param {number} params.step - How far the counter moves per draw. 1 is consecutive; a larger step leaves gaps on purpose.
     * @param {string} params.suffix - Put after the counter. Empty on the standard range.
     * @param {string} params.title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The standard `quote` range is named `Quote numbers`; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} params.updatedAt - When the row last changed, stamped by the app on every write.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesNumberRange>}
     */
    quotesRangesCreate(params: { code: string, active?: boolean, counter?: number, createdAt?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string }): Promise<Models.QuotesNumberRange>;
    /**
     * Adds a counter, so one market can number its quotes differently from another. The code is unique per tenant.
     *
     * @param {string} code - What a market points at to draw from this range. Unique per tenant; `quote` is the one this app seeds.
     * @param {boolean} active - Whether quote numbers may be drawn from this range. True by default. A quote that would draw from an inactive range is refused with 422 `number_range_inactive` — never recreated or drawn from another range. Numbers already issued stay, and seeding never switches a range back on.
     * @param {number} counter - The last number drawn. The next draw adds `step` and stores the result, so a number is never handed out twice.
     * @param {string} createdAt - When the row was written, stamped by the database.
     * @param {object} labels - The name per locale, keyed by locale code, e.g. `{"de": "Angebotsnummern", "en": "Quote numbers"}`. Falls back to `title` for a locale that is missing. A standard range created before names existed is given them by the next seed or draw; a name already there is never overwritten.
     * @param {string} nextNumber - The number the next draw will issue, formatted with this range's prefix, digits and suffix. Written by the app on every write and every draw; what the Cockpit shows as the preview. Not writable.
     * @param {number} padding - How many digits the counter is padded to. 6 gives `000001`.
     * @param {number} positionStep - How far apart position numbers sit on a new quote — 10 leaves room to insert a line later without renumbering.
     * @param {string} prefix - Put in front of the counter — `ANG-` produces `ANG-000001`.
     * @param {number} step - How far the counter moves per draw. 1 is consecutive; a larger step leaves gaps on purpose.
     * @param {string} suffix - Put after the counter. Empty on the standard range.
     * @param {string} title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The standard `quote` range is named `Quote numbers`; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} updatedAt - When the row last changed, stamped by the app on every write.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesNumberRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesRangesCreate(code: string, active?: boolean, counter?: number, createdAt?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string): Promise<Models.QuotesNumberRange>;
    quotesRangesCreate(
        paramsOrFirst: { code: string, active?: boolean, counter?: number, createdAt?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (number)?, (string)?, (object)?, (string)?, (number)?, (number)?, (string)?, (number)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.QuotesNumberRange> {
        let params: { code: string, active?: boolean, counter?: number, createdAt?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, active?: boolean, counter?: number, createdAt?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                active: rest[0] as boolean,
                counter: rest[1] as number,
                createdAt: rest[2] as string,
                labels: rest[3] as object,
                nextNumber: rest[4] as string,
                padding: rest[5] as number,
                positionStep: rest[6] as number,
                prefix: rest[7] as string,
                step: rest[8] as number,
                suffix: rest[9] as string,
                title: rest[10] as string,
                updatedAt: rest[11] as string,
                idempotencyKey: rest[12] as string            
            };
        }
        
        const code = params.code;
        const active = params.active;
        const counter = params.counter;
        const createdAt = params.createdAt;
        const labels = params.labels;
        const nextNumber = params.nextNumber;
        const padding = params.padding;
        const positionStep = params.positionStep;
        const prefix = params.prefix;
        const step = params.step;
        const suffix = params.suffix;
        const title = params.title;
        const updatedAt = params.updatedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/quotes/number-ranges';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof counter !== 'undefined') {
            apiPayload['counter'] = counter;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof nextNumber !== 'undefined') {
            apiPayload['next_number'] = nextNumber;
        }
        if (typeof padding !== 'undefined') {
            apiPayload['padding'] = padding;
        }
        if (typeof positionStep !== 'undefined') {
            apiPayload['position_step'] = positionStep;
        }
        if (typeof prefix !== 'undefined') {
            apiPayload['prefix'] = prefix;
        }
        if (typeof step !== 'undefined') {
            apiPayload['step'] = step;
        }
        if (typeof suffix !== 'undefined') {
            apiPayload['suffix'] = suffix;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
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
     * Creates the `quote` range if it is missing. Idempotent, and what an integration calls first — the install event does not reliably fire on a marketplace install. A range that exists is left as it is, so one a merchant switched off stays off.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesSeedResult>}
     */
    quotesRangesDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.QuotesSeedResult>;
    /**
     * Creates the `quote` range if it is missing. Idempotent, and what an integration calls first — the install event does not reliably fire on a marketplace install. A range that exists is left as it is, so one a merchant switched off stays off.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesSeedResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesRangesDefaults(data: object, idempotencyKey?: string): Promise<Models.QuotesSeedResult>;
    quotesRangesDefaults(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.QuotesSeedResult> {
        let params: { data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/quotes/number-ranges/defaults';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * Removes a counter that has drawn no number yet. One that has is refused with 409 `range_in_use`: a range that is gone comes back on the next draw at 0, and every number it then drew would already exist. Switch such a range off (`active: false`) instead.
     *
     * @param {string} params.id - The number range.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesDeleted>}
     */
    quotesRangesDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.QuotesDeleted>;
    /**
     * Removes a counter that has drawn no number yet. One that has is refused with 409 `range_in_use`: a range that is gone comes back on the next draw at 0, and every number it then drew would already exist. Switch such a range off (`active: false`) instead.
     *
     * @param {string} id - The number range.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesRangesDelete(id: string, idempotencyKey?: string): Promise<Models.QuotesDeleted>;
    quotesRangesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.QuotesDeleted> {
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

        const apiPath = '/v1/quotes/number-ranges/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Reads one counter, including where it currently stands.
     *
     * @param {string} params.id - The number range.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesNumberRange>}
     */
    quotesRangesGet(params: { id: string }): Promise<Models.QuotesNumberRange>;
    /**
     * Reads one counter, including where it currently stands.
     *
     * @param {string} id - The number range.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesNumberRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesRangesGet(id: string): Promise<Models.QuotesNumberRange>;
    quotesRangesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.QuotesNumberRange> {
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

        const apiPath = '/v1/quotes/number-ranges/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Changes a counter — its prefix, its padding, or the counter itself. A range that has drawn a number keeps its `code` (409 `range_in_use`). The counter only moves forward: a lower one would hand out numbers quotes already carry, so it is refused with 422 `counter_rewind`. A counter sent back as it stands is no change.
     *
     * @param {string} params.id - The number range.
     * @param {boolean} params.active - Whether quote numbers may be drawn from this range. True by default. A quote that would draw from an inactive range is refused with 422 `number_range_inactive` — never recreated or drawn from another range. Numbers already issued stay, and seeding never switches a range back on.
     * @param {string} params.code - What a market points at to draw from this range. Unique per tenant; `quote` is the one this app seeds.
     * @param {number} params.counter - The last number drawn. The next draw adds `step` and stores the result, so a number is never handed out twice.
     * @param {string} params.createdAt - When the row was written, stamped by the database.
     * @param {string} params.idBody - The row's own id, generated by the database. A caller never sends one — it reads one back and puts it in the path of every later call.
     * @param {object} params.labels - The name per locale, keyed by locale code, e.g. `{"de": "Angebotsnummern", "en": "Quote numbers"}`. Falls back to `title` for a locale that is missing. A standard range created before names existed is given them by the next seed or draw; a name already there is never overwritten.
     * @param {string} params.nextNumber - The number the next draw will issue, formatted with this range's prefix, digits and suffix. Written by the app on every write and every draw; what the Cockpit shows as the preview. Not writable.
     * @param {number} params.padding - How many digits the counter is padded to. 6 gives `000001`.
     * @param {number} params.positionStep - How far apart position numbers sit on a new quote — 10 leaves room to insert a line later without renumbering.
     * @param {string} params.prefix - Put in front of the counter — `ANG-` produces `ANG-000001`.
     * @param {number} params.step - How far the counter moves per draw. 1 is consecutive; a larger step leaves gaps on purpose.
     * @param {string} params.suffix - Put after the counter. Empty on the standard range.
     * @param {string} params.title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The standard `quote` range is named `Quote numbers`; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} params.updatedAt - When the row last changed, stamped by the app on every write.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesNumberRange>}
     */
    quotesRangesUpdate(params: { id: string, active?: boolean, code?: string, counter?: number, createdAt?: string, idBody?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string }): Promise<Models.QuotesNumberRange>;
    /**
     * Changes a counter — its prefix, its padding, or the counter itself. A range that has drawn a number keeps its `code` (409 `range_in_use`). The counter only moves forward: a lower one would hand out numbers quotes already carry, so it is refused with 422 `counter_rewind`. A counter sent back as it stands is no change.
     *
     * @param {string} id - The number range.
     * @param {boolean} active - Whether quote numbers may be drawn from this range. True by default. A quote that would draw from an inactive range is refused with 422 `number_range_inactive` — never recreated or drawn from another range. Numbers already issued stay, and seeding never switches a range back on.
     * @param {string} code - What a market points at to draw from this range. Unique per tenant; `quote` is the one this app seeds.
     * @param {number} counter - The last number drawn. The next draw adds `step` and stores the result, so a number is never handed out twice.
     * @param {string} createdAt - When the row was written, stamped by the database.
     * @param {string} idBody - The row's own id, generated by the database. A caller never sends one — it reads one back and puts it in the path of every later call.
     * @param {object} labels - The name per locale, keyed by locale code, e.g. `{"de": "Angebotsnummern", "en": "Quote numbers"}`. Falls back to `title` for a locale that is missing. A standard range created before names existed is given them by the next seed or draw; a name already there is never overwritten.
     * @param {string} nextNumber - The number the next draw will issue, formatted with this range's prefix, digits and suffix. Written by the app on every write and every draw; what the Cockpit shows as the preview. Not writable.
     * @param {number} padding - How many digits the counter is padded to. 6 gives `000001`.
     * @param {number} positionStep - How far apart position numbers sit on a new quote — 10 leaves room to insert a line later without renumbering.
     * @param {string} prefix - Put in front of the counter — `ANG-` produces `ANG-000001`.
     * @param {number} step - How far the counter moves per draw. 1 is consecutive; a larger step leaves gaps on purpose.
     * @param {string} suffix - Put after the counter. Empty on the standard range.
     * @param {string} title - The range's name, what a list and a breadcrumb show: the fallback for every locale `labels` does not carry. The standard `quote` range is named `Quote numbers`; a range of the merchant's own has none until they give it one, and a screen shows the code instead.
     * @param {string} updatedAt - When the row last changed, stamped by the app on every write.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.QuotesNumberRange>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    quotesRangesUpdate(id: string, active?: boolean, code?: string, counter?: number, createdAt?: string, idBody?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string): Promise<Models.QuotesNumberRange>;
    quotesRangesUpdate(
        paramsOrFirst: { id: string, active?: boolean, code?: string, counter?: number, createdAt?: string, idBody?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?, (number)?, (string)?, (string)?, (object)?, (string)?, (number)?, (number)?, (string)?, (number)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.QuotesNumberRange> {
        let params: { id: string, active?: boolean, code?: string, counter?: number, createdAt?: string, idBody?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active?: boolean, code?: string, counter?: number, createdAt?: string, idBody?: string, labels?: object, nextNumber?: string, padding?: number, positionStep?: number, prefix?: string, step?: number, suffix?: string, title?: string, updatedAt?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                code: rest[1] as string,
                counter: rest[2] as number,
                createdAt: rest[3] as string,
                idBody: rest[4] as string,
                labels: rest[5] as object,
                nextNumber: rest[6] as string,
                padding: rest[7] as number,
                positionStep: rest[8] as number,
                prefix: rest[9] as string,
                step: rest[10] as number,
                suffix: rest[11] as string,
                title: rest[12] as string,
                updatedAt: rest[13] as string,
                idempotencyKey: rest[14] as string            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const code = params.code;
        const counter = params.counter;
        const createdAt = params.createdAt;
        const idBody = params.idBody;
        const labels = params.labels;
        const nextNumber = params.nextNumber;
        const padding = params.padding;
        const positionStep = params.positionStep;
        const prefix = params.prefix;
        const step = params.step;
        const suffix = params.suffix;
        const title = params.title;
        const updatedAt = params.updatedAt;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/quotes/number-ranges/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof counter !== 'undefined') {
            apiPayload['counter'] = counter;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof idBody !== 'undefined') {
            apiPayload['id'] = idBody;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof nextNumber !== 'undefined') {
            apiPayload['next_number'] = nextNumber;
        }
        if (typeof padding !== 'undefined') {
            apiPayload['padding'] = padding;
        }
        if (typeof positionStep !== 'undefined') {
            apiPayload['position_step'] = positionStep;
        }
        if (typeof prefix !== 'undefined') {
            apiPayload['prefix'] = prefix;
        }
        if (typeof step !== 'undefined') {
            apiPayload['step'] = step;
        }
        if (typeof suffix !== 'undefined') {
            apiPayload['suffix'] = suffix;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof updatedAt !== 'undefined') {
            apiPayload['updated_at'] = updatedAt;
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
