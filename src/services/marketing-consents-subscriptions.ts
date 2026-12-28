import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { EligibilityRequestChannel } from '../enums/eligibility-request-channel';
import { Lang } from '../enums/lang';
import { PreferenceLinksRequestChannel } from '../enums/preference-links-request-channel';
import { MarketingConsentsChannel } from '../enums/marketing-consents-channel';
import { MarketingConsentsSubscriptionsListState } from '../enums/marketing-consents-subscriptions-list-state';
import { MarketingConsentsLegalBasis } from '../enums/marketing-consents-legal-basis';
import { MarketingConsentsSubscriptionsListSource } from '../enums/marketing-consents-subscriptions-list-source';
import { SubscriptionRequestChannel } from '../enums/subscription-request-channel';
import { SubscriptionRequestSource } from '../enums/subscription-request-source';

export class MarketingConsentsSubscriptions {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The double opt-in click, called by the storefront's confirmation page. Turns the pending subscription confirmed on the consent_doi basis and writes the proof with the person's IP and browser. A second click answers the same without writing anything. An expired link lapses the sign-up.
     *
     * @param {string} params.token - The token from the confirmation message.
     * @param {string} params.ip - The person's IP address.
     * @param {string} params.pageUrl - The confirmation page.
     * @param {string} params.userAgent - The person's browser.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConfirmResponse>}
     */
    marketingConsentsSubscriptionsConfirm(params: { token: string, ip?: string, pageUrl?: string, userAgent?: string, idempotencyKey?: string }): Promise<Models.ConfirmResponse> {
        Client.onlyParams(arguments, ['token', 'ip', 'pageUrl', 'userAgent', 'idempotencyKey']);
        const token = params?.token;
        const ip = params?.ip;
        const pageUrl = params?.pageUrl;
        const userAgent = params?.userAgent;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof token === 'undefined') {
            throw new RevenexxException('Missing required parameter: "token"');
        }

        const apiPath = '/v1/marketing-consents/confirm/{token}'.replace('{token}', encodeURIComponent(Client.simpleValue(token)));
        const apiPayload: Payload = {};
        if (typeof ip !== 'undefined') {
            apiPayload['ip'] = ip;
        }
        if (typeof pageUrl !== 'undefined') {
            apiPayload['page_url'] = pageUrl;
        }
        if (typeof userAgent !== 'undefined') {
            apiPayload['user_agent'] = userAgent;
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
     * Every subscription without a contact whose address exactly one customers contact holds gets that contact — the backfill for consents that came in before their contact existed. An address no contact or several contacts hold is left for a person ("Ohne Kontakt"); no contact is ever created. Idempotent; the hourly `sweep-events` schedule runs the same pass.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkRunResponse>}
     */
    marketingConsentsContactsLinkRun(params: { data: object, idempotencyKey?: string }): Promise<Models.LinkRunResponse> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/marketing-consents/contacts/link/run';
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
     * The one call `mailings` and `journeys` make before every batch, and the messaging service before every marketing push to a person. Per recipient: allowed or not, with the legal basis or the reason. Only a confirmed subscription allows; `contract` never does; `existing_customer` only on a type that allows it; an erased address answers `erased`. At most 500 recipients per call. The sequencer's suppression stays the last refusal at send time. On `channel: push` a recipient is the person `contact:<id>` (or `contact_id`), the type is optional — without one, any active type offered by push whose consent allows answers yes, and the item names it — and while the tenant has marketing by push switched off every recipient is refused for `push_channel_disabled`.
     *
     * @param {{ address?: string; contact_id?: string }[]} params.recipients - Up to 500 recipients.
     * @param {string} params.subscriptionType - The code of the type the send is under. Required except on push.
     * @param {EligibilityRequestChannel} params.channel - Defaults to email.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EligibilityResponse>}
     */
    marketingConsentsEligibilityCheck(params: { recipients: { address?: string; contact_id?: string }[], subscriptionType?: string, channel?: EligibilityRequestChannel, idempotencyKey?: string }): Promise<Models.EligibilityResponse> {
        Client.onlyParams(arguments, ['recipients', 'subscriptionType', 'channel', 'idempotencyKey']);
        const recipients = params?.recipients;
        const subscriptionType = params?.subscriptionType;
        const channel = params?.channel;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof recipients === 'undefined') {
            throw new RevenexxException('Missing required parameter: "recipients"');
        }

        const apiPath = '/v1/marketing-consents/eligibility';
        const apiPayload: Payload = {};
        if (typeof channel !== 'undefined') {
            apiPayload['channel'] = channel;
        }
        if (typeof recipients !== 'undefined') {
            apiPayload['recipients'] = Client.toWireKeys(recipients, {"contactId":{"wire":"contact_id","children":null}});
        }
        if (typeof subscriptionType !== 'undefined') {
            apiPayload['subscription_type'] = subscriptionType;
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
     * "Marketing einrichten": the four steps before the first advertising mail — a Verteiler on email, its published consent text, sender and postal address for the mail footer (read from mailings' settings), and consent asked in the shop or a form (done once a sign-up came from there) — each done, open or unknown. With the figures of email subscriptions: how many may receive advertising, new and withdrawn in 30 days, awaiting confirmation, without a contact, and where consents come from (every confirmed email consent counted per source, its share of those who may receive advertising). Labels follow `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} params.lang - Language of the panel rows; Accept-Language otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConsentOverview>}
     */
    marketingConsentsSetupOverview(params?: { lang?: Lang }): Promise<Models.ConsentOverview> {
        Client.onlyParams(arguments, ['lang']);
        const lang = params?.lang;


        const apiPath = '/v1/marketing-consents/overview';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);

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
     * One stable personal link per address and channel, for the mandatory footer of every marketing message. The same address gets the same token every time. At most 500 per call.
     *
     * @param {{ address?: string; contact_id?: string }[]} params.recipients - Up to 500.
     * @param {PreferenceLinksRequestChannel} params.channel - Defaults to email.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceLinksResponse>}
     */
    marketingConsentsPreferencesLinks(params: { recipients: { address?: string; contact_id?: string }[], channel?: PreferenceLinksRequestChannel, idempotencyKey?: string }): Promise<Models.PreferenceLinksResponse> {
        Client.onlyParams(arguments, ['recipients', 'channel', 'idempotencyKey']);
        const recipients = params?.recipients;
        const channel = params?.channel;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof recipients === 'undefined') {
            throw new RevenexxException('Missing required parameter: "recipients"');
        }

        const apiPath = '/v1/marketing-consents/preferences/links';
        const apiPayload: Payload = {};
        if (typeof channel !== 'undefined') {
            apiPayload['channel'] = channel;
        }
        if (typeof recipients !== 'undefined') {
            apiPayload['recipients'] = Client.toWireKeys(recipients, {"contactId":{"wire":"contact_id","children":null}});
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
     * Behind a personal link: every active type the channel offers, where the address stands on each, and the wording to show. The storefront renders the page.
     *
     * @param {string} params.token - The personal token.
     * @param {string} params.locale - The language for labels and wording (default de).
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceCentre>}
     */
    marketingConsentsPreferencesGet(params: { token: string, locale?: string }): Promise<Models.PreferenceCentre> {
        Client.onlyParams(arguments, ['token', 'locale']);
        const token = params?.token;
        const locale = params?.locale;

        if (typeof token === 'undefined') {
            throw new RevenexxException('Missing required parameter: "token"');
        }

        const apiPath = '/v1/marketing-consents/preferences/{token}'.replace('{token}', encodeURIComponent(Client.simpleValue(token)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "locale", locale);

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
     * Per type: `subscribed: false` withdraws at once (source preference_centre, pushed to the sequencer); `subscribed: true` signs up — with a confirmation first when the type requires double opt-in. `unsubscribe_all: true` withdraws every type of the channel. Answers the page as it now stands, with what changed.
     *
     * @param {string} params.token - The personal token.
     * @param {{ consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[]} params.choices - The choices.
     * @param {string} params.ip - The person's IP address.
     * @param {string} params.locale - The language of the page.
     * @param {boolean} params.unsubscribeAll - Withdraw every type of the channel.
     * @param {string} params.userAgent - The person's browser.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceUpdateResponse>}
     */
    marketingConsentsPreferencesUpdate(params: { token: string, choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string }): Promise<Models.PreferenceUpdateResponse> {
        Client.onlyParams(arguments, ['token', 'choices', 'ip', 'locale', 'unsubscribeAll', 'userAgent', 'idempotencyKey']);
        const token = params?.token;
        const choices = params?.choices;
        const ip = params?.ip;
        const locale = params?.locale;
        const unsubscribeAll = params?.unsubscribeAll;
        const userAgent = params?.userAgent;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof token === 'undefined') {
            throw new RevenexxException('Missing required parameter: "token"');
        }

        const apiPath = '/v1/marketing-consents/preferences/{token}'.replace('{token}', encodeURIComponent(Client.simpleValue(token)));
        const apiPayload: Payload = {};
        if (typeof choices !== 'undefined') {
            apiPayload['choices'] = Client.toWireKeys(choices, {"consentTextId":{"wire":"consent_text_id","children":null},"subscriptionType":{"wire":"subscription_type","children":null}});
        }
        if (typeof ip !== 'undefined') {
            apiPayload['ip'] = ip;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof unsubscribeAll !== 'undefined') {
            apiPayload['unsubscribe_all'] = unsubscribeAll;
        }
        if (typeof userAgent !== 'undefined') {
            apiPayload['user_agent'] = userAgent;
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
     * For the shop's and the app's push toggles: every active type offered by push, where the signed-in buyer stands on each, the wording to show, and whether the tenant has the channel switched on. The buyer is the contact the gateway named; nobody reads another buyer's push consent here.
     *
     * @param {string} params.locale - The language for labels and wording (default de).
     * @throws {RevenexxException}
     * @returns {Promise<Models.PushConsent>}
     */
    marketingConsentsPushConsentGet(params?: { locale?: string }): Promise<Models.PushConsent> {
        Client.onlyParams(arguments, ['locale']);
        const locale = params?.locale;


        const apiPath = '/v1/marketing-consents/push-consent';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "locale", locale);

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
     * Per type: `subscribed: true` gives the buyer's consent to marketing by push, confirmed at once on `consent_single` with the proof (source storefront, the wording version, IP and browser when sent); `subscribed: false` withdraws at once. `unsubscribe_all: true` withdraws every push consent. Consent for push is kept apart from e-mail, SMS and WhatsApp. While the tenant has marketing by push switched off, a yes is refused and a no still works: a no in the same request is applied, and the yes is answered as `refused` with reason `push_channel_disabled`.
     *
     * @param {{ consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[]} params.choices - The choices.
     * @param {string} params.ip - The buyer's IP address, as the shop or app saw it.
     * @param {string} params.locale - The language of the screen.
     * @param {boolean} params.unsubscribeAll - Withdraw every push consent.
     * @param {string} params.userAgent - The buyer's browser or app.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PushConsentUpdateResponse>}
     */
    marketingConsentsPushConsentUpdate(params?: { choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string }): Promise<Models.PushConsentUpdateResponse> {
        Client.onlyParams(arguments, ['choices', 'ip', 'locale', 'unsubscribeAll', 'userAgent', 'idempotencyKey']);
        const choices = params?.choices;
        const ip = params?.ip;
        const locale = params?.locale;
        const unsubscribeAll = params?.unsubscribeAll;
        const userAgent = params?.userAgent;
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/marketing-consents/push-consent';
        const apiPayload: Payload = {};
        if (typeof choices !== 'undefined') {
            apiPayload['choices'] = Client.toWireKeys(choices, {"consentTextId":{"wire":"consent_text_id","children":null},"subscriptionType":{"wire":"subscription_type","children":null}});
        }
        if (typeof ip !== 'undefined') {
            apiPayload['ip'] = ip;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof unsubscribeAll !== 'undefined') {
            apiPayload['unsubscribe_all'] = unsubscribeAll;
        }
        if (typeof userAgent !== 'undefined') {
            apiPayload['user_agent'] = userAgent;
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
     * Every subscription. Filter by `subscription_type_id`, `state`, `channel`, `contact_id`, `address`.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one; it reads one back and puts it in the path of later calls.
     * @param {string} params.contactId - Filter to rows whose `contact_id` is exactly this value. The `customers` contact holding the address. Null until one exists — a sign-up creates one at lifecycle stage `subscriber` — and after an erasure.
     * @param {MarketingConsentsChannel} params.channel - Filter to rows whose `channel` is exactly this value. How the address is reached: email, sms or whatsapp.
     * @param {string} params.address - Filter to rows whose `address` is exactly this value. The address: a lower-cased email or an E.164 phone number. Null after an erasure.
     * @param {string} params.addressHash - Filter to rows whose `address_hash` is exactly this value. SHA-256 of the normalised address, hex. Every lookup goes through it, and it is the only part of the address an erasure keeps.
     * @param {string} params.subscriptionTypeId - Filter to rows whose `subscription_type_id` is exactly this value. The subscription type this row belongs to.
     * @param {MarketingConsentsSubscriptionsListState} params.state - Filter to rows whose `state` is exactly this value. Where the subscription stands: pending (waiting for the click), confirmed, withdrawn or lapsed (the click never came). Only confirmed can make a send allowed.
     * @param {MarketingConsentsLegalBasis} params.legalBasis - Filter to rows whose `legal_basis` is exactly this value. Why a send is allowed: consent_doi (double opt-in), consent_single (imported single opt-in, weaker proof), existing_customer (§7 (3) UWG) or contract (never a basis for advertising).
     * @param {string} params.consentTextId - Filter to rows whose `consent_text_id` is exactly this value. The published consent text — wording and version — the person agreed to. Null for the existing-customer basis and for imports, which saw no wording.
     * @param {string} params.locale - Filter to rows whose `locale` is exactly this value. The language of the sign-up, used for the confirmation mail and the preference centre.
     * @param {string} params.market - Filter to rows whose `market` is exactly this value. The market code the row was written in, taken from `x-revenexx-market`; '' is the shop as a whole.
     * @param {string} params.campaignRef - Filter to rows whose `campaign_ref` is exactly this value. The campaign the sign-up came from, as the caller named it (a campaigns id). Attribution only.
     * @param {MarketingConsentsSubscriptionsListSource} params.source - Filter to rows whose `source` is exactly this value. Where it came from: form, storefront (a shop sign-up box), import, admin, unsubscribe_header (RFC 8058 one-click), preference_centre, order, complaint (a spam report) — and, on events only, system (the lapse job).
     * @param {string} params.sourceRef - Filter to rows whose `source_ref` is exactly this value. What exactly it came from: a form id, an order id, a message id, an import id.
     * @param {string} params.requestedAt - Filter to rows whose `requested_at` is exactly this value. When the latest sign-up for this address and type arrived.
     * @param {string} params.confirmationSentAt - Filter to rows whose `confirmation_sent_at` is exactly this value. When the sequencer accepted the confirmation message. Null while none went out — the sign-up stands, the person can ask again.
     * @param {string} params.confirmedAt - Filter to rows whose `confirmed_at` is exactly this value. When the subscription became confirmed: the click, an order (existing customer), an import, or the sign-up itself on a type without double opt-in.
     * @param {string} params.withdrawnAt - Filter to rows whose `withdrawn_at` is exactly this value. When it was withdrawn.
     * @param {string} params.lapseAt - Filter to rows whose `lapse_at` is exactly this value. When a pending sign-up lapses if nobody clicks.
     * @param {string} params.erasedAt - Filter to rows whose `erased_at` is exactly this value. When the address was erased on request. The row keeps type, basis, times and the address hash.
     * @param {string} params.suppressionWrittenAt - Filter to rows whose `suppression_written_at` is exactly this value. When the sequencer's suppression received the withdrawal. Null on a withdrawn row means the hourly job will try again.
     * @param {string} params.suppressionRef - Filter to rows whose `suppression_ref` is exactly this value. The id of the suppression this app wrote into the sequencer for the withdrawal, so the sweep can tell this app's own rows from unsubscribes it has to act on.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {string} params.sourceSyncedAt - Filter to rows whose `source_synced_at` is exactly this value. When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} params.createdAt - Filter to rows whose `created_at` is exactly this value. When the row was created. Server-set.
     * @param {string} params.updatedAt - Filter to rows whose `updated_at` is exactly this value. When the row was last written. Server-set.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped.
     * @param {number} params.offset - Row offset (default 0).
     * @param {string} params.order - Sort by one column: 'column', 'column.asc' or 'column.desc'.
     * @param {boolean} params.registerGranted - Filter to rows whose `register_granted` is exactly this value. Push only: whether the sequencer's push consent register holds a yes for this person, as it last confirmed. Null means a change waits to be reported; the hourly job sends it again until the register confirms it. Empty on other channels.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; register_granted?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    marketingConsentsSubscriptionsList(params?: { id?: string, contactId?: string, channel?: MarketingConsentsChannel, address?: string, addressHash?: string, subscriptionTypeId?: string, state?: MarketingConsentsSubscriptionsListState, legalBasis?: MarketingConsentsLegalBasis, consentTextId?: string, locale?: string, market?: string, campaignRef?: string, source?: MarketingConsentsSubscriptionsListSource, sourceRef?: string, requestedAt?: string, confirmationSentAt?: string, confirmedAt?: string, withdrawnAt?: string, lapseAt?: string, erasedAt?: string, suppressionWrittenAt?: string, suppressionRef?: string, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string, registerGranted?: boolean }): Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; register_granted?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'contactId', 'channel', 'address', 'addressHash', 'subscriptionTypeId', 'state', 'legalBasis', 'consentTextId', 'locale', 'market', 'campaignRef', 'source', 'sourceRef', 'requestedAt', 'confirmationSentAt', 'confirmedAt', 'withdrawnAt', 'lapseAt', 'erasedAt', 'suppressionWrittenAt', 'suppressionRef', 'externalId', 'sourceSyncedAt', 'createdAt', 'updatedAt', 'limit', 'offset', 'order', 'registerGranted']);
        const id = params?.id;
        const contactId = params?.contactId;
        const channel = params?.channel;
        const address = params?.address;
        const addressHash = params?.addressHash;
        const subscriptionTypeId = params?.subscriptionTypeId;
        const state = params?.state;
        const legalBasis = params?.legalBasis;
        const consentTextId = params?.consentTextId;
        const locale = params?.locale;
        const market = params?.market;
        const campaignRef = params?.campaignRef;
        const source = params?.source;
        const sourceRef = params?.sourceRef;
        const requestedAt = params?.requestedAt;
        const confirmationSentAt = params?.confirmationSentAt;
        const confirmedAt = params?.confirmedAt;
        const withdrawnAt = params?.withdrawnAt;
        const lapseAt = params?.lapseAt;
        const erasedAt = params?.erasedAt;
        const suppressionWrittenAt = params?.suppressionWrittenAt;
        const suppressionRef = params?.suppressionRef;
        const externalId = params?.externalId;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const registerGranted = params?.registerGranted;


        const apiPath = '/v1/marketing-consents/subscriptions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "channel", channel);
        Client.appendQuery(uri, "address", address);
        Client.appendQuery(uri, "address_hash", addressHash);
        Client.appendQuery(uri, "subscription_type_id", subscriptionTypeId);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "legal_basis", legalBasis);
        Client.appendQuery(uri, "consent_text_id", consentTextId);
        Client.appendQuery(uri, "locale", locale);
        Client.appendQuery(uri, "market", market);
        Client.appendQuery(uri, "campaign_ref", campaignRef);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "source_ref", sourceRef);
        Client.appendQuery(uri, "requested_at", requestedAt);
        Client.appendQuery(uri, "confirmation_sent_at", confirmationSentAt);
        Client.appendQuery(uri, "confirmed_at", confirmedAt);
        Client.appendQuery(uri, "withdrawn_at", withdrawnAt);
        Client.appendQuery(uri, "lapse_at", lapseAt);
        Client.appendQuery(uri, "erased_at", erasedAt);
        Client.appendQuery(uri, "suppression_written_at", suppressionWrittenAt);
        Client.appendQuery(uri, "suppression_ref", suppressionRef);
        Client.appendQuery(uri, "register_granted", registerGranted);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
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
     * Used by the forms listener and the storefront. Opens (or reopens) a pending subscription, creates the `customers` contact when the address has none (stage `subscriber`), writes the `requested` proof and asks the sequencer for the advertising-free confirmation. The token is in that message only — never in this answer. A confirmed address is answered as it is; a pending one asked again within ten minutes gets no second mail. A type without double opt-in is confirmed at once on the single-opt-in basis. On `channel: push` only the signed-in buyer signs up, for themselves (the address is `contact:<id>` of the contact the gateway named), confirmed at once on `consent_single`, and only while the tenant has marketing by push switched on.
     *
     * @param {string} params.subscriptionType - The code of the subscription type.
     * @param {string} params.address - Alias for `email` or `phone`, whichever the channel takes.
     * @param {object} params.attribution - Where the latest sign-up came from, as its caller sent it: UTM values, the ad click id and its kind (gclid, fbclid, li_fat_id, msclkid), landing page, referrer and the visitor's consent-banner state { ads, analytics, policy_version, purposes? } — the same object an order carries. Every subscription.* announcement carries it, so an ad platform can be told about a confirmed sign-up when the visitor allowed it. Null for imports, the back office and the existing-customer basis, when none was sent, and after an erasure. Optional. A malformed one is refused with 400 (`invalid_attribution`, `unknown_attribution_field`) naming the field in `details.field`.
     * @param {string} params.campaignRef - The campaign the sign-up came from, as the caller named it (a campaigns id). Attribution only.
     * @param {SubscriptionRequestChannel} params.channel - Defaults to email, or sms when only `phone` is sent.
     * @param {string} params.consentTextId - The published wording the person saw. Without it the newest published version of the type in `locale` is recorded.
     * @param {string} params.contactId - The contact, when the caller knows it (a signed-in buyer). Skips the lookup.
     * @param {string} params.email - The email address (email channel).
     * @param {string} params.firstName - For a new contact.
     * @param {string} params.ip - The person's IP address, as the storefront saw it.
     * @param {string} params.lastName - For a new contact.
     * @param {string} params.locale - The language of the sign-up (default de).
     * @param {string} params.pageUrl - The page the sign-up was made on.
     * @param {string} params.phone - The phone number in international form (sms, whatsapp).
     * @param {SubscriptionRequestSource} params.source - Where the sign-up was made (default storefront).
     * @param {string} params.sourceRef - What exactly it came from: a form id, an order id, a message id, an import id.
     * @param {string} params.userAgent - The person's browser.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubscriptionRequestResponse>}
     */
    marketingConsentsSubscriptionsRequest(params: { subscriptionType: string, address?: string, attribution?: object, campaignRef?: string, channel?: SubscriptionRequestChannel, consentTextId?: string, contactId?: string, email?: string, firstName?: string, ip?: string, lastName?: string, locale?: string, pageUrl?: string, phone?: string, source?: SubscriptionRequestSource, sourceRef?: string, userAgent?: string, idempotencyKey?: string }): Promise<Models.SubscriptionRequestResponse> {
        Client.onlyParams(arguments, ['subscriptionType', 'address', 'attribution', 'campaignRef', 'channel', 'consentTextId', 'contactId', 'email', 'firstName', 'ip', 'lastName', 'locale', 'pageUrl', 'phone', 'source', 'sourceRef', 'userAgent', 'idempotencyKey']);
        const subscriptionType = params?.subscriptionType;
        const address = params?.address;
        const attribution = params?.attribution;
        const campaignRef = params?.campaignRef;
        const channel = params?.channel;
        const consentTextId = params?.consentTextId;
        const contactId = params?.contactId;
        const email = params?.email;
        const firstName = params?.firstName;
        const ip = params?.ip;
        const lastName = params?.lastName;
        const locale = params?.locale;
        const pageUrl = params?.pageUrl;
        const phone = params?.phone;
        const source = params?.source;
        const sourceRef = params?.sourceRef;
        const userAgent = params?.userAgent;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof subscriptionType === 'undefined') {
            throw new RevenexxException('Missing required parameter: "subscriptionType"');
        }

        const apiPath = '/v1/marketing-consents/subscriptions/request';
        const apiPayload: Payload = {};
        if (typeof address !== 'undefined') {
            apiPayload['address'] = address;
        }
        if (typeof attribution !== 'undefined') {
            apiPayload['attribution'] = attribution;
        }
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof channel !== 'undefined') {
            apiPayload['channel'] = channel;
        }
        if (typeof consentTextId !== 'undefined') {
            apiPayload['consent_text_id'] = consentTextId;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof firstName !== 'undefined') {
            apiPayload['first_name'] = firstName;
        }
        if (typeof ip !== 'undefined') {
            apiPayload['ip'] = ip;
        }
        if (typeof lastName !== 'undefined') {
            apiPayload['last_name'] = lastName;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof pageUrl !== 'undefined') {
            apiPayload['page_url'] = pageUrl;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof sourceRef !== 'undefined') {
            apiPayload['source_ref'] = sourceRef;
        }
        if (typeof subscriptionType !== 'undefined') {
            apiPayload['subscription_type'] = subscriptionType;
        }
        if (typeof userAgent !== 'undefined') {
            apiPayload['user_agent'] = userAgent;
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
     * One subscription by id.
     *
     * @param {string} params.id - The subscription.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MarketingConsentsSubscription>}
     */
    marketingConsentsSubscriptionsGet(params: { id: string }): Promise<Models.MarketingConsentsSubscription> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/marketing-consents/subscriptions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * "Kontakt anlegen": on a person's request in the back office, for an imported or older consent — imports and the linking run never create a contact (a real sign-up creates its own). Creates a customers contact with the subscription's address at lifecycle stage `subscriber` and links every subscription of that address to it. Refused when a contact already holds the address: that one is linked with `link-contact` instead, so an address never gets a second person.
     *
     * @param {string} params.id - The subscription.
     * @param {string} params.firstName - First name, if known.
     * @param {string} params.lastName - Last name, if known.
     * @param {string} params.organizationId - The customers organisation the person works for, if any.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CreateContactResponse>}
     */
    marketingConsentsSubscriptionsCreateContact(params: { id: string, firstName?: string, lastName?: string, organizationId?: string, idempotencyKey?: string }): Promise<Models.CreateContactResponse> {
        Client.onlyParams(arguments, ['id', 'firstName', 'lastName', 'organizationId', 'idempotencyKey']);
        const id = params?.id;
        const firstName = params?.firstName;
        const lastName = params?.lastName;
        const organizationId = params?.organizationId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/marketing-consents/subscriptions/{id}/create-contact'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof firstName !== 'undefined') {
            apiPayload['first_name'] = firstName;
        }
        if (typeof lastName !== 'undefined') {
            apiPayload['last_name'] = lastName;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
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
     * "Kontakt zuordnen": the back office names the customers contact an address belongs to. Every subscription of that address and channel without a contact gets it, as do their consent events and preference link without one; a contact already there is never replaced. The proof itself is not touched. Linking the same contact again changes nothing. customers' consent mirror and the audiences follow at their next hourly run.
     *
     * @param {string} params.id - The subscription.
     * @param {string} params.contactId - The customers contact this address belongs to.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkContactResponse>}
     */
    marketingConsentsSubscriptionsLinkContact(params: { id: string, contactId: string, idempotencyKey?: string }): Promise<Models.LinkContactResponse> {
        Client.onlyParams(arguments, ['id', 'contactId', 'idempotencyKey']);
        const id = params?.id;
        const contactId = params?.contactId;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/marketing-consents/subscriptions/{id}/link-contact'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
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
     * Ends the subscription at once, writes the `withdrawn` proof (source admin) and pushes the address into the sequencer's suppression for the type. Withdrawing twice changes nothing.
     *
     * @param {string} params.id - The subscription.
     * @param {string} params.reason - Why, in the operator's words — kept as the proof's source reference.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.WithdrawResponse>}
     */
    marketingConsentsSubscriptionsWithdraw(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.WithdrawResponse> {
        Client.onlyParams(arguments, ['id', 'reason', 'idempotencyKey']);
        const id = params?.id;
        const reason = params?.reason;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/marketing-consents/subscriptions/{id}/withdraw'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * For the Cockpit's marketing start page „Was steht an?“: who may receive advertising by email as a KPI, and confirmed consents that belong to no contact as something that needs attention (audiences cannot count them). Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect: nothing here is dated.
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; not used.
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MarketingConsentsConsentSummary>}
     */
    marketingConsentsSetupSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.MarketingConsentsConsentSummary> {
        Client.onlyParams(arguments, ['lang', 'from', 'to']);
        const lang = params?.lang;
        const from = params?.from;
        const to = params?.to;


        const apiPath = '/v1/marketing-consents/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);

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
