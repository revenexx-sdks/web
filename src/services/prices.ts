import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Lang } from '../enums/lang';
import { PriceEntryType } from '../enums/price-entry-type';
import { PriceListStatus } from '../enums/price-list-status';
import { PriceListKind } from '../enums/price-list-kind';
import { PriceListTaxBasis } from '../enums/price-list-tax-basis';
import { PriceListTrashed } from '../enums/price-list-trashed';
import { Parts } from '../enums/parts';
import { PriceEndingRule } from '../enums/price-ending-rule';
import { PriceEntriesBulkMode } from '../enums/price-entries-bulk-mode';
import { PricesVocabulariesGetName } from '../enums/prices-vocabularies-get-name';

export class Prices {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The answer to "what does this item cost this customer in this market, and why?" for one item: the price, the list that won, its tier, the reason it won, the line total, and every other list that would have priced the item with the reason it lost. The resolution is exactly the one `POST /prices/resolve` runs — same candidate lists, same groups, same tier rule, same tie-break — so the answer matches what the shop quotes.
     * 
     * Configuration, not a buyer route: it names lists a buyer must not learn about. The market is the one `market` names, else the active market of the request; a market other than the request's is read through its own market-scoped view. Texts (`winning_list`, `tier`, `reason`, `why`, `summary`) are German or English after `lang`, else the first Accept-Language tag, else German; the `*_code` fields beside them are stable. Segments are taken as stated in `segment_codes`, not looked up from the organization.
     *
     * @param {string} params.at - The instant validity windows are read at. Absent is now.
     * @param {string} params.channelId - The channel the question is asked for.
     * @param {string} params.contactId - The buying contact, if any.
     * @param {string} params.currency - A currency to price in instead of the market's, upper-case ISO 4217.
     * @param {Lang} params.lang - The language of the texts in the answer.
     * @param {string} params.market - The market code. Absent is the active market of the request.
     * @param {string} params.organizationId - The buying organization, if any.
     * @param {string} params.productId - The product. `product_id` or `sku` is required.
     * @param {number} params.quantity - The quantity the tier is chosen for. Absent is 1.
     * @param {string[]} params.segmentCodes - Segments the buyer is in, as codes.
     * @param {string} params.sku - The SKU, matched exactly, for entries that carry no product id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceCheckResponse>}
     */
    pricesCheck(params?: { at?: string, channelId?: string, contactId?: string, currency?: string, lang?: Lang, market?: string, organizationId?: string, productId?: string, quantity?: number, segmentCodes?: string[], sku?: string, idempotencyKey?: string }): Promise<Models.PriceCheckResponse>;
    /**
     * The answer to "what does this item cost this customer in this market, and why?" for one item: the price, the list that won, its tier, the reason it won, the line total, and every other list that would have priced the item with the reason it lost. The resolution is exactly the one `POST /prices/resolve` runs — same candidate lists, same groups, same tier rule, same tie-break — so the answer matches what the shop quotes.
     * 
     * Configuration, not a buyer route: it names lists a buyer must not learn about. The market is the one `market` names, else the active market of the request; a market other than the request's is read through its own market-scoped view. Texts (`winning_list`, `tier`, `reason`, `why`, `summary`) are German or English after `lang`, else the first Accept-Language tag, else German; the `*_code` fields beside them are stable. Segments are taken as stated in `segment_codes`, not looked up from the organization.
     *
     * @param {string} at - The instant validity windows are read at. Absent is now.
     * @param {string} channelId - The channel the question is asked for.
     * @param {string} contactId - The buying contact, if any.
     * @param {string} currency - A currency to price in instead of the market's, upper-case ISO 4217.
     * @param {Lang} lang - The language of the texts in the answer.
     * @param {string} market - The market code. Absent is the active market of the request.
     * @param {string} organizationId - The buying organization, if any.
     * @param {string} productId - The product. `product_id` or `sku` is required.
     * @param {number} quantity - The quantity the tier is chosen for. Absent is 1.
     * @param {string[]} segmentCodes - Segments the buyer is in, as codes.
     * @param {string} sku - The SKU, matched exactly, for entries that carry no product id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceCheckResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesCheck(at?: string, channelId?: string, contactId?: string, currency?: string, lang?: Lang, market?: string, organizationId?: string, productId?: string, quantity?: number, segmentCodes?: string[], sku?: string, idempotencyKey?: string): Promise<Models.PriceCheckResponse>;
    pricesCheck(
        paramsOrFirst?: { at?: string, channelId?: string, contactId?: string, currency?: string, lang?: Lang, market?: string, organizationId?: string, productId?: string, quantity?: number, segmentCodes?: string[], sku?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (Lang)?, (string)?, (string)?, (string)?, (number)?, (string[])?, (string)?, (string)?]    
    ): Promise<Models.PriceCheckResponse> {
        let params: { at?: string, channelId?: string, contactId?: string, currency?: string, lang?: Lang, market?: string, organizationId?: string, productId?: string, quantity?: number, segmentCodes?: string[], sku?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { at?: string, channelId?: string, contactId?: string, currency?: string, lang?: Lang, market?: string, organizationId?: string, productId?: string, quantity?: number, segmentCodes?: string[], sku?: string, idempotencyKey?: string };
        } else {
            params = {
                at: paramsOrFirst as string,
                channelId: rest[0] as string,
                contactId: rest[1] as string,
                currency: rest[2] as string,
                lang: rest[3] as Lang,
                market: rest[4] as string,
                organizationId: rest[5] as string,
                productId: rest[6] as string,
                quantity: rest[7] as number,
                segmentCodes: rest[8] as string[],
                sku: rest[9] as string,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const at = params.at;
        const channelId = params.channelId;
        const contactId = params.contactId;
        const currency = params.currency;
        const lang = params.lang;
        const market = params.market;
        const organizationId = params.organizationId;
        const productId = params.productId;
        const quantity = params.quantity;
        const segmentCodes = params.segmentCodes;
        const sku = params.sku;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/prices/check';
        const apiPayload: Payload = {};
        if (typeof at !== 'undefined') {
            apiPayload['at'] = at;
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
        if (typeof lang !== 'undefined') {
            apiPayload['lang'] = lang;
        }
        if (typeof market !== 'undefined') {
            apiPayload['market'] = market;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantity !== 'undefined') {
            apiPayload['quantity'] = quantity;
        }
        if (typeof segmentCodes !== 'undefined') {
            apiPayload['segment_codes'] = segmentCodes;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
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
     * The same add as `POST /prices/lists/{list_id}/entries`, with the list named in the body instead of the path — the address the Cockpit writes a new entry through, because a form knows the list as a field it filled in, not as part of a route. Every rule of the nested add applies unchanged: the product named for a SKU-only entry, the write rules, the trash check and the `price_list.entries_changed` event.
     * 
     * `price_list_id` is required and must name a list of this tenant; a list id nobody has answers 404 rather than attaching a price to nothing. The `unit_price` default of 0 warned about on the nested add applies here too.
     *
     * @param {string} params.priceListId - The price list this entry belongs to — its currency and tax basis are the ones the amount is quoted in.
     * @param {string} params.description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} params.discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} params.metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {number} params.priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} params.priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} params.priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} params.productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} params.quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} params.referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} params.sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} params.unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} params.unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} params.validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} params.validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     */
    pricesEntryCreate(params: { priceListId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.PriceEntry>;
    /**
     * The same add as `POST /prices/lists/{list_id}/entries`, with the list named in the body instead of the path — the address the Cockpit writes a new entry through, because a form knows the list as a field it filled in, not as part of a route. Every rule of the nested add applies unchanged: the product named for a SKU-only entry, the write rules, the trash check and the `price_list.entries_changed` event.
     * 
     * `price_list_id` is required and must name a list of this tenant; a list id nobody has answers 404 rather than attaching a price to nothing. The `unit_price` default of 0 warned about on the nested add applies here too.
     *
     * @param {string} priceListId - The price list this entry belongs to — its currency and tax basis are the ones the amount is quoted in.
     * @param {string} description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {number} priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntryCreate(priceListId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.PriceEntry>;
    pricesEntryCreate(
        paramsOrFirst: { priceListId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (object)?, (number)?, (string)?, (PriceEntryType)?, (string)?, (number)?, (number)?, (string)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceEntry> {
        let params: { priceListId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { priceListId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                priceListId: paramsOrFirst as string,
                description: rest[0] as string,
                discountPercent: rest[1] as number,
                metadata: rest[2] as object,
                priceQuantity: rest[3] as number,
                priceQuantityUnit: rest[4] as string,
                priceType: rest[5] as PriceEntryType,
                productId: rest[6] as string,
                quantityMin: rest[7] as number,
                referencePrice: rest[8] as number,
                sku: rest[9] as string,
                unit: rest[10] as string,
                unitPrice: rest[11] as number,
                validFrom: rest[12] as string,
                validUntil: rest[13] as string,
                idempotencyKey: rest[14] as string            
            };
        }
        
        const priceListId = params.priceListId;
        const description = params.description;
        const discountPercent = params.discountPercent;
        const metadata = params.metadata;
        const priceQuantity = params.priceQuantity;
        const priceQuantityUnit = params.priceQuantityUnit;
        const priceType = params.priceType;
        const productId = params.productId;
        const quantityMin = params.quantityMin;
        const referencePrice = params.referencePrice;
        const sku = params.sku;
        const unit = params.unit;
        const unitPrice = params.unitPrice;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof priceListId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "priceListId"');
        }

        const apiPath = '/v1/prices/entries';
        const apiPayload: Payload = {};
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof priceListId !== 'undefined') {
            apiPayload['price_list_id'] = priceListId;
        }
        if (typeof priceQuantity !== 'undefined') {
            apiPayload['price_quantity'] = priceQuantity;
        }
        if (typeof priceQuantityUnit !== 'undefined') {
            apiPayload['price_quantity_unit'] = priceQuantityUnit;
        }
        if (typeof priceType !== 'undefined') {
            apiPayload['price_type'] = priceType;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantityMin !== 'undefined') {
            apiPayload['quantity_min'] = quantityMin;
        }
        if (typeof referencePrice !== 'undefined') {
            apiPayload['reference_price'] = referencePrice;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * A one-off, by-hand migration (RAD-387). An entry may name its item by SKU alone, and such an entry shows no product in any list that labels it by product. Since 3.4.0 an entry written through this app is linked when it is written; this route links the entries written before that, across every list of the tenant.
     * 
     * It walks the entries that carry a SKU and no `product_id`, in id order, and asks the products app (`products.batch`) which product carries each SKU — an exact match. Caller-driven and chunked: one call works for about six seconds and answers a `cursor`; send it back until `done` is true.
     * 
     * `dry_run` defaults to TRUE, so a call that forgets it writes nothing and answers what it would link. A real run (`dry_run: false`) writes each link with a compare-and-set on `product_id is null`: an entry somebody linked in the meantime keeps its link, and a second run links nothing twice. A SKU the catalogue does not know is left as it is and named in `unresolved_skus`; an entry of a list in the trash is counted under `in_trash` and not written until the list is restored.
     * 
     * A real run publishes one `price_list.entries_changed` (operation `link_products`) per list it linked rungs of: a resolve by product id finds those rungs from now on.
     *
     * @param {string} params.cursor - Where to resume: the `cursor` the previous call answered. Omit it, or send null, to start at the first entry.
     * @param {boolean} params.dryRun - True (the default) writes nothing and answers what a real run would link.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntryProductLinkResult>}
     */
    pricesEntriesMigrateProducts(params?: { cursor?: string, dryRun?: boolean, idempotencyKey?: string }): Promise<Models.PriceEntryProductLinkResult>;
    /**
     * A one-off, by-hand migration (RAD-387). An entry may name its item by SKU alone, and such an entry shows no product in any list that labels it by product. Since 3.4.0 an entry written through this app is linked when it is written; this route links the entries written before that, across every list of the tenant.
     * 
     * It walks the entries that carry a SKU and no `product_id`, in id order, and asks the products app (`products.batch`) which product carries each SKU — an exact match. Caller-driven and chunked: one call works for about six seconds and answers a `cursor`; send it back until `done` is true.
     * 
     * `dry_run` defaults to TRUE, so a call that forgets it writes nothing and answers what it would link. A real run (`dry_run: false`) writes each link with a compare-and-set on `product_id is null`: an entry somebody linked in the meantime keeps its link, and a second run links nothing twice. A SKU the catalogue does not know is left as it is and named in `unresolved_skus`; an entry of a list in the trash is counted under `in_trash` and not written until the list is restored.
     * 
     * A real run publishes one `price_list.entries_changed` (operation `link_products`) per list it linked rungs of: a resolve by product id finds those rungs from now on.
     *
     * @param {string} cursor - Where to resume: the `cursor` the previous call answered. Omit it, or send null, to start at the first entry.
     * @param {boolean} dryRun - True (the default) writes nothing and answers what a real run would link.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntryProductLinkResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesMigrateProducts(cursor?: string, dryRun?: boolean, idempotencyKey?: string): Promise<Models.PriceEntryProductLinkResult>;
    pricesEntriesMigrateProducts(
        paramsOrFirst?: { cursor?: string, dryRun?: boolean, idempotencyKey?: string } | string,
        ...rest: [(boolean)?, (string)?]    
    ): Promise<Models.PriceEntryProductLinkResult> {
        let params: { cursor?: string, dryRun?: boolean, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { cursor?: string, dryRun?: boolean, idempotencyKey?: string };
        } else {
            params = {
                cursor: paramsOrFirst as string,
                dryRun: rest[0] as boolean,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const cursor = params.cursor;
        const dryRun = params.dryRun;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/prices/entries/migrate-products';
        const apiPayload: Payload = {};
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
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
     * The same delete as `DELETE /prices/lists/{list_id}/entries/{id}`, addressed by the entry alone — the address the Cockpit removes an entry through. What removing a tier does to the price a buyer sees is described there: below the first remaining tier the first one applies, and an item whose last tier goes falls through to the next list or comes back on request, never €0.
     *
     * @param {string} params.id - The price entry, by id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceDeleted>}
     */
    pricesEntryDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.PriceDeleted>;
    /**
     * The same delete as `DELETE /prices/lists/{list_id}/entries/{id}`, addressed by the entry alone — the address the Cockpit removes an entry through. What removing a tier does to the price a buyer sees is described there: below the first remaining tier the first one applies, and an item whose last tier goes falls through to the next list or comes back on request, never €0.
     *
     * @param {string} id - The price entry, by id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntryDelete(id: string, idempotencyKey?: string): Promise<Models.PriceDeleted>;
    pricesEntryDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.PriceDeleted> {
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

        const apiPath = '/v1/prices/entries/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The same partial update as `PUT /prices/lists/{list_id}/entries/{id}`, addressed by the entry alone — the address every Cockpit surface writes an entry through, a single edited cell as much as the edit form, because a surface writing one entry always knows its id and not always its list. Send only what changes; `null` clears an optional field. An entry left without a product names the catalogue product of its SKU, as on the nested update.
     * 
     * An entry stays on its list: `price_list_id` may be echoed as stored and is refused with 400 `entry_list_fixed` when it names another list, because the amount is quoted in the list's currency and on its basis and a move would reinterpret it.
     *
     * @param {string} params.id - The price entry, by id.
     * @param {string} params.description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} params.discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} params.metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {string} params.priceListId - Echo only: the list the entry is on. Another list is refused with 400 `entry_list_fixed` — an entry stays on its list.
     * @param {number} params.priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} params.priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} params.priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} params.productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} params.quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} params.referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} params.sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} params.unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} params.unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} params.validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} params.validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     */
    pricesEntryUpdate(params: { id: string, description?: string, discountPercent?: number, metadata?: object, priceListId?: string, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.PriceEntry>;
    /**
     * The same partial update as `PUT /prices/lists/{list_id}/entries/{id}`, addressed by the entry alone — the address every Cockpit surface writes an entry through, a single edited cell as much as the edit form, because a surface writing one entry always knows its id and not always its list. Send only what changes; `null` clears an optional field. An entry left without a product names the catalogue product of its SKU, as on the nested update.
     * 
     * An entry stays on its list: `price_list_id` may be echoed as stored and is refused with 400 `entry_list_fixed` when it names another list, because the amount is quoted in the list's currency and on its basis and a move would reinterpret it.
     *
     * @param {string} id - The price entry, by id.
     * @param {string} description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {string} priceListId - Echo only: the list the entry is on. Another list is refused with 400 `entry_list_fixed` — an entry stays on its list.
     * @param {number} priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntryUpdate(id: string, description?: string, discountPercent?: number, metadata?: object, priceListId?: string, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.PriceEntry>;
    pricesEntryUpdate(
        paramsOrFirst: { id: string, description?: string, discountPercent?: number, metadata?: object, priceListId?: string, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (object)?, (string)?, (number)?, (string)?, (PriceEntryType)?, (string)?, (number)?, (number)?, (string)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceEntry> {
        let params: { id: string, description?: string, discountPercent?: number, metadata?: object, priceListId?: string, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, description?: string, discountPercent?: number, metadata?: object, priceListId?: string, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                description: rest[0] as string,
                discountPercent: rest[1] as number,
                metadata: rest[2] as object,
                priceListId: rest[3] as string,
                priceQuantity: rest[4] as number,
                priceQuantityUnit: rest[5] as string,
                priceType: rest[6] as PriceEntryType,
                productId: rest[7] as string,
                quantityMin: rest[8] as number,
                referencePrice: rest[9] as number,
                sku: rest[10] as string,
                unit: rest[11] as string,
                unitPrice: rest[12] as number,
                validFrom: rest[13] as string,
                validUntil: rest[14] as string,
                idempotencyKey: rest[15] as string            
            };
        }
        
        const id = params.id;
        const description = params.description;
        const discountPercent = params.discountPercent;
        const metadata = params.metadata;
        const priceListId = params.priceListId;
        const priceQuantity = params.priceQuantity;
        const priceQuantityUnit = params.priceQuantityUnit;
        const priceType = params.priceType;
        const productId = params.productId;
        const quantityMin = params.quantityMin;
        const referencePrice = params.referencePrice;
        const sku = params.sku;
        const unit = params.unit;
        const unitPrice = params.unitPrice;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/prices/entries/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof priceListId !== 'undefined') {
            apiPayload['price_list_id'] = priceListId;
        }
        if (typeof priceQuantity !== 'undefined') {
            apiPayload['price_quantity'] = priceQuantity;
        }
        if (typeof priceQuantityUnit !== 'undefined') {
            apiPayload['price_quantity_unit'] = priceQuantityUnit;
        }
        if (typeof priceType !== 'undefined') {
            apiPayload['price_type'] = priceType;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantityMin !== 'undefined') {
            apiPayload['quantity_min'] = quantityMin;
        }
        if (typeof referencePrice !== 'undefined') {
            apiPayload['reference_price'] = referencePrice;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * One page of the tenant's price list HEADERS — code, currency, tax basis, status, priority, validity window, buyer scope and the default flag. Never the prices themselves: those are a separate page per list (`GET /prices/lists/{list_id}/entries`).
     * 
     * Every filter is an EXACT match on a column, ANDed together; a query key that is not a column is dropped in silence, which is why the answer echoes `filter`. The scope, currency and status filters are the useful ones, because between them they narrow the set to the candidates a resolve call in a given currency for a given buyer can draw on at all.
     * 
     * Market is deliberately not among them: a list is scoped to a market by an assignment, not a column, and the `X-Revenexx-Market` header is what narrows the set — this admin listing shows the tenant's lists whatever their market.
     *
     * @param {string} params.id - Filter to one list by id. The same row `GET /prices/lists/{id}` returns, in page form.
     * @param {string} params.code - Filter by the exact list code — the unique per-tenant handle every integration joins on.
     * @param {string} params.name - Filter by the exact operator-facing name. Exact match, not a search: prefer `code`.
     * @param {string} params.description - Filter by the exact description text. Exact match, not a search.
     * @param {string} params.currency - Filter to one ISO 4217 currency. Resolution only ever considers lists in the currency of the call, so this is how to see the set a given quote can draw on.
     * @param {PriceListStatus} params.status - Filter by status. Only `active` lists take part in resolution, so `?status=active` is the candidate set.
     * @param {PriceListKind} params.kind - Filter by kind. `?kind=promotion` is every promotion list — the lists whose win makes resolve answer a compare price with reason `promotion`.
     * @param {number} params.priority - Filter to one exact priority value — the tie-break within a specificity group.
     * @param {boolean} params.isDefault - Filter to the default list — the one `prices.lists.make-default` moves the flag onto. `?is_default=true` should answer exactly one row; two is the state that leaves a tie unsettled.
     * @param {PriceListTaxBasis} params.taxBasis - Filter by declared basis. `?tax_basis=` cannot select the lists that state NONE (a filter is an equality, never a null test) — those are the lists that inherit the tenant’s `tax_inclusive_default`, and the resolve answer names them with `tax_basis_source: "tenant"`.
     * @param {boolean} params.taxIncluded - Filter by the legacy gross mirror. `?tax_included=true` finds the lists whose basis was stated the old way.
     * @param {boolean} params.requiresAuth - Filter to the lists that resolve only for an authenticated buyer — what an anonymous storefront will never see.
     * @param {string} params.contactId - Filter to the lists scoped to one contact — the most specific buyer scope there is.
     * @param {string} params.organizationId - Filter to the lists scoped to one organization.
     * @param {string} params.segmentCode - Filter to the lists scoped to one buyer segment — the graduated price book a whole group of organizations is on. Exact match on the segment’s own code; a list scoped to no segment is never answered by it.
     * @param {string} params.channelId - Filter to the lists scoped to one sales channel.
     * @param {string} params.validFrom - Exact equality on the start of the list’s validity window — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.validUntil - Exact equality on the end of the list’s validity window — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.createdAt - Exact equality on the creation instant — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.updatedAt - Exact equality on the last change — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.externalId - Filter by the key the system that OWNS the price list knows it by — how an import finds the row it wrote last run. Exact match; a price list maintained here carries none and is never answered by it.
     * @param {string} params.sourceSyncedAt - Filter to the price lists last confirmed against their source at exactly this instant. A filter is an equality, so bounding a period means sorting with `order` and paging.
     * @param {PriceListTrashed} params.trashed - Which lists the page holds with respect to the trash: `exclude` (default) leaves lists in the trash out, `only` answers the trash itself, `include` answers both. Anything else is refused with 400 `invalid_trashed`.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { channel_id?: string; code?: string; contact_id?: string; created_at?: string; currency?: string; description?: string; external_id?: string; id?: string; is_default?: string; kind?: string; name?: string; organization_id?: string; priority?: string; requires_auth?: string; segment_code?: string; source_synced_at?: string; status?: string; tax_basis?: string; tax_included?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceList[]; page?: Models.PricePage }>}
     */
    pricesListsList(params?: { id?: string, code?: string, name?: string, description?: string, currency?: string, status?: PriceListStatus, kind?: PriceListKind, priority?: number, isDefault?: boolean, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, requiresAuth?: boolean, contactId?: string, organizationId?: string, segmentCode?: string, channelId?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, trashed?: PriceListTrashed, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { channel_id?: string; code?: string; contact_id?: string; created_at?: string; currency?: string; description?: string; external_id?: string; id?: string; is_default?: string; kind?: string; name?: string; organization_id?: string; priority?: string; requires_auth?: string; segment_code?: string; source_synced_at?: string; status?: string; tax_basis?: string; tax_included?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceList[]; page?: Models.PricePage }>;
    /**
     * One page of the tenant's price list HEADERS — code, currency, tax basis, status, priority, validity window, buyer scope and the default flag. Never the prices themselves: those are a separate page per list (`GET /prices/lists/{list_id}/entries`).
     * 
     * Every filter is an EXACT match on a column, ANDed together; a query key that is not a column is dropped in silence, which is why the answer echoes `filter`. The scope, currency and status filters are the useful ones, because between them they narrow the set to the candidates a resolve call in a given currency for a given buyer can draw on at all.
     * 
     * Market is deliberately not among them: a list is scoped to a market by an assignment, not a column, and the `X-Revenexx-Market` header is what narrows the set — this admin listing shows the tenant's lists whatever their market.
     *
     * @param {string} id - Filter to one list by id. The same row `GET /prices/lists/{id}` returns, in page form.
     * @param {string} code - Filter by the exact list code — the unique per-tenant handle every integration joins on.
     * @param {string} name - Filter by the exact operator-facing name. Exact match, not a search: prefer `code`.
     * @param {string} description - Filter by the exact description text. Exact match, not a search.
     * @param {string} currency - Filter to one ISO 4217 currency. Resolution only ever considers lists in the currency of the call, so this is how to see the set a given quote can draw on.
     * @param {PriceListStatus} status - Filter by status. Only `active` lists take part in resolution, so `?status=active` is the candidate set.
     * @param {PriceListKind} kind - Filter by kind. `?kind=promotion` is every promotion list — the lists whose win makes resolve answer a compare price with reason `promotion`.
     * @param {number} priority - Filter to one exact priority value — the tie-break within a specificity group.
     * @param {boolean} isDefault - Filter to the default list — the one `prices.lists.make-default` moves the flag onto. `?is_default=true` should answer exactly one row; two is the state that leaves a tie unsettled.
     * @param {PriceListTaxBasis} taxBasis - Filter by declared basis. `?tax_basis=` cannot select the lists that state NONE (a filter is an equality, never a null test) — those are the lists that inherit the tenant’s `tax_inclusive_default`, and the resolve answer names them with `tax_basis_source: "tenant"`.
     * @param {boolean} taxIncluded - Filter by the legacy gross mirror. `?tax_included=true` finds the lists whose basis was stated the old way.
     * @param {boolean} requiresAuth - Filter to the lists that resolve only for an authenticated buyer — what an anonymous storefront will never see.
     * @param {string} contactId - Filter to the lists scoped to one contact — the most specific buyer scope there is.
     * @param {string} organizationId - Filter to the lists scoped to one organization.
     * @param {string} segmentCode - Filter to the lists scoped to one buyer segment — the graduated price book a whole group of organizations is on. Exact match on the segment’s own code; a list scoped to no segment is never answered by it.
     * @param {string} channelId - Filter to the lists scoped to one sales channel.
     * @param {string} validFrom - Exact equality on the start of the list’s validity window — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} validUntil - Exact equality on the end of the list’s validity window — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} createdAt - Exact equality on the creation instant — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} updatedAt - Exact equality on the last change — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} externalId - Filter by the key the system that OWNS the price list knows it by — how an import finds the row it wrote last run. Exact match; a price list maintained here carries none and is never answered by it.
     * @param {string} sourceSyncedAt - Filter to the price lists last confirmed against their source at exactly this instant. A filter is an equality, so bounding a period means sorting with `order` and paging.
     * @param {PriceListTrashed} trashed - Which lists the page holds with respect to the trash: `exclude` (default) leaves lists in the trash out, `only` answers the trash itself, `include` answers both. Anything else is refused with 400 `invalid_trashed`.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { channel_id?: string; code?: string; contact_id?: string; created_at?: string; currency?: string; description?: string; external_id?: string; id?: string; is_default?: string; kind?: string; name?: string; organization_id?: string; priority?: string; requires_auth?: string; segment_code?: string; source_synced_at?: string; status?: string; tax_basis?: string; tax_included?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceList[]; page?: Models.PricePage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsList(id?: string, code?: string, name?: string, description?: string, currency?: string, status?: PriceListStatus, kind?: PriceListKind, priority?: number, isDefault?: boolean, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, requiresAuth?: boolean, contactId?: string, organizationId?: string, segmentCode?: string, channelId?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, trashed?: PriceListTrashed, limit?: number, offset?: number, order?: string): Promise<{ filter?: { channel_id?: string; code?: string; contact_id?: string; created_at?: string; currency?: string; description?: string; external_id?: string; id?: string; is_default?: string; kind?: string; name?: string; organization_id?: string; priority?: string; requires_auth?: string; segment_code?: string; source_synced_at?: string; status?: string; tax_basis?: string; tax_included?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceList[]; page?: Models.PricePage }>;
    pricesListsList(
        paramsOrFirst?: { id?: string, code?: string, name?: string, description?: string, currency?: string, status?: PriceListStatus, kind?: PriceListKind, priority?: number, isDefault?: boolean, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, requiresAuth?: boolean, contactId?: string, organizationId?: string, segmentCode?: string, channelId?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, trashed?: PriceListTrashed, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (PriceListStatus)?, (PriceListKind)?, (number)?, (boolean)?, (PriceListTaxBasis)?, (boolean)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (PriceListTrashed)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { channel_id?: string; code?: string; contact_id?: string; created_at?: string; currency?: string; description?: string; external_id?: string; id?: string; is_default?: string; kind?: string; name?: string; organization_id?: string; priority?: string; requires_auth?: string; segment_code?: string; source_synced_at?: string; status?: string; tax_basis?: string; tax_included?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceList[]; page?: Models.PricePage }> {
        let params: { id?: string, code?: string, name?: string, description?: string, currency?: string, status?: PriceListStatus, kind?: PriceListKind, priority?: number, isDefault?: boolean, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, requiresAuth?: boolean, contactId?: string, organizationId?: string, segmentCode?: string, channelId?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, trashed?: PriceListTrashed, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, code?: string, name?: string, description?: string, currency?: string, status?: PriceListStatus, kind?: PriceListKind, priority?: number, isDefault?: boolean, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, requiresAuth?: boolean, contactId?: string, organizationId?: string, segmentCode?: string, channelId?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, trashed?: PriceListTrashed, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                code: rest[0] as string,
                name: rest[1] as string,
                description: rest[2] as string,
                currency: rest[3] as string,
                status: rest[4] as PriceListStatus,
                kind: rest[5] as PriceListKind,
                priority: rest[6] as number,
                isDefault: rest[7] as boolean,
                taxBasis: rest[8] as PriceListTaxBasis,
                taxIncluded: rest[9] as boolean,
                requiresAuth: rest[10] as boolean,
                contactId: rest[11] as string,
                organizationId: rest[12] as string,
                segmentCode: rest[13] as string,
                channelId: rest[14] as string,
                validFrom: rest[15] as string,
                validUntil: rest[16] as string,
                createdAt: rest[17] as string,
                updatedAt: rest[18] as string,
                externalId: rest[19] as string,
                sourceSyncedAt: rest[20] as string,
                trashed: rest[21] as PriceListTrashed,
                limit: rest[22] as number,
                offset: rest[23] as number,
                order: rest[24] as string            
            };
        }
        
        const id = params.id;
        const code = params.code;
        const name = params.name;
        const description = params.description;
        const currency = params.currency;
        const status = params.status;
        const kind = params.kind;
        const priority = params.priority;
        const isDefault = params.isDefault;
        const taxBasis = params.taxBasis;
        const taxIncluded = params.taxIncluded;
        const requiresAuth = params.requiresAuth;
        const contactId = params.contactId;
        const organizationId = params.organizationId;
        const segmentCode = params.segmentCode;
        const channelId = params.channelId;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const trashed = params.trashed;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/prices/lists';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "priority", priority);
        Client.appendQuery(uri, "is_default", isDefault);
        Client.appendQuery(uri, "tax_basis", taxBasis);
        Client.appendQuery(uri, "tax_included", taxIncluded);
        Client.appendQuery(uri, "requires_auth", requiresAuth);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "segment_code", segmentCode);
        Client.appendQuery(uri, "channel_id", channelId);
        Client.appendQuery(uri, "valid_from", validFrom);
        Client.appendQuery(uri, "valid_until", validUntil);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
        Client.appendQuery(uri, "trashed", trashed);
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
     * Opens an empty book, and states in one row the four things that decide whether it will ever price anything: its currency, its priority within a specificity group, its validity window, and its buyer scope (contact, organization or channel — leave all three empty for a list open to everyone).
     * 
     * `code` and `name` are the only fields required — they are the two columns with no default — and `code` is unique per tenant, so a code already in use is a 409 rather than an overwrite of prices somebody is selling on.
     * 
     * Everything else has a default, and two of them are worth choosing rather than accepting. `currency` defaults to EUR and is the currency of every amount in the list, since entries carry none; a resolve call only considers lists in the currency it is asked about, and nothing is ever converted. `tax_basis` defaults to NOTHING, which means the amounts inherit the tenant's `tax_inclusive_default` — state net or gross here and the answer stops depending on a tenant setting somebody may change later.
     * 
     * `is_default: true` is taken only while no list of the tenant carries the flag — the first list, the seed. Once a default exists the create is refused with 409 `default_exists`: create the list without the flag, then move it with `POST /prices/lists/{list_id}/make-default`, which demotes the incumbent in the same call. That is what keeps the flag on exactly one list.
     * 
     * A new list prices nothing at all until it has entries, so it is inert until you add them — which makes it safe to create one ahead of the prices that will fill it.
     *
     * @param {string} params.code - Unique list code per tenant — the handle every import and integration addresses this list by. A code already in use answers 409.
     * @param {string} params.name - Operator-facing name, shown wherever a human picks a list.
     * @param {string} params.channelId - Scope: only this sales channel. Beats the open lists, loses to contact, organization and segment.
     * @param {string} params.contactId - Scope: only this contact. The most specific scope there is — it beats organization, channel and every open list, whatever their priority.
     * @param {string} params.currency - ISO 4217 code (default EUR) — the currency of EVERY amount in this list, since entries carry none of their own. Resolution only considers lists matching the currency of the call; nothing is ever converted.
     * @param {string} params.description - Free text for whoever maintains the list — why it exists and who it is for. Never shown to a buyer.
     * @param {boolean} params.isDefault - The fallback list. Within its group it sorts LAST, so it wins only where nothing more specific priced the item. Taken on a create only while no list carries the flag (409 default_exists otherwise); a change may restate it but never move it (400 default_via_make_default). prices.lists.make-default moves it.
     * @param {PriceListKind} params.kind - Default 'standard'. 'promotion' marks the list's prices as a promotion: when it prices an item, resolve can answer the price without any promotion list as the compare price (setting compare_price_promotion). Anything else is refused with 400 invalid_kind.
     * @param {object} params.labels - Localised names, keyed by language tag — {"de": "Händlerpreise", "en": "Dealer prices"}. Omit to show `name` everywhere.
     * @param {object} params.metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours — ERP provenance is the usual content.
     * @param {string} params.organizationId - Scope: only buyers of this organization. Beats channel-scoped and open lists.
     * @param {number} params.priority - Tie-break WITHIN a specificity group (higher wins, default 0). It never beats scope: an organization list at 0 still wins over an open list at 100.
     * @param {boolean} params.requiresAuth - Gate: when true the list resolves only for an authenticated buyer (contact or organization context); anonymous resolve calls get on_request. Default false (open to everyone).
     * @param {string} params.segmentCode - Scope: every buyer in this buyer segment — a GROUP of organizations, which is how a graduated price book is expressed without one list per organization. The segment’s own code, matched exactly against the segment_codes a resolve call states. Ranks between organization and channel.
     * @param {PriceListStatus} params.status - Default 'active' — only active lists resolve. 'inactive' retires a list without deleting its prices.
     * @param {PriceListTaxBasis} params.taxBasis - Whether the amounts in this list are net (tax excluded) or gross (tax included) — the one fact a price cannot be without. Omit (null) to inherit the tenant's tax_inclusive_default setting; the resolve answer names which of the two decided under tax_basis_source.
     * @param {boolean} params.taxIncluded - LEGACY mirror of tax_basis. false is the column default and is NOT read as a statement of intent; true is read as gross, and only where tax_basis is null. Prefer tax_basis.
     * @param {string} params.validFrom - Start of the validity window of the WHOLE list (ISO 8601); null = open-ended. Outside it the list is not a candidate at all.
     * @param {string} params.validUntil - End of the validity window of the whole list; null = open-ended. Lets a season expire on its own instead of being deactivated by hand.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceList>}
     */
    pricesListsCreate(params: { code: string, name: string, channelId?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.PriceList>;
    /**
     * Opens an empty book, and states in one row the four things that decide whether it will ever price anything: its currency, its priority within a specificity group, its validity window, and its buyer scope (contact, organization or channel — leave all three empty for a list open to everyone).
     * 
     * `code` and `name` are the only fields required — they are the two columns with no default — and `code` is unique per tenant, so a code already in use is a 409 rather than an overwrite of prices somebody is selling on.
     * 
     * Everything else has a default, and two of them are worth choosing rather than accepting. `currency` defaults to EUR and is the currency of every amount in the list, since entries carry none; a resolve call only considers lists in the currency it is asked about, and nothing is ever converted. `tax_basis` defaults to NOTHING, which means the amounts inherit the tenant's `tax_inclusive_default` — state net or gross here and the answer stops depending on a tenant setting somebody may change later.
     * 
     * `is_default: true` is taken only while no list of the tenant carries the flag — the first list, the seed. Once a default exists the create is refused with 409 `default_exists`: create the list without the flag, then move it with `POST /prices/lists/{list_id}/make-default`, which demotes the incumbent in the same call. That is what keeps the flag on exactly one list.
     * 
     * A new list prices nothing at all until it has entries, so it is inert until you add them — which makes it safe to create one ahead of the prices that will fill it.
     *
     * @param {string} code - Unique list code per tenant — the handle every import and integration addresses this list by. A code already in use answers 409.
     * @param {string} name - Operator-facing name, shown wherever a human picks a list.
     * @param {string} channelId - Scope: only this sales channel. Beats the open lists, loses to contact, organization and segment.
     * @param {string} contactId - Scope: only this contact. The most specific scope there is — it beats organization, channel and every open list, whatever their priority.
     * @param {string} currency - ISO 4217 code (default EUR) — the currency of EVERY amount in this list, since entries carry none of their own. Resolution only considers lists matching the currency of the call; nothing is ever converted.
     * @param {string} description - Free text for whoever maintains the list — why it exists and who it is for. Never shown to a buyer.
     * @param {boolean} isDefault - The fallback list. Within its group it sorts LAST, so it wins only where nothing more specific priced the item. Taken on a create only while no list carries the flag (409 default_exists otherwise); a change may restate it but never move it (400 default_via_make_default). prices.lists.make-default moves it.
     * @param {PriceListKind} kind - Default 'standard'. 'promotion' marks the list's prices as a promotion: when it prices an item, resolve can answer the price without any promotion list as the compare price (setting compare_price_promotion). Anything else is refused with 400 invalid_kind.
     * @param {object} labels - Localised names, keyed by language tag — {"de": "Händlerpreise", "en": "Dealer prices"}. Omit to show `name` everywhere.
     * @param {object} metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours — ERP provenance is the usual content.
     * @param {string} organizationId - Scope: only buyers of this organization. Beats channel-scoped and open lists.
     * @param {number} priority - Tie-break WITHIN a specificity group (higher wins, default 0). It never beats scope: an organization list at 0 still wins over an open list at 100.
     * @param {boolean} requiresAuth - Gate: when true the list resolves only for an authenticated buyer (contact or organization context); anonymous resolve calls get on_request. Default false (open to everyone).
     * @param {string} segmentCode - Scope: every buyer in this buyer segment — a GROUP of organizations, which is how a graduated price book is expressed without one list per organization. The segment’s own code, matched exactly against the segment_codes a resolve call states. Ranks between organization and channel.
     * @param {PriceListStatus} status - Default 'active' — only active lists resolve. 'inactive' retires a list without deleting its prices.
     * @param {PriceListTaxBasis} taxBasis - Whether the amounts in this list are net (tax excluded) or gross (tax included) — the one fact a price cannot be without. Omit (null) to inherit the tenant's tax_inclusive_default setting; the resolve answer names which of the two decided under tax_basis_source.
     * @param {boolean} taxIncluded - LEGACY mirror of tax_basis. false is the column default and is NOT read as a statement of intent; true is read as gross, and only where tax_basis is null. Prefer tax_basis.
     * @param {string} validFrom - Start of the validity window of the WHOLE list (ISO 8601); null = open-ended. Outside it the list is not a candidate at all.
     * @param {string} validUntil - End of the validity window of the whole list; null = open-ended. Lets a season expire on its own instead of being deactivated by hand.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsCreate(code: string, name: string, channelId?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.PriceList>;
    pricesListsCreate(
        paramsOrFirst: { code: string, name: string, channelId?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (PriceListKind)?, (object)?, (object)?, (string)?, (number)?, (boolean)?, (string)?, (PriceListStatus)?, (PriceListTaxBasis)?, (boolean)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceList> {
        let params: { code: string, name: string, channelId?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { code: string, name: string, channelId?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                code: paramsOrFirst as string,
                name: rest[0] as string,
                channelId: rest[1] as string,
                contactId: rest[2] as string,
                currency: rest[3] as string,
                description: rest[4] as string,
                isDefault: rest[5] as boolean,
                kind: rest[6] as PriceListKind,
                labels: rest[7] as object,
                metadata: rest[8] as object,
                organizationId: rest[9] as string,
                priority: rest[10] as number,
                requiresAuth: rest[11] as boolean,
                segmentCode: rest[12] as string,
                status: rest[13] as PriceListStatus,
                taxBasis: rest[14] as PriceListTaxBasis,
                taxIncluded: rest[15] as boolean,
                validFrom: rest[16] as string,
                validUntil: rest[17] as string,
                idempotencyKey: rest[18] as string            
            };
        }
        
        const code = params.code;
        const name = params.name;
        const channelId = params.channelId;
        const contactId = params.contactId;
        const currency = params.currency;
        const description = params.description;
        const isDefault = params.isDefault;
        const kind = params.kind;
        const labels = params.labels;
        const metadata = params.metadata;
        const organizationId = params.organizationId;
        const priority = params.priority;
        const requiresAuth = params.requiresAuth;
        const segmentCode = params.segmentCode;
        const status = params.status;
        const taxBasis = params.taxBasis;
        const taxIncluded = params.taxIncluded;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/prices/lists';
        const apiPayload: Payload = {};
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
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
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof requiresAuth !== 'undefined') {
            apiPayload['requires_auth'] = requiresAuth;
        }
        if (typeof segmentCode !== 'undefined') {
            apiPayload['segment_code'] = segmentCode;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof taxBasis !== 'undefined') {
            apiPayload['tax_basis'] = taxBasis;
        }
        if (typeof taxIncluded !== 'undefined') {
            apiPayload['tax_included'] = taxIncluded;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * Gives a tenant the one open list every tenant needs, so nothing has to exist before the first price can be written. Almost nobody calls it: the app runs it by itself on `app.installed`, and the route is the manual re-run — for a tenant installed before that hook existed, or one whose standard list was deleted. Because it is idempotent it is also safe to call from a provisioning script that cannot know which of the two is the case.
     * 
     * What it writes comes from settings, not from constants: the code is the tenant's `default_price_list_code`, the currency its `default_currency`, and the seeded list STATES its tax basis from `tax_inclusive_default` instead of inheriting it, because the one list every tenant gets should not be the ambiguous one.
     * 
     * Idempotent twice over — by that code, and by the existence of ANY default list. So calling it repeatedly is free, changing `default_price_list_code` later never produces a second list, and a tenant that has made some other list the default is left exactly as it is (the answer names that list under `existing`). It writes nothing else: it never demotes, never touches entries, and never repairs a list that is already there.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListDefaultsResponse>}
     */
    pricesListsDefaults(params?: { idempotencyKey?: string }): Promise<Models.PriceListDefaultsResponse>;
    /**
     * Gives a tenant the one open list every tenant needs, so nothing has to exist before the first price can be written. Almost nobody calls it: the app runs it by itself on `app.installed`, and the route is the manual re-run — for a tenant installed before that hook existed, or one whose standard list was deleted. Because it is idempotent it is also safe to call from a provisioning script that cannot know which of the two is the case.
     * 
     * What it writes comes from settings, not from constants: the code is the tenant's `default_price_list_code`, the currency its `default_currency`, and the seeded list STATES its tax basis from `tax_inclusive_default` instead of inheriting it, because the one list every tenant gets should not be the ambiguous one.
     * 
     * Idempotent twice over — by that code, and by the existence of ANY default list. So calling it repeatedly is free, changing `default_price_list_code` later never produces a second list, and a tenant that has made some other list the default is left exactly as it is (the answer names that list under `existing`). It writes nothing else: it never demotes, never touches entries, and never repairs a list that is already there.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListDefaultsResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsDefaults(idempotencyKey?: string): Promise<Models.PriceListDefaultsResponse>;
    pricesListsDefaults(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.PriceListDefaultsResponse> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/prices/lists/defaults';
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
     * Empties the trash: each list in it is deleted for good on its own, exactly as a second delete would, and a list something still needs stays with its reason. The answer lists both halves, so a partial success is visible. Nothing is recoverable afterwards.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListEmptyTrashResponse>}
     */
    pricesListsEmptyTrash(params: { data: object, idempotencyKey?: string }): Promise<Models.PriceListEmptyTrashResponse>;
    /**
     * Empties the trash: each list in it is deleted for good on its own, exactly as a second delete would, and a list something still needs stays with its reason. The answer lists both halves, so a partial success is visible. Nothing is recoverable afterwards.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListEmptyTrashResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsEmptyTrash(data: object, idempotencyKey?: string): Promise<Models.PriceListEmptyTrashResponse>;
    pricesListsEmptyTrash(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.PriceListEmptyTrashResponse> {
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

        const apiPath = '/v1/prices/lists/trash/empty';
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
     * The first delete moves the list to the TRASH: it keeps its entries, prices nothing from the next resolve call on, is left out of the list read, refuses every write, and keeps its code reserved. The answer counts the entries that stay with it under `warnings`. Only the default list is refused (409 `default_price_list`) — every fallback price comes from it, so make another list the default first.
     * 
     * A delete of a list that is already in the trash deletes it for good. Only then do its entries go — `price_entries.price_list_id` cascades — and only then does `price_list.deleted` fire. Carts, quotes and orders carry the resolved price as a snapshot and no list id, so nothing elsewhere blocks it. The daily purge does the same after the tenant's trash retention.
     * 
     * This is still not the way to take a list out of circulation for a while: `status: "inactive"` does that and keeps the list editable. The trash is for a list that should go; `POST /prices/lists/{id}/restore` is the way back while it is there.
     *
     * @param {string} params.id - The price list, by id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListDeleteResult>}
     */
    pricesListsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.PriceListDeleteResult>;
    /**
     * The first delete moves the list to the TRASH: it keeps its entries, prices nothing from the next resolve call on, is left out of the list read, refuses every write, and keeps its code reserved. The answer counts the entries that stay with it under `warnings`. Only the default list is refused (409 `default_price_list`) — every fallback price comes from it, so make another list the default first.
     * 
     * A delete of a list that is already in the trash deletes it for good. Only then do its entries go — `price_entries.price_list_id` cascades — and only then does `price_list.deleted` fire. Carts, quotes and orders carry the resolved price as a snapshot and no list id, so nothing elsewhere blocks it. The daily purge does the same after the tenant's trash retention.
     * 
     * This is still not the way to take a list out of circulation for a while: `status: "inactive"` does that and keeps the list editable. The trash is for a list that should go; `POST /prices/lists/{id}/restore` is the way back while it is there.
     *
     * @param {string} id - The price list, by id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsDelete(id: string, idempotencyKey?: string): Promise<Models.PriceListDeleteResult>;
    pricesListsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.PriceListDeleteResult> {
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

        const apiPath = '/v1/prices/lists/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The list HEADER, never its prices: currency, tax basis, buyer scope, priority, validity window and the default flag — the settings that decide WHETHER this list prices a given buyer, before any amount is looked at. Its entries are a separate page (`GET /prices/lists/{list_id}/entries`), because a price book runs to thousands of rows and no read of a list should carry them. This is the admin view and it reads the base table rather than the market-scoped one the resolve call uses, so a list that is invisible in the active market is still returned here.
     *
     * @param {string} params.id - The price list, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceList>}
     */
    pricesListsGet(params: { id: string }): Promise<Models.PriceList>;
    /**
     * The list HEADER, never its prices: currency, tax basis, buyer scope, priority, validity window and the default flag — the settings that decide WHETHER this list prices a given buyer, before any amount is looked at. Its entries are a separate page (`GET /prices/lists/{list_id}/entries`), because a price book runs to thousands of rows and no read of a list should carry them. This is the admin view and it reads the base table rather than the market-scoped one the resolve call uses, so a list that is invisible in the active market is still returned here.
     *
     * @param {string} id - The price list, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsGet(id: string): Promise<Models.PriceList>;
    pricesListsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PriceList> {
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

        const apiPath = '/v1/prices/lists/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A partial update: send only what changes, omitted fields keep their value, and a payload with no updatable column at all is refused rather than answered with an unchanged row. There is no draft and no publish step — the next resolve call reads what this one wrote.
     * 
     * Three edits do more than their field names suggest. `currency` is the currency of every amount in the list, and entries carry none of their own, so once the list holds a non-zero amount a change to another currency is refused with 409 `currency_immutable`, naming the list and the currency it stays in — nothing converts, and a re-denomination would silently re-price the whole book. `status: "inactive"` takes the list out of every quote immediately while keeping its prices — the reversible way to stop selling on a list, and the one to reach for instead of deleting it. `code` is the handle imports and integrations address the list by, and a code another list already holds is a 409.
     * 
     * `is_default` may be restated as it stands, never changed: a change that sets or clears it is refused with 400 `default_via_make_default`. `POST /prices/lists/{list_id}/make-default` moves the flag and demotes in the same call. On every write rule a change is checked only where a value changes, so a list stored before a rule existed can be saved back as it is.
     *
     * @param {string} params.id - The price list, by id.
     * @param {string} params.channelId - Scope: only this sales channel. Beats the open lists, loses to contact, organization and segment.
     * @param {string} params.code - Unique list code per tenant — the handle every import and integration addresses this list by. A code already in use answers 409.
     * @param {string} params.contactId - Scope: only this contact. The most specific scope there is — it beats organization, channel and every open list, whatever their priority.
     * @param {string} params.currency - ISO 4217 code (default EUR) — the currency of EVERY amount in this list, since entries carry none of their own. Resolution only considers lists matching the currency of the call; nothing is ever converted.
     * @param {string} params.description - Free text for whoever maintains the list — why it exists and who it is for. Never shown to a buyer.
     * @param {boolean} params.isDefault - The fallback list. Within its group it sorts LAST, so it wins only where nothing more specific priced the item. Taken on a create only while no list carries the flag (409 default_exists otherwise); a change may restate it but never move it (400 default_via_make_default). prices.lists.make-default moves it.
     * @param {PriceListKind} params.kind - Default 'standard'. 'promotion' marks the list's prices as a promotion: when it prices an item, resolve can answer the price without any promotion list as the compare price (setting compare_price_promotion). Anything else is refused with 400 invalid_kind.
     * @param {object} params.labels - Localised names, keyed by language tag — {"de": "Händlerpreise", "en": "Dealer prices"}. Omit to show `name` everywhere.
     * @param {object} params.metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours — ERP provenance is the usual content.
     * @param {string} params.name - Operator-facing name, shown wherever a human picks a list.
     * @param {string} params.organizationId - Scope: only buyers of this organization. Beats channel-scoped and open lists.
     * @param {number} params.priority - Tie-break WITHIN a specificity group (higher wins, default 0). It never beats scope: an organization list at 0 still wins over an open list at 100.
     * @param {boolean} params.requiresAuth - Gate: when true the list resolves only for an authenticated buyer (contact or organization context); anonymous resolve calls get on_request. Default false (open to everyone).
     * @param {string} params.segmentCode - Scope: every buyer in this buyer segment — a GROUP of organizations, which is how a graduated price book is expressed without one list per organization. The segment’s own code, matched exactly against the segment_codes a resolve call states. Ranks between organization and channel.
     * @param {PriceListStatus} params.status - Default 'active' — only active lists resolve. 'inactive' retires a list without deleting its prices.
     * @param {PriceListTaxBasis} params.taxBasis - Whether the amounts in this list are net (tax excluded) or gross (tax included) — the one fact a price cannot be without. Omit (null) to inherit the tenant's tax_inclusive_default setting; the resolve answer names which of the two decided under tax_basis_source.
     * @param {boolean} params.taxIncluded - LEGACY mirror of tax_basis. false is the column default and is NOT read as a statement of intent; true is read as gross, and only where tax_basis is null. Prefer tax_basis.
     * @param {string} params.validFrom - Start of the validity window of the WHOLE list (ISO 8601); null = open-ended. Outside it the list is not a candidate at all.
     * @param {string} params.validUntil - End of the validity window of the whole list; null = open-ended. Lets a season expire on its own instead of being deactivated by hand.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceList>}
     */
    pricesListsUpdate(params: { id: string, channelId?: string, code?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, name?: string, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.PriceList>;
    /**
     * A partial update: send only what changes, omitted fields keep their value, and a payload with no updatable column at all is refused rather than answered with an unchanged row. There is no draft and no publish step — the next resolve call reads what this one wrote.
     * 
     * Three edits do more than their field names suggest. `currency` is the currency of every amount in the list, and entries carry none of their own, so once the list holds a non-zero amount a change to another currency is refused with 409 `currency_immutable`, naming the list and the currency it stays in — nothing converts, and a re-denomination would silently re-price the whole book. `status: "inactive"` takes the list out of every quote immediately while keeping its prices — the reversible way to stop selling on a list, and the one to reach for instead of deleting it. `code` is the handle imports and integrations address the list by, and a code another list already holds is a 409.
     * 
     * `is_default` may be restated as it stands, never changed: a change that sets or clears it is refused with 400 `default_via_make_default`. `POST /prices/lists/{list_id}/make-default` moves the flag and demotes in the same call. On every write rule a change is checked only where a value changes, so a list stored before a rule existed can be saved back as it is.
     *
     * @param {string} id - The price list, by id.
     * @param {string} channelId - Scope: only this sales channel. Beats the open lists, loses to contact, organization and segment.
     * @param {string} code - Unique list code per tenant — the handle every import and integration addresses this list by. A code already in use answers 409.
     * @param {string} contactId - Scope: only this contact. The most specific scope there is — it beats organization, channel and every open list, whatever their priority.
     * @param {string} currency - ISO 4217 code (default EUR) — the currency of EVERY amount in this list, since entries carry none of their own. Resolution only considers lists matching the currency of the call; nothing is ever converted.
     * @param {string} description - Free text for whoever maintains the list — why it exists and who it is for. Never shown to a buyer.
     * @param {boolean} isDefault - The fallback list. Within its group it sorts LAST, so it wins only where nothing more specific priced the item. Taken on a create only while no list carries the flag (409 default_exists otherwise); a change may restate it but never move it (400 default_via_make_default). prices.lists.make-default moves it.
     * @param {PriceListKind} kind - Default 'standard'. 'promotion' marks the list's prices as a promotion: when it prices an item, resolve can answer the price without any promotion list as the compare price (setting compare_price_promotion). Anything else is refused with 400 invalid_kind.
     * @param {object} labels - Localised names, keyed by language tag — {"de": "Händlerpreise", "en": "Dealer prices"}. Omit to show `name` everywhere.
     * @param {object} metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours — ERP provenance is the usual content.
     * @param {string} name - Operator-facing name, shown wherever a human picks a list.
     * @param {string} organizationId - Scope: only buyers of this organization. Beats channel-scoped and open lists.
     * @param {number} priority - Tie-break WITHIN a specificity group (higher wins, default 0). It never beats scope: an organization list at 0 still wins over an open list at 100.
     * @param {boolean} requiresAuth - Gate: when true the list resolves only for an authenticated buyer (contact or organization context); anonymous resolve calls get on_request. Default false (open to everyone).
     * @param {string} segmentCode - Scope: every buyer in this buyer segment — a GROUP of organizations, which is how a graduated price book is expressed without one list per organization. The segment’s own code, matched exactly against the segment_codes a resolve call states. Ranks between organization and channel.
     * @param {PriceListStatus} status - Default 'active' — only active lists resolve. 'inactive' retires a list without deleting its prices.
     * @param {PriceListTaxBasis} taxBasis - Whether the amounts in this list are net (tax excluded) or gross (tax included) — the one fact a price cannot be without. Omit (null) to inherit the tenant's tax_inclusive_default setting; the resolve answer names which of the two decided under tax_basis_source.
     * @param {boolean} taxIncluded - LEGACY mirror of tax_basis. false is the column default and is NOT read as a statement of intent; true is read as gross, and only where tax_basis is null. Prefer tax_basis.
     * @param {string} validFrom - Start of the validity window of the WHOLE list (ISO 8601); null = open-ended. Outside it the list is not a candidate at all.
     * @param {string} validUntil - End of the validity window of the whole list; null = open-ended. Lets a season expire on its own instead of being deactivated by hand.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsUpdate(id: string, channelId?: string, code?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, name?: string, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.PriceList>;
    pricesListsUpdate(
        paramsOrFirst: { id: string, channelId?: string, code?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, name?: string, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (PriceListKind)?, (object)?, (object)?, (string)?, (string)?, (number)?, (boolean)?, (string)?, (PriceListStatus)?, (PriceListTaxBasis)?, (boolean)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceList> {
        let params: { id: string, channelId?: string, code?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, name?: string, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, channelId?: string, code?: string, contactId?: string, currency?: string, description?: string, isDefault?: boolean, kind?: PriceListKind, labels?: object, metadata?: object, name?: string, organizationId?: string, priority?: number, requiresAuth?: boolean, segmentCode?: string, status?: PriceListStatus, taxBasis?: PriceListTaxBasis, taxIncluded?: boolean, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                channelId: rest[0] as string,
                code: rest[1] as string,
                contactId: rest[2] as string,
                currency: rest[3] as string,
                description: rest[4] as string,
                isDefault: rest[5] as boolean,
                kind: rest[6] as PriceListKind,
                labels: rest[7] as object,
                metadata: rest[8] as object,
                name: rest[9] as string,
                organizationId: rest[10] as string,
                priority: rest[11] as number,
                requiresAuth: rest[12] as boolean,
                segmentCode: rest[13] as string,
                status: rest[14] as PriceListStatus,
                taxBasis: rest[15] as PriceListTaxBasis,
                taxIncluded: rest[16] as boolean,
                validFrom: rest[17] as string,
                validUntil: rest[18] as string,
                idempotencyKey: rest[19] as string            
            };
        }
        
        const id = params.id;
        const channelId = params.channelId;
        const code = params.code;
        const contactId = params.contactId;
        const currency = params.currency;
        const description = params.description;
        const isDefault = params.isDefault;
        const kind = params.kind;
        const labels = params.labels;
        const metadata = params.metadata;
        const name = params.name;
        const organizationId = params.organizationId;
        const priority = params.priority;
        const requiresAuth = params.requiresAuth;
        const segmentCode = params.segmentCode;
        const status = params.status;
        const taxBasis = params.taxBasis;
        const taxIncluded = params.taxIncluded;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/prices/lists/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof channelId !== 'undefined') {
            apiPayload['channel_id'] = channelId;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof currency !== 'undefined') {
            apiPayload['currency'] = currency;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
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
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof requiresAuth !== 'undefined') {
            apiPayload['requires_auth'] = requiresAuth;
        }
        if (typeof segmentCode !== 'undefined') {
            apiPayload['segment_code'] = segmentCode;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof taxBasis !== 'undefined') {
            apiPayload['tax_basis'] = taxBasis;
        }
        if (typeof taxIncluded !== 'undefined') {
            apiPayload['tax_included'] = taxIncluded;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * A new price list from this one (PE-1053, „Kopie anlegen“). It keeps every setting of the source — name, labels, currency, tax basis, buyer scope, priority, validity — starts `inactive` and never as the default, and takes the source's entries when `parts` names `prices`. Sync columns (`external_id`, `external_refs`, `source_*`) stay behind: the copy is nobody's import. The market assignment lives in the platform's scope registry, not on the row, so the copy starts global. A failure after the new list was written deletes it again, entries included.
     *
     * @param {string} params.id - The price list, by id.
     * @param {string} params.code - The code of the new list, unique per tenant like every list code.
     * @param {Parts[]} params.parts - What the copy takes along: `prices` copies every entry of the source. Empty or absent copies the list header only.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListCopyResponse>}
     */
    pricesListsCopy(params: { id: string, code: string, parts?: Parts[], idempotencyKey?: string }): Promise<Models.PriceListCopyResponse>;
    /**
     * A new price list from this one (PE-1053, „Kopie anlegen“). It keeps every setting of the source — name, labels, currency, tax basis, buyer scope, priority, validity — starts `inactive` and never as the default, and takes the source's entries when `parts` names `prices`. Sync columns (`external_id`, `external_refs`, `source_*`) stay behind: the copy is nobody's import. The market assignment lives in the platform's scope registry, not on the row, so the copy starts global. A failure after the new list was written deletes it again, entries included.
     *
     * @param {string} id - The price list, by id.
     * @param {string} code - The code of the new list, unique per tenant like every list code.
     * @param {Parts[]} parts - What the copy takes along: `prices` copies every entry of the source. Empty or absent copies the list header only.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListCopyResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsCopy(id: string, code: string, parts?: Parts[], idempotencyKey?: string): Promise<Models.PriceListCopyResponse>;
    pricesListsCopy(
        paramsOrFirst: { id: string, code: string, parts?: Parts[], idempotencyKey?: string } | string,
        ...rest: [(string)?, (Parts[])?, (string)?]    
    ): Promise<Models.PriceListCopyResponse> {
        let params: { id: string, code: string, parts?: Parts[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, code: string, parts?: Parts[], idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                code: rest[0] as string,
                parts: rest[1] as Parts[],
                idempotencyKey: rest[2] as string            
            };
        }
        
        const id = params.id;
        const code = params.code;
        const parts = params.parts;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/prices/lists/{id}/copy'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof parts !== 'undefined') {
            apiPayload['parts'] = parts;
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
     * Brings a list in the trash back as it was, entries included: from the next resolve call it prices again. Everything trashed in the same action comes back with it. Takes the same right as deleting. A list that is not in the trash answers 409 `not_in_trash`.
     *
     * @param {string} params.id - The price list, by id.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListRestoreResponse>}
     */
    pricesListsRestore(params: { id: string, data: object, idempotencyKey?: string }): Promise<Models.PriceListRestoreResponse>;
    /**
     * Brings a list in the trash back as it was, entries included: from the next resolve call it prices again. Everything trashed in the same action comes back with it. Takes the same right as deleting. A list that is not in the trash answers 409 `not_in_trash`.
     *
     * @param {string} id - The price list, by id.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListRestoreResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsRestore(id: string, data: object, idempotencyKey?: string): Promise<Models.PriceListRestoreResponse>;
    pricesListsRestore(
        paramsOrFirst: { id: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.PriceListRestoreResponse> {
        let params: { id: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/prices/lists/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The prices inside one list, a page at a time. An entry is a rung rather than "the price of a product": it carries a quantity threshold, an amount and a unit, its own validity window, and — where the answer is deliberately no number at all — an `on_request` marker instead of one. So this page is where the quantity tiers, the promo windows and the "ask us" markers of a book are read.
     * 
     * The ladder of one item is the set of entries sharing an identity, so `?product_id=…` (or `?sku=…`) is how a caller reads the Staffel a resolve answer was built from, and `?price_type=on_request` is how the markers are audited. The response also carries `page` and `filter` like every other list, and an unknown list_id answers 404 instead of an empty page.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} params.id - Filter to one entry by id, within this list.
     * @param {string} params.productId - Filter to one product — the whole tier ladder that prices it, in this list.
     * @param {string} params.sku - Filter by exact SKU. Not a prefix and not case-insensitive — the bulk adjust route is where `sku_prefix` lives.
     * @param {PriceEntryType} params.priceType - Filter by entry type. `on_request` selects the explicit no-price markers, which is how to audit what a list refuses to quote.
     * @param {number} params.quantityMin - Filter to one exact tier threshold — `?quantity_min=1` is the base rung of every ladder in the list.
     * @param {number} params.unitPrice - Filter to entries at one exact amount, in the list’s currency and on its tax basis. Equality, not a range — `?unit_price=0` finds the rows nobody has priced yet.
     * @param {string} params.unit - Filter by exact unit of measure.
     * @param {number} params.priceQuantity - Filter to the entries whose amount is the price of exactly this many units — `?price_quantity=100` is every line priced per hundred. Equality, not a range.
     * @param {string} params.priceQuantityUnit - Filter by the exact unit the price quantity counts in. It is not the same column as `unit`: a line can be priced per 100 kg for an article sold by the piece.
     * @param {number} params.referencePrice - Filter to the entries stating exactly this reference price (RRP). Equality, not a range. The column is never priced with; it only feeds the compare price.
     * @param {number} params.discountPercent - Filter to the entries carrying exactly this stated line discount. The column is never applied to a price, so this audits what a source sent, not what a buyer pays.
     * @param {string} params.description - Filter by the exact label the source gave the line. Exact match, not a search.
     * @param {string} params.validFrom - Exact equality on the start of the entry’s own validity — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.validUntil - Exact equality on the end of the entry’s own validity — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.createdAt - Exact equality on the creation instant — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.updatedAt - Exact equality on the last change — a bulk adjust only writes the rows whose price actually moved — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} params.externalId - Filter by the key the system that OWNS the price entry knows it by — how an import finds the row it wrote last run. Exact match; a price entry maintained here carries none and is never answered by it.
     * @param {string} params.sourceSyncedAt - Filter to the price entrys last confirmed against their source at exactly this instant. A filter is an equality, so bounding a period means sorting with `order` and paging.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; description?: string; discount_percent?: string; external_id?: string; id?: string; price_list_id?: string; price_quantity?: string; price_quantity_unit?: string; price_type?: string; product_id?: string; quantity_min?: string; reference_price?: string; sku?: string; source_synced_at?: string; unit?: string; unit_price?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceEntry[]; page?: Models.PricePage }>}
     */
    pricesEntriesList(params: { listId: string, id?: string, productId?: string, sku?: string, priceType?: PriceEntryType, quantityMin?: number, unitPrice?: number, unit?: string, priceQuantity?: number, priceQuantityUnit?: string, referencePrice?: number, discountPercent?: number, description?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { created_at?: string; description?: string; discount_percent?: string; external_id?: string; id?: string; price_list_id?: string; price_quantity?: string; price_quantity_unit?: string; price_type?: string; product_id?: string; quantity_min?: string; reference_price?: string; sku?: string; source_synced_at?: string; unit?: string; unit_price?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceEntry[]; page?: Models.PricePage }>;
    /**
     * The prices inside one list, a page at a time. An entry is a rung rather than "the price of a product": it carries a quantity threshold, an amount and a unit, its own validity window, and — where the answer is deliberately no number at all — an `on_request` marker instead of one. So this page is where the quantity tiers, the promo windows and the "ask us" markers of a book are read.
     * 
     * The ladder of one item is the set of entries sharing an identity, so `?product_id=…` (or `?sku=…`) is how a caller reads the Staffel a resolve answer was built from, and `?price_type=on_request` is how the markers are audited. The response also carries `page` and `filter` like every other list, and an unknown list_id answers 404 instead of an empty page.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} id - Filter to one entry by id, within this list.
     * @param {string} productId - Filter to one product — the whole tier ladder that prices it, in this list.
     * @param {string} sku - Filter by exact SKU. Not a prefix and not case-insensitive — the bulk adjust route is where `sku_prefix` lives.
     * @param {PriceEntryType} priceType - Filter by entry type. `on_request` selects the explicit no-price markers, which is how to audit what a list refuses to quote.
     * @param {number} quantityMin - Filter to one exact tier threshold — `?quantity_min=1` is the base rung of every ladder in the list.
     * @param {number} unitPrice - Filter to entries at one exact amount, in the list’s currency and on its tax basis. Equality, not a range — `?unit_price=0` finds the rows nobody has priced yet.
     * @param {string} unit - Filter by exact unit of measure.
     * @param {number} priceQuantity - Filter to the entries whose amount is the price of exactly this many units — `?price_quantity=100` is every line priced per hundred. Equality, not a range.
     * @param {string} priceQuantityUnit - Filter by the exact unit the price quantity counts in. It is not the same column as `unit`: a line can be priced per 100 kg for an article sold by the piece.
     * @param {number} referencePrice - Filter to the entries stating exactly this reference price (RRP). Equality, not a range. The column is never priced with; it only feeds the compare price.
     * @param {number} discountPercent - Filter to the entries carrying exactly this stated line discount. The column is never applied to a price, so this audits what a source sent, not what a buyer pays.
     * @param {string} description - Filter by the exact label the source gave the line. Exact match, not a search.
     * @param {string} validFrom - Exact equality on the start of the entry’s own validity — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} validUntil - Exact equality on the end of the entry’s own validity — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} createdAt - Exact equality on the creation instant — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} updatedAt - Exact equality on the last change — a bulk adjust only writes the rows whose price actually moved — matched to the stored microsecond, not a range. This app publishes no from/until query; narrow a period client-side, or by `order` plus `limit`.
     * @param {string} externalId - Filter by the key the system that OWNS the price entry knows it by — how an import finds the row it wrote last run. Exact match; a price entry maintained here carries none and is never answered by it.
     * @param {string} sourceSyncedAt - Filter to the price entrys last confirmed against their source at exactly this instant. A filter is an equality, so bounding a period means sorting with `order` and paging.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { created_at?: string; description?: string; discount_percent?: string; external_id?: string; id?: string; price_list_id?: string; price_quantity?: string; price_quantity_unit?: string; price_type?: string; product_id?: string; quantity_min?: string; reference_price?: string; sku?: string; source_synced_at?: string; unit?: string; unit_price?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceEntry[]; page?: Models.PricePage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesList(listId: string, id?: string, productId?: string, sku?: string, priceType?: PriceEntryType, quantityMin?: number, unitPrice?: number, unit?: string, priceQuantity?: number, priceQuantityUnit?: string, referencePrice?: number, discountPercent?: number, description?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { created_at?: string; description?: string; discount_percent?: string; external_id?: string; id?: string; price_list_id?: string; price_quantity?: string; price_quantity_unit?: string; price_type?: string; product_id?: string; quantity_min?: string; reference_price?: string; sku?: string; source_synced_at?: string; unit?: string; unit_price?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceEntry[]; page?: Models.PricePage }>;
    pricesEntriesList(
        paramsOrFirst: { listId: string, id?: string, productId?: string, sku?: string, priceType?: PriceEntryType, quantityMin?: number, unitPrice?: number, unit?: string, priceQuantity?: number, priceQuantityUnit?: string, referencePrice?: number, discountPercent?: number, description?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (PriceEntryType)?, (number)?, (number)?, (string)?, (number)?, (string)?, (number)?, (number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { created_at?: string; description?: string; discount_percent?: string; external_id?: string; id?: string; price_list_id?: string; price_quantity?: string; price_quantity_unit?: string; price_type?: string; product_id?: string; quantity_min?: string; reference_price?: string; sku?: string; source_synced_at?: string; unit?: string; unit_price?: string; updated_at?: string; valid_from?: string; valid_until?: string; [key: string]: any }; items?: Models.PriceEntry[]; page?: Models.PricePage }> {
        let params: { listId: string, id?: string, productId?: string, sku?: string, priceType?: PriceEntryType, quantityMin?: number, unitPrice?: number, unit?: string, priceQuantity?: number, priceQuantityUnit?: string, referencePrice?: number, discountPercent?: number, description?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, limit?: number, offset?: number, order?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, id?: string, productId?: string, sku?: string, priceType?: PriceEntryType, quantityMin?: number, unitPrice?: number, unit?: string, priceQuantity?: number, priceQuantityUnit?: string, referencePrice?: number, discountPercent?: number, description?: string, validFrom?: string, validUntil?: string, createdAt?: string, updatedAt?: string, externalId?: string, sourceSyncedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                id: rest[0] as string,
                productId: rest[1] as string,
                sku: rest[2] as string,
                priceType: rest[3] as PriceEntryType,
                quantityMin: rest[4] as number,
                unitPrice: rest[5] as number,
                unit: rest[6] as string,
                priceQuantity: rest[7] as number,
                priceQuantityUnit: rest[8] as string,
                referencePrice: rest[9] as number,
                discountPercent: rest[10] as number,
                description: rest[11] as string,
                validFrom: rest[12] as string,
                validUntil: rest[13] as string,
                createdAt: rest[14] as string,
                updatedAt: rest[15] as string,
                externalId: rest[16] as string,
                sourceSyncedAt: rest[17] as string,
                limit: rest[18] as number,
                offset: rest[19] as number,
                order: rest[20] as string            
            };
        }
        
        const listId = params.listId;
        const id = params.id;
        const productId = params.productId;
        const sku = params.sku;
        const priceType = params.priceType;
        const quantityMin = params.quantityMin;
        const unitPrice = params.unitPrice;
        const unit = params.unit;
        const priceQuantity = params.priceQuantity;
        const priceQuantityUnit = params.priceQuantityUnit;
        const referencePrice = params.referencePrice;
        const discountPercent = params.discountPercent;
        const description = params.description;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "product_id", productId);
        Client.appendQuery(uri, "sku", sku);
        Client.appendQuery(uri, "price_type", priceType);
        Client.appendQuery(uri, "quantity_min", quantityMin);
        Client.appendQuery(uri, "unit_price", unitPrice);
        Client.appendQuery(uri, "unit", unit);
        Client.appendQuery(uri, "price_quantity", priceQuantity);
        Client.appendQuery(uri, "price_quantity_unit", priceQuantityUnit);
        Client.appendQuery(uri, "reference_price", referencePrice);
        Client.appendQuery(uri, "discount_percent", discountPercent);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "valid_from", validFrom);
        Client.appendQuery(uri, "valid_until", validUntil);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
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
     * Adds ONE rung to one item's quantity ladder in this list. The only thing an entry must have is an identity — `product_id` or `sku`, which the row CHECK enforces; everything else defaults, and one of those defaults deserves a warning.
     * 
     * `unit_price` defaults to **0**. That is the one door through which a zero price enters an app whose whole doctrine is that a missing price is `on_request` and never €0: a create that forgets the amount publishes a free item, and the storefront shows 0.00 instead of "price on request". Send the amount, or send `price_type: "on_request"` where there genuinely is none. The amount is per ONE unit of `unit`, in the LIST's currency (entries carry none) and on the LIST's tax basis, as a decimal in major units — 19.90, never 1990.
     * 
     * Nothing enforces one rung per (item, quantity) on this route: create the same `quantity_min` twice and both rows come back in the resolved `tiers`, with the last of them setting the price — an ambiguous ladder no error ever mentions (a replace or an import refuses such a payload as `duplicate_tier`). `quantity_min` defaults to 1 and `price_type` to `standard`.
     * 
     * This route is for a rung at a time. A whole ladder in one call is `POST …/entries/ladder`, an import is `POST …/entries/bulk`, and a complete rewrite of the book is `PUT …/entries`. An unknown `list_id` answers 404 rather than attaching a price to nothing.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} params.description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} params.discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} params.metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {number} params.priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} params.priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} params.priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} params.productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} params.quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} params.referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} params.sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} params.unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} params.unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} params.validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} params.validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     */
    pricesEntriesCreate(params: { listId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.PriceEntry>;
    /**
     * Adds ONE rung to one item's quantity ladder in this list. The only thing an entry must have is an identity — `product_id` or `sku`, which the row CHECK enforces; everything else defaults, and one of those defaults deserves a warning.
     * 
     * `unit_price` defaults to **0**. That is the one door through which a zero price enters an app whose whole doctrine is that a missing price is `on_request` and never €0: a create that forgets the amount publishes a free item, and the storefront shows 0.00 instead of "price on request". Send the amount, or send `price_type: "on_request"` where there genuinely is none. The amount is per ONE unit of `unit`, in the LIST's currency (entries carry none) and on the LIST's tax basis, as a decimal in major units — 19.90, never 1990.
     * 
     * Nothing enforces one rung per (item, quantity) on this route: create the same `quantity_min` twice and both rows come back in the resolved `tiers`, with the last of them setting the price — an ambiguous ladder no error ever mentions (a replace or an import refuses such a payload as `duplicate_tier`). `quantity_min` defaults to 1 and `price_type` to `standard`.
     * 
     * This route is for a rung at a time. A whole ladder in one call is `POST …/entries/ladder`, an import is `POST …/entries/bulk`, and a complete rewrite of the book is `PUT …/entries`. An unknown `list_id` answers 404 rather than attaching a price to nothing.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {number} priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesCreate(listId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.PriceEntry>;
    pricesEntriesCreate(
        paramsOrFirst: { listId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (number)?, (object)?, (number)?, (string)?, (PriceEntryType)?, (string)?, (number)?, (number)?, (string)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceEntry> {
        let params: { listId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                description: rest[0] as string,
                discountPercent: rest[1] as number,
                metadata: rest[2] as object,
                priceQuantity: rest[3] as number,
                priceQuantityUnit: rest[4] as string,
                priceType: rest[5] as PriceEntryType,
                productId: rest[6] as string,
                quantityMin: rest[7] as number,
                referencePrice: rest[8] as number,
                sku: rest[9] as string,
                unit: rest[10] as string,
                unitPrice: rest[11] as number,
                validFrom: rest[12] as string,
                validUntil: rest[13] as string,
                idempotencyKey: rest[14] as string            
            };
        }
        
        const listId = params.listId;
        const description = params.description;
        const discountPercent = params.discountPercent;
        const metadata = params.metadata;
        const priceQuantity = params.priceQuantity;
        const priceQuantityUnit = params.priceQuantityUnit;
        const priceType = params.priceType;
        const productId = params.productId;
        const quantityMin = params.quantityMin;
        const referencePrice = params.referencePrice;
        const sku = params.sku;
        const unit = params.unit;
        const unitPrice = params.unitPrice;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
        const apiPayload: Payload = {};
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof priceQuantity !== 'undefined') {
            apiPayload['price_quantity'] = priceQuantity;
        }
        if (typeof priceQuantityUnit !== 'undefined') {
            apiPayload['price_quantity_unit'] = priceQuantityUnit;
        }
        if (typeof priceType !== 'undefined') {
            apiPayload['price_type'] = priceType;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantityMin !== 'undefined') {
            apiPayload['quantity_min'] = quantityMin;
        }
        if (typeof referencePrice !== 'undefined') {
            apiPayload['reference_price'] = referencePrice;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * Set semantics over the WHOLE list, not over one item: every entry of the list is deleted and the payload becomes the complete new book. It exists for the two callers that genuinely hold the whole book in hand — the Cockpit's table editor, whose save is this call, and a small import. `entries: []` is a legal payload and empties the list — the items it priced then resolve from the next candidate list, or come back `on_request`.
     * 
     * Two consequences of "insert, then delete". Every row is inserted fresh, so all entry ids change and anything holding one is stale afterwards. And it is not a transaction: the new rows go out in bulk first and the old ones are removed after, so a write the store refuses leaves the list as it was, and a failure between the two leaves both sets — repeat the call. The whole payload is normalized and validated BEFORE the first write — a malformed row is a 400 with the list untouched.
     * 
     * For a book of any size, or for adding to one you want to keep, use `POST …/entries/bulk`: it upserts in chunks and never wipes.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {Models.PriceEntryReplaceItem[]} params.entries - The complete new entry set (set semantics).
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesReplaceResponse>}
     */
    pricesEntriesReplace(params: { listId: string, entries: Models.PriceEntryReplaceItem[], idempotencyKey?: string }): Promise<Models.PriceEntriesReplaceResponse>;
    /**
     * Set semantics over the WHOLE list, not over one item: every entry of the list is deleted and the payload becomes the complete new book. It exists for the two callers that genuinely hold the whole book in hand — the Cockpit's table editor, whose save is this call, and a small import. `entries: []` is a legal payload and empties the list — the items it priced then resolve from the next candidate list, or come back `on_request`.
     * 
     * Two consequences of "insert, then delete". Every row is inserted fresh, so all entry ids change and anything holding one is stale afterwards. And it is not a transaction: the new rows go out in bulk first and the old ones are removed after, so a write the store refuses leaves the list as it was, and a failure between the two leaves both sets — repeat the call. The whole payload is normalized and validated BEFORE the first write — a malformed row is a 400 with the list untouched.
     * 
     * For a book of any size, or for adding to one you want to keep, use `POST …/entries/bulk`: it upserts in chunks and never wipes.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {Models.PriceEntryReplaceItem[]} entries - The complete new entry set (set semantics).
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesReplaceResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesReplace(listId: string, entries: Models.PriceEntryReplaceItem[], idempotencyKey?: string): Promise<Models.PriceEntriesReplaceResponse>;
    pricesEntriesReplace(
        paramsOrFirst: { listId: string, entries: Models.PriceEntryReplaceItem[], idempotencyKey?: string } | string,
        ...rest: [(Models.PriceEntryReplaceItem[])?, (string)?]    
    ): Promise<Models.PriceEntriesReplaceResponse> {
        let params: { listId: string, entries: Models.PriceEntryReplaceItem[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, entries: Models.PriceEntryReplaceItem[], idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                entries: rest[0] as Models.PriceEntryReplaceItem[],
                idempotencyKey: rest[1] as string            
            };
        }
        
        const listId = params.listId;
        const entries = params.entries;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof entries === 'undefined') {
            throw new RevenexxException('Missing required parameter: "entries"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
        const apiPayload: Payload = {};
        if (typeof entries !== 'undefined') {
            apiPayload['entries'] = Client.toWireKeys(entries, {"discountPercent":{"wire":"discount_percent","children":null},"priceQuantity":{"wire":"price_quantity","children":null},"priceQuantityUnit":{"wire":"price_quantity_unit","children":null},"priceType":{"wire":"price_type","children":null},"productId":{"wire":"product_id","children":null},"quantityMin":{"wire":"quantity_min","children":null},"referencePrice":{"wire":"reference_price","children":null},"unitPrice":{"wire":"unit_price","children":null},"validFrom":{"wire":"valid_from","children":null},"validUntil":{"wire":"valid_until","children":null}});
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
     * Moves every priced entry of the list at once, in whichever of the two ways a merchant thinks about a price change: `percent` for a relative one (5 raises everything by 5 %) or `amount` for a flat one added to every unit price. One or the other, never both, and `sku_prefix` narrows the change to part of the book. On-request entries are never touched, because a percentage of "ask us" is not a number.
     * 
     * The other half of a bulk change is what the arithmetic leaves behind: a 7 % increase turns 19.90 into 21.293, which no merchant prints. Results are therefore rounded to the tenant's price_precision/rounding_mode and then snapped to a declared merchant price ending — x.99, x.95, a whole number — either the one this call names or the tenant's `bulk_adjust_rounding`. dry_run answers the same preview and writes nothing, which is what the Cockpit dialog shows before it commits.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {number} params.amount - Absolute change added to every unit price, in the list's currency.
     * @param {boolean} params.dryRun - true writes nothing and answers the same preview — what the Cockpit dialog shows before it commits.
     * @param {number} params.percent - Relative change in percent: 5 raises by 5 %, -10 cuts by 10 %.
     * @param {PriceEndingRule} params.rounding - Ending the computed prices snap to (nearest match). Omit to use the tenant's bulk_adjust_rounding setting.
     * @param {string} params.skuPrefix - Restrict the change to entries whose SKU starts with this (a prefix, case-sensitive, no wildcards). Entries identified only by product_id never match a prefix. Omit to change the whole list.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesAdjustResponse>}
     */
    pricesEntriesAdjust(params: { listId: string, amount?: number, dryRun?: boolean, percent?: number, rounding?: PriceEndingRule, skuPrefix?: string, idempotencyKey?: string }): Promise<Models.PriceEntriesAdjustResponse>;
    /**
     * Moves every priced entry of the list at once, in whichever of the two ways a merchant thinks about a price change: `percent` for a relative one (5 raises everything by 5 %) or `amount` for a flat one added to every unit price. One or the other, never both, and `sku_prefix` narrows the change to part of the book. On-request entries are never touched, because a percentage of "ask us" is not a number.
     * 
     * The other half of a bulk change is what the arithmetic leaves behind: a 7 % increase turns 19.90 into 21.293, which no merchant prints. Results are therefore rounded to the tenant's price_precision/rounding_mode and then snapped to a declared merchant price ending — x.99, x.95, a whole number — either the one this call names or the tenant's `bulk_adjust_rounding`. dry_run answers the same preview and writes nothing, which is what the Cockpit dialog shows before it commits.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {number} amount - Absolute change added to every unit price, in the list's currency.
     * @param {boolean} dryRun - true writes nothing and answers the same preview — what the Cockpit dialog shows before it commits.
     * @param {number} percent - Relative change in percent: 5 raises by 5 %, -10 cuts by 10 %.
     * @param {PriceEndingRule} rounding - Ending the computed prices snap to (nearest match). Omit to use the tenant's bulk_adjust_rounding setting.
     * @param {string} skuPrefix - Restrict the change to entries whose SKU starts with this (a prefix, case-sensitive, no wildcards). Entries identified only by product_id never match a prefix. Omit to change the whole list.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesAdjustResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesAdjust(listId: string, amount?: number, dryRun?: boolean, percent?: number, rounding?: PriceEndingRule, skuPrefix?: string, idempotencyKey?: string): Promise<Models.PriceEntriesAdjustResponse>;
    pricesEntriesAdjust(
        paramsOrFirst: { listId: string, amount?: number, dryRun?: boolean, percent?: number, rounding?: PriceEndingRule, skuPrefix?: string, idempotencyKey?: string } | string,
        ...rest: [(number)?, (boolean)?, (number)?, (PriceEndingRule)?, (string)?, (string)?]    
    ): Promise<Models.PriceEntriesAdjustResponse> {
        let params: { listId: string, amount?: number, dryRun?: boolean, percent?: number, rounding?: PriceEndingRule, skuPrefix?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, amount?: number, dryRun?: boolean, percent?: number, rounding?: PriceEndingRule, skuPrefix?: string, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                amount: rest[0] as number,
                dryRun: rest[1] as boolean,
                percent: rest[2] as number,
                rounding: rest[3] as PriceEndingRule,
                skuPrefix: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const listId = params.listId;
        const amount = params.amount;
        const dryRun = params.dryRun;
        const percent = params.percent;
        const rounding = params.rounding;
        const skuPrefix = params.skuPrefix;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries/adjust'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
        const apiPayload: Payload = {};
        if (typeof amount !== 'undefined') {
            apiPayload['amount'] = amount;
        }
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof percent !== 'undefined') {
            apiPayload['percent'] = percent;
        }
        if (typeof rounding !== 'undefined') {
            apiPayload['rounding'] = rounding;
        }
        if (typeof skuPrefix !== 'undefined') {
            apiPayload['sku_prefix'] = skuPrefix;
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
     * Adds entries to a list without wiping it, and UPSERTS rather than inserts: a row naming a rung the list already has (same product_id/sku AND quantity_min) updates that rung, so re-running an import corrects prices instead of duplicating the ladder. `mode: 'append'` keeps the old insert-everything behaviour. Inserts go out as one PostgREST bulk write per 1000 rows.
     * 
     * This is the route for a large price book, and a large book arrives in chunks: a call carries at most 5000 entries and a longer payload is refused with 400 rather than truncated, so an importer of 200 000 prices sends forty calls. Because the upsert is keyed on the rung rather than on a row id, the chunks may be re-sent and re-ordered freely — a chunk that lands twice writes the same prices twice.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {Models.PriceEntryReplaceItem[]} params.entries - At most 5000 rows per call — send a large book in chunks.
     * @param {PriceEntriesBulkMode} params.mode - Default 'upsert': a row naming a rung the list already has (same product/sku AND quantity_min) updates it. 'append' always inserts — a re-run then duplicates the ladder, which is what makes an ambiguous tier table.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesBulkResponse>}
     */
    pricesEntriesBulk(params: { listId: string, entries: Models.PriceEntryReplaceItem[], mode?: PriceEntriesBulkMode, idempotencyKey?: string }): Promise<Models.PriceEntriesBulkResponse>;
    /**
     * Adds entries to a list without wiping it, and UPSERTS rather than inserts: a row naming a rung the list already has (same product_id/sku AND quantity_min) updates that rung, so re-running an import corrects prices instead of duplicating the ladder. `mode: 'append'` keeps the old insert-everything behaviour. Inserts go out as one PostgREST bulk write per 1000 rows.
     * 
     * This is the route for a large price book, and a large book arrives in chunks: a call carries at most 5000 entries and a longer payload is refused with 400 rather than truncated, so an importer of 200 000 prices sends forty calls. Because the upsert is keyed on the rung rather than on a row id, the chunks may be re-sent and re-ordered freely — a chunk that lands twice writes the same prices twice.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {Models.PriceEntryReplaceItem[]} entries - At most 5000 rows per call — send a large book in chunks.
     * @param {PriceEntriesBulkMode} mode - Default 'upsert': a row naming a rung the list already has (same product/sku AND quantity_min) updates it. 'append' always inserts — a re-run then duplicates the ladder, which is what makes an ambiguous tier table.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesBulkResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesBulk(listId: string, entries: Models.PriceEntryReplaceItem[], mode?: PriceEntriesBulkMode, idempotencyKey?: string): Promise<Models.PriceEntriesBulkResponse>;
    pricesEntriesBulk(
        paramsOrFirst: { listId: string, entries: Models.PriceEntryReplaceItem[], mode?: PriceEntriesBulkMode, idempotencyKey?: string } | string,
        ...rest: [(Models.PriceEntryReplaceItem[])?, (PriceEntriesBulkMode)?, (string)?]    
    ): Promise<Models.PriceEntriesBulkResponse> {
        let params: { listId: string, entries: Models.PriceEntryReplaceItem[], mode?: PriceEntriesBulkMode, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, entries: Models.PriceEntryReplaceItem[], mode?: PriceEntriesBulkMode, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                entries: rest[0] as Models.PriceEntryReplaceItem[],
                mode: rest[1] as PriceEntriesBulkMode,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const listId = params.listId;
        const entries = params.entries;
        const mode = params.mode;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof entries === 'undefined') {
            throw new RevenexxException('Missing required parameter: "entries"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries/bulk'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
        const apiPayload: Payload = {};
        if (typeof entries !== 'undefined') {
            apiPayload['entries'] = Client.toWireKeys(entries, {"discountPercent":{"wire":"discount_percent","children":null},"priceQuantity":{"wire":"price_quantity","children":null},"priceQuantityUnit":{"wire":"price_quantity_unit","children":null},"priceType":{"wire":"price_type","children":null},"productId":{"wire":"product_id","children":null},"quantityMin":{"wire":"quantity_min","children":null},"referencePrice":{"wire":"reference_price","children":null},"unitPrice":{"wire":"unit_price","children":null},"validFrom":{"wire":"valid_from","children":null},"validUntil":{"wire":"valid_until","children":null}});
        }
        if (typeof mode !== 'undefined') {
            apiPayload['mode'] = mode;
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
     * Writes a whole quantity-tier ladder (Staffelpreise) for ONE item in one call, instead of typing a rung at a time. Tiers are a flat quantity_min column on purpose — the ladder IS the set of entries sharing an identity, and resolve returns it sorted as one array. What was missing was the gesture: "19.90 from 1, 5 % off per tier at 10 and 50". Prices are rounded and snapped exactly as a bulk adjust is.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {number} params.basePrice - Price for ONE unit at the FIRST tier, in the list’s currency and on the list’s tax basis — a decimal amount in major units (19.90), never minor units/cents.
     * @param {number} params.discountPercent - Discount applied per tier, COMPOUNDED down the ladder rather than off the base price: 5 gives 19.90 / 18.91 / 17.96. Default 0.
     * @param {string} params.productId - The item the ladder prices.
     * @param {number[] | string} params.quantities - Tier thresholds, ascending — an array of numbers or a comma-separated string ('1, 10, 50'). Duplicates are collapsed and the set is sorted. Default [1, 10, 50], at most 50 tiers.
     * @param {boolean} params.replace - Default true: the item's existing entries in this list are removed first, so the ladder IS the ladder. false appends.
     * @param {PriceEndingRule} params.rounding - Ending the computed prices snap to (nearest match). Omit to use the tenant's bulk_adjust_rounding setting.
     * @param {string} params.sku - The item the ladder prices (alternative to product_id).
     * @param {string} params.unit - Unit of measure carried onto every generated tier. Free text, neither validated nor converted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesLadderResponse>}
     */
    pricesEntriesLadder(params: { listId: string, basePrice: number, discountPercent?: number, productId?: string, quantities?: number[] | string, replace?: boolean, rounding?: PriceEndingRule, sku?: string, unit?: string, idempotencyKey?: string }): Promise<Models.PriceEntriesLadderResponse>;
    /**
     * Writes a whole quantity-tier ladder (Staffelpreise) for ONE item in one call, instead of typing a rung at a time. Tiers are a flat quantity_min column on purpose — the ladder IS the set of entries sharing an identity, and resolve returns it sorted as one array. What was missing was the gesture: "19.90 from 1, 5 % off per tier at 10 and 50". Prices are rounded and snapped exactly as a bulk adjust is.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {number} basePrice - Price for ONE unit at the FIRST tier, in the list’s currency and on the list’s tax basis — a decimal amount in major units (19.90), never minor units/cents.
     * @param {number} discountPercent - Discount applied per tier, COMPOUNDED down the ladder rather than off the base price: 5 gives 19.90 / 18.91 / 17.96. Default 0.
     * @param {string} productId - The item the ladder prices.
     * @param {number[] | string} quantities - Tier thresholds, ascending — an array of numbers or a comma-separated string ('1, 10, 50'). Duplicates are collapsed and the set is sorted. Default [1, 10, 50], at most 50 tiers.
     * @param {boolean} replace - Default true: the item's existing entries in this list are removed first, so the ladder IS the ladder. false appends.
     * @param {PriceEndingRule} rounding - Ending the computed prices snap to (nearest match). Omit to use the tenant's bulk_adjust_rounding setting.
     * @param {string} sku - The item the ladder prices (alternative to product_id).
     * @param {string} unit - Unit of measure carried onto every generated tier. Free text, neither validated nor converted.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntriesLadderResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesLadder(listId: string, basePrice: number, discountPercent?: number, productId?: string, quantities?: number[] | string, replace?: boolean, rounding?: PriceEndingRule, sku?: string, unit?: string, idempotencyKey?: string): Promise<Models.PriceEntriesLadderResponse>;
    pricesEntriesLadder(
        paramsOrFirst: { listId: string, basePrice: number, discountPercent?: number, productId?: string, quantities?: number[] | string, replace?: boolean, rounding?: PriceEndingRule, sku?: string, unit?: string, idempotencyKey?: string } | string,
        ...rest: [(number)?, (number)?, (string)?, (number[] | string)?, (boolean)?, (PriceEndingRule)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceEntriesLadderResponse> {
        let params: { listId: string, basePrice: number, discountPercent?: number, productId?: string, quantities?: number[] | string, replace?: boolean, rounding?: PriceEndingRule, sku?: string, unit?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, basePrice: number, discountPercent?: number, productId?: string, quantities?: number[] | string, replace?: boolean, rounding?: PriceEndingRule, sku?: string, unit?: string, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                basePrice: rest[0] as number,
                discountPercent: rest[1] as number,
                productId: rest[2] as string,
                quantities: rest[3] as number[] | string,
                replace: rest[4] as boolean,
                rounding: rest[5] as PriceEndingRule,
                sku: rest[6] as string,
                unit: rest[7] as string,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const listId = params.listId;
        const basePrice = params.basePrice;
        const discountPercent = params.discountPercent;
        const productId = params.productId;
        const quantities = params.quantities;
        const replace = params.replace;
        const rounding = params.rounding;
        const sku = params.sku;
        const unit = params.unit;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof basePrice === 'undefined') {
            throw new RevenexxException('Missing required parameter: "basePrice"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries/ladder'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
        const apiPayload: Payload = {};
        if (typeof basePrice !== 'undefined') {
            apiPayload['base_price'] = basePrice;
        }
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantities !== 'undefined') {
            apiPayload['quantities'] = quantities;
        }
        if (typeof replace !== 'undefined') {
            apiPayload['replace'] = replace;
        }
        if (typeof rounding !== 'undefined') {
            apiPayload['rounding'] = rounding;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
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
     * Removes ONE rung. The item keeps its other rungs and stays priced — which is exactly what makes the lowest rung the dangerous one to delete.
     * 
     * Below the first threshold the FIRST rung's price applies (a minimum quantity belongs to the catalog, not to the price ladder). So deleting the "from 1" rung of a 1/10/50 ladder does not make single units unpriced: it sells them at the 10-up volume price, silently, from the next resolve call onwards. Nothing in the answer marks that the ladder no longer starts where it used to.
     * 
     * Delete an item's LAST rung and this list stops pricing it altogether: the item falls through to the next candidate list, or comes back `on_request` — never €0. To retire a price without losing it, set the rung's `price_type` to `on_request` instead, or deactivate the list. An entry belonging to another list answers 404 rather than being deleted through the wrong parent.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} params.id - The price entry, by id. An entry that belongs to a different list answers 404.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceDeleted>}
     */
    pricesEntriesDelete(params: { listId: string, id: string, idempotencyKey?: string }): Promise<Models.PriceDeleted>;
    /**
     * Removes ONE rung. The item keeps its other rungs and stays priced — which is exactly what makes the lowest rung the dangerous one to delete.
     * 
     * Below the first threshold the FIRST rung's price applies (a minimum quantity belongs to the catalog, not to the price ladder). So deleting the "from 1" rung of a 1/10/50 ladder does not make single units unpriced: it sells them at the 10-up volume price, silently, from the next resolve call onwards. Nothing in the answer marks that the ladder no longer starts where it used to.
     * 
     * Delete an item's LAST rung and this list stops pricing it altogether: the item falls through to the next candidate list, or comes back `on_request` — never €0. To retire a price without losing it, set the rung's `price_type` to `on_request` instead, or deactivate the list. An entry belonging to another list answers 404 rather than being deleted through the wrong parent.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} id - The price entry, by id. An entry that belongs to a different list answers 404.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceDeleted>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesDelete(listId: string, id: string, idempotencyKey?: string): Promise<Models.PriceDeleted>;
    pricesEntriesDelete(
        paramsOrFirst: { listId: string, id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.PriceDeleted> {
        let params: { listId: string, id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, id: string, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                id: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const listId = params.listId;
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries/{id}'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId))).replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One rung of one ladder, exactly as stored — nothing is rounded, converted or taxed on the way out. `unit_price` is the price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST's currency and on the LIST's tax basis; the entry itself carries neither, which is why a rung read on its own is not yet a price you can show a buyer. `POST /prices/resolve` is what turns it into one: it picks the rung that applies to a quantity, names the basis, and adds the net/gross pair and the tax rate. The id is checked against the list in the path, so an entry belonging to another list answers 404 rather than being read through the wrong parent.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} params.id - The price entry, by id. An entry that belongs to a different list answers 404.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     */
    pricesEntriesGet(params: { listId: string, id: string }): Promise<Models.PriceEntry>;
    /**
     * One rung of one ladder, exactly as stored — nothing is rounded, converted or taxed on the way out. `unit_price` is the price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST's currency and on the LIST's tax basis; the entry itself carries neither, which is why a rung read on its own is not yet a price you can show a buyer. `POST /prices/resolve` is what turns it into one: it picks the rung that applies to a quantity, names the basis, and adds the net/gross pair and the tax rate. The id is checked against the list in the path, so an entry belonging to another list answers 404 rather than being read through the wrong parent.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} id - The price entry, by id. An entry that belongs to a different list answers 404.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesGet(listId: string, id: string): Promise<Models.PriceEntry>;
    pricesEntriesGet(
        paramsOrFirst: { listId: string, id: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.PriceEntry> {
        let params: { listId: string, id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, id: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                id: rest[0] as string            
            };
        }
        
        const listId = params.listId;
        const id = params.id;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries/{id}'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId))).replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A partial update of one rung: send only what changes, a payload with no updatable column at all is refused, and the next resolve call reads what this one wrote.
     * 
     * Two edits reach further than the field they touch. Moving `quantity_min` moves the rung within the ladder and may land on a threshold the item already has — nothing stops it, and both rows then sit in the resolved `tiers`. Setting `price_type: "on_request"` on ONE rung takes the WHOLE item off price in this list: resolution stops there and answers "price on request" even though the other rungs still carry amounts, and even where a less specific list would have priced it. That is the intended way to say "ask us" for an item, and a surprise if you meant to retire a single tier.
     * 
     * What this route cannot change is what the amount MEANS: currency and tax basis belong to the list, so re-denominating or switching net/gross is a list edit, not an entry edit. An entry of another list answers 404.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} params.id - The price entry, by id. An entry that belongs to a different list answers 404.
     * @param {string} params.description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} params.discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} params.metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {number} params.priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} params.priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} params.priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} params.productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} params.quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} params.referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} params.sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} params.unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} params.unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} params.validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} params.validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     */
    pricesEntriesUpdate(params: { listId: string, id: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string }): Promise<Models.PriceEntry>;
    /**
     * A partial update of one rung: send only what changes, a payload with no updatable column at all is refused, and the next resolve call reads what this one wrote.
     * 
     * Two edits reach further than the field they touch. Moving `quantity_min` moves the rung within the ladder and may land on a threshold the item already has — nothing stops it, and both rows then sit in the resolved `tiers`. Setting `price_type: "on_request"` on ONE rung takes the WHOLE item off price in this list: resolution stops there and answers "price on request" even though the other rungs still carry amounts, and even where a less specific list would have priced it. That is the intended way to say "ask us" for an item, and a surprise if you meant to retire a single tier.
     * 
     * What this route cannot change is what the amount MEANS: currency and tax basis belong to the list, so re-denominating or switching net/gross is a list edit, not an entry edit. An entry of another list answers 404.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {string} id - The price entry, by id. An entry that belongs to a different list answers 404.
     * @param {string} description - The source’s own label for this price line — what a price book prints next to the amount. Free text, never read into a price, and not the LIST’s description.
     * @param {number} discountPercent - The line discount the SOURCE stated, kept so a document can show it. NEVER APPLIED: unit_price is the authoritative amount and resolution never computes with this field. Import it as it arrived and subtract nothing.
     * @param {object} metadata - Free-form bag: whatever JSON object you write round-trips exactly, and this app never reads it. Its keys are yours.
     * @param {number} priceQuantity - How many units unit_price is the price OF — 100 for a price per 100 m. Omit (null) for one, the ordinary case. A resolution divides unit_price by it to answer the price of one unit.
     * @param {string} priceQuantityUnit - The unit price_quantity counts in — NOT a duplicate of `unit`. A line can be priced per 100 kg for an article sold by the piece, and both come off the same source line. A resolution converts it into `unit` within one family — mass (mg, g, kg, t), length (mm, cm, dm, m, km), area (mm2, cm2, dm2, m2) and volume (ml, cl, dl, l, hl, cm3, dm3, m3), by symbol or UN/ECE code (KGM, MTR, LTR, …) — and answers an item whose two units no factor joins `on_request` with `unit_not_convertible`, never a wrong price.
     * @param {PriceEntryType} priceType - Default 'standard'; 'on_request' is the explicit no-price marker — it STOPS resolution for this item on this list and answers "price on request" even where a cheaper list exists.
     * @param {string} productId - The product this rung prices. An entry needs product_id or sku — the row CHECK enforces it.
     * @param {number} quantityMin - Tier threshold (Staffelpreis): this price applies from this quantity upwards (default 1). The rungs of one item are the entries sharing its identity; the highest threshold at or below the requested quantity wins.
     * @param {number} referencePrice - The recommended retail price (RRP) the source stated for this line, on the same terms as unit_price (per price_quantity units, list currency, list tax basis). Never priced with: resolve answers it as the compare price with reason rrp when the compare_price_rrp setting is on and it is higher than the price. Below 0 is refused with 400 invalid_reference_price.
     * @param {string} sku - The article number this rung prices (alternative to product_id). Matched exactly on resolve — never normalised or case-folded.
     * @param {string} unit - Unit of measure the price is per — free text, neither validated nor converted here. A resolve call’s `quantity` is counted in it.
     * @param {number} unitPrice - The price of `price_quantity` units of `unit` (of ONE where it is null), in the LIST’s currency and on the LIST’s tax basis — a decimal amount in major units (19.90), never minor units/cents. Stored at 4 decimals and echoed back exactly as sent (default 0).
     * @param {string} validFrom - Start of this entry’s own validity (ISO 8601) — how a promo price is expressed: a second rung, live only for its window. null = open-ended.
     * @param {string} validUntil - End of this entry’s own validity; null = open-ended. Outside it the rung is skipped and the ladder resolves as if it were not there.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceEntry>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesEntriesUpdate(listId: string, id: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string): Promise<Models.PriceEntry>;
    pricesEntriesUpdate(
        paramsOrFirst: { listId: string, id: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (number)?, (object)?, (number)?, (string)?, (PriceEntryType)?, (string)?, (number)?, (number)?, (string)?, (string)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.PriceEntry> {
        let params: { listId: string, id: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, id: string, description?: string, discountPercent?: number, metadata?: object, priceQuantity?: number, priceQuantityUnit?: string, priceType?: PriceEntryType, productId?: string, quantityMin?: number, referencePrice?: number, sku?: string, unit?: string, unitPrice?: number, validFrom?: string, validUntil?: string, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                id: rest[0] as string,
                description: rest[1] as string,
                discountPercent: rest[2] as number,
                metadata: rest[3] as object,
                priceQuantity: rest[4] as number,
                priceQuantityUnit: rest[5] as string,
                priceType: rest[6] as PriceEntryType,
                productId: rest[7] as string,
                quantityMin: rest[8] as number,
                referencePrice: rest[9] as number,
                sku: rest[10] as string,
                unit: rest[11] as string,
                unitPrice: rest[12] as number,
                validFrom: rest[13] as string,
                validUntil: rest[14] as string,
                idempotencyKey: rest[15] as string            
            };
        }
        
        const listId = params.listId;
        const id = params.id;
        const description = params.description;
        const discountPercent = params.discountPercent;
        const metadata = params.metadata;
        const priceQuantity = params.priceQuantity;
        const priceQuantityUnit = params.priceQuantityUnit;
        const priceType = params.priceType;
        const productId = params.productId;
        const quantityMin = params.quantityMin;
        const referencePrice = params.referencePrice;
        const sku = params.sku;
        const unit = params.unit;
        const unitPrice = params.unitPrice;
        const validFrom = params.validFrom;
        const validUntil = params.validUntil;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/entries/{id}'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId))).replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof discountPercent !== 'undefined') {
            apiPayload['discount_percent'] = discountPercent;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof priceQuantity !== 'undefined') {
            apiPayload['price_quantity'] = priceQuantity;
        }
        if (typeof priceQuantityUnit !== 'undefined') {
            apiPayload['price_quantity_unit'] = priceQuantityUnit;
        }
        if (typeof priceType !== 'undefined') {
            apiPayload['price_type'] = priceType;
        }
        if (typeof productId !== 'undefined') {
            apiPayload['product_id'] = productId;
        }
        if (typeof quantityMin !== 'undefined') {
            apiPayload['quantity_min'] = quantityMin;
        }
        if (typeof referencePrice !== 'undefined') {
            apiPayload['reference_price'] = referencePrice;
        }
        if (typeof sku !== 'undefined') {
            apiPayload['sku'] = sku;
        }
        if (typeof unit !== 'undefined') {
            apiPayload['unit'] = unit;
        }
        if (typeof unitPrice !== 'undefined') {
            apiPayload['unit_price'] = unitPrice;
        }
        if (typeof validFrom !== 'undefined') {
            apiPayload['valid_from'] = validFrom;
        }
        if (typeof validUntil !== 'undefined') {
            apiPayload['valid_until'] = validUntil;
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
     * Promotes this list AND demotes whoever held the flag, in one call. The flag is a single answer, not a per-row opinion: resolution uses it as the last tie-break, so two defaults leave the winner to row order and none leaves a tie unsettled. Promote-then-demote as two PATCHes from a client produces exactly those two states whenever the second call does not land.
     * 
     * The write is as small as the change: exactly one write per row whose flag was wrong, and none at all for the rows that were already right. A tenant already in this state is therefore not written to, which is what makes repeating the call free. The answer is this list as it now stands plus the codes it demoted — empty when it already held the flag.
     *
     * @param {string} params.listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListMakeDefaultResponse>}
     */
    pricesListsMakeDefault(params: { listId: string, data: object, idempotencyKey?: string }): Promise<Models.PriceListMakeDefaultResponse>;
    /**
     * Promotes this list AND demotes whoever held the flag, in one call. The flag is a single answer, not a per-row opinion: resolution uses it as the last tie-break, so two defaults leave the winner to row order and none leaves a tie unsettled. Promote-then-demote as two PATCHes from a client produces exactly those two states whenever the second call does not land.
     * 
     * The write is as small as the change: exactly one write per row whose flag was wrong, and none at all for the rows that were already right. A tenant already in this state is therefore not written to, which is what makes repeating the call free. The answer is this list as it now stands plus the codes it demoted — empty when it already held the flag.
     *
     * @param {string} listId - The price list the entries belong to. An id no list in this tenant has answers 404 rather than an empty page.
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceListMakeDefaultResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesListsMakeDefault(listId: string, data: object, idempotencyKey?: string): Promise<Models.PriceListMakeDefaultResponse>;
    pricesListsMakeDefault(
        paramsOrFirst: { listId: string, data: object, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?]    
    ): Promise<Models.PriceListMakeDefaultResponse> {
        let params: { listId: string, data: object, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { listId: string, data: object, idempotencyKey?: string };
        } else {
            params = {
                listId: paramsOrFirst as string,
                data: rest[0] as object,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const listId = params.listId;
        const data = params.data;
        const idempotencyKey = params.idempotencyKey;

        if (typeof listId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "listId"');
        }
        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/prices/lists/{list_id}/make-default'.replace('{list_id}', encodeURIComponent(Client.simpleValue(listId)));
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
     * The live price call. Everything else in this app configures prices; this is the one route that ANSWERS them, and a storefront reaches it on every listing, every product page and every cart. Send up to 200 items and the buyer context they are for — contact, organization, market and channel — and get back, per item, the unit price this buyer pays, the net/gross pair, the tax rate, the list that decided it and that item's full quantity ladder.
     * 
     * Which price wins when several match is the whole value of this app, and it is not guessable from the field types. The order, in full:
     * 
     * 1. **Candidates.** A list is a candidate when it is `active`, its currency EQUALS the currency of the call (nothing is ever converted — a list in another currency simply does not price the item), the instant `at` falls inside its validity window, it is visible in the buyer’s market (the `X-Revenexx-Market` header scopes the list view; lists assigned to no market are global and always visible), and its buyer scope matches or is open. A `requires_auth` list is dropped for a buyer with neither `contact_id` nor `organization_id`.
     * 2. **Specificity decides first, and priority never overrules it.** contact-scoped beats organization-scoped beats segment-scoped beats channel-scoped beats open. An organization list at `priority: 0` therefore wins over an open list at `priority: 100`.
     * 3. **Within one specificity level:** `priority` descending, then non-default before default — the default list is deliberately last, so it prices only what nothing else did.
     * 4. **A genuine tie** (same specificity, same priority, same default flag) is settled by the tenant’s `price_list_priority_tiebreak` setting — `lowest_price`, `highest_price`, `newest` or `code` — never by the order the database happened to return rows in. The setting in force is echoed in `basis.price_list_priority_tiebreak`.
     * 5. **The first list that prices the item wins, and the search stops there** — even if a later, less specific list is cheaper. Its FULL tier ladder comes back in `tiers`; the rung with the highest `quantity_min` at or below the requested `quantity` sets `unit_price`, and below the first rung the first rung applies.
     * 6. **An `on_request` entry stops the search too**, and inside a tie it outranks every price: a list that says "ask us" for this buyer is authoritative, and cannot be undercut by a list that happens to sort after it.
     * 7. **Nothing found → `on_request`, never 0**, with a reason (`not_priced`, `on_request_entry`, `unit_not_convertible`, `anonymous_denied`, `no_identity`). A storefront shows "price on request"; it must never show €0.
     * 
     * Amounts: `unit_price` is per ONE unit of the entry’s `unit` — a rung stated per `price_quantity` units is divided by it and rounded to `basis.price_precision` — in `currency`, as a decimal in MAJOR units (19.90) — never minor units/cents — and on the basis `tax_basis` names. `tax_basis` comes from the list’s own column, else from a legacy `tax_included: true` on it, else from the tenant’s `tax_inclusive_default`; `tax_basis_source` says which of the three. Read `unit_price_net`/`unit_price_gross` where you need an unambiguous number.
     * 
     * Whose prices: a request acting for a contact (the gateway resolved the principal) is priced for THAT contact and its organization, taken from the platform. The body may restate them; a `contact_id` or `organization_id` naming anybody else is refused with 400 `buyer_mismatch`, and `segment_codes` with 400 `segments_not_accepted`, because the platform does not state segment membership yet. A call acting for no contact — the back office, another app — states its buyer context in the body. The market and the channel are the caller's to choose on either plane.
     * 
     * Tax is never guessed. The market comes from the `X-Revenexx-Market` header (a market CODE) or from `market_id` in the body; with several markets whose rates differ and no signal, the answer is `tax.resolved: false`, `reason: market_required` rather than another market’s VAT. `tax_rate: null` means UNKNOWN, not 0 %.
     * 
     * An item that cannot be priced never fails the call: it comes back on_request with its reason, so one bad line in a cart does not cost the other lines their prices.
     * 
     * One last thing worth knowing before you build on it. This is the most customised surface this app has in the field: pricing is where a tenant's ERP usually has the last word, and a tenant whose prices are computed there does not want this app's resolution order at all. So the route is deliberately shaped to be REPLACED — one required field, no rejection of an item the caller got wrong, an answer that stands on its own — and it is designed to be swapped 1:1 for a custom app through the gateway's capability override. An ERP-priced tenant overrides `prices.resolve` alone: the same path, the same request and the same response, answered by their own service, while every configuration route here (lists, entries, ladders, bulk changes, vocabularies) stays standard and keeps working. That is why the contract below is smaller than the machinery behind it, and why it changes reluctantly. A SALES USER (subject `sales_user`) needs `revenexx.prices.read` (403 `permission_missing` without it) and prices for one of the organizations in the scope the gateway states for that key, named in `organization_id`, or with none for the prices anyone may see. An organization outside the scope is answered 404 `organization_not_found` and never priced; a sales user names no `contact_id` and no `segment_codes` (400). A buyer is not asked for the key.
     *
     * @param {Models.PriceResolveItem[]} params.items - Items to price, at most 200 per call — a whole cart or a whole product listing in one round trip. The answer holds one entry per item, in this order.
     * @param {string} params.at - The instant every validity window — list and entry — is evaluated at (ISO 8601). Default now. This is how a promo price is previewed before it starts, and it is echoed as `basis.evaluated_at`.
     * @param {string} params.channelId - Buyer context: the sales channel. Third scope — beats the open lists, loses to contact and organization.
     * @param {string} params.contactId - Buyer context: the contact this quote is for. The most specific scope — a list naming this contact beats every other list, whatever their priority. Sending it (or organization_id) is also what makes the buyer AUTHENTICATED for `requires_auth` lists and for the tenant’s anonymous_resolve_allowed setting. On a buyer's own call it is the acting contact, taken from the platform: the body may restate it, and naming another one is refused with 400 `buyer_mismatch`.
     * @param {string} params.currency - ISO 4217 code the quote is wanted in. ONLY lists in this currency are candidates and nothing is ever converted, so a wrong value here is not a rounding difference — it is no price at all. Omit to take the buyer market’s currency, then the tenant’s default_currency; `basis.currency_source` names which applied.
     * @param {string} params.marketId - Buyer context: the market, as a uuid pin for older callers. Prefer the `X-Revenexx-Market` header, which carries a market CODE and is what scopes the visible price lists. The market decides the tax rates AND which per-market settings (rounding, tie-break, anonymous access) apply — with several markets and no signal at all the answer says `tax.resolved: false`, `reason: market_required` rather than quoting another market’s VAT.
     * @param {string} params.organizationId - Buyer context: the organization the buyer belongs to. Second most specific scope; also counts as authenticated. On a buyer's own call it is the acting contact's organization, taken from the platform: the body may restate it, and naming another one is refused with 400 `buyer_mismatch`.
     * @param {string[]} params.segmentCodes - Buyer context: the buyer segments this buyer is in, by code. A list scoped to any of them is a candidate, and ranks BETWEEN organization and channel — a segment is a group of organizations, so it is less specific than one and more specific than a channel. Refused with 400 `segments_not_accepted` on a buyer's own call (one acting for a contact), because the platform does not state membership yet. Membership is not read here: a call that states no segment never matches a segment-scoped list. At most 50 codes, matched exactly; anything that is not a list of non-empty codes is refused with 400.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceResolveResponse>}
     */
    pricesResolve(params: { items: Models.PriceResolveItem[], at?: string, channelId?: string, contactId?: string, currency?: string, marketId?: string, organizationId?: string, segmentCodes?: string[], idempotencyKey?: string }): Promise<Models.PriceResolveResponse>;
    /**
     * The live price call. Everything else in this app configures prices; this is the one route that ANSWERS them, and a storefront reaches it on every listing, every product page and every cart. Send up to 200 items and the buyer context they are for — contact, organization, market and channel — and get back, per item, the unit price this buyer pays, the net/gross pair, the tax rate, the list that decided it and that item's full quantity ladder.
     * 
     * Which price wins when several match is the whole value of this app, and it is not guessable from the field types. The order, in full:
     * 
     * 1. **Candidates.** A list is a candidate when it is `active`, its currency EQUALS the currency of the call (nothing is ever converted — a list in another currency simply does not price the item), the instant `at` falls inside its validity window, it is visible in the buyer’s market (the `X-Revenexx-Market` header scopes the list view; lists assigned to no market are global and always visible), and its buyer scope matches or is open. A `requires_auth` list is dropped for a buyer with neither `contact_id` nor `organization_id`.
     * 2. **Specificity decides first, and priority never overrules it.** contact-scoped beats organization-scoped beats segment-scoped beats channel-scoped beats open. An organization list at `priority: 0` therefore wins over an open list at `priority: 100`.
     * 3. **Within one specificity level:** `priority` descending, then non-default before default — the default list is deliberately last, so it prices only what nothing else did.
     * 4. **A genuine tie** (same specificity, same priority, same default flag) is settled by the tenant’s `price_list_priority_tiebreak` setting — `lowest_price`, `highest_price`, `newest` or `code` — never by the order the database happened to return rows in. The setting in force is echoed in `basis.price_list_priority_tiebreak`.
     * 5. **The first list that prices the item wins, and the search stops there** — even if a later, less specific list is cheaper. Its FULL tier ladder comes back in `tiers`; the rung with the highest `quantity_min` at or below the requested `quantity` sets `unit_price`, and below the first rung the first rung applies.
     * 6. **An `on_request` entry stops the search too**, and inside a tie it outranks every price: a list that says "ask us" for this buyer is authoritative, and cannot be undercut by a list that happens to sort after it.
     * 7. **Nothing found → `on_request`, never 0**, with a reason (`not_priced`, `on_request_entry`, `unit_not_convertible`, `anonymous_denied`, `no_identity`). A storefront shows "price on request"; it must never show €0.
     * 
     * Amounts: `unit_price` is per ONE unit of the entry’s `unit` — a rung stated per `price_quantity` units is divided by it and rounded to `basis.price_precision` — in `currency`, as a decimal in MAJOR units (19.90) — never minor units/cents — and on the basis `tax_basis` names. `tax_basis` comes from the list’s own column, else from a legacy `tax_included: true` on it, else from the tenant’s `tax_inclusive_default`; `tax_basis_source` says which of the three. Read `unit_price_net`/`unit_price_gross` where you need an unambiguous number.
     * 
     * Whose prices: a request acting for a contact (the gateway resolved the principal) is priced for THAT contact and its organization, taken from the platform. The body may restate them; a `contact_id` or `organization_id` naming anybody else is refused with 400 `buyer_mismatch`, and `segment_codes` with 400 `segments_not_accepted`, because the platform does not state segment membership yet. A call acting for no contact — the back office, another app — states its buyer context in the body. The market and the channel are the caller's to choose on either plane.
     * 
     * Tax is never guessed. The market comes from the `X-Revenexx-Market` header (a market CODE) or from `market_id` in the body; with several markets whose rates differ and no signal, the answer is `tax.resolved: false`, `reason: market_required` rather than another market’s VAT. `tax_rate: null` means UNKNOWN, not 0 %.
     * 
     * An item that cannot be priced never fails the call: it comes back on_request with its reason, so one bad line in a cart does not cost the other lines their prices.
     * 
     * One last thing worth knowing before you build on it. This is the most customised surface this app has in the field: pricing is where a tenant's ERP usually has the last word, and a tenant whose prices are computed there does not want this app's resolution order at all. So the route is deliberately shaped to be REPLACED — one required field, no rejection of an item the caller got wrong, an answer that stands on its own — and it is designed to be swapped 1:1 for a custom app through the gateway's capability override. An ERP-priced tenant overrides `prices.resolve` alone: the same path, the same request and the same response, answered by their own service, while every configuration route here (lists, entries, ladders, bulk changes, vocabularies) stays standard and keeps working. That is why the contract below is smaller than the machinery behind it, and why it changes reluctantly. A SALES USER (subject `sales_user`) needs `revenexx.prices.read` (403 `permission_missing` without it) and prices for one of the organizations in the scope the gateway states for that key, named in `organization_id`, or with none for the prices anyone may see. An organization outside the scope is answered 404 `organization_not_found` and never priced; a sales user names no `contact_id` and no `segment_codes` (400). A buyer is not asked for the key.
     *
     * @param {Models.PriceResolveItem[]} items - Items to price, at most 200 per call — a whole cart or a whole product listing in one round trip. The answer holds one entry per item, in this order.
     * @param {string} at - The instant every validity window — list and entry — is evaluated at (ISO 8601). Default now. This is how a promo price is previewed before it starts, and it is echoed as `basis.evaluated_at`.
     * @param {string} channelId - Buyer context: the sales channel. Third scope — beats the open lists, loses to contact and organization.
     * @param {string} contactId - Buyer context: the contact this quote is for. The most specific scope — a list naming this contact beats every other list, whatever their priority. Sending it (or organization_id) is also what makes the buyer AUTHENTICATED for `requires_auth` lists and for the tenant’s anonymous_resolve_allowed setting. On a buyer's own call it is the acting contact, taken from the platform: the body may restate it, and naming another one is refused with 400 `buyer_mismatch`.
     * @param {string} currency - ISO 4217 code the quote is wanted in. ONLY lists in this currency are candidates and nothing is ever converted, so a wrong value here is not a rounding difference — it is no price at all. Omit to take the buyer market’s currency, then the tenant’s default_currency; `basis.currency_source` names which applied.
     * @param {string} marketId - Buyer context: the market, as a uuid pin for older callers. Prefer the `X-Revenexx-Market` header, which carries a market CODE and is what scopes the visible price lists. The market decides the tax rates AND which per-market settings (rounding, tie-break, anonymous access) apply — with several markets and no signal at all the answer says `tax.resolved: false`, `reason: market_required` rather than quoting another market’s VAT.
     * @param {string} organizationId - Buyer context: the organization the buyer belongs to. Second most specific scope; also counts as authenticated. On a buyer's own call it is the acting contact's organization, taken from the platform: the body may restate it, and naming another one is refused with 400 `buyer_mismatch`.
     * @param {string[]} segmentCodes - Buyer context: the buyer segments this buyer is in, by code. A list scoped to any of them is a candidate, and ranks BETWEEN organization and channel — a segment is a group of organizations, so it is less specific than one and more specific than a channel. Refused with 400 `segments_not_accepted` on a buyer's own call (one acting for a contact), because the platform does not state membership yet. Membership is not read here: a call that states no segment never matches a segment-scoped list. At most 50 codes, matched exactly; anything that is not a list of non-empty codes is refused with 400.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceResolveResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesResolve(items: Models.PriceResolveItem[], at?: string, channelId?: string, contactId?: string, currency?: string, marketId?: string, organizationId?: string, segmentCodes?: string[], idempotencyKey?: string): Promise<Models.PriceResolveResponse>;
    pricesResolve(
        paramsOrFirst: { items: Models.PriceResolveItem[], at?: string, channelId?: string, contactId?: string, currency?: string, marketId?: string, organizationId?: string, segmentCodes?: string[], idempotencyKey?: string } | Models.PriceResolveItem[],
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string[])?, (string)?]    
    ): Promise<Models.PriceResolveResponse> {
        let params: { items: Models.PriceResolveItem[], at?: string, channelId?: string, contactId?: string, currency?: string, marketId?: string, organizationId?: string, segmentCodes?: string[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('items' in paramsOrFirst || 'at' in paramsOrFirst || 'channelId' in paramsOrFirst || 'contactId' in paramsOrFirst || 'currency' in paramsOrFirst || 'marketId' in paramsOrFirst || 'organizationId' in paramsOrFirst || 'segmentCodes' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { items: Models.PriceResolveItem[], at?: string, channelId?: string, contactId?: string, currency?: string, marketId?: string, organizationId?: string, segmentCodes?: string[], idempotencyKey?: string };
        } else {
            params = {
                items: paramsOrFirst as Models.PriceResolveItem[],
                at: rest[0] as string,
                channelId: rest[1] as string,
                contactId: rest[2] as string,
                currency: rest[3] as string,
                marketId: rest[4] as string,
                organizationId: rest[5] as string,
                segmentCodes: rest[6] as string[],
                idempotencyKey: rest[7] as string            
            };
        }
        
        const items = params.items;
        const at = params.at;
        const channelId = params.channelId;
        const contactId = params.contactId;
        const currency = params.currency;
        const marketId = params.marketId;
        const organizationId = params.organizationId;
        const segmentCodes = params.segmentCodes;
        const idempotencyKey = params.idempotencyKey;

        if (typeof items === 'undefined') {
            throw new RevenexxException('Missing required parameter: "items"');
        }

        const apiPath = '/v1/prices/resolve';
        const apiPayload: Payload = {};
        if (typeof at !== 'undefined') {
            apiPayload['at'] = at;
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
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"productId":{"wire":"product_id","children":null}});
        }
        if (typeof marketId !== 'undefined') {
            apiPayload['market_id'] = marketId;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof segmentCodes !== 'undefined') {
            apiPayload['segment_codes'] = segmentCodes;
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
     * Discovery for the vocabulary routes: the enums this app enforces, each with its name, its title and its description — and deliberately WITHOUT its values, so a UI can cache this one small answer and then fetch only the value sets it actually renders. Names: list-kinds, list-statuses, price-types, tax-bases. Fetch one with GET /prices/vocabularies/{name}; a client holding the qualified pair 'prices.<name>' builds that URL from the pair alone.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceVocabularyIndex>}
     */
    pricesVocabulariesList(): Promise<Models.PriceVocabularyIndex> {

        const apiPath = '/v1/prices/vocabularies';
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
     * One vocabulary in full: every permitted value, each with the title and description a human reads for it and the badge tone a UI colours it with — enough to render a select or a status chip without keeping a private copy of an enum this app enforces. The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key. Values come back in constraint order, which is the order a select should offer. 'closed' says the set is exhaustive, so a value outside it is stale data rather than a missing label. Answers 404 for an unknown name. Names: list-kinds, list-statuses, price-types, tax-bases.
     *
     * @param {PricesVocabulariesGetName} params.name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceVocabulary>}
     */
    pricesVocabulariesGet(params: { name: PricesVocabulariesGetName }): Promise<Models.PriceVocabulary>;
    /**
     * One vocabulary in full: every permitted value, each with the title and description a human reads for it and the badge tone a UI colours it with — enough to render a select or a status chip without keeping a private copy of an enum this app enforces. The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key. Values come back in constraint order, which is the order a select should offer. 'closed' says the set is exhaustive, so a value outside it is stale data rather than a missing label. Answers 404 for an unknown name. Names: list-kinds, list-statuses, price-types, tax-bases.
     *
     * @param {PricesVocabulariesGetName} name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PriceVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pricesVocabulariesGet(name: PricesVocabulariesGetName): Promise<Models.PriceVocabulary>;
    pricesVocabulariesGet(
        paramsOrFirst: { name: PricesVocabulariesGetName } | PricesVocabulariesGetName    
    ): Promise<Models.PriceVocabulary> {
        let params: { name: PricesVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: PricesVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as PricesVocabulariesGetName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/prices/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
