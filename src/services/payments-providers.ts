import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Variant } from '../enums/variant';
import { PaymentCheckoutMode } from '../enums/payment-checkout-mode';

export class PaymentsProviders {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Answers the SVG document for a catalog provider code (a shipped assets/logos/{code}.svg, otherwise a generated monogram tile), with content-type image/svg+xml and a one-day cache. For a connector whose brand files are on the platform CDN it redirects (302) there instead: to the full logo, or with `?variant=symbol` to the square symbol. It is the one route in this app that needs no tenant identity: the logos are bundled with the app rather than owned by anyone, so nothing here is tenant data and no key or tenant header is required to fetch one — which is what lets a storefront or a Cockpit screen point an <img> straight at it: https://api.revenexx.com/v1/payments/logos/stripe. Declared unauthenticated, so the gateway serves it with no header at all and passes the content-type, the cache headers and the redirect through. The app domain itself does not answer the internet.
     *
     * @param {string} params.slug - A catalog provider code, as GET /payments/providers/catalog lists it. Case-insensitive, and a trailing '.svg' is ignored. Not tenant data: the logos ship with the app and are identical for everyone.
     * @param {Variant} params.variant - Which image of a connector with brand files on the CDN to redirect to: the full `logo` (default) or the square `symbol`. Without uploaded files both answer the same monogram tile.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     */
    paymentsLogosGet(params: { slug: string, variant?: Variant }): Promise<string>;
    /**
     * Answers the SVG document for a catalog provider code (a shipped assets/logos/{code}.svg, otherwise a generated monogram tile), with content-type image/svg+xml and a one-day cache. For a connector whose brand files are on the platform CDN it redirects (302) there instead: to the full logo, or with `?variant=symbol` to the square symbol. It is the one route in this app that needs no tenant identity: the logos are bundled with the app rather than owned by anyone, so nothing here is tenant data and no key or tenant header is required to fetch one — which is what lets a storefront or a Cockpit screen point an <img> straight at it: https://api.revenexx.com/v1/payments/logos/stripe. Declared unauthenticated, so the gateway serves it with no header at all and passes the content-type, the cache headers and the redirect through. The app domain itself does not answer the internet.
     *
     * @param {string} slug - A catalog provider code, as GET /payments/providers/catalog lists it. Case-insensitive, and a trailing '.svg' is ignored. Not tenant data: the logos ship with the app and are identical for everyone.
     * @param {Variant} variant - Which image of a connector with brand files on the CDN to redirect to: the full `logo` (default) or the square `symbol`. Without uploaded files both answer the same monogram tile.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsLogosGet(slug: string, variant?: Variant): Promise<string>;
    paymentsLogosGet(
        paramsOrFirst: { slug: string, variant?: Variant } | string,
        ...rest: [(Variant)?]    
    ): Promise<string> {
        let params: { slug: string, variant?: Variant };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string, variant?: Variant };
        } else {
            params = {
                slug: paramsOrFirst as string,
                variant: rest[0] as Variant            
            };
        }
        
        const slug = params.slug;
        const variant = params.variant;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/payments/logos/{slug}'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "variant", variant);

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
     * PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back. Only the public columns, `limit`, `offset` and `order` are query parameters; anything else — a secret column included — answers 400 `unknown_filter`, whatever its value.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @param {string} params.provider - Exact provider code.
     * @param {boolean} params.enabled - Restrict to enabled or disabled providers.
     * @param {boolean} params.testMode - Restrict to sandbox or live configurations.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { enabled?: string; provider?: string; test_mode?: string; [key: string]: any }; items?: Models.PaymentProvider[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    paymentsProvidersList(params?: { limit?: number, offset?: number, order?: string, provider?: string, enabled?: boolean, testMode?: boolean }): Promise<{ filter?: { enabled?: string; provider?: string; test_mode?: string; [key: string]: any }; items?: Models.PaymentProvider[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back. Only the public columns, `limit`, `offset` and `order` are query parameters; anything else — a secret column included — answers 400 `unknown_filter`, whatever its value.
     *
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @param {string} provider - Exact provider code.
     * @param {boolean} enabled - Restrict to enabled or disabled providers.
     * @param {boolean} testMode - Restrict to sandbox or live configurations.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { enabled?: string; provider?: string; test_mode?: string; [key: string]: any }; items?: Models.PaymentProvider[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsProvidersList(limit?: number, offset?: number, order?: string, provider?: string, enabled?: boolean, testMode?: boolean): Promise<{ filter?: { enabled?: string; provider?: string; test_mode?: string; [key: string]: any }; items?: Models.PaymentProvider[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    paymentsProvidersList(
        paramsOrFirst?: { limit?: number, offset?: number, order?: string, provider?: string, enabled?: boolean, testMode?: boolean } | number,
        ...rest: [(number)?, (string)?, (string)?, (boolean)?, (boolean)?]    
    ): Promise<{ filter?: { enabled?: string; provider?: string; test_mode?: string; [key: string]: any }; items?: Models.PaymentProvider[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { limit?: number, offset?: number, order?: string, provider?: string, enabled?: boolean, testMode?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { limit?: number, offset?: number, order?: string, provider?: string, enabled?: boolean, testMode?: boolean };
        } else {
            params = {
                limit: paramsOrFirst as number,
                offset: rest[0] as number,
                order: rest[1] as string,
                provider: rest[2] as string,
                enabled: rest[3] as boolean,
                testMode: rest[4] as boolean            
            };
        }
        
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const provider = params.provider;
        const enabled = params.enabled;
        const testMode = params.testMode;


        const apiPath = '/v1/payments/providers';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "provider", provider);
        Client.appendQuery(uri, "enabled", enabled);
        Client.appendQuery(uri, "test_mode", testMode);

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
     * Activates one PSP account of this tenant. The `provider` code is not free text: it has to be one the catalog carries, and anything else is refused with 400 and a message listing the codes that are — so GET /payments/providers/catalog is the call that comes first, both for the code itself and for the credential field names this provider expects. PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back.
     *
     * @param {string} params.provider - The catalog code of the PSP this row configures — one row per provider per tenant. GET /payments/providers/catalog lists every code that may appear here. It is what every payment and every method naming this PSP resolves it by, so changing it is refused with 409 for as long as one of them does. Required on create, and refused with 400 when the catalog does not carry it.
     * @param {PaymentCheckoutMode} params.checkoutMode - How the storefront takes a payment with this provider (RAD-364): 'hosted' sends the buyer to the provider's own payment page, 'embedded' draws the provider's card field in the shop and charges what it hands over. Only a connector whose catalog entry declares `checkout` takes it, and only one of the modes it lists there (`checkout_modes`); null means the connector's default, which is what the answers carry. The app takes both flows whatever the mode says, so a storefront whose card field cannot load can still fall back to the payment page. Labelled by the `checkout-modes` vocabulary. A mode the connector does not list is 400 `invalid_value`; a connector with no checkout is 400 `checkout_not_supported`.
     * @param {object} params.credentials - The PSP's own API credentials, under the key names of the payment SDK's config for that connector — `GET /payments/providers/catalog` publishes them per provider as `credential_schema` (labelled, with which are required and which are secret) and `credential_fields` (names only). Stripe: `api_key`; PayPal: `client_id` + `client_secret`; Novalnet: `product_activation_key` + `payment_access_key` + `tariff_id`. A key the connector does not take is refused with 400 `unknown_credential_key`; a key an earlier version spelled differently (Novalnet `api_key`) is stored under today's name. They come from the provider's own dashboard, are handed to the driver in-process, and are never read back by any route. Write-only: to rotate one, write the new value. Whatever a document shows here is a placeholder.
     * @param {boolean} params.enabled - Only an enabled provider takes NEW payments: a method pointing at a disabled one falls through to the tenant's `fallback_provider`, and to a 422 if there is none. Nothing else reads it — capture, cancel and refund on the payments this PSP already holds go on working — which is what makes disabling the safe retirement and deleting the refused one. Defaults to false — finish the credentials before switching it on.
     * @param {string} params.name - Operator-facing name of the configuration. Defaults to the catalog label, and is worth changing when a tenant runs two accounts with one PSP. null, omitted or empty falls back to the catalog label.
     * @param {{ capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }} params.options - Per-provider switches this app understands, plus anything the merchant keeps beside them. Four keys are the app's own: `logo_url` (the bundled logo, filled in when the provider is seeded — superseded by the generated `logo_url` column), `capture_method` and `three_ds` (what the prism driver does today), and `last_check` (the last connection check). Free jsonb — an unknown key is stored and ignored.
     * @param {string} params.publicKey - The one non-secret key the provider's card field needs in the buyer's browser (RAD-364) — Novalnet's client key, Stripe's publishable key. Public by definition: it is answered to the storefront with every eligible method. Only a connector whose catalog entry declares `checkout.public_key` takes it, in the shape declared there; a value equal to one of the row's credentials is refused. A Stripe row that kept it as `options.publishable_key` before this column existed is answered from there. A value of the wrong shape is 400 `invalid_value`, one of the row's secrets 400 `public_key_is_secret`.
     * @param {boolean} params.testMode - Whether the driver talks to the PSP's sandbox. New configurations start in test mode: a provider nobody verified must not touch live money. Unstated takes the tenant's own `test_mode_default` setting.
     * @param {string} params.webhookSecret - The signing secret the PSP issues when its webhook endpoint is created, in the provider's own dashboard. webhooks.revenexx.com verifies each callback against it before the dispatcher hands the envelope to this app. Write-only, like `credentials`: it is stored, used, and never read back by any route, so there is nothing to compare a value against — to rotate it, write the new one. Whatever a document shows here is a generated placeholder, not a usable secret — writing it verbatim leaves every callback failing verification.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProvider>}
     */
    paymentsProvidersCreate(params: { provider: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string }): Promise<Models.PaymentProvider>;
    /**
     * Activates one PSP account of this tenant. The `provider` code is not free text: it has to be one the catalog carries, and anything else is refused with 400 and a message listing the codes that are — so GET /payments/providers/catalog is the call that comes first, both for the code itself and for the credential field names this provider expects. PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back.
     *
     * @param {string} provider - The catalog code of the PSP this row configures — one row per provider per tenant. GET /payments/providers/catalog lists every code that may appear here. It is what every payment and every method naming this PSP resolves it by, so changing it is refused with 409 for as long as one of them does. Required on create, and refused with 400 when the catalog does not carry it.
     * @param {PaymentCheckoutMode} checkoutMode - How the storefront takes a payment with this provider (RAD-364): 'hosted' sends the buyer to the provider's own payment page, 'embedded' draws the provider's card field in the shop and charges what it hands over. Only a connector whose catalog entry declares `checkout` takes it, and only one of the modes it lists there (`checkout_modes`); null means the connector's default, which is what the answers carry. The app takes both flows whatever the mode says, so a storefront whose card field cannot load can still fall back to the payment page. Labelled by the `checkout-modes` vocabulary. A mode the connector does not list is 400 `invalid_value`; a connector with no checkout is 400 `checkout_not_supported`.
     * @param {object} credentials - The PSP's own API credentials, under the key names of the payment SDK's config for that connector — `GET /payments/providers/catalog` publishes them per provider as `credential_schema` (labelled, with which are required and which are secret) and `credential_fields` (names only). Stripe: `api_key`; PayPal: `client_id` + `client_secret`; Novalnet: `product_activation_key` + `payment_access_key` + `tariff_id`. A key the connector does not take is refused with 400 `unknown_credential_key`; a key an earlier version spelled differently (Novalnet `api_key`) is stored under today's name. They come from the provider's own dashboard, are handed to the driver in-process, and are never read back by any route. Write-only: to rotate one, write the new value. Whatever a document shows here is a placeholder.
     * @param {boolean} enabled - Only an enabled provider takes NEW payments: a method pointing at a disabled one falls through to the tenant's `fallback_provider`, and to a 422 if there is none. Nothing else reads it — capture, cancel and refund on the payments this PSP already holds go on working — which is what makes disabling the safe retirement and deleting the refused one. Defaults to false — finish the credentials before switching it on.
     * @param {string} name - Operator-facing name of the configuration. Defaults to the catalog label, and is worth changing when a tenant runs two accounts with one PSP. null, omitted or empty falls back to the catalog label.
     * @param {{ capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }} options - Per-provider switches this app understands, plus anything the merchant keeps beside them. Four keys are the app's own: `logo_url` (the bundled logo, filled in when the provider is seeded — superseded by the generated `logo_url` column), `capture_method` and `three_ds` (what the prism driver does today), and `last_check` (the last connection check). Free jsonb — an unknown key is stored and ignored.
     * @param {string} publicKey - The one non-secret key the provider's card field needs in the buyer's browser (RAD-364) — Novalnet's client key, Stripe's publishable key. Public by definition: it is answered to the storefront with every eligible method. Only a connector whose catalog entry declares `checkout.public_key` takes it, in the shape declared there; a value equal to one of the row's credentials is refused. A Stripe row that kept it as `options.publishable_key` before this column existed is answered from there. A value of the wrong shape is 400 `invalid_value`, one of the row's secrets 400 `public_key_is_secret`.
     * @param {boolean} testMode - Whether the driver talks to the PSP's sandbox. New configurations start in test mode: a provider nobody verified must not touch live money. Unstated takes the tenant's own `test_mode_default` setting.
     * @param {string} webhookSecret - The signing secret the PSP issues when its webhook endpoint is created, in the provider's own dashboard. webhooks.revenexx.com verifies each callback against it before the dispatcher hands the envelope to this app. Write-only, like `credentials`: it is stored, used, and never read back by any route, so there is nothing to compare a value against — to rotate it, write the new one. Whatever a document shows here is a generated placeholder, not a usable secret — writing it verbatim leaves every callback failing verification.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsProvidersCreate(provider: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string): Promise<Models.PaymentProvider>;
    paymentsProvidersCreate(
        paramsOrFirst: { provider: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string } | string,
        ...rest: [(PaymentCheckoutMode)?, (object)?, (boolean)?, (string)?, ({ capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any })?, (string)?, (boolean)?, (string)?, (string)?]    
    ): Promise<Models.PaymentProvider> {
        let params: { provider: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { provider: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string };
        } else {
            params = {
                provider: paramsOrFirst as string,
                checkoutMode: rest[0] as PaymentCheckoutMode,
                credentials: rest[1] as object,
                enabled: rest[2] as boolean,
                name: rest[3] as string,
                options: rest[4] as { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any },
                publicKey: rest[5] as string,
                testMode: rest[6] as boolean,
                webhookSecret: rest[7] as string,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const provider = params.provider;
        const checkoutMode = params.checkoutMode;
        const credentials = params.credentials;
        const enabled = params.enabled;
        const name = params.name;
        const options = params.options;
        const publicKey = params.publicKey;
        const testMode = params.testMode;
        const webhookSecret = params.webhookSecret;
        const idempotencyKey = params.idempotencyKey;

        if (typeof provider === 'undefined') {
            throw new RevenexxException('Missing required parameter: "provider"');
        }

        const apiPath = '/v1/payments/providers';
        const apiPayload: Payload = {};
        if (typeof checkoutMode !== 'undefined') {
            apiPayload['checkout_mode'] = checkoutMode;
        }
        if (typeof credentials !== 'undefined') {
            apiPayload['credentials'] = credentials;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof options !== 'undefined') {
            apiPayload['options'] = Client.toWireKeys(options, {"captureMethod":{"wire":"capture_method","children":null},"lastCheck":{"wire":"last_check","children":null},"logoUrl":{"wire":"logo_url","children":null},"threeDs":{"wire":"three_ds","children":null}});
        }
        if (typeof provider !== 'undefined') {
            apiPayload['provider'] = provider;
        }
        if (typeof publicKey !== 'undefined') {
            apiPayload['public_key'] = publicKey;
        }
        if (typeof testMode !== 'undefined') {
            apiPayload['test_mode'] = testMode;
        }
        if (typeof webhookSecret !== 'undefined') {
            apiPayload['webhook_secret'] = webhookSecret;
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
     * The connectors this app offers, presented for a picker: EU-headquartered providers first by rank (Novalnet and Mollie lead), then the rest of Europe, then everything else — every entry says its `region`, `hq_country` and whom it is `recommended_for`. Read it to build the "add provider" picker and the credentials form: `credential_schema` is the labelled list of keys to put inside `credentials` (with help text, whether each is required and whether it is a secret), and `credential_fields` the same names as a flat list. Codes POST /payments/providers accepts are these plus the built-in `mock`; nothing is listed that the bundled driver cannot run, and a code the app knows but does not offer is refused on create (422 `provider_not_offered`). It says nothing secret about this tenant — only which codes it already has (`configured`, `addable`). `testable` says whether POST /payments/providers/{id}/check can check it. Answers an `ETag`; send it back as `If-None-Match` for a 304.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ providers?: ({ addable?: boolean; auth_type?: string; available?: boolean; categories?: ('cards' | 'wallets' | 'bank_transfer' | 'direct_debit' | 'invoice' | 'bnpl' | 'crypto' | 'vouchers')[]; category?: string | null; checkout?: ({ default?: 'hosted' | 'embedded'; modes?: ('hosted' | 'embedded')[]; public_key?: ({ help?: object | null; label?: object; pattern?: string | null }) | null }) | null; checkout_modes?: ('hosted' | 'embedded')[]; code?: string; configured?: boolean; credential_fields?: string[]; credential_schema?: ({ help?: object | null; input?: 'text' | 'password' | 'textarea'; key?: string; label?: object; required?: boolean; required_live?: boolean; secret?: boolean })[]; description?: object | null; docs_url?: string | null; driver?: string; hq_country?: string | null; label?: string; labels?: { de?: string; en?: string }; logo_url?: string; offered?: boolean; payment_methods?: string[]; rank?: number | null; recommended_for?: string[]; region?: ('eu' | 'europe' | 'non_eu') | null; required_credential_fields?: string[]; symbol_url?: string; test_mode_supported?: boolean; testable?: boolean; webhook?: { hint?: object; method?: 'prism' | 'stripe' | 'paypal' | 'refetch' | 'none'; secret?: { label?: object; same_as_credential?: string; where?: object } | null }; webhooks?: { secret_label?: object | null; supported?: boolean } })[] }>}
     */
    paymentsProvidersCatalog(): Promise<{ providers?: ({ addable?: boolean; auth_type?: string; available?: boolean; categories?: ('cards' | 'wallets' | 'bank_transfer' | 'direct_debit' | 'invoice' | 'bnpl' | 'crypto' | 'vouchers')[]; category?: string | null; checkout?: ({ default?: 'hosted' | 'embedded'; modes?: ('hosted' | 'embedded')[]; public_key?: ({ help?: object | null; label?: object; pattern?: string | null }) | null }) | null; checkout_modes?: ('hosted' | 'embedded')[]; code?: string; configured?: boolean; credential_fields?: string[]; credential_schema?: ({ help?: object | null; input?: 'text' | 'password' | 'textarea'; key?: string; label?: object; required?: boolean; required_live?: boolean; secret?: boolean })[]; description?: object | null; docs_url?: string | null; driver?: string; hq_country?: string | null; label?: string; labels?: { de?: string; en?: string }; logo_url?: string; offered?: boolean; payment_methods?: string[]; rank?: number | null; recommended_for?: string[]; region?: ('eu' | 'europe' | 'non_eu') | null; required_credential_fields?: string[]; symbol_url?: string; test_mode_supported?: boolean; testable?: boolean; webhook?: { hint?: object; method?: 'prism' | 'stripe' | 'paypal' | 'refetch' | 'none'; secret?: { label?: object; same_as_credential?: string; where?: object } | null }; webhooks?: { secret_label?: object | null; supported?: boolean } })[] }> {

        const apiPath = '/v1/payments/providers/catalog';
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
     * Removes the PSP account row and its stored secrets, once nothing depends on it any more. The three tables of this app carry no foreign keys at all: a payment names its method by `method_code` and its acquirer by `provider`, both plain text, because a payment records what happened and has to survive the configuration it was made with. So the database will not stop this — whatever the ledger still names, it goes on naming. So the database will not stop this and the count is taken HERE, exactly as DELETE /payments/methods/{id} takes it, and answered as one 409 carrying both numbers. Counted first: every payment still in a status a transition starts from — created, requires_action, authorized or captured — because capture, cancel and refund all resolve the provider BY CODE and would answer 422 `provider_not_configured` with the row gone, leaving an authorization that can neither be collected nor released and a captured payment that can no longer be refunded here at all. Counted second: every payment method naming this provider, because POST /payments/methods/eligible does not check providers, so a checkout would go on offering a method whose next POST /payments fails at authorization unless the tenant's `fallback_provider` names one that is still configured. What is deliberately NOT counted is a settled payment — failed, cancelled or refunded: no transition starts there, so nothing will ask this provider about it again, and a `provider` code is closed catalog data that goes on meaning Stripe or PayPal with no configuration behind it. The refusal names `enabled: false` because that is usually what was meant: a disabled provider stops taking NEW payments exactly as a deleted one does, and every transition on the payments it already holds keeps working, since only the create path asks whether it is enabled.
     *
     * @param {string} params.id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    paymentsProvidersDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * Removes the PSP account row and its stored secrets, once nothing depends on it any more. The three tables of this app carry no foreign keys at all: a payment names its method by `method_code` and its acquirer by `provider`, both plain text, because a payment records what happened and has to survive the configuration it was made with. So the database will not stop this — whatever the ledger still names, it goes on naming. So the database will not stop this and the count is taken HERE, exactly as DELETE /payments/methods/{id} takes it, and answered as one 409 carrying both numbers. Counted first: every payment still in a status a transition starts from — created, requires_action, authorized or captured — because capture, cancel and refund all resolve the provider BY CODE and would answer 422 `provider_not_configured` with the row gone, leaving an authorization that can neither be collected nor released and a captured payment that can no longer be refunded here at all. Counted second: every payment method naming this provider, because POST /payments/methods/eligible does not check providers, so a checkout would go on offering a method whose next POST /payments fails at authorization unless the tenant's `fallback_provider` names one that is still configured. What is deliberately NOT counted is a settled payment — failed, cancelled or refunded: no transition starts there, so nothing will ask this provider about it again, and a `provider` code is closed catalog data that goes on meaning Stripe or PayPal with no configuration behind it. The refusal names `enabled: false` because that is usually what was meant: a disabled provider stops taking NEW payments exactly as a deleted one does, and every transition on the payments it already holds keeps working, since only the create path asks whether it is enabled.
     *
     * @param {string} id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsProvidersDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    paymentsProvidersDelete(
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

        const apiPath = '/v1/payments/providers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back.
     *
     * @param {string} params.id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProvider>}
     */
    paymentsProvidersGet(params: { id: string }): Promise<Models.PaymentProvider>;
    /**
     * PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back.
     *
     * @param {string} id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsProvidersGet(id: string): Promise<Models.PaymentProvider>;
    paymentsProvidersGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.PaymentProvider> {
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

        const apiPath = '/v1/payments/providers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A partial write: omitted fields keep their value. Three things are changed here in practice — the `credentials` (and `webhook_secret`) when a key is rotated, `test_mode` when an account moves from the PSP's sandbox to live, and `enabled` when it is switched on or taken out of service. PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back. One field is not like the others: `provider` is the CODE every payment and every method resolves this PSP by, so writing a different one is the delete through another door and is refused with the same 409 while anything still names the current code. Switching acquirer is a second configuration plus `enabled: false` on this one, never a rename.
     *
     * @param {string} params.id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @param {PaymentCheckoutMode} params.checkoutMode - How the storefront takes a payment with this provider (RAD-364): 'hosted' sends the buyer to the provider's own payment page, 'embedded' draws the provider's card field in the shop and charges what it hands over. Only a connector whose catalog entry declares `checkout` takes it, and only one of the modes it lists there (`checkout_modes`); null means the connector's default, which is what the answers carry. The app takes both flows whatever the mode says, so a storefront whose card field cannot load can still fall back to the payment page. Labelled by the `checkout-modes` vocabulary. A mode the connector does not list is 400 `invalid_value`; a connector with no checkout is 400 `checkout_not_supported`.
     * @param {object} params.credentials - The PSP's own API credentials, under the key names of the payment SDK's config for that connector — `GET /payments/providers/catalog` publishes them per provider as `credential_schema` (labelled, with which are required and which are secret) and `credential_fields` (names only). Stripe: `api_key`; PayPal: `client_id` + `client_secret`; Novalnet: `product_activation_key` + `payment_access_key` + `tariff_id`. A key the connector does not take is refused with 400 `unknown_credential_key`; a key an earlier version spelled differently (Novalnet `api_key`) is stored under today's name. They come from the provider's own dashboard, are handed to the driver in-process, and are never read back by any route. Write-only: to rotate one, write the new value. Whatever a document shows here is a placeholder.
     * @param {boolean} params.enabled - Only an enabled provider takes NEW payments: a method pointing at a disabled one falls through to the tenant's `fallback_provider`, and to a 422 if there is none. Nothing else reads it — capture, cancel and refund on the payments this PSP already holds go on working — which is what makes disabling the safe retirement and deleting the refused one. Defaults to false — finish the credentials before switching it on.
     * @param {string} params.name - Operator-facing name of the configuration. Defaults to the catalog label, and is worth changing when a tenant runs two accounts with one PSP. Written straight to the database, which refuses an empty one.
     * @param {{ capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }} params.options - Per-provider switches this app understands, plus anything the merchant keeps beside them. Four keys are the app's own: `logo_url` (the bundled logo, filled in when the provider is seeded — superseded by the generated `logo_url` column), `capture_method` and `three_ds` (what the prism driver does today), and `last_check` (the last connection check). Free jsonb — an unknown key is stored and ignored.
     * @param {string} params.provider - The catalog code of the PSP this row configures — one row per provider per tenant. GET /payments/providers/catalog lists every code that may appear here. It is what every payment and every method naming this PSP resolves it by, so changing it is refused with 409 for as long as one of them does. Required on create, and refused with 400 when the catalog does not carry it.
     * @param {string} params.publicKey - The one non-secret key the provider's card field needs in the buyer's browser (RAD-364) — Novalnet's client key, Stripe's publishable key. Public by definition: it is answered to the storefront with every eligible method. Only a connector whose catalog entry declares `checkout.public_key` takes it, in the shape declared there; a value equal to one of the row's credentials is refused. A Stripe row that kept it as `options.publishable_key` before this column existed is answered from there. A value of the wrong shape is 400 `invalid_value`, one of the row's secrets 400 `public_key_is_secret`.
     * @param {boolean} params.testMode - Whether the driver talks to the PSP's sandbox. New configurations start in test mode: a provider nobody verified must not touch live money. Unstated takes the tenant's own `test_mode_default` setting.
     * @param {string} params.webhookSecret - The signing secret the PSP issues when its webhook endpoint is created, in the provider's own dashboard. webhooks.revenexx.com verifies each callback against it before the dispatcher hands the envelope to this app. Write-only, like `credentials`: it is stored, used, and never read back by any route, so there is nothing to compare a value against — to rotate it, write the new one. Whatever a document shows here is a generated placeholder, not a usable secret — writing it verbatim leaves every callback failing verification.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProvider>}
     */
    paymentsProvidersUpdate(params: { id: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, provider?: string, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string }): Promise<Models.PaymentProvider>;
    /**
     * A partial write: omitted fields keep their value. Three things are changed here in practice — the `credentials` (and `webhook_secret`) when a key is rotated, `test_mode` when an account moves from the PSP's sandbox to live, and `enabled` when it is switched on or taken out of service. PSP secrets are write-only: 'credentials' and 'webhook_secret' are accepted on create/update, stored for the drivers, and never returned by any route — the responses carry the public columns only (id, provider, name, enabled, test_mode, options, timestamps). To rotate a secret, write the new value; there is no way to read the current one back. One field is not like the others: `provider` is the CODE every payment and every method resolves this PSP by, so writing a different one is the delete through another door and is refused with the same 409 while anything still names the current code. Switching acquirer is a second configuration plus `enabled: false` on this one, never a rename.
     *
     * @param {string} id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @param {PaymentCheckoutMode} checkoutMode - How the storefront takes a payment with this provider (RAD-364): 'hosted' sends the buyer to the provider's own payment page, 'embedded' draws the provider's card field in the shop and charges what it hands over. Only a connector whose catalog entry declares `checkout` takes it, and only one of the modes it lists there (`checkout_modes`); null means the connector's default, which is what the answers carry. The app takes both flows whatever the mode says, so a storefront whose card field cannot load can still fall back to the payment page. Labelled by the `checkout-modes` vocabulary. A mode the connector does not list is 400 `invalid_value`; a connector with no checkout is 400 `checkout_not_supported`.
     * @param {object} credentials - The PSP's own API credentials, under the key names of the payment SDK's config for that connector — `GET /payments/providers/catalog` publishes them per provider as `credential_schema` (labelled, with which are required and which are secret) and `credential_fields` (names only). Stripe: `api_key`; PayPal: `client_id` + `client_secret`; Novalnet: `product_activation_key` + `payment_access_key` + `tariff_id`. A key the connector does not take is refused with 400 `unknown_credential_key`; a key an earlier version spelled differently (Novalnet `api_key`) is stored under today's name. They come from the provider's own dashboard, are handed to the driver in-process, and are never read back by any route. Write-only: to rotate one, write the new value. Whatever a document shows here is a placeholder.
     * @param {boolean} enabled - Only an enabled provider takes NEW payments: a method pointing at a disabled one falls through to the tenant's `fallback_provider`, and to a 422 if there is none. Nothing else reads it — capture, cancel and refund on the payments this PSP already holds go on working — which is what makes disabling the safe retirement and deleting the refused one. Defaults to false — finish the credentials before switching it on.
     * @param {string} name - Operator-facing name of the configuration. Defaults to the catalog label, and is worth changing when a tenant runs two accounts with one PSP. Written straight to the database, which refuses an empty one.
     * @param {{ capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }} options - Per-provider switches this app understands, plus anything the merchant keeps beside them. Four keys are the app's own: `logo_url` (the bundled logo, filled in when the provider is seeded — superseded by the generated `logo_url` column), `capture_method` and `three_ds` (what the prism driver does today), and `last_check` (the last connection check). Free jsonb — an unknown key is stored and ignored.
     * @param {string} provider - The catalog code of the PSP this row configures — one row per provider per tenant. GET /payments/providers/catalog lists every code that may appear here. It is what every payment and every method naming this PSP resolves it by, so changing it is refused with 409 for as long as one of them does. Required on create, and refused with 400 when the catalog does not carry it.
     * @param {string} publicKey - The one non-secret key the provider's card field needs in the buyer's browser (RAD-364) — Novalnet's client key, Stripe's publishable key. Public by definition: it is answered to the storefront with every eligible method. Only a connector whose catalog entry declares `checkout.public_key` takes it, in the shape declared there; a value equal to one of the row's credentials is refused. A Stripe row that kept it as `options.publishable_key` before this column existed is answered from there. A value of the wrong shape is 400 `invalid_value`, one of the row's secrets 400 `public_key_is_secret`.
     * @param {boolean} testMode - Whether the driver talks to the PSP's sandbox. New configurations start in test mode: a provider nobody verified must not touch live money. Unstated takes the tenant's own `test_mode_default` setting.
     * @param {string} webhookSecret - The signing secret the PSP issues when its webhook endpoint is created, in the provider's own dashboard. webhooks.revenexx.com verifies each callback against it before the dispatcher hands the envelope to this app. Write-only, like `credentials`: it is stored, used, and never read back by any route, so there is nothing to compare a value against — to rotate it, write the new one. Whatever a document shows here is a generated placeholder, not a usable secret — writing it verbatim leaves every callback failing verification.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsProvidersUpdate(id: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, provider?: string, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string): Promise<Models.PaymentProvider>;
    paymentsProvidersUpdate(
        paramsOrFirst: { id: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, provider?: string, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string } | string,
        ...rest: [(PaymentCheckoutMode)?, (object)?, (boolean)?, (string)?, ({ capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any })?, (string)?, (string)?, (boolean)?, (string)?, (string)?]    
    ): Promise<Models.PaymentProvider> {
        let params: { id: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, provider?: string, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, checkoutMode?: PaymentCheckoutMode, credentials?: object, enabled?: boolean, name?: string, options?: { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any }, provider?: string, publicKey?: string, testMode?: boolean, webhookSecret?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                checkoutMode: rest[0] as PaymentCheckoutMode,
                credentials: rest[1] as object,
                enabled: rest[2] as boolean,
                name: rest[3] as string,
                options: rest[4] as { capture_method?: any; last_check?: any; logo_url?: any; three_ds?: any },
                provider: rest[5] as string,
                publicKey: rest[6] as string,
                testMode: rest[7] as boolean,
                webhookSecret: rest[8] as string,
                idempotencyKey: rest[9] as string            
            };
        }
        
        const id = params.id;
        const checkoutMode = params.checkoutMode;
        const credentials = params.credentials;
        const enabled = params.enabled;
        const name = params.name;
        const options = params.options;
        const provider = params.provider;
        const publicKey = params.publicKey;
        const testMode = params.testMode;
        const webhookSecret = params.webhookSecret;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/payments/providers/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof checkoutMode !== 'undefined') {
            apiPayload['checkout_mode'] = checkoutMode;
        }
        if (typeof credentials !== 'undefined') {
            apiPayload['credentials'] = credentials;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof options !== 'undefined') {
            apiPayload['options'] = Client.toWireKeys(options, {"captureMethod":{"wire":"capture_method","children":null},"lastCheck":{"wire":"last_check","children":null},"logoUrl":{"wire":"logo_url","children":null},"threeDs":{"wire":"three_ds","children":null}});
        }
        if (typeof provider !== 'undefined') {
            apiPayload['provider'] = provider;
        }
        if (typeof publicKey !== 'undefined') {
            apiPayload['public_key'] = publicKey;
        }
        if (typeof testMode !== 'undefined') {
            apiPayload['test_mode'] = testMode;
        }
        if (typeof webhookSecret !== 'undefined') {
            apiPayload['webhook_secret'] = webhookSecret;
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
     * "Verbindung prüfen": one cheap authenticated call to the provider in the configuration's own environment (sandbox in test mode, live otherwise) — Stripe reads its balance, PayPal issues an access token, Novalnet reads the merchant details. Nothing is charged and nothing is created at the provider. The outcome is stored as `options.last_check` `{ at, ok, code, environment }` and answered with the configuration; `code` is ok, auth_failed, environment_mismatch (a live key on a test-mode provider or the reverse), missing_credentials, unreachable or provider_error. Credentials appear in no answer and no log. Only connectors the catalog marks `testable` can be checked.
     *
     * @param {string} params.id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProviderCheck>}
     */
    paymentsProvidersCheck(params: { id: string, idempotencyKey?: string }): Promise<Models.PaymentProviderCheck>;
    /**
     * "Verbindung prüfen": one cheap authenticated call to the provider in the configuration's own environment (sandbox in test mode, live otherwise) — Stripe reads its balance, PayPal issues an access token, Novalnet reads the merchant details. Nothing is charged and nothing is created at the provider. The outcome is stored as `options.last_check` `{ at, ok, code, environment }` and answered with the configuration; `code` is ok, auth_failed, environment_mismatch (a live key on a test-mode provider or the reverse), missing_credentials, unreachable or provider_error. Credentials appear in no answer and no log. Only connectors the catalog marks `testable` can be checked.
     *
     * @param {string} id - The PSP configuration. A uuid — the data plane casts this segment and answers 400, not 404, for anything else.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PaymentProviderCheck>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    paymentsProvidersCheck(id: string, idempotencyKey?: string): Promise<Models.PaymentProviderCheck>;
    paymentsProvidersCheck(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.PaymentProviderCheck> {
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

        const apiPath = '/v1/payments/providers/{id}/check'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
}
