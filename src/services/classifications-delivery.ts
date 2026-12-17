import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class ClassificationsDelivery {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Up to 200 products into one target (`target: null` = the tenant's default, the settings `delivery_system` and `delivery_release`). Per product, in the order asked: rule 1 `exact` — it carries a class in exactly that system and release; rules 2 and 3 `derived` — a class of the same system in another release, or of another system, translated (`via: own_mapping`, the tenant's own mappings, which come first; `via: official`, the standard's mapping table between the two releases, read from the classification service); rule 4 `gap` — nothing translates, `class` is null. A code that maps to several is delivered only where the standard marks its primary successor, or the tenant's own mappings leave one target (one, or one `exact` among several); nothing is guessed. `from` names the classification it was derived from. With `features: true`, the product's values of the classification attributes of the source system: `value` is the select code (a list for several), the amount, `{min,max}`, true/false or the text; `unit` the unit code; each feature and select value translated where a mapping gives it, else that feature is a `gap` with no value. A value the products app kept as free text or of the wrong kind is a gap. `name` and `value_name` are in the language of `locale`. With no target and no default, every product is a gap and `target` is null. Reads only, as the caller.
     *
     * @param {string[]} params.productIds - 
     * @param {boolean} params.features - Deliver the features and values too (default false).
     * @param {string} params.locale - The language of the names.
     * @param {{ release?: string; system?: string }} params.target - The system and release to deliver in; null for the tenant's default.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Delivery>}
     */
    classificationsDeliveryDeliver(params: { productIds: string[], features?: boolean, locale?: string, target?: { release?: string; system?: string }, idempotencyKey?: string }): Promise<Models.Delivery>;
    /**
     * Up to 200 products into one target (`target: null` = the tenant's default, the settings `delivery_system` and `delivery_release`). Per product, in the order asked: rule 1 `exact` — it carries a class in exactly that system and release; rules 2 and 3 `derived` — a class of the same system in another release, or of another system, translated (`via: own_mapping`, the tenant's own mappings, which come first; `via: official`, the standard's mapping table between the two releases, read from the classification service); rule 4 `gap` — nothing translates, `class` is null. A code that maps to several is delivered only where the standard marks its primary successor, or the tenant's own mappings leave one target (one, or one `exact` among several); nothing is guessed. `from` names the classification it was derived from. With `features: true`, the product's values of the classification attributes of the source system: `value` is the select code (a list for several), the amount, `{min,max}`, true/false or the text; `unit` the unit code; each feature and select value translated where a mapping gives it, else that feature is a `gap` with no value. A value the products app kept as free text or of the wrong kind is a gap. `name` and `value_name` are in the language of `locale`. With no target and no default, every product is a gap and `target` is null. Reads only, as the caller.
     *
     * @param {string[]} productIds - 
     * @param {boolean} features - Deliver the features and values too (default false).
     * @param {string} locale - The language of the names.
     * @param {{ release?: string; system?: string }} target - The system and release to deliver in; null for the tenant's default.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Delivery>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsDeliveryDeliver(productIds: string[], features?: boolean, locale?: string, target?: { release?: string; system?: string }, idempotencyKey?: string): Promise<Models.Delivery>;
    classificationsDeliveryDeliver(
        paramsOrFirst: { productIds: string[], features?: boolean, locale?: string, target?: { release?: string; system?: string }, idempotencyKey?: string } | string[],
        ...rest: [(boolean)?, (string)?, ({ release?: string; system?: string })?, (string)?]    
    ): Promise<Models.Delivery> {
        let params: { productIds: string[], features?: boolean, locale?: string, target?: { release?: string; system?: string }, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { productIds: string[], features?: boolean, locale?: string, target?: { release?: string; system?: string }, idempotencyKey?: string };
        } else {
            params = {
                productIds: paramsOrFirst as string[],
                features: rest[0] as boolean,
                locale: rest[1] as string,
                target: rest[2] as { release?: string; system?: string },
                idempotencyKey: rest[3] as string            
            };
        }
        
        const productIds = params.productIds;
        const features = params.features;
        const locale = params.locale;
        const target = params.target;
        const idempotencyKey = params.idempotencyKey;

        if (typeof productIds === 'undefined') {
            throw new RevenexxException('Missing required parameter: "productIds"');
        }

        const apiPath = '/v1/classifications/deliver';
        const apiPayload: Payload = {};
        if (typeof features !== 'undefined') {
            apiPayload['features'] = features;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof productIds !== 'undefined') {
            apiPayload['product_ids'] = productIds;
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
     * The system and release products are delivered in when a receiver names none (decision E42): the settings `delivery_system` and `delivery_release` of this app, null until both are set.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ target?: { release?: string; system?: string } | null }>}
     */
    classificationsDeliveryDefault(): Promise<{ target?: { release?: string; system?: string } | null }> {

        const apiPath = '/v1/classifications/delivery-default';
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
