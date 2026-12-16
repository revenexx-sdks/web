import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { AudiencesRulesCreateChannel } from '../enums/audiences-rules-create-channel';
import { Lang } from '../enums/lang';
import { MarketingConsentsSubscriptionsListState } from '../enums/marketing-consents-subscriptions-list-state';
import { MarketingConsentsConsentEventsListLegalBasis } from '../enums/marketing-consents-consent-events-list-legal-basis';
import { MarketingConsentsSubscriptionsListSource } from '../enums/marketing-consents-subscriptions-list-source';
import { MarketingConsentsSubscriptionsRequestSource } from '../enums/marketing-consents-subscriptions-request-source';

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
    marketingConsentsSubscriptionsConfirm(params: { token: string, ip?: string, pageUrl?: string, userAgent?: string, idempotencyKey?: string }): Promise<Models.ConfirmResponse>;
    /**
     * The double opt-in click, called by the storefront's confirmation page. Turns the pending subscription confirmed on the consent_doi basis and writes the proof with the person's IP and browser. A second click answers the same without writing anything. An expired link lapses the sign-up.
     *
     * @param {string} token - The token from the confirmation message.
     * @param {string} ip - The person's IP address.
     * @param {string} pageUrl - The confirmation page.
     * @param {string} userAgent - The person's browser.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConfirmResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsConfirm(token: string, ip?: string, pageUrl?: string, userAgent?: string, idempotencyKey?: string): Promise<Models.ConfirmResponse>;
    marketingConsentsSubscriptionsConfirm(
        paramsOrFirst: { token: string, ip?: string, pageUrl?: string, userAgent?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.ConfirmResponse> {
        let params: { token: string, ip?: string, pageUrl?: string, userAgent?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { token: string, ip?: string, pageUrl?: string, userAgent?: string, idempotencyKey?: string };
        } else {
            params = {
                token: paramsOrFirst as string,
                ip: rest[0] as string,
                pageUrl: rest[1] as string,
                userAgent: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const token = params.token;
        const ip = params.ip;
        const pageUrl = params.pageUrl;
        const userAgent = params.userAgent;
        const idempotencyKey = params.idempotencyKey;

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
    marketingConsentsContactsLinkRun(params: { data: object, idempotencyKey?: string }): Promise<Models.LinkRunResponse>;
    /**
     * Every subscription without a contact whose address exactly one customers contact holds gets that contact — the backfill for consents that came in before their contact existed. An address no contact or several contacts hold is left for a person ("Ohne Kontakt"); no contact is ever created. Idempotent; the hourly `sweep-events` schedule runs the same pass.
     *
     * @param {object} data - Request body
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkRunResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsContactsLinkRun(data: object, idempotencyKey?: string): Promise<Models.LinkRunResponse>;
    marketingConsentsContactsLinkRun(
        paramsOrFirst: { data: object, idempotencyKey?: string } | object,
        ...rest: [(string)?]    
    ): Promise<Models.LinkRunResponse> {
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
     * The one call `mailings` and `journeys` make before every batch. Per recipient: allowed or not, with the legal basis or the reason. Only a confirmed subscription allows; `contract` never does; `existing_customer` only on a type that allows it; an erased address answers `erased`. At most 500 recipients per call. The sequencer's suppression stays the last refusal at send time.
     *
     * @param {{ address?: string; contact_id?: string }[]} params.recipients - Up to 500 recipients.
     * @param {string} params.subscriptionType - The code of the type the send is under.
     * @param {AudiencesRulesCreateChannel} params.channel - Defaults to email.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EligibilityResponse>}
     */
    marketingConsentsEligibilityCheck(params: { recipients: { address?: string; contact_id?: string }[], subscriptionType: string, channel?: AudiencesRulesCreateChannel, idempotencyKey?: string }): Promise<Models.EligibilityResponse>;
    /**
     * The one call `mailings` and `journeys` make before every batch. Per recipient: allowed or not, with the legal basis or the reason. Only a confirmed subscription allows; `contract` never does; `existing_customer` only on a type that allows it; an erased address answers `erased`. At most 500 recipients per call. The sequencer's suppression stays the last refusal at send time.
     *
     * @param {{ address?: string; contact_id?: string }[]} recipients - Up to 500 recipients.
     * @param {string} subscriptionType - The code of the type the send is under.
     * @param {AudiencesRulesCreateChannel} channel - Defaults to email.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.EligibilityResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsEligibilityCheck(recipients: { address?: string; contact_id?: string }[], subscriptionType: string, channel?: AudiencesRulesCreateChannel, idempotencyKey?: string): Promise<Models.EligibilityResponse>;
    marketingConsentsEligibilityCheck(
        paramsOrFirst: { recipients: { address?: string; contact_id?: string }[], subscriptionType: string, channel?: AudiencesRulesCreateChannel, idempotencyKey?: string } | { address?: string; contact_id?: string }[],
        ...rest: [(string)?, (AudiencesRulesCreateChannel)?, (string)?]    
    ): Promise<Models.EligibilityResponse> {
        let params: { recipients: { address?: string; contact_id?: string }[], subscriptionType: string, channel?: AudiencesRulesCreateChannel, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('recipients' in paramsOrFirst || 'subscriptionType' in paramsOrFirst || 'channel' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { recipients: { address?: string; contact_id?: string }[], subscriptionType: string, channel?: AudiencesRulesCreateChannel, idempotencyKey?: string };
        } else {
            params = {
                recipients: paramsOrFirst as { address?: string; contact_id?: string }[],
                subscriptionType: rest[0] as string,
                channel: rest[1] as AudiencesRulesCreateChannel,
                idempotencyKey: rest[2] as string            
            };
        }
        
        const recipients = params.recipients;
        const subscriptionType = params.subscriptionType;
        const channel = params.channel;
        const idempotencyKey = params.idempotencyKey;

        if (typeof recipients === 'undefined') {
            throw new RevenexxException('Missing required parameter: "recipients"');
        }
        if (typeof subscriptionType === 'undefined') {
            throw new RevenexxException('Missing required parameter: "subscriptionType"');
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
    marketingConsentsSetupOverview(params?: { lang?: Lang }): Promise<Models.ConsentOverview>;
    /**
     * "Marketing einrichten": the four steps before the first advertising mail — a Verteiler on email, its published consent text, sender and postal address for the mail footer (read from mailings' settings), and consent asked in the shop or a form (done once a sign-up came from there) — each done, open or unknown. With the figures of email subscriptions: how many may receive advertising, new and withdrawn in 30 days, awaiting confirmation, without a contact, and where consents come from (every confirmed email consent counted per source, its share of those who may receive advertising). Labels follow `lang` or Accept-Language (de unless en).
     *
     * @param {Lang} lang - Language of the panel rows; Accept-Language otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ConsentOverview>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSetupOverview(lang?: Lang): Promise<Models.ConsentOverview>;
    marketingConsentsSetupOverview(
        paramsOrFirst?: { lang?: Lang } | Lang    
    ): Promise<Models.ConsentOverview> {
        let params: { lang?: Lang };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('lang' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { lang?: Lang };
        } else {
            params = {
                lang: paramsOrFirst as Lang            
            };
        }
        
        const lang = params.lang;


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
     * @param {AudiencesRulesCreateChannel} params.channel - Defaults to email.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceLinksResponse>}
     */
    marketingConsentsPreferencesLinks(params: { recipients: { address?: string; contact_id?: string }[], channel?: AudiencesRulesCreateChannel, idempotencyKey?: string }): Promise<Models.PreferenceLinksResponse>;
    /**
     * One stable personal link per address and channel, for the mandatory footer of every marketing message. The same address gets the same token every time. At most 500 per call.
     *
     * @param {{ address?: string; contact_id?: string }[]} recipients - Up to 500.
     * @param {AudiencesRulesCreateChannel} channel - Defaults to email.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceLinksResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsPreferencesLinks(recipients: { address?: string; contact_id?: string }[], channel?: AudiencesRulesCreateChannel, idempotencyKey?: string): Promise<Models.PreferenceLinksResponse>;
    marketingConsentsPreferencesLinks(
        paramsOrFirst: { recipients: { address?: string; contact_id?: string }[], channel?: AudiencesRulesCreateChannel, idempotencyKey?: string } | { address?: string; contact_id?: string }[],
        ...rest: [(AudiencesRulesCreateChannel)?, (string)?]    
    ): Promise<Models.PreferenceLinksResponse> {
        let params: { recipients: { address?: string; contact_id?: string }[], channel?: AudiencesRulesCreateChannel, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('recipients' in paramsOrFirst || 'channel' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { recipients: { address?: string; contact_id?: string }[], channel?: AudiencesRulesCreateChannel, idempotencyKey?: string };
        } else {
            params = {
                recipients: paramsOrFirst as { address?: string; contact_id?: string }[],
                channel: rest[0] as AudiencesRulesCreateChannel,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const recipients = params.recipients;
        const channel = params.channel;
        const idempotencyKey = params.idempotencyKey;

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
    marketingConsentsPreferencesGet(params: { token: string, locale?: string }): Promise<Models.PreferenceCentre>;
    /**
     * Behind a personal link: every active type the channel offers, where the address stands on each, and the wording to show. The storefront renders the page.
     *
     * @param {string} token - The personal token.
     * @param {string} locale - The language for labels and wording (default de).
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceCentre>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsPreferencesGet(token: string, locale?: string): Promise<Models.PreferenceCentre>;
    marketingConsentsPreferencesGet(
        paramsOrFirst: { token: string, locale?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.PreferenceCentre> {
        let params: { token: string, locale?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { token: string, locale?: string };
        } else {
            params = {
                token: paramsOrFirst as string,
                locale: rest[0] as string            
            };
        }
        
        const token = params.token;
        const locale = params.locale;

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
    marketingConsentsPreferencesUpdate(params: { token: string, choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string }): Promise<Models.PreferenceUpdateResponse>;
    /**
     * Per type: `subscribed: false` withdraws at once (source preference_centre, pushed to the sequencer); `subscribed: true` signs up — with a confirmation first when the type requires double opt-in. `unsubscribe_all: true` withdraws every type of the channel. Answers the page as it now stands, with what changed.
     *
     * @param {string} token - The personal token.
     * @param {{ consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[]} choices - The choices.
     * @param {string} ip - The person's IP address.
     * @param {string} locale - The language of the page.
     * @param {boolean} unsubscribeAll - Withdraw every type of the channel.
     * @param {string} userAgent - The person's browser.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PreferenceUpdateResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsPreferencesUpdate(token: string, choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string): Promise<Models.PreferenceUpdateResponse>;
    marketingConsentsPreferencesUpdate(
        paramsOrFirst: { token: string, choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string } | string,
        ...rest: [({ consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[])?, (string)?, (string)?, (boolean)?, (string)?, (string)?]    
    ): Promise<Models.PreferenceUpdateResponse> {
        let params: { token: string, choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { token: string, choices?: { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[], ip?: string, locale?: string, unsubscribeAll?: boolean, userAgent?: string, idempotencyKey?: string };
        } else {
            params = {
                token: paramsOrFirst as string,
                choices: rest[0] as { consent_text_id?: string; subscribed?: boolean; subscription_type?: string }[],
                ip: rest[1] as string,
                locale: rest[2] as string,
                unsubscribeAll: rest[3] as boolean,
                userAgent: rest[4] as string,
                idempotencyKey: rest[5] as string            
            };
        }
        
        const token = params.token;
        const choices = params.choices;
        const ip = params.ip;
        const locale = params.locale;
        const unsubscribeAll = params.unsubscribeAll;
        const userAgent = params.userAgent;
        const idempotencyKey = params.idempotencyKey;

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
     * Every subscription. Filter by `subscription_type_id`, `state`, `channel`, `contact_id`, `address`.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one; it reads one back and puts it in the path of later calls.
     * @param {string} params.contactId - Filter to rows whose `contact_id` is exactly this value. The `customers` contact holding the address. Null until one exists — a sign-up creates one at lifecycle stage `subscriber` — and after an erasure.
     * @param {AudiencesRulesCreateChannel} params.channel - Filter to rows whose `channel` is exactly this value. How the address is reached: email, sms or whatsapp.
     * @param {string} params.address - Filter to rows whose `address` is exactly this value. The address: a lower-cased email or an E.164 phone number. Null after an erasure.
     * @param {string} params.addressHash - Filter to rows whose `address_hash` is exactly this value. SHA-256 of the normalised address, hex. Every lookup goes through it, and it is the only part of the address an erasure keeps.
     * @param {string} params.subscriptionTypeId - Filter to rows whose `subscription_type_id` is exactly this value. The subscription type this row belongs to.
     * @param {MarketingConsentsSubscriptionsListState} params.state - Filter to rows whose `state` is exactly this value. Where the subscription stands: pending (waiting for the click), confirmed, withdrawn or lapsed (the click never came). Only confirmed can make a send allowed.
     * @param {MarketingConsentsConsentEventsListLegalBasis} params.legalBasis - Filter to rows whose `legal_basis` is exactly this value. Why a send is allowed: consent_doi (double opt-in), consent_single (imported single opt-in, weaker proof), existing_customer (§7 (3) UWG) or contract (never a basis for advertising).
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
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    marketingConsentsSubscriptionsList(params?: { id?: string, contactId?: string, channel?: AudiencesRulesCreateChannel, address?: string, addressHash?: string, subscriptionTypeId?: string, state?: MarketingConsentsSubscriptionsListState, legalBasis?: MarketingConsentsConsentEventsListLegalBasis, consentTextId?: string, locale?: string, market?: string, campaignRef?: string, source?: MarketingConsentsSubscriptionsListSource, sourceRef?: string, requestedAt?: string, confirmationSentAt?: string, confirmedAt?: string, withdrawnAt?: string, lapseAt?: string, erasedAt?: string, suppressionWrittenAt?: string, suppressionRef?: string, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * Every subscription. Filter by `subscription_type_id`, `state`, `channel`, `contact_id`, `address`.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one; it reads one back and puts it in the path of later calls.
     * @param {string} contactId - Filter to rows whose `contact_id` is exactly this value. The `customers` contact holding the address. Null until one exists — a sign-up creates one at lifecycle stage `subscriber` — and after an erasure.
     * @param {AudiencesRulesCreateChannel} channel - Filter to rows whose `channel` is exactly this value. How the address is reached: email, sms or whatsapp.
     * @param {string} address - Filter to rows whose `address` is exactly this value. The address: a lower-cased email or an E.164 phone number. Null after an erasure.
     * @param {string} addressHash - Filter to rows whose `address_hash` is exactly this value. SHA-256 of the normalised address, hex. Every lookup goes through it, and it is the only part of the address an erasure keeps.
     * @param {string} subscriptionTypeId - Filter to rows whose `subscription_type_id` is exactly this value. The subscription type this row belongs to.
     * @param {MarketingConsentsSubscriptionsListState} state - Filter to rows whose `state` is exactly this value. Where the subscription stands: pending (waiting for the click), confirmed, withdrawn or lapsed (the click never came). Only confirmed can make a send allowed.
     * @param {MarketingConsentsConsentEventsListLegalBasis} legalBasis - Filter to rows whose `legal_basis` is exactly this value. Why a send is allowed: consent_doi (double opt-in), consent_single (imported single opt-in, weaker proof), existing_customer (§7 (3) UWG) or contract (never a basis for advertising).
     * @param {string} consentTextId - Filter to rows whose `consent_text_id` is exactly this value. The published consent text — wording and version — the person agreed to. Null for the existing-customer basis and for imports, which saw no wording.
     * @param {string} locale - Filter to rows whose `locale` is exactly this value. The language of the sign-up, used for the confirmation mail and the preference centre.
     * @param {string} market - Filter to rows whose `market` is exactly this value. The market code the row was written in, taken from `x-revenexx-market`; '' is the shop as a whole.
     * @param {string} campaignRef - Filter to rows whose `campaign_ref` is exactly this value. The campaign the sign-up came from, as the caller named it (a campaigns id). Attribution only.
     * @param {MarketingConsentsSubscriptionsListSource} source - Filter to rows whose `source` is exactly this value. Where it came from: form, storefront (a shop sign-up box), import, admin, unsubscribe_header (RFC 8058 one-click), preference_centre, order, complaint (a spam report) — and, on events only, system (the lapse job).
     * @param {string} sourceRef - Filter to rows whose `source_ref` is exactly this value. What exactly it came from: a form id, an order id, a message id, an import id.
     * @param {string} requestedAt - Filter to rows whose `requested_at` is exactly this value. When the latest sign-up for this address and type arrived.
     * @param {string} confirmationSentAt - Filter to rows whose `confirmation_sent_at` is exactly this value. When the sequencer accepted the confirmation message. Null while none went out — the sign-up stands, the person can ask again.
     * @param {string} confirmedAt - Filter to rows whose `confirmed_at` is exactly this value. When the subscription became confirmed: the click, an order (existing customer), an import, or the sign-up itself on a type without double opt-in.
     * @param {string} withdrawnAt - Filter to rows whose `withdrawn_at` is exactly this value. When it was withdrawn.
     * @param {string} lapseAt - Filter to rows whose `lapse_at` is exactly this value. When a pending sign-up lapses if nobody clicks.
     * @param {string} erasedAt - Filter to rows whose `erased_at` is exactly this value. When the address was erased on request. The row keeps type, basis, times and the address hash.
     * @param {string} suppressionWrittenAt - Filter to rows whose `suppression_written_at` is exactly this value. When the sequencer's suppression received the withdrawal. Null on a withdrawn row means the hourly job will try again.
     * @param {string} suppressionRef - Filter to rows whose `suppression_ref` is exactly this value. The id of the suppression this app wrote into the sequencer for the withdrawal, so the sweep can tell this app's own rows from unsubscribes it has to act on.
     * @param {string} externalId - Filter to rows whose `external_id` is exactly this value. The key of this record in the system that leads it — a marketing tool, an ERP, an ad platform. Unique per tenant when set; an import matches on it.
     * @param {string} sourceSyncedAt - Filter to rows whose `source_synced_at` is exactly this value. When a sync last wrote this record from its source system. Null for a record only ever kept here.
     * @param {string} createdAt - Filter to rows whose `created_at` is exactly this value. When the row was created. Server-set.
     * @param {string} updatedAt - Filter to rows whose `updated_at` is exactly this value. When the row was last written. Server-set.
     * @param {number} limit - Page size (default 50, max 200). A larger value is clamped.
     * @param {number} offset - Row offset (default 0).
     * @param {string} order - Sort by one column: 'column', 'column.asc' or 'column.desc'.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsList(id?: string, contactId?: string, channel?: AudiencesRulesCreateChannel, address?: string, addressHash?: string, subscriptionTypeId?: string, state?: MarketingConsentsSubscriptionsListState, legalBasis?: MarketingConsentsConsentEventsListLegalBasis, consentTextId?: string, locale?: string, market?: string, campaignRef?: string, source?: MarketingConsentsSubscriptionsListSource, sourceRef?: string, requestedAt?: string, confirmationSentAt?: string, confirmedAt?: string, withdrawnAt?: string, lapseAt?: string, erasedAt?: string, suppressionWrittenAt?: string, suppressionRef?: string, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    marketingConsentsSubscriptionsList(
        paramsOrFirst?: { id?: string, contactId?: string, channel?: AudiencesRulesCreateChannel, address?: string, addressHash?: string, subscriptionTypeId?: string, state?: MarketingConsentsSubscriptionsListState, legalBasis?: MarketingConsentsConsentEventsListLegalBasis, consentTextId?: string, locale?: string, market?: string, campaignRef?: string, source?: MarketingConsentsSubscriptionsListSource, sourceRef?: string, requestedAt?: string, confirmationSentAt?: string, confirmedAt?: string, withdrawnAt?: string, lapseAt?: string, erasedAt?: string, suppressionWrittenAt?: string, suppressionRef?: string, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (AudiencesRulesCreateChannel)?, (string)?, (string)?, (string)?, (MarketingConsentsSubscriptionsListState)?, (MarketingConsentsConsentEventsListLegalBasis)?, (string)?, (string)?, (string)?, (string)?, (MarketingConsentsSubscriptionsListSource)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { address?: string; address_hash?: string; campaign_ref?: string; channel?: string; confirmation_sent_at?: string; confirmed_at?: string; consent_text_id?: string; contact_id?: string; created_at?: string; erased_at?: string; external_id?: string; id?: string; lapse_at?: string; legal_basis?: string; locale?: string; market?: string; requested_at?: string; source?: string; source_ref?: string; source_synced_at?: string; state?: string; subscription_type_id?: string; suppression_ref?: string; suppression_written_at?: string; updated_at?: string; withdrawn_at?: string }; items?: Models.MarketingConsentsSubscription[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { id?: string, contactId?: string, channel?: AudiencesRulesCreateChannel, address?: string, addressHash?: string, subscriptionTypeId?: string, state?: MarketingConsentsSubscriptionsListState, legalBasis?: MarketingConsentsConsentEventsListLegalBasis, consentTextId?: string, locale?: string, market?: string, campaignRef?: string, source?: MarketingConsentsSubscriptionsListSource, sourceRef?: string, requestedAt?: string, confirmationSentAt?: string, confirmedAt?: string, withdrawnAt?: string, lapseAt?: string, erasedAt?: string, suppressionWrittenAt?: string, suppressionRef?: string, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, contactId?: string, channel?: AudiencesRulesCreateChannel, address?: string, addressHash?: string, subscriptionTypeId?: string, state?: MarketingConsentsSubscriptionsListState, legalBasis?: MarketingConsentsConsentEventsListLegalBasis, consentTextId?: string, locale?: string, market?: string, campaignRef?: string, source?: MarketingConsentsSubscriptionsListSource, sourceRef?: string, requestedAt?: string, confirmationSentAt?: string, confirmedAt?: string, withdrawnAt?: string, lapseAt?: string, erasedAt?: string, suppressionWrittenAt?: string, suppressionRef?: string, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                contactId: rest[0] as string,
                channel: rest[1] as AudiencesRulesCreateChannel,
                address: rest[2] as string,
                addressHash: rest[3] as string,
                subscriptionTypeId: rest[4] as string,
                state: rest[5] as MarketingConsentsSubscriptionsListState,
                legalBasis: rest[6] as MarketingConsentsConsentEventsListLegalBasis,
                consentTextId: rest[7] as string,
                locale: rest[8] as string,
                market: rest[9] as string,
                campaignRef: rest[10] as string,
                source: rest[11] as MarketingConsentsSubscriptionsListSource,
                sourceRef: rest[12] as string,
                requestedAt: rest[13] as string,
                confirmationSentAt: rest[14] as string,
                confirmedAt: rest[15] as string,
                withdrawnAt: rest[16] as string,
                lapseAt: rest[17] as string,
                erasedAt: rest[18] as string,
                suppressionWrittenAt: rest[19] as string,
                suppressionRef: rest[20] as string,
                externalId: rest[21] as string,
                sourceSyncedAt: rest[22] as string,
                createdAt: rest[23] as string,
                updatedAt: rest[24] as string,
                limit: rest[25] as number,
                offset: rest[26] as number,
                order: rest[27] as string            
            };
        }
        
        const id = params.id;
        const contactId = params.contactId;
        const channel = params.channel;
        const address = params.address;
        const addressHash = params.addressHash;
        const subscriptionTypeId = params.subscriptionTypeId;
        const state = params.state;
        const legalBasis = params.legalBasis;
        const consentTextId = params.consentTextId;
        const locale = params.locale;
        const market = params.market;
        const campaignRef = params.campaignRef;
        const source = params.source;
        const sourceRef = params.sourceRef;
        const requestedAt = params.requestedAt;
        const confirmationSentAt = params.confirmationSentAt;
        const confirmedAt = params.confirmedAt;
        const withdrawnAt = params.withdrawnAt;
        const lapseAt = params.lapseAt;
        const erasedAt = params.erasedAt;
        const suppressionWrittenAt = params.suppressionWrittenAt;
        const suppressionRef = params.suppressionRef;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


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
     * Used by the forms listener and the storefront. Opens (or reopens) a pending subscription, creates the `customers` contact when the address has none (stage `subscriber`), writes the `requested` proof and asks the sequencer for the advertising-free confirmation. The token is in that message only — never in this answer. A confirmed address is answered as it is; a pending one asked again within ten minutes gets no second mail. A type without double opt-in is confirmed at once on the single-opt-in basis.
     *
     * @param {string} params.subscriptionType - The code of the subscription type.
     * @param {string} params.address - Alias for `email` or `phone`, whichever the channel takes.
     * @param {object} params.attribution - Where the latest sign-up came from, as its caller sent it: UTM values, the ad click id and its kind (gclid, fbclid, li_fat_id, msclkid), landing page, referrer and the visitor's consent-banner state { ads, analytics, policy_version, purposes? } — the same object an order carries. Every subscription.* announcement carries it, so an ad platform can be told about a confirmed sign-up when the visitor allowed it. Null for imports, the back office and the existing-customer basis, when none was sent, and after an erasure. Optional. A malformed one is refused with 400 (`invalid_attribution`, `unknown_attribution_field`) naming the field in `details.field`.
     * @param {string} params.campaignRef - The campaign the sign-up came from, as the caller named it (a campaigns id). Attribution only.
     * @param {AudiencesRulesCreateChannel} params.channel - Defaults to email, or sms when only `phone` is sent.
     * @param {string} params.consentTextId - The published wording the person saw. Without it the newest published version of the type in `locale` is recorded.
     * @param {string} params.contactId - The contact, when the caller knows it (a signed-in buyer). Skips the lookup.
     * @param {string} params.email - The email address (email channel).
     * @param {string} params.firstName - For a new contact.
     * @param {string} params.ip - The person's IP address, as the storefront saw it.
     * @param {string} params.lastName - For a new contact.
     * @param {string} params.locale - The language of the sign-up (default de).
     * @param {string} params.pageUrl - The page the sign-up was made on.
     * @param {string} params.phone - The phone number in international form (sms, whatsapp).
     * @param {MarketingConsentsSubscriptionsRequestSource} params.source - Where the sign-up was made (default storefront).
     * @param {string} params.sourceRef - What exactly it came from: a form id, an order id, a message id, an import id.
     * @param {string} params.userAgent - The person's browser.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubscriptionRequestResponse>}
     */
    marketingConsentsSubscriptionsRequest(params: { subscriptionType: string, address?: string, attribution?: object, campaignRef?: string, channel?: AudiencesRulesCreateChannel, consentTextId?: string, contactId?: string, email?: string, firstName?: string, ip?: string, lastName?: string, locale?: string, pageUrl?: string, phone?: string, source?: MarketingConsentsSubscriptionsRequestSource, sourceRef?: string, userAgent?: string, idempotencyKey?: string }): Promise<Models.SubscriptionRequestResponse>;
    /**
     * Used by the forms listener and the storefront. Opens (or reopens) a pending subscription, creates the `customers` contact when the address has none (stage `subscriber`), writes the `requested` proof and asks the sequencer for the advertising-free confirmation. The token is in that message only — never in this answer. A confirmed address is answered as it is; a pending one asked again within ten minutes gets no second mail. A type without double opt-in is confirmed at once on the single-opt-in basis.
     *
     * @param {string} subscriptionType - The code of the subscription type.
     * @param {string} address - Alias for `email` or `phone`, whichever the channel takes.
     * @param {object} attribution - Where the latest sign-up came from, as its caller sent it: UTM values, the ad click id and its kind (gclid, fbclid, li_fat_id, msclkid), landing page, referrer and the visitor's consent-banner state { ads, analytics, policy_version, purposes? } — the same object an order carries. Every subscription.* announcement carries it, so an ad platform can be told about a confirmed sign-up when the visitor allowed it. Null for imports, the back office and the existing-customer basis, when none was sent, and after an erasure. Optional. A malformed one is refused with 400 (`invalid_attribution`, `unknown_attribution_field`) naming the field in `details.field`.
     * @param {string} campaignRef - The campaign the sign-up came from, as the caller named it (a campaigns id). Attribution only.
     * @param {AudiencesRulesCreateChannel} channel - Defaults to email, or sms when only `phone` is sent.
     * @param {string} consentTextId - The published wording the person saw. Without it the newest published version of the type in `locale` is recorded.
     * @param {string} contactId - The contact, when the caller knows it (a signed-in buyer). Skips the lookup.
     * @param {string} email - The email address (email channel).
     * @param {string} firstName - For a new contact.
     * @param {string} ip - The person's IP address, as the storefront saw it.
     * @param {string} lastName - For a new contact.
     * @param {string} locale - The language of the sign-up (default de).
     * @param {string} pageUrl - The page the sign-up was made on.
     * @param {string} phone - The phone number in international form (sms, whatsapp).
     * @param {MarketingConsentsSubscriptionsRequestSource} source - Where the sign-up was made (default storefront).
     * @param {string} sourceRef - What exactly it came from: a form id, an order id, a message id, an import id.
     * @param {string} userAgent - The person's browser.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SubscriptionRequestResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsRequest(subscriptionType: string, address?: string, attribution?: object, campaignRef?: string, channel?: AudiencesRulesCreateChannel, consentTextId?: string, contactId?: string, email?: string, firstName?: string, ip?: string, lastName?: string, locale?: string, pageUrl?: string, phone?: string, source?: MarketingConsentsSubscriptionsRequestSource, sourceRef?: string, userAgent?: string, idempotencyKey?: string): Promise<Models.SubscriptionRequestResponse>;
    marketingConsentsSubscriptionsRequest(
        paramsOrFirst: { subscriptionType: string, address?: string, attribution?: object, campaignRef?: string, channel?: AudiencesRulesCreateChannel, consentTextId?: string, contactId?: string, email?: string, firstName?: string, ip?: string, lastName?: string, locale?: string, pageUrl?: string, phone?: string, source?: MarketingConsentsSubscriptionsRequestSource, sourceRef?: string, userAgent?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object)?, (string)?, (AudiencesRulesCreateChannel)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (MarketingConsentsSubscriptionsRequestSource)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.SubscriptionRequestResponse> {
        let params: { subscriptionType: string, address?: string, attribution?: object, campaignRef?: string, channel?: AudiencesRulesCreateChannel, consentTextId?: string, contactId?: string, email?: string, firstName?: string, ip?: string, lastName?: string, locale?: string, pageUrl?: string, phone?: string, source?: MarketingConsentsSubscriptionsRequestSource, sourceRef?: string, userAgent?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { subscriptionType: string, address?: string, attribution?: object, campaignRef?: string, channel?: AudiencesRulesCreateChannel, consentTextId?: string, contactId?: string, email?: string, firstName?: string, ip?: string, lastName?: string, locale?: string, pageUrl?: string, phone?: string, source?: MarketingConsentsSubscriptionsRequestSource, sourceRef?: string, userAgent?: string, idempotencyKey?: string };
        } else {
            params = {
                subscriptionType: paramsOrFirst as string,
                address: rest[0] as string,
                attribution: rest[1] as object,
                campaignRef: rest[2] as string,
                channel: rest[3] as AudiencesRulesCreateChannel,
                consentTextId: rest[4] as string,
                contactId: rest[5] as string,
                email: rest[6] as string,
                firstName: rest[7] as string,
                ip: rest[8] as string,
                lastName: rest[9] as string,
                locale: rest[10] as string,
                pageUrl: rest[11] as string,
                phone: rest[12] as string,
                source: rest[13] as MarketingConsentsSubscriptionsRequestSource,
                sourceRef: rest[14] as string,
                userAgent: rest[15] as string,
                idempotencyKey: rest[16] as string            
            };
        }
        
        const subscriptionType = params.subscriptionType;
        const address = params.address;
        const attribution = params.attribution;
        const campaignRef = params.campaignRef;
        const channel = params.channel;
        const consentTextId = params.consentTextId;
        const contactId = params.contactId;
        const email = params.email;
        const firstName = params.firstName;
        const ip = params.ip;
        const lastName = params.lastName;
        const locale = params.locale;
        const pageUrl = params.pageUrl;
        const phone = params.phone;
        const source = params.source;
        const sourceRef = params.sourceRef;
        const userAgent = params.userAgent;
        const idempotencyKey = params.idempotencyKey;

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
    marketingConsentsSubscriptionsGet(params: { id: string }): Promise<Models.MarketingConsentsSubscription>;
    /**
     * One subscription by id.
     *
     * @param {string} id - The subscription.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MarketingConsentsSubscription>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsGet(id: string): Promise<Models.MarketingConsentsSubscription>;
    marketingConsentsSubscriptionsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.MarketingConsentsSubscription> {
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
    marketingConsentsSubscriptionsCreateContact(params: { id: string, firstName?: string, lastName?: string, organizationId?: string, idempotencyKey?: string }): Promise<Models.CreateContactResponse>;
    /**
     * "Kontakt anlegen": on a person's request in the back office, for an imported or older consent — imports and the linking run never create a contact (a real sign-up creates its own). Creates a customers contact with the subscription's address at lifecycle stage `subscriber` and links every subscription of that address to it. Refused when a contact already holds the address: that one is linked with `link-contact` instead, so an address never gets a second person.
     *
     * @param {string} id - The subscription.
     * @param {string} firstName - First name, if known.
     * @param {string} lastName - Last name, if known.
     * @param {string} organizationId - The customers organisation the person works for, if any.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CreateContactResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsCreateContact(id: string, firstName?: string, lastName?: string, organizationId?: string, idempotencyKey?: string): Promise<Models.CreateContactResponse>;
    marketingConsentsSubscriptionsCreateContact(
        paramsOrFirst: { id: string, firstName?: string, lastName?: string, organizationId?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.CreateContactResponse> {
        let params: { id: string, firstName?: string, lastName?: string, organizationId?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, firstName?: string, lastName?: string, organizationId?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                firstName: rest[0] as string,
                lastName: rest[1] as string,
                organizationId: rest[2] as string,
                idempotencyKey: rest[3] as string            
            };
        }
        
        const id = params.id;
        const firstName = params.firstName;
        const lastName = params.lastName;
        const organizationId = params.organizationId;
        const idempotencyKey = params.idempotencyKey;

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
    marketingConsentsSubscriptionsLinkContact(params: { id: string, contactId: string, idempotencyKey?: string }): Promise<Models.LinkContactResponse>;
    /**
     * "Kontakt zuordnen": the back office names the customers contact an address belongs to. Every subscription of that address and channel without a contact gets it, as do their consent events and preference link without one; a contact already there is never replaced. The proof itself is not touched. Linking the same contact again changes nothing. customers' consent mirror and the audiences follow at their next hourly run.
     *
     * @param {string} id - The subscription.
     * @param {string} contactId - The customers contact this address belongs to.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.LinkContactResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsLinkContact(id: string, contactId: string, idempotencyKey?: string): Promise<Models.LinkContactResponse>;
    marketingConsentsSubscriptionsLinkContact(
        paramsOrFirst: { id: string, contactId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.LinkContactResponse> {
        let params: { id: string, contactId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, contactId: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                contactId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const contactId = params.contactId;
        const idempotencyKey = params.idempotencyKey;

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
    marketingConsentsSubscriptionsWithdraw(params: { id: string, reason?: string, idempotencyKey?: string }): Promise<Models.WithdrawResponse>;
    /**
     * Ends the subscription at once, writes the `withdrawn` proof (source admin) and pushes the address into the sequencer's suppression for the type. Withdrawing twice changes nothing.
     *
     * @param {string} id - The subscription.
     * @param {string} reason - Why, in the operator's words — kept as the proof's source reference.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.WithdrawResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSubscriptionsWithdraw(id: string, reason?: string, idempotencyKey?: string): Promise<Models.WithdrawResponse>;
    marketingConsentsSubscriptionsWithdraw(
        paramsOrFirst: { id: string, reason?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.WithdrawResponse> {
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
    marketingConsentsSetupSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.MarketingConsentsConsentSummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: who may receive advertising by email as a KPI, and confirmed consents that belong to no contact as something that needs attention (audiences cannot count them). Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect: nothing here is dated.
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - Start of the start page's window; not used.
     * @param {string} to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MarketingConsentsConsentSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    marketingConsentsSetupSummary(lang?: Lang, from?: string, to?: string): Promise<Models.MarketingConsentsConsentSummary>;
    marketingConsentsSetupSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.MarketingConsentsConsentSummary> {
        let params: { lang?: Lang, from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('lang' in paramsOrFirst || 'from' in paramsOrFirst || 'to' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { lang?: Lang, from?: string, to?: string };
        } else {
            params = {
                lang: paramsOrFirst as Lang,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const lang = params.lang;
        const from = params.from;
        const to = params.to;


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
