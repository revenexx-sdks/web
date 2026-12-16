import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { FormStatus } from '../enums/form-status';
import { FormSubmissionStatus } from '../enums/form-submission-status';
import { FormsSubmissionsPruneStatus } from '../enums/forms-submissions-prune-status';
import { Lang } from '../enums/lang';
import { FormsVocabulariesGetName } from '../enums/forms-vocabularies-get-name';

export class Forms {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The catalogue of forms this tenant has authored, a page at a time. A row is the whole form — `definition`, `settings`, `status`, `slug` — so a list read is not a summary view that has to be followed by a read per row.
     * 
     * Every column of a form except the three jsonb ones is an exact-match filter, and they combine: `?slug=contact&status=live&limit=1` is how the storefront resolves the form for a page, and it is why a page never needs the form's id. The jsonb columns are the deliberate exception — a comparison against `definition`, `settings` or `metadata` can only be equality against the WHOLE document, which matches only for a caller who already holds it, so there is no searching inside a form's fields from here. (Sending one anyway is not a silent failure: `?definition={}` is honoured as that whole-document equality, and `?definition=x` is refused with 400 `invalid_value` naming the parameter.) A query key that is not a filterable column is dropped rather than refused, and the `filter` echo in the answer is what tells you which of the two happened: an empty echo beside a query string that carried a filter means the filter was misspelled.
     * 
     * Paging is `limit`/`offset` with a single-column `order`. The default page is 50 and 200 is the ceiling — a larger `limit` is clamped rather than refused, and `page.limit` reports what was applied — while `page.total` is the figure to show a merchant and `page.hasMore` answers whether another page follows instead of leaving it to be inferred from a short one. `order=created_at.desc` is the newest-first reading an editor wants.
     *
     * @param {string} params.id - Filter to one form by id, which answers a one-row page rather than the row — `GET /v1/forms/{id}` is the addressed form of the same read. It exists because it composes: `?id=…&status=live` answers "is this form live?" in one call. A value that is not a uuid is refused with 400 `invalid_value`.
     * @param {string} params.name - Filter to one form by its exact name. Whole-value equality and case-sensitive — there is no substring search on this API.
     * @param {string} params.slug - Filter to one form by its slug — unique per tenant, so this is how a storefront resolves a form without knowing its id. `?slug=contact&status=live&limit=1` is the call the cover BFF makes for every rendered form.
     * @param {FormStatus} params.status - Filter to one lifecycle status. `?status=live` is the set the storefront may render; `?status=draft` is what is still being built.
     * @param {string} params.campaignRef - Filter to the forms one campaign claimed — what the campaigns calendar reads (`?campaign_ref={campaign_id}`).
     * @param {string} params.leadStage - Filter to the forms that file their senders at one contact stage.
     * @param {string} params.createdAt - Filter to forms created at EXACTLY this instant. Equality, not a range: a date alone matches only a row whose timestamp is exactly that, so it selects nothing for a whole day. To read by time, sort instead (`order=created_at.desc`) and page. A value the data plane cannot read as a timestamp is refused with 400 `invalid_value`.
     * @param {string} params.updatedAt - Filter to forms last written at EXACTLY this instant — the same equality-not-range caveat as `created_at`.
     * @param {number} params.limit - Page size. Default 50; a value above 200 is clamped to 200 rather than refused, and `page.limit` says what was applied.
     * @param {number} params.offset - How many matching rows to skip. Page N is `offset = (N - 1) * limit`; `page.hasMore` says whether there is a next one.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: Models.DefaultFormListFilter; items?: Models.Form[]; page?: Models.FormsPage }>}
     */
    formsList(params?: { id?: string, name?: string, slug?: string, status?: FormStatus, campaignRef?: string, leadStage?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: Models.DefaultFormListFilter; items?: Models.Form[]; page?: Models.FormsPage }>;
    /**
     * The catalogue of forms this tenant has authored, a page at a time. A row is the whole form — `definition`, `settings`, `status`, `slug` — so a list read is not a summary view that has to be followed by a read per row.
     * 
     * Every column of a form except the three jsonb ones is an exact-match filter, and they combine: `?slug=contact&status=live&limit=1` is how the storefront resolves the form for a page, and it is why a page never needs the form's id. The jsonb columns are the deliberate exception — a comparison against `definition`, `settings` or `metadata` can only be equality against the WHOLE document, which matches only for a caller who already holds it, so there is no searching inside a form's fields from here. (Sending one anyway is not a silent failure: `?definition={}` is honoured as that whole-document equality, and `?definition=x` is refused with 400 `invalid_value` naming the parameter.) A query key that is not a filterable column is dropped rather than refused, and the `filter` echo in the answer is what tells you which of the two happened: an empty echo beside a query string that carried a filter means the filter was misspelled.
     * 
     * Paging is `limit`/`offset` with a single-column `order`. The default page is 50 and 200 is the ceiling — a larger `limit` is clamped rather than refused, and `page.limit` reports what was applied — while `page.total` is the figure to show a merchant and `page.hasMore` answers whether another page follows instead of leaving it to be inferred from a short one. `order=created_at.desc` is the newest-first reading an editor wants.
     *
     * @param {string} id - Filter to one form by id, which answers a one-row page rather than the row — `GET /v1/forms/{id}` is the addressed form of the same read. It exists because it composes: `?id=…&status=live` answers "is this form live?" in one call. A value that is not a uuid is refused with 400 `invalid_value`.
     * @param {string} name - Filter to one form by its exact name. Whole-value equality and case-sensitive — there is no substring search on this API.
     * @param {string} slug - Filter to one form by its slug — unique per tenant, so this is how a storefront resolves a form without knowing its id. `?slug=contact&status=live&limit=1` is the call the cover BFF makes for every rendered form.
     * @param {FormStatus} status - Filter to one lifecycle status. `?status=live` is the set the storefront may render; `?status=draft` is what is still being built.
     * @param {string} campaignRef - Filter to the forms one campaign claimed — what the campaigns calendar reads (`?campaign_ref={campaign_id}`).
     * @param {string} leadStage - Filter to the forms that file their senders at one contact stage.
     * @param {string} createdAt - Filter to forms created at EXACTLY this instant. Equality, not a range: a date alone matches only a row whose timestamp is exactly that, so it selects nothing for a whole day. To read by time, sort instead (`order=created_at.desc`) and page. A value the data plane cannot read as a timestamp is refused with 400 `invalid_value`.
     * @param {string} updatedAt - Filter to forms last written at EXACTLY this instant — the same equality-not-range caveat as `created_at`.
     * @param {number} limit - Page size. Default 50; a value above 200 is clamped to 200 rather than refused, and `page.limit` says what was applied.
     * @param {number} offset - How many matching rows to skip. Page N is `offset = (N - 1) * limit`; `page.hasMore` says whether there is a next one.
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: Models.DefaultFormListFilter; items?: Models.Form[]; page?: Models.FormsPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsList(id?: string, name?: string, slug?: string, status?: FormStatus, campaignRef?: string, leadStage?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: Models.DefaultFormListFilter; items?: Models.Form[]; page?: Models.FormsPage }>;
    formsList(
        paramsOrFirst?: { id?: string, name?: string, slug?: string, status?: FormStatus, campaignRef?: string, leadStage?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (FormStatus)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: Models.DefaultFormListFilter; items?: Models.Form[]; page?: Models.FormsPage }> {
        let params: { id?: string, name?: string, slug?: string, status?: FormStatus, campaignRef?: string, leadStage?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, name?: string, slug?: string, status?: FormStatus, campaignRef?: string, leadStage?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                name: rest[0] as string,
                slug: rest[1] as string,
                status: rest[2] as FormStatus,
                campaignRef: rest[3] as string,
                leadStage: rest[4] as string,
                createdAt: rest[5] as string,
                updatedAt: rest[6] as string,
                limit: rest[7] as number,
                offset: rest[8] as number,
                order: rest[9] as string            
            };
        }
        
        const id = params.id;
        const name = params.name;
        const slug = params.slug;
        const status = params.status;
        const campaignRef = params.campaignRef;
        const leadStage = params.leadStage;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/forms';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "slug", slug);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "campaign_ref", campaignRef);
        Client.appendQuery(uri, "lead_stage", leadStage);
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
     * A form is born a `draft` and stays off the storefront until somebody moves it to `live`, so creating one is safe: the cover BFF resolves live forms only, and nothing renders until the status says it may. `definition` may be omitted entirely — the row is then the empty shell the Form Builder fills in.
     * 
     * `slug` is the one field that is not free. It is unique per tenant and it is what a storefront resolves a form by, so a create that reuses one is a 409 rather than a second form answering to the same page — and the collision is often with a form the caller has never opened. Since 4.1.0 it may be left out: the app then makes one from `name` and appends `-2`, `-3` … until it is free, so only a slug the caller names can collide. `name` is operator-facing only and may be anything.
     * 
     * An unbounded definition is a storefront page nobody can load, so the tenant sets a ceiling on how many named inputs one form may declare. Only nodes carrying a non-empty `name` count against it: a form with twenty paragraphs of legal text and three inputs is a three-field form. A definition over the ceiling is a 422 and not a 400 — the payload is well formed and would have been accepted under a higher limit — and the body names both the count and the limit.
     *
     * @param {string} params.name - What this form is called in the Cockpit's form list. Operator-facing only — the storefront never renders it, so renaming a form breaks no page.
     * @param {string} params.campaignRef - The campaign this form belongs to — the id of a campaign in the campaigns app, written by that app when it claims the form (`PUT /v1/forms/{id} { campaign_ref }`, null releases it). Copied onto every submission as `campaign_ref`, and used as the contact's `lead_source_ref`. Null for a form no campaign claimed. Not a uuid → 400.
     * @param {object[]} params.definition - The form itself: a FormKit schema, held as a flat ARRAY of nodes (it defaults to `[]`, never to an object) and rendered verbatim by the storefront.

Read it as the field list. Every node carrying a non-empty `name` collects one value and writes it into a submission's `data` under exactly that name — the example below produces `{"company": …, "email": …, "message": …}` — while `$el` content nodes and `$rxStep` step markers collect nothing. Order is render order, and a `$rxStep` marker starts a new wizard step.

See the `FormKitNode` schema for what a node may carry.

On the way IN a node is any object: this is unconstrained jsonb, FormKit owns the grammar, and the one rule this app applies is the tenant's `max_form_fields` ceiling counted over the nodes with a non-empty `name`. Anything that is not an array at all is a 400.
     * @param {string} params.leadStage - The contact stage a sender is filed at in the customers app: a person not known yet is created at this stage, a subscriber (or a bare contact nobody placed) is moved to it, anybody further along is left where they are. Default 'lead'; a newsletter form says 'subscriber'; null means the form files no contact at all (an RMA form, a job application).
     * @param {object} params.metadata - Free-form metadata on the FORM, which this app neither reads nor writes: yours to key however an integration needs, stored and returned verbatim. (The metadata this app does write is on a SUBMISSION — see `FormSubmissionMetadata`.)
     * @param {{ actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }} params.settings - Submit label, success message, the form's own recipient, and the keys the Cockpit's Form Builder writes (locales, default_locale, event_name, i18n, actions) — see the `FormSettings` schema for what each is read by. Any other key is refused with 400 `unknown_setting` naming it; a value of the wrong type with 400 `invalid_setting`; a `notify_email` that is not an e-mail address with 400 `invalid_recipient`. Nothing is required.
     * @param {string} params.slug - URL-safe identifier, unique per tenant. This is the name a storefront resolves a form by (`GET /v1/forms?slug=contact&status=live&limit=1`), so it is part of the page's contract: changing it changes which form a page renders. Lower-case letters, digits and inner hyphens. Taken already? That is the 409 — one slug answers for one form. Optional on a create: left out, it is made from `name` — lowercase, umlauts spelled out, every other run of characters a hyphen — with `-2`, `-3` … appended when that slug is taken.
     * @param {FormStatus} params.status - Lifecycle. `draft` while it is being built; `live` once the storefront may render it — the cover BFF resolves live forms only, so a draft is a 404 on the storefront and never a broken page; `archived` for a form that is kept for its submissions but no longer offered. Default 'draft'.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Form>}
     */
    formsCreate(params: { name: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string }): Promise<Models.Form>;
    /**
     * A form is born a `draft` and stays off the storefront until somebody moves it to `live`, so creating one is safe: the cover BFF resolves live forms only, and nothing renders until the status says it may. `definition` may be omitted entirely — the row is then the empty shell the Form Builder fills in.
     * 
     * `slug` is the one field that is not free. It is unique per tenant and it is what a storefront resolves a form by, so a create that reuses one is a 409 rather than a second form answering to the same page — and the collision is often with a form the caller has never opened. Since 4.1.0 it may be left out: the app then makes one from `name` and appends `-2`, `-3` … until it is free, so only a slug the caller names can collide. `name` is operator-facing only and may be anything.
     * 
     * An unbounded definition is a storefront page nobody can load, so the tenant sets a ceiling on how many named inputs one form may declare. Only nodes carrying a non-empty `name` count against it: a form with twenty paragraphs of legal text and three inputs is a three-field form. A definition over the ceiling is a 422 and not a 400 — the payload is well formed and would have been accepted under a higher limit — and the body names both the count and the limit.
     *
     * @param {string} name - What this form is called in the Cockpit's form list. Operator-facing only — the storefront never renders it, so renaming a form breaks no page.
     * @param {string} campaignRef - The campaign this form belongs to — the id of a campaign in the campaigns app, written by that app when it claims the form (`PUT /v1/forms/{id} { campaign_ref }`, null releases it). Copied onto every submission as `campaign_ref`, and used as the contact's `lead_source_ref`. Null for a form no campaign claimed. Not a uuid → 400.
     * @param {object[]} definition - The form itself: a FormKit schema, held as a flat ARRAY of nodes (it defaults to `[]`, never to an object) and rendered verbatim by the storefront.

Read it as the field list. Every node carrying a non-empty `name` collects one value and writes it into a submission's `data` under exactly that name — the example below produces `{"company": …, "email": …, "message": …}` — while `$el` content nodes and `$rxStep` step markers collect nothing. Order is render order, and a `$rxStep` marker starts a new wizard step.

See the `FormKitNode` schema for what a node may carry.

On the way IN a node is any object: this is unconstrained jsonb, FormKit owns the grammar, and the one rule this app applies is the tenant's `max_form_fields` ceiling counted over the nodes with a non-empty `name`. Anything that is not an array at all is a 400.
     * @param {string} leadStage - The contact stage a sender is filed at in the customers app: a person not known yet is created at this stage, a subscriber (or a bare contact nobody placed) is moved to it, anybody further along is left where they are. Default 'lead'; a newsletter form says 'subscriber'; null means the form files no contact at all (an RMA form, a job application).
     * @param {object} metadata - Free-form metadata on the FORM, which this app neither reads nor writes: yours to key however an integration needs, stored and returned verbatim. (The metadata this app does write is on a SUBMISSION — see `FormSubmissionMetadata`.)
     * @param {{ actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }} settings - Submit label, success message, the form's own recipient, and the keys the Cockpit's Form Builder writes (locales, default_locale, event_name, i18n, actions) — see the `FormSettings` schema for what each is read by. Any other key is refused with 400 `unknown_setting` naming it; a value of the wrong type with 400 `invalid_setting`; a `notify_email` that is not an e-mail address with 400 `invalid_recipient`. Nothing is required.
     * @param {string} slug - URL-safe identifier, unique per tenant. This is the name a storefront resolves a form by (`GET /v1/forms?slug=contact&status=live&limit=1`), so it is part of the page's contract: changing it changes which form a page renders. Lower-case letters, digits and inner hyphens. Taken already? That is the 409 — one slug answers for one form. Optional on a create: left out, it is made from `name` — lowercase, umlauts spelled out, every other run of characters a hyphen — with `-2`, `-3` … appended when that slug is taken.
     * @param {FormStatus} status - Lifecycle. `draft` while it is being built; `live` once the storefront may render it — the cover BFF resolves live forms only, so a draft is a 404 on the storefront and never a broken page; `archived` for a form that is kept for its submissions but no longer offered. Default 'draft'.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Form>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsCreate(name: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string): Promise<Models.Form>;
    formsCreate(
        paramsOrFirst: { name: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object[])?, (string)?, (object)?, ({ actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null })?, (string)?, (FormStatus)?, (string)?]    
    ): Promise<Models.Form> {
        let params: { name: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                campaignRef: rest[0] as string,
                definition: rest[1] as object[],
                leadStage: rest[2] as string,
                metadata: rest[3] as object,
                settings: rest[4] as { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null },
                slug: rest[5] as string,
                status: rest[6] as FormStatus,
                idempotencyKey: rest[7] as string            
            };
        }
        
        const name = params.name;
        const campaignRef = params.campaignRef;
        const definition = params.definition;
        const leadStage = params.leadStage;
        const metadata = params.metadata;
        const settings = params.settings;
        const slug = params.slug;
        const status = params.status;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/forms';
        const apiPayload: Payload = {};
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof definition !== 'undefined') {
            apiPayload['definition'] = definition;
        }
        if (typeof leadStage !== 'undefined') {
            apiPayload['lead_stage'] = leadStage;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof settings !== 'undefined') {
            apiPayload['settings'] = Client.toWireKeys(settings, {"defaultLocale":{"wire":"default_locale","children":null},"eventName":{"wire":"event_name","children":null},"notifyEmail":{"wire":"notify_email","children":null},"submitLabel":{"wire":"submit_label","children":null},"successMessage":{"wire":"success_message","children":null}});
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * The building blocks a Form Builder palette inserts as they are: the consent checkbox first, then the e-mail input it needs beside it.
     * 
     * The consent block is a FormKit checkbox carrying `consent: { subscription_type, channel }` — the node that makes a submission a sign-up request to the consent app. Its words are German, with English as a form translation in the shape `settings.i18n` keeps. It signs up for `newsletter` by e-mail unless `subscription_type` names another code of the consent app. Saved without an e-mail or phone input, a form with it is refused with 422 `invalid_consent_field`, so `requires` names the e-mail block.
     *
     * @param {string} params.subscriptionType - The subscription type the consent block signs up for. Default `newsletter`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormBlocks>}
     */
    formsBlocks(params?: { subscriptionType?: string }): Promise<Models.FormBlocks>;
    /**
     * The building blocks a Form Builder palette inserts as they are: the consent checkbox first, then the e-mail input it needs beside it.
     * 
     * The consent block is a FormKit checkbox carrying `consent: { subscription_type, channel }` — the node that makes a submission a sign-up request to the consent app. Its words are German, with English as a form translation in the shape `settings.i18n` keeps. It signs up for `newsletter` by e-mail unless `subscription_type` names another code of the consent app. Saved without an e-mail or phone input, a form with it is refused with 422 `invalid_consent_field`, so `requires` names the e-mail block.
     *
     * @param {string} subscriptionType - The subscription type the consent block signs up for. Default `newsletter`.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormBlocks>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsBlocks(subscriptionType?: string): Promise<Models.FormBlocks>;
    formsBlocks(
        paramsOrFirst?: { subscriptionType?: string } | string    
    ): Promise<Models.FormBlocks> {
        let params: { subscriptionType?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { subscriptionType?: string };
        } else {
            params = {
                subscriptionType: paramsOrFirst as string            
            };
        }
        
        const subscriptionType = params.subscriptionType;


        const apiPath = '/v1/forms/blocks';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "subscription_type", subscriptionType);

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
     * Every tenant starts with one sample form so the Form Builder is never empty and there is a live render and submit target from the first minute — the `contact` slug the read examples throughout this document resolve against.
     * 
     * Normally nobody calls it. The same seeding runs on `app.installed`, so a tenant that has had the app for more than a moment already has the sample.
     * 
     * It seeds ONCE per tenant (4.0.0). The sample is created as a draft, and the app records that it did; a sample the merchant has rewritten is never overwritten, and one the merchant deleted is not put back — by this call or by a reinstall. A tenant that holds any form or submission already counts as seeded. The answer says what happened, slug by slug: `created` names what this call wrote, `existing` what is still there, `withheld` a sample seeded before and since deleted.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormDefaultsResult>}
     */
    formsDefaults(params?: { idempotencyKey?: string }): Promise<Models.FormDefaultsResult>;
    /**
     * Every tenant starts with one sample form so the Form Builder is never empty and there is a live render and submit target from the first minute — the `contact` slug the read examples throughout this document resolve against.
     * 
     * Normally nobody calls it. The same seeding runs on `app.installed`, so a tenant that has had the app for more than a moment already has the sample.
     * 
     * It seeds ONCE per tenant (4.0.0). The sample is created as a draft, and the app records that it did; a sample the merchant has rewritten is never overwritten, and one the merchant deleted is not put back — by this call or by a reinstall. A tenant that holds any form or submission already counts as seeded. The answer says what happened, slug by slug: `created` names what this call wrote, `existing` what is still there, `withheld` a sample seeded before and since deleted.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormDefaultsResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsDefaults(idempotencyKey?: string): Promise<Models.FormDefaultsResult>;
    formsDefaults(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.FormDefaultsResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/forms/defaults';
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
     * The inbox: every submission this tenant has received, a page at a time. A row is the whole submission, `data` included, so the list is the inbox and the detail view at once — nothing has to be fetched per row to show what somebody wrote. Treat all of it as END-USER data.
     * 
     * Every column except the two jsonb ones is an exact-match filter and they combine, so `?form_slug=contact&status=new&order=created_at.desc` is the unread inbox of one form, newest first. Two of those filters ask the same question differently: `form_id` is the reliable one and survives a rename of the form, while `form_slug` is the denormalised copy and needs neither a join nor a prior lookup. What was SUBMITTED is not searchable here — `data` is jsonb, and the only comparison available on it is equality against the whole document, which matches only for a caller who already holds the entire submission (`?data=x`, not being a JSON document at all, is refused with 400 `invalid_value`) — so an inbox search belongs on top of the rows this returns.
     * 
     * Paging is `limit`/`offset` with a single-column `order`: the default page is 50, 200 is the ceiling, and a larger `limit` is clamped rather than refused. `page.total` is the count to put in front of a merchant while `page.returned` is only what fitted on this page, and `page.hasMore` says whether to ask for another.
     *
     * @param {string} params.id - Filter to one submission by id, as a one-row page. `GET /v1/forms/submissions/{id}` is the addressed form of the same read. A value that is not a uuid is refused with 400 `invalid_value`.
     * @param {string} params.formId - Filter to one form's inbox, by id — the reliable one, because it survives a rename of the slug.
     * @param {string} params.formSlug - Filter to one form's inbox by slug — the denormalised copy, so neither a join nor a prior lookup of the form is needed.
     * @param {string} params.source - Filter to one origin, exactly as it was recorded — normally the page path the storefront sent. Whole-value equality, so it selects one page and not a prefix.
     * @param {FormSubmissionStatus} params.status - Filter to one inbox status. `?status=new` is the unread inbox; `?status=spam` is what the honeypot caught.
     * @param {string} params.contactId - Filter to one person's submissions — the audiences rule `form_submitted` and a contact's timeline read this.
     * @param {string} params.pageUrl - Filter to one page, by its exact URL.
     * @param {string} params.campaignRef - Filter to the submissions one campaign brought in.
     * @param {string} params.leadStage - Filter to the submissions filed at one contact stage.
     * @param {boolean} params.isPreview - Filter to the test submissions sent from a form preview (`?is_preview=true`), or to the real ones (`?is_preview=false`).
     * @param {string} params.createdAt - Filter to submissions that arrived at EXACTLY this instant. Equality, not a range, so this is not how a date span is read — sort (`order=created_at.desc`) and page for that, and use POST /forms/submissions/prune for anything age-based.
     * @param {string} params.updatedAt - Filter to submissions last written at EXACTLY this instant — the same equality-not-range caveat as `created_at`.
     * @param {number} params.limit - Page size. Default 50; a value above 200 is clamped to 200 rather than refused, and `page.limit` says what was applied.
     * @param {number} params.offset - How many matching rows to skip. Page N is `offset = (N - 1) * limit`; `page.hasMore` says whether there is a next one.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: Models.DefaultFormSubmissionListFilter; items?: Models.FormSubmission[]; page?: Models.FormsPage }>}
     */
    formsSubmissionsList(params?: { id?: string, formId?: string, formSlug?: string, source?: string, status?: FormSubmissionStatus, contactId?: string, pageUrl?: string, campaignRef?: string, leadStage?: string, isPreview?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: Models.DefaultFormSubmissionListFilter; items?: Models.FormSubmission[]; page?: Models.FormsPage }>;
    /**
     * The inbox: every submission this tenant has received, a page at a time. A row is the whole submission, `data` included, so the list is the inbox and the detail view at once — nothing has to be fetched per row to show what somebody wrote. Treat all of it as END-USER data.
     * 
     * Every column except the two jsonb ones is an exact-match filter and they combine, so `?form_slug=contact&status=new&order=created_at.desc` is the unread inbox of one form, newest first. Two of those filters ask the same question differently: `form_id` is the reliable one and survives a rename of the form, while `form_slug` is the denormalised copy and needs neither a join nor a prior lookup. What was SUBMITTED is not searchable here — `data` is jsonb, and the only comparison available on it is equality against the whole document, which matches only for a caller who already holds the entire submission (`?data=x`, not being a JSON document at all, is refused with 400 `invalid_value`) — so an inbox search belongs on top of the rows this returns.
     * 
     * Paging is `limit`/`offset` with a single-column `order`: the default page is 50, 200 is the ceiling, and a larger `limit` is clamped rather than refused. `page.total` is the count to put in front of a merchant while `page.returned` is only what fitted on this page, and `page.hasMore` says whether to ask for another.
     *
     * @param {string} id - Filter to one submission by id, as a one-row page. `GET /v1/forms/submissions/{id}` is the addressed form of the same read. A value that is not a uuid is refused with 400 `invalid_value`.
     * @param {string} formId - Filter to one form's inbox, by id — the reliable one, because it survives a rename of the slug.
     * @param {string} formSlug - Filter to one form's inbox by slug — the denormalised copy, so neither a join nor a prior lookup of the form is needed.
     * @param {string} source - Filter to one origin, exactly as it was recorded — normally the page path the storefront sent. Whole-value equality, so it selects one page and not a prefix.
     * @param {FormSubmissionStatus} status - Filter to one inbox status. `?status=new` is the unread inbox; `?status=spam` is what the honeypot caught.
     * @param {string} contactId - Filter to one person's submissions — the audiences rule `form_submitted` and a contact's timeline read this.
     * @param {string} pageUrl - Filter to one page, by its exact URL.
     * @param {string} campaignRef - Filter to the submissions one campaign brought in.
     * @param {string} leadStage - Filter to the submissions filed at one contact stage.
     * @param {boolean} isPreview - Filter to the test submissions sent from a form preview (`?is_preview=true`), or to the real ones (`?is_preview=false`).
     * @param {string} createdAt - Filter to submissions that arrived at EXACTLY this instant. Equality, not a range, so this is not how a date span is read — sort (`order=created_at.desc`) and page for that, and use POST /forms/submissions/prune for anything age-based.
     * @param {string} updatedAt - Filter to submissions last written at EXACTLY this instant — the same equality-not-range caveat as `created_at`.
     * @param {number} limit - Page size. Default 50; a value above 200 is clamped to 200 rather than refused, and `page.limit` says what was applied.
     * @param {number} offset - How many matching rows to skip. Page N is `offset = (N - 1) * limit`; `page.hasMore` says whether there is a next one.
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: Models.DefaultFormSubmissionListFilter; items?: Models.FormSubmission[]; page?: Models.FormsPage }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSubmissionsList(id?: string, formId?: string, formSlug?: string, source?: string, status?: FormSubmissionStatus, contactId?: string, pageUrl?: string, campaignRef?: string, leadStage?: string, isPreview?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: Models.DefaultFormSubmissionListFilter; items?: Models.FormSubmission[]; page?: Models.FormsPage }>;
    formsSubmissionsList(
        paramsOrFirst?: { id?: string, formId?: string, formSlug?: string, source?: string, status?: FormSubmissionStatus, contactId?: string, pageUrl?: string, campaignRef?: string, leadStage?: string, isPreview?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (FormSubmissionStatus)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: Models.DefaultFormSubmissionListFilter; items?: Models.FormSubmission[]; page?: Models.FormsPage }> {
        let params: { id?: string, formId?: string, formSlug?: string, source?: string, status?: FormSubmissionStatus, contactId?: string, pageUrl?: string, campaignRef?: string, leadStage?: string, isPreview?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, formId?: string, formSlug?: string, source?: string, status?: FormSubmissionStatus, contactId?: string, pageUrl?: string, campaignRef?: string, leadStage?: string, isPreview?: boolean, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                formId: rest[0] as string,
                formSlug: rest[1] as string,
                source: rest[2] as string,
                status: rest[3] as FormSubmissionStatus,
                contactId: rest[4] as string,
                pageUrl: rest[5] as string,
                campaignRef: rest[6] as string,
                leadStage: rest[7] as string,
                isPreview: rest[8] as boolean,
                createdAt: rest[9] as string,
                updatedAt: rest[10] as string,
                limit: rest[11] as number,
                offset: rest[12] as number,
                order: rest[13] as string            
            };
        }
        
        const id = params.id;
        const formId = params.formId;
        const formSlug = params.formSlug;
        const source = params.source;
        const status = params.status;
        const contactId = params.contactId;
        const pageUrl = params.pageUrl;
        const campaignRef = params.campaignRef;
        const leadStage = params.leadStage;
        const isPreview = params.isPreview;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/forms/submissions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "form_id", formId);
        Client.appendQuery(uri, "form_slug", formSlug);
        Client.appendQuery(uri, "source", source);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "page_url", pageUrl);
        Client.appendQuery(uri, "campaign_ref", campaignRef);
        Client.appendQuery(uri, "lead_stage", leadStage);
        Client.appendQuery(uri, "is_preview", isPreview);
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
     * The storefront's path, and the moment a lead enters the platform. A stored submission emits `form.submitted` onto the tenant event bus with the row itself as the payload — that is the event an Integration Studio workflow or a notification email listens to, and it is the only event this app raises about a submission. A call that is refused therefore leaves no trace anywhere: no row, and no automation that ever hears about it.
     * 
     * Only a `live` form accepts submissions: a draft is still being built and an archived form is no longer offered, so either is a 422 and nothing is stored. The exception is a preview: a draft accepts a submission that carries `preview_token`, a valid grant for that form from `POST /v1/forms/{id}/preview-grant`. It is recorded with `is_preview: true`, announced like any other, files no contact and signs nobody up. An archived form refuses it all the same. A submission arrives `new` — or `spam` when the honeypot caught it — and is filed under its form's own slug; a body that names a `status` or a `form_slug` is not refused, and neither is read. Triage is the inbox's, and which form collected a lead is the form's.
     * 
     * It is also the only moment anything is known about a submission, so the tenant's policy is applied here. If honeypot_field names a decoy and the submission filled it in, the field is stripped — it is a trap, not an answer the visitor gave, so it never reaches `data` — and spam_handling (flag | reject) decides between storing the row as 'spam' and refusing outright with 422.
     * 
     * The answers are checked against the form's own definition (4.0.0): every key in `data` has to be the `name` of one of its inputs, every input whose `validation` says `required` has to be answered — unless it carries an `if` condition this app does not evaluate — and a value has to have the shape of its input type, as far as the type is one whose shape is unambiguous. An input type this app does not know takes any value. The honeypot decoy is stripped before the check, so it is never an unknown field.
     * 
     * The notification recipient is resolved once, here: the form's own notify_email, else the tenant's, stamped into metadata.notify_email with metadata.notify_source naming which of the two won. It is resolved at insert rather than at delivery because the row IS the event payload — a workflow reads the address off the event instead of re-resolving a form's settings that may since have changed.
     *
     * @param {object} params.data - What the visitor typed — the substance of the submission, and the reason this row is the payload of `form.submitted`.

It is an object keyed by the `name` of the definition node that collected each value, so the keys of a submission are the named nodes of its form's `definition` and nothing else. There is no fixed set of keys across forms: a contact form yields `{name, email, message}`, a price request whatever its operator built.

The VALUE type follows the input type, which is why this object is not typed further: a `text`, `email` or `textarea` yields a string, a `number` a number, a single `checkbox` a boolean, a `select`/`radio` the chosen option value, a multi-select or a checkbox set an array of them, and a `group` or `list` input nests an object or an array under its own name. Nothing coerces them — a value arrives as the storefront sent it and is stored as jsonb.

Two values are NOT here: the honeypot field, if the tenant configured one, is stripped before the row is written (it is a trap, not an answer the visitor gave), and the resolved notification recipient lives in `metadata`, not in what somebody typed.
     * @param {string} params.formId - The form this submission was made against. It is resolved at insert, so an id no form in this tenant holds is a 404 and nothing is stored — a submission with no form is a lead nobody can read. Required on a create: it is the only thing that says which form was filled in.
     * @param {{ campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }} params.attribution - Create only: where the visitor came from — the storefront's attribution object, the same one a cart carries (UTM values, `click_id` with its `click_id_kind`, `consent: { ads, analytics, policy_version, purposes? }`). An unknown key, a click id without its kind or a malformed value is refused with 400 and the field named; nothing is stored then. Stored as `attribution`, and handed with each ticked consent to the consent app.
     * @param {string} params.campaignRef - Create only: the campaign the visitor came through, when the storefront resolved one from the UTM campaign. Used only when the form itself belongs to no campaign.
     * @param {string} params.ip - Create only: the visitor's address, handed to the consent app as proof of the opt-in and NOT stored on the submission.
     * @param {string} params.locale - Create only: the language the visitor read the form in — handed to the consent app for the confirmation mail.
     * @param {object} params.metadata - Free-form metadata, yours to key as an integration needs. The resolved notification recipient is merged OVER it at insert, so `notify_email` and `notify_source` sent here are overwritten — see the `FormSubmissionMetadata` schema.
     * @param {string} params.pageUrl - Create only: the page the form was sent from. Stored as `page_url`.
     * @param {string} params.previewToken - Create only: the token of a preview grant from `POST /v1/forms/{id}/preview-grant`. With a valid one for this form, a draft form accepts the submission and it is recorded as a test submission (`is_preview: true`). A token that is expired, unknown or issued for another form is refused with 422, on a live form too. Not stored on the submission.
     * @param {string} params.source - Where the submission came from. The storefront sends the `window.location.pathname` of the page that carried the form, so this is normally a path rather than an absolute URL; any other surface (an app, an import) puts its own name here. Null when the caller sent none. At most 2048 characters; a longer one is refused with 400 `source_too_long`.
     * @param {string} params.userAgent - Create only: the visitor's browser, handed to the consent app with the opt-in and NOT stored on the submission.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmission>}
     */
    formsSubmissionsCreate(params: { data: object, formId: string, attribution?: { campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }, campaignRef?: string, ip?: string, locale?: string, metadata?: object, pageUrl?: string, previewToken?: string, source?: string, userAgent?: string, idempotencyKey?: string }): Promise<Models.FormSubmission>;
    /**
     * The storefront's path, and the moment a lead enters the platform. A stored submission emits `form.submitted` onto the tenant event bus with the row itself as the payload — that is the event an Integration Studio workflow or a notification email listens to, and it is the only event this app raises about a submission. A call that is refused therefore leaves no trace anywhere: no row, and no automation that ever hears about it.
     * 
     * Only a `live` form accepts submissions: a draft is still being built and an archived form is no longer offered, so either is a 422 and nothing is stored. The exception is a preview: a draft accepts a submission that carries `preview_token`, a valid grant for that form from `POST /v1/forms/{id}/preview-grant`. It is recorded with `is_preview: true`, announced like any other, files no contact and signs nobody up. An archived form refuses it all the same. A submission arrives `new` — or `spam` when the honeypot caught it — and is filed under its form's own slug; a body that names a `status` or a `form_slug` is not refused, and neither is read. Triage is the inbox's, and which form collected a lead is the form's.
     * 
     * It is also the only moment anything is known about a submission, so the tenant's policy is applied here. If honeypot_field names a decoy and the submission filled it in, the field is stripped — it is a trap, not an answer the visitor gave, so it never reaches `data` — and spam_handling (flag | reject) decides between storing the row as 'spam' and refusing outright with 422.
     * 
     * The answers are checked against the form's own definition (4.0.0): every key in `data` has to be the `name` of one of its inputs, every input whose `validation` says `required` has to be answered — unless it carries an `if` condition this app does not evaluate — and a value has to have the shape of its input type, as far as the type is one whose shape is unambiguous. An input type this app does not know takes any value. The honeypot decoy is stripped before the check, so it is never an unknown field.
     * 
     * The notification recipient is resolved once, here: the form's own notify_email, else the tenant's, stamped into metadata.notify_email with metadata.notify_source naming which of the two won. It is resolved at insert rather than at delivery because the row IS the event payload — a workflow reads the address off the event instead of re-resolving a form's settings that may since have changed.
     *
     * @param {object} data - What the visitor typed — the substance of the submission, and the reason this row is the payload of `form.submitted`.

It is an object keyed by the `name` of the definition node that collected each value, so the keys of a submission are the named nodes of its form's `definition` and nothing else. There is no fixed set of keys across forms: a contact form yields `{name, email, message}`, a price request whatever its operator built.

The VALUE type follows the input type, which is why this object is not typed further: a `text`, `email` or `textarea` yields a string, a `number` a number, a single `checkbox` a boolean, a `select`/`radio` the chosen option value, a multi-select or a checkbox set an array of them, and a `group` or `list` input nests an object or an array under its own name. Nothing coerces them — a value arrives as the storefront sent it and is stored as jsonb.

Two values are NOT here: the honeypot field, if the tenant configured one, is stripped before the row is written (it is a trap, not an answer the visitor gave), and the resolved notification recipient lives in `metadata`, not in what somebody typed.
     * @param {string} formId - The form this submission was made against. It is resolved at insert, so an id no form in this tenant holds is a 404 and nothing is stored — a submission with no form is a lead nobody can read. Required on a create: it is the only thing that says which form was filled in.
     * @param {{ campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }} attribution - Create only: where the visitor came from — the storefront's attribution object, the same one a cart carries (UTM values, `click_id` with its `click_id_kind`, `consent: { ads, analytics, policy_version, purposes? }`). An unknown key, a click id without its kind or a malformed value is refused with 400 and the field named; nothing is stored then. Stored as `attribution`, and handed with each ticked consent to the consent app.
     * @param {string} campaignRef - Create only: the campaign the visitor came through, when the storefront resolved one from the UTM campaign. Used only when the form itself belongs to no campaign.
     * @param {string} ip - Create only: the visitor's address, handed to the consent app as proof of the opt-in and NOT stored on the submission.
     * @param {string} locale - Create only: the language the visitor read the form in — handed to the consent app for the confirmation mail.
     * @param {object} metadata - Free-form metadata, yours to key as an integration needs. The resolved notification recipient is merged OVER it at insert, so `notify_email` and `notify_source` sent here are overwritten — see the `FormSubmissionMetadata` schema.
     * @param {string} pageUrl - Create only: the page the form was sent from. Stored as `page_url`.
     * @param {string} previewToken - Create only: the token of a preview grant from `POST /v1/forms/{id}/preview-grant`. With a valid one for this form, a draft form accepts the submission and it is recorded as a test submission (`is_preview: true`). A token that is expired, unknown or issued for another form is refused with 422, on a live form too. Not stored on the submission.
     * @param {string} source - Where the submission came from. The storefront sends the `window.location.pathname` of the page that carried the form, so this is normally a path rather than an absolute URL; any other surface (an app, an import) puts its own name here. Null when the caller sent none. At most 2048 characters; a longer one is refused with 400 `source_too_long`.
     * @param {string} userAgent - Create only: the visitor's browser, handed to the consent app with the opt-in and NOT stored on the submission.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmission>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSubmissionsCreate(data: object, formId: string, attribution?: { campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }, campaignRef?: string, ip?: string, locale?: string, metadata?: object, pageUrl?: string, previewToken?: string, source?: string, userAgent?: string, idempotencyKey?: string): Promise<Models.FormSubmission>;
    formsSubmissionsCreate(
        paramsOrFirst: { data: object, formId: string, attribution?: { campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }, campaignRef?: string, ip?: string, locale?: string, metadata?: object, pageUrl?: string, previewToken?: string, source?: string, userAgent?: string, idempotencyKey?: string } | object,
        ...rest: [(string)?, ({ campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null })?, (string)?, (string)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.FormSubmission> {
        let params: { data: object, formId: string, attribution?: { campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }, campaignRef?: string, ip?: string, locale?: string, metadata?: object, pageUrl?: string, previewToken?: string, source?: string, userAgent?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('data' in paramsOrFirst || 'formId' in paramsOrFirst || 'attribution' in paramsOrFirst || 'campaignRef' in paramsOrFirst || 'ip' in paramsOrFirst || 'locale' in paramsOrFirst || 'metadata' in paramsOrFirst || 'pageUrl' in paramsOrFirst || 'previewToken' in paramsOrFirst || 'source' in paramsOrFirst || 'userAgent' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { data: object, formId: string, attribution?: { campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null }, campaignRef?: string, ip?: string, locale?: string, metadata?: object, pageUrl?: string, previewToken?: string, source?: string, userAgent?: string, idempotencyKey?: string };
        } else {
            params = {
                data: paramsOrFirst as object,
                formId: rest[0] as string,
                attribution: rest[1] as { campaign_ref?: string | null; click_id?: string | null; click_id_kind?: ('gclid' | 'fbclid' | 'li_fat_id' | 'msclkid') | null; consent?: ({ ads?: boolean; analytics?: boolean; policy_version?: string | null; purposes?: string[] }) | null; first_touch_at?: string | null; landing_url?: string | null; last_touch_at?: string | null; objection_notice_shown?: boolean; referrer?: string | null; utm_campaign?: string | null; utm_content?: string | null; utm_medium?: string | null; utm_source?: string | null; utm_term?: string | null },
                campaignRef: rest[2] as string,
                ip: rest[3] as string,
                locale: rest[4] as string,
                metadata: rest[5] as object,
                pageUrl: rest[6] as string,
                previewToken: rest[7] as string,
                source: rest[8] as string,
                userAgent: rest[9] as string,
                idempotencyKey: rest[10] as string            
            };
        }
        
        const data = params.data;
        const formId = params.formId;
        const attribution = params.attribution;
        const campaignRef = params.campaignRef;
        const ip = params.ip;
        const locale = params.locale;
        const metadata = params.metadata;
        const pageUrl = params.pageUrl;
        const previewToken = params.previewToken;
        const source = params.source;
        const userAgent = params.userAgent;
        const idempotencyKey = params.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }
        if (typeof formId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "formId"');
        }

        const apiPath = '/v1/forms/submissions';
        const apiPayload: Payload = {};
        if (typeof attribution !== 'undefined') {
            apiPayload['attribution'] = Client.toWireKeys(attribution, {"campaignRef":{"wire":"campaign_ref","children":null},"clickId":{"wire":"click_id","children":null},"clickIdKind":{"wire":"click_id_kind","children":null},"consent":{"wire":"consent","children":{"policyVersion":{"wire":"policy_version","children":null}}},"firstTouchAt":{"wire":"first_touch_at","children":null},"landingUrl":{"wire":"landing_url","children":null},"lastTouchAt":{"wire":"last_touch_at","children":null},"objectionNoticeShown":{"wire":"objection_notice_shown","children":null},"utmCampaign":{"wire":"utm_campaign","children":null},"utmContent":{"wire":"utm_content","children":null},"utmMedium":{"wire":"utm_medium","children":null},"utmSource":{"wire":"utm_source","children":null},"utmTerm":{"wire":"utm_term","children":null}});
        }
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof data !== 'undefined') {
            apiPayload['data'] = data;
        }
        if (typeof formId !== 'undefined') {
            apiPayload['form_id'] = formId;
        }
        if (typeof ip !== 'undefined') {
            apiPayload['ip'] = ip;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof pageUrl !== 'undefined') {
            apiPayload['page_url'] = pageUrl;
        }
        if (typeof previewToken !== 'undefined') {
            apiPayload['preview_token'] = previewToken;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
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
     * The retention sweep. It deletes submissions the tenant has stopped promising to keep — everything older than `submission_retention_days` — and it is the one route in this app that reads that promise at all.
     * 
     * Nothing runs on a timer — an app that quietly deletes a merchant's leads on a schedule nobody watched is the failure mode worth avoiding. This is the only thing that acts on submission_retention_days, it previews unless dry_run is explicitly false, and it deletes at most 500 rows per call (`remaining` says whether to call again).
     * 
     * The sweep is TENANT-WIDE and cannot be narrowed to a market. A submission carries no market: there is no such column, and the platform's scope register is written by a best-effort trigger that only fires when the writer sent `X-Revenexx-Market` — which the storefront omits whenever the visitor has selected no market, and the Cockpit never sends. So an unassigned row means "nobody recorded it" at least as often as it means "global", and attributing it either way would risk deleting one market's leads on another market's schedule.
     * 
     * `submission_retention_days` is per market, because a retention period is a legal answer and the law is territorial. The floor this sweep applies is therefore the STRICTEST one in the tenant — the longest value configured anywhere, baseline or market — and not the one the calling market sees. `retention_days` reports it and `retention_market` names whose it was. The consequence worth knowing: one market cannot prune on a shorter schedule than another market promised, because the one sweep would take both markets' rows.
     * 
     * The floor is established, never assumed. If the tenant's markets cannot be listed, or a settings read falls back to its declared defaults (which for retention is 0 — no floor at all), or a stored retention value is not a number of days within its bounds (4.0.0), the answer is 503 and nothing is deleted.
     *
     * @param {boolean} params.dryRun - Default TRUE. Nothing is deleted until this is explicitly false.
     * @param {string} params.formSlug - Narrow the sweep to one form.
     * @param {boolean} params.isPreview - True narrows the sweep to test submissions from a form preview, and the floor is then preview_retention_days (default 7) instead of the strictest submission_retention_days: nobody's enquiry is in a test submission, so no market's promise binds it. False narrows it to real submissions under the usual floor. Omitted, the sweep takes both under the usual floor.
     * @param {number} params.olderThanDays - Age threshold. Omit to use the retention floor. A value BELOW the floor is raised to it — the setting is the floor, not a default, and the floor is the LONGEST submission_retention_days configured anywhere in the tenant (see the operation description).
     * @param {FormsSubmissionsPruneStatus} params.status - Narrow the sweep to one inbox status, e.g. 'spam'.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmissionPruneResult>}
     */
    formsSubmissionsPrune(params?: { dryRun?: boolean, formSlug?: string, isPreview?: boolean, olderThanDays?: number, status?: FormsSubmissionsPruneStatus, idempotencyKey?: string }): Promise<Models.FormSubmissionPruneResult>;
    /**
     * The retention sweep. It deletes submissions the tenant has stopped promising to keep — everything older than `submission_retention_days` — and it is the one route in this app that reads that promise at all.
     * 
     * Nothing runs on a timer — an app that quietly deletes a merchant's leads on a schedule nobody watched is the failure mode worth avoiding. This is the only thing that acts on submission_retention_days, it previews unless dry_run is explicitly false, and it deletes at most 500 rows per call (`remaining` says whether to call again).
     * 
     * The sweep is TENANT-WIDE and cannot be narrowed to a market. A submission carries no market: there is no such column, and the platform's scope register is written by a best-effort trigger that only fires when the writer sent `X-Revenexx-Market` — which the storefront omits whenever the visitor has selected no market, and the Cockpit never sends. So an unassigned row means "nobody recorded it" at least as often as it means "global", and attributing it either way would risk deleting one market's leads on another market's schedule.
     * 
     * `submission_retention_days` is per market, because a retention period is a legal answer and the law is territorial. The floor this sweep applies is therefore the STRICTEST one in the tenant — the longest value configured anywhere, baseline or market — and not the one the calling market sees. `retention_days` reports it and `retention_market` names whose it was. The consequence worth knowing: one market cannot prune on a shorter schedule than another market promised, because the one sweep would take both markets' rows.
     * 
     * The floor is established, never assumed. If the tenant's markets cannot be listed, or a settings read falls back to its declared defaults (which for retention is 0 — no floor at all), or a stored retention value is not a number of days within its bounds (4.0.0), the answer is 503 and nothing is deleted.
     *
     * @param {boolean} dryRun - Default TRUE. Nothing is deleted until this is explicitly false.
     * @param {string} formSlug - Narrow the sweep to one form.
     * @param {boolean} isPreview - True narrows the sweep to test submissions from a form preview, and the floor is then preview_retention_days (default 7) instead of the strictest submission_retention_days: nobody's enquiry is in a test submission, so no market's promise binds it. False narrows it to real submissions under the usual floor. Omitted, the sweep takes both under the usual floor.
     * @param {number} olderThanDays - Age threshold. Omit to use the retention floor. A value BELOW the floor is raised to it — the setting is the floor, not a default, and the floor is the LONGEST submission_retention_days configured anywhere in the tenant (see the operation description).
     * @param {FormsSubmissionsPruneStatus} status - Narrow the sweep to one inbox status, e.g. 'spam'.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmissionPruneResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSubmissionsPrune(dryRun?: boolean, formSlug?: string, isPreview?: boolean, olderThanDays?: number, status?: FormsSubmissionsPruneStatus, idempotencyKey?: string): Promise<Models.FormSubmissionPruneResult>;
    formsSubmissionsPrune(
        paramsOrFirst?: { dryRun?: boolean, formSlug?: string, isPreview?: boolean, olderThanDays?: number, status?: FormsSubmissionsPruneStatus, idempotencyKey?: string } | boolean,
        ...rest: [(string)?, (boolean)?, (number)?, (FormsSubmissionsPruneStatus)?, (string)?]    
    ): Promise<Models.FormSubmissionPruneResult> {
        let params: { dryRun?: boolean, formSlug?: string, isPreview?: boolean, olderThanDays?: number, status?: FormsSubmissionsPruneStatus, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { dryRun?: boolean, formSlug?: string, isPreview?: boolean, olderThanDays?: number, status?: FormsSubmissionsPruneStatus, idempotencyKey?: string };
        } else {
            params = {
                dryRun: paramsOrFirst as boolean,
                formSlug: rest[0] as string,
                isPreview: rest[1] as boolean,
                olderThanDays: rest[2] as number,
                status: rest[3] as FormsSubmissionsPruneStatus,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const dryRun = params.dryRun;
        const formSlug = params.formSlug;
        const isPreview = params.isPreview;
        const olderThanDays = params.olderThanDays;
        const status = params.status;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/forms/submissions/prune';
        const apiPayload: Payload = {};
        if (typeof dryRun !== 'undefined') {
            apiPayload['dry_run'] = dryRun;
        }
        if (typeof formSlug !== 'undefined') {
            apiPayload['form_slug'] = formSlug;
        }
        if (typeof isPreview !== 'undefined') {
            apiPayload['is_preview'] = isPreview;
        }
        if (typeof olderThanDays !== 'undefined') {
            apiPayload['older_than_days'] = olderThanDays;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * Removes one submission permanently. There is no soft delete anywhere in this app — no `deleted_at`, no trash, no undo — so the row and the end-user data in it are gone when this answers.
     * 
     * Nothing is emitted when they go. This app publishes `form.submitted` on insert and has no delete event, so an automation that already acted on the submission is never told it was withdrawn; if that matters, the withdrawal has to be carried by whatever raised it.
     * 
     * Nothing else is touched: the form keeps its `definition` and its other submissions. Reach for this for the one-off — an erasure request, a test row, a duplicate. For the many, use `POST /v1/forms/submissions/prune`, which previews before it acts and cannot go below the tenant's `submission_retention_days`; that floor does NOT apply here, so this route deletes a submission the retention policy would still be keeping. And if the point is to get a lead out of the inbox rather than out of the database, PUT its `status` to `archived` instead.
     *
     * @param {string} params.id - The submission, by id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmissionDeleteResult>}
     */
    formsSubmissionsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.FormSubmissionDeleteResult>;
    /**
     * Removes one submission permanently. There is no soft delete anywhere in this app — no `deleted_at`, no trash, no undo — so the row and the end-user data in it are gone when this answers.
     * 
     * Nothing is emitted when they go. This app publishes `form.submitted` on insert and has no delete event, so an automation that already acted on the submission is never told it was withdrawn; if that matters, the withdrawal has to be carried by whatever raised it.
     * 
     * Nothing else is touched: the form keeps its `definition` and its other submissions. Reach for this for the one-off — an erasure request, a test row, a duplicate. For the many, use `POST /v1/forms/submissions/prune`, which previews before it acts and cannot go below the tenant's `submission_retention_days`; that floor does NOT apply here, so this route deletes a submission the retention policy would still be keeping. And if the point is to get a lead out of the inbox rather than out of the database, PUT its `status` to `archived` instead.
     *
     * @param {string} id - The submission, by id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmissionDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSubmissionsDelete(id: string, idempotencyKey?: string): Promise<Models.FormSubmissionDeleteResult>;
    formsSubmissionsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.FormSubmissionDeleteResult> {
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

        const apiPath = '/v1/forms/submissions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * One received submission, whole — the detail view behind a row of `GET /v1/forms/submissions`.
     * 
     * `data` is the substance: what the visitor actually typed, keyed by the `name` of each node in the form's `definition`. Around it are `source` (the page that carried the form), the inbox `status`, and the `metadata` this app stamped at insert — `notify_email` and `notify_source`, the recipient the `form.submitted` event carried, so a workflow and a human reading the inbox see the same answer.
     * 
     * Treat what comes back as END-USER data: a name, an address, an enquiry, whatever the operator asked for. This is also the call the retention preview points at — `POST /v1/forms/submissions/prune` deliberately samples only id, form and date, so this route is where you look to see what a sweep would actually take.
     * 
     * What you read here is what was sent: under the shipped `submission_edit` policy a PUT may move `status` and `metadata` and nothing else, so the submitted values, the form and the arrival time are the record rather than a draft.
     *
     * @param {string} params.id - The submission, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmission>}
     */
    formsSubmissionsGet(params: { id: string }): Promise<Models.FormSubmission>;
    /**
     * One received submission, whole — the detail view behind a row of `GET /v1/forms/submissions`.
     * 
     * `data` is the substance: what the visitor actually typed, keyed by the `name` of each node in the form's `definition`. Around it are `source` (the page that carried the form), the inbox `status`, and the `metadata` this app stamped at insert — `notify_email` and `notify_source`, the recipient the `form.submitted` event carried, so a workflow and a human reading the inbox see the same answer.
     * 
     * Treat what comes back as END-USER data: a name, an address, an enquiry, whatever the operator asked for. This is also the call the retention preview points at — `POST /v1/forms/submissions/prune` deliberately samples only id, form and date, so this route is where you look to see what a sweep would actually take.
     * 
     * What you read here is what was sent: under the shipped `submission_edit` policy a PUT may move `status` and `metadata` and nothing else, so the submitted values, the form and the arrival time are the record rather than a draft.
     *
     * @param {string} id - The submission, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmission>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSubmissionsGet(id: string): Promise<Models.FormSubmission>;
    formsSubmissionsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.FormSubmission> {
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

        const apiPath = '/v1/forms/submissions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Triage, not correction. What this route is FOR is moving the inbox `status` — 'new' to 'read' as somebody opens the lead, 'archived' once it is dealt with, 'spam' for what the honeypot did not catch — and stamping whatever an integration keeps in `metadata`.
     * 
     * A received submission is a record of what somebody sent, so under submission_edit = 'status_only' (the default) those two are the only columns that may move. A patch that would alter the submitted data, its form or its timestamp is refused with 403, and the message names the columns it refused. A patch that merely echoes the stored value back is not a change and passes, so a client that PUTs the whole row still works.
     * 
     * `updated_at` moves with the triage, which makes it evidence about the handling and never about the submitted values. And if the point is to get a lead out of the inbox rather than out of the database, this is the route for it: set `status` to `archived` here instead of reaching for the delete, which is permanent and has no undo.
     *
     * @param {string} params.id - The submission, by id.
     * @param {object} params.data - What the visitor typed — the substance of the submission, and the reason this row is the payload of `form.submitted`.

It is an object keyed by the `name` of the definition node that collected each value, so the keys of a submission are the named nodes of its form's `definition` and nothing else. There is no fixed set of keys across forms: a contact form yields `{name, email, message}`, a price request whatever its operator built.

The VALUE type follows the input type, which is why this object is not typed further: a `text`, `email` or `textarea` yields a string, a `number` a number, a single `checkbox` a boolean, a `select`/`radio` the chosen option value, a multi-select or a checkbox set an array of them, and a `group` or `list` input nests an object or an array under its own name. Nothing coerces them — a value arrives as the storefront sent it and is stored as jsonb.

Two values are NOT here: the honeypot field, if the tenant configured one, is stripped before the row is written (it is a trap, not an answer the visitor gave), and the resolved notification recipient lives in `metadata`, not in what somebody typed.
     * @param {string} params.formId - The form this submission was made against. It is resolved at insert, so an id no form in this tenant holds is a 404 and nothing is stored — a submission with no form is a lead nobody can read. Required on a create: it is the only thing that says which form was filled in.
     * @param {string} params.formSlug - The form's slug as it stood when this submission arrived, copied onto the row: the inbox filters by form without a join, and a submission still says which form collected it after that form has been renamed. It does not outlive a DELETED form — the foreign key cascades and takes the submission with it. A create always copies the form's own slug; a body cannot name another. Changeable only where submission_edit allows a rewrite.
     * @param {object} params.metadata - Free-form metadata, yours to key as an integration needs. The resolved notification recipient is merged OVER it at insert, so `notify_email` and `notify_source` sent here are overwritten — see the `FormSubmissionMetadata` schema.
     * @param {string} params.source - Where the submission came from. The storefront sends the `window.location.pathname` of the page that carried the form, so this is normally a path rather than an absolute URL; any other surface (an app, an import) puts its own name here. Null when the caller sent none. At most 2048 characters; a longer one is refused with 400 `source_too_long`.
     * @param {FormSubmissionStatus} params.status - Inbox triage. `new` until somebody opens it, then `read`, and `archived` once it is dealt with. `spam` is set by code in exactly one place — the honeypot, and only while the tenant's spam_handling is 'flag'; under 'reject' the submission is never stored at all. Default 'new'. Moves freely between the four in any direction, including back to 'new' — an inbox re-opens what it filed. Not settable on a create: a submission arrives 'new', or 'spam' when the honeypot caught it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmission>}
     */
    formsSubmissionsUpdate(params: { id: string, data?: object, formId?: string, formSlug?: string, metadata?: object, source?: string, status?: FormSubmissionStatus, idempotencyKey?: string }): Promise<Models.FormSubmission>;
    /**
     * Triage, not correction. What this route is FOR is moving the inbox `status` — 'new' to 'read' as somebody opens the lead, 'archived' once it is dealt with, 'spam' for what the honeypot did not catch — and stamping whatever an integration keeps in `metadata`.
     * 
     * A received submission is a record of what somebody sent, so under submission_edit = 'status_only' (the default) those two are the only columns that may move. A patch that would alter the submitted data, its form or its timestamp is refused with 403, and the message names the columns it refused. A patch that merely echoes the stored value back is not a change and passes, so a client that PUTs the whole row still works.
     * 
     * `updated_at` moves with the triage, which makes it evidence about the handling and never about the submitted values. And if the point is to get a lead out of the inbox rather than out of the database, this is the route for it: set `status` to `archived` here instead of reaching for the delete, which is permanent and has no undo.
     *
     * @param {string} id - The submission, by id.
     * @param {object} data - What the visitor typed — the substance of the submission, and the reason this row is the payload of `form.submitted`.

It is an object keyed by the `name` of the definition node that collected each value, so the keys of a submission are the named nodes of its form's `definition` and nothing else. There is no fixed set of keys across forms: a contact form yields `{name, email, message}`, a price request whatever its operator built.

The VALUE type follows the input type, which is why this object is not typed further: a `text`, `email` or `textarea` yields a string, a `number` a number, a single `checkbox` a boolean, a `select`/`radio` the chosen option value, a multi-select or a checkbox set an array of them, and a `group` or `list` input nests an object or an array under its own name. Nothing coerces them — a value arrives as the storefront sent it and is stored as jsonb.

Two values are NOT here: the honeypot field, if the tenant configured one, is stripped before the row is written (it is a trap, not an answer the visitor gave), and the resolved notification recipient lives in `metadata`, not in what somebody typed.
     * @param {string} formId - The form this submission was made against. It is resolved at insert, so an id no form in this tenant holds is a 404 and nothing is stored — a submission with no form is a lead nobody can read. Required on a create: it is the only thing that says which form was filled in.
     * @param {string} formSlug - The form's slug as it stood when this submission arrived, copied onto the row: the inbox filters by form without a join, and a submission still says which form collected it after that form has been renamed. It does not outlive a DELETED form — the foreign key cascades and takes the submission with it. A create always copies the form's own slug; a body cannot name another. Changeable only where submission_edit allows a rewrite.
     * @param {object} metadata - Free-form metadata, yours to key as an integration needs. The resolved notification recipient is merged OVER it at insert, so `notify_email` and `notify_source` sent here are overwritten — see the `FormSubmissionMetadata` schema.
     * @param {string} source - Where the submission came from. The storefront sends the `window.location.pathname` of the page that carried the form, so this is normally a path rather than an absolute URL; any other surface (an app, an import) puts its own name here. Null when the caller sent none. At most 2048 characters; a longer one is refused with 400 `source_too_long`.
     * @param {FormSubmissionStatus} status - Inbox triage. `new` until somebody opens it, then `read`, and `archived` once it is dealt with. `spam` is set by code in exactly one place — the honeypot, and only while the tenant's spam_handling is 'flag'; under 'reject' the submission is never stored at all. Default 'new'. Moves freely between the four in any direction, including back to 'new' — an inbox re-opens what it filed. Not settable on a create: a submission arrives 'new', or 'spam' when the honeypot caught it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSubmission>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSubmissionsUpdate(id: string, data?: object, formId?: string, formSlug?: string, metadata?: object, source?: string, status?: FormSubmissionStatus, idempotencyKey?: string): Promise<Models.FormSubmission>;
    formsSubmissionsUpdate(
        paramsOrFirst: { id: string, data?: object, formId?: string, formSlug?: string, metadata?: object, source?: string, status?: FormSubmissionStatus, idempotencyKey?: string } | string,
        ...rest: [(object)?, (string)?, (string)?, (object)?, (string)?, (FormSubmissionStatus)?, (string)?]    
    ): Promise<Models.FormSubmission> {
        let params: { id: string, data?: object, formId?: string, formSlug?: string, metadata?: object, source?: string, status?: FormSubmissionStatus, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, data?: object, formId?: string, formSlug?: string, metadata?: object, source?: string, status?: FormSubmissionStatus, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                data: rest[0] as object,
                formId: rest[1] as string,
                formSlug: rest[2] as string,
                metadata: rest[3] as object,
                source: rest[4] as string,
                status: rest[5] as FormSubmissionStatus,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const id = params.id;
        const data = params.data;
        const formId = params.formId;
        const formSlug = params.formSlug;
        const metadata = params.metadata;
        const source = params.source;
        const status = params.status;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/submissions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            apiPayload['data'] = data;
        }
        if (typeof formId !== 'undefined') {
            apiPayload['form_id'] = formId;
        }
        if (typeof formSlug !== 'undefined') {
            apiPayload['form_slug'] = formSlug;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof source !== 'undefined') {
            apiPayload['source'] = source;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * For the Cockpit's marketing start page „Was steht an?“: real submissions of the last 30 days (neither test submissions nor spam) as a KPI against the 30 days before, with how many are unread; submissions nobody has looked at and drafts worked on in the last 30 days that are not published as things that need attention. A form has no date to plan, so `upcoming` is always empty.
     * 
     * Every figure is one count. Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect.
     *
     * @param {Lang} params.lang - Language of the texts; Accept-Language otherwise.
     * @param {string} params.from - Start of the start page's window; not used.
     * @param {string} params.to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSummary>}
     */
    formsSummary(params?: { lang?: Lang, from?: string, to?: string }): Promise<Models.FormSummary>;
    /**
     * For the Cockpit's marketing start page „Was steht an?“: real submissions of the last 30 days (neither test submissions nor spam) as a KPI against the 30 days before, with how many are unread; submissions nobody has looked at and drafts worked on in the last 30 days that are not published as things that need attention. A form has no date to plan, so `upcoming` is always empty.
     * 
     * Every figure is one count. Plain strings in the language of `lang` or Accept-Language (de unless en). The `from`/`to` window the start page sends is accepted and has no effect.
     *
     * @param {Lang} lang - Language of the texts; Accept-Language otherwise.
     * @param {string} from - Start of the start page's window; not used.
     * @param {string} to - End of the start page's window; not used.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormSummary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsSummary(lang?: Lang, from?: string, to?: string): Promise<Models.FormSummary>;
    formsSummary(
        paramsOrFirst?: { lang?: Lang, from?: string, to?: string } | Lang,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.FormSummary> {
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


        const apiPath = '/v1/forms/summary';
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

    /**
     * The enums this app publishes, so a client can discover them instead of holding a copy. Names: form-statuses, submission-statuses.
     * 
     * An entry carries the three things a menu needs — the `name` a URL is built from, the human `title`, and a `description` of what the set decides — and deliberately NOT the values. Enough to build a menu, not enough to fill a select: `GET /forms/vocabularies/{name}` is the call for that, and a client holding the qualified pair 'forms.<name>' builds that URL from the pair alone, which is what makes reading this index worth more than hard-coding two names.
     * 
     * Both `title` and `description` come back either as a plain string or as a locale map keyed by language tag; read the tag you want and fall back to `en`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormsVocabularyIndex>}
     */
    formsVocabulariesList(): Promise<Models.FormsVocabularyIndex> {

        const apiPath = '/v1/forms/vocabularies';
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
     * One vocabulary WITH its values: every value the column permits, each carrying the `key` the database stores, the `title` and `description` a human reads, a semantic badge `tone`, and a `final` flag for the values that end the lifecycle. This is the call that fills a select or renders a status badge. Names: form-statuses, submission-statuses.
     * 
     * The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key and falling back to `default_tone` for its badge. That is the whole reason to come here rather than hard-code three statuses in a UI.
     * 
     * Values come back in constraint order, which is lifecycle order, and therefore the order a select should offer them in. `closed` says the set is exhaustive: there is no value outside it this API will accept. `title` and `description` are each either a plain string or a locale map keyed by language tag — read the tag you want and fall back to `en` — and a value nobody has translated is a bare string rather than an error.
     *
     * @param {FormsVocabulariesGetName} params.name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormsVocabulary>}
     */
    formsVocabulariesGet(params: { name: FormsVocabulariesGetName }): Promise<Models.FormsVocabulary>;
    /**
     * One vocabulary WITH its values: every value the column permits, each carrying the `key` the database stores, the `title` and `description` a human reads, a semantic badge `tone`, and a `final` flag for the values that end the lifecycle. This is the call that fills a select or renders a status badge. Names: form-statuses, submission-statuses.
     * 
     * The values are read out of the column's CHECK constraint, so the served set IS the enforced set and the two cannot drift — a value added to the constraint appears here even before anyone labels it, titled from its own key and falling back to `default_tone` for its badge. That is the whole reason to come here rather than hard-code three statuses in a UI.
     * 
     * Values come back in constraint order, which is lifecycle order, and therefore the order a select should offer them in. `closed` says the set is exhaustive: there is no value outside it this API will accept. `title` and `description` are each either a plain string or a locale map keyed by language tag — read the tag you want and fall back to `en` — and a value nobody has translated is a bare string rather than an error.
     *
     * @param {FormsVocabulariesGetName} name - The vocabulary name — the part after the dot in the qualified id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormsVocabulary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsVocabulariesGet(name: FormsVocabulariesGetName): Promise<Models.FormsVocabulary>;
    formsVocabulariesGet(
        paramsOrFirst: { name: FormsVocabulariesGetName } | FormsVocabulariesGetName    
    ): Promise<Models.FormsVocabulary> {
        let params: { name: FormsVocabulariesGetName };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('name' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: FormsVocabulariesGetName };
        } else {
            params = {
                name: paramsOrFirst as FormsVocabulariesGetName            
            };
        }
        
        const name = params.name;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/forms/vocabularies/{name}'.replace('{name}', encodeURIComponent(Client.simpleValue(name)));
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
     * Deleting a form deletes every submission it ever received.
     * 
     * `submissions.form_id` is ON DELETE CASCADE, so the inbox goes with the form, in the database, permanently. The form's preview grants go with it too. Nothing is archived on the way out, no event is emitted for the submissions that vanish, and there is no soft delete in this app to recover them from. A submission is an end user's data, which is why this is the first sentence rather than a footnote.
     * 
     * That is what the tenant setting form_delete_policy (block | archive | cascade, default 'block') stands in front of: REFUSE with 409 and the count, ARCHIVE the form and keep everything, or CASCADE on purpose. A form with no submissions always deletes, under every policy. Under 'archive', a form that is ALREADY archived is deleted for good with its submissions (4.0.0): archiving answered the first delete, and a second one asks for the form and its inbox to go.
     * 
     * That setting is the one in this app with ONE value for the whole tenant. The other six are per-market, because what they decide is market-local; this one is not, so `X-Revenexx-Market` does not change the answer this route gives. A market that could set 'cascade' for itself would be deleting leads that belong to markets which had said 'block'.
     * 
     * Both the 409 body and the 200 body carry `submissions`, the number of rows at stake. It counts the form's WHOLE inbox — every market, not the share belonging to the one a request names — because that is what the cascade takes. It is the only figure a merchant has to judge this by, so read it before allowing the cascade, and `GET /v1/forms/submissions?form_id=…` is how to see what they are first.
     * 
     * The policy is a guard on THIS route, not a database constraint: the cascade is what the database does on its own, and a client that removes the row by some other path gets it with nothing in front of it.
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormDeleteResult>}
     */
    formsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.FormDeleteResult>;
    /**
     * Deleting a form deletes every submission it ever received.
     * 
     * `submissions.form_id` is ON DELETE CASCADE, so the inbox goes with the form, in the database, permanently. The form's preview grants go with it too. Nothing is archived on the way out, no event is emitted for the submissions that vanish, and there is no soft delete in this app to recover them from. A submission is an end user's data, which is why this is the first sentence rather than a footnote.
     * 
     * That is what the tenant setting form_delete_policy (block | archive | cascade, default 'block') stands in front of: REFUSE with 409 and the count, ARCHIVE the form and keep everything, or CASCADE on purpose. A form with no submissions always deletes, under every policy. Under 'archive', a form that is ALREADY archived is deleted for good with its submissions (4.0.0): archiving answered the first delete, and a second one asks for the form and its inbox to go.
     * 
     * That setting is the one in this app with ONE value for the whole tenant. The other six are per-market, because what they decide is market-local; this one is not, so `X-Revenexx-Market` does not change the answer this route gives. A market that could set 'cascade' for itself would be deleting leads that belong to markets which had said 'block'.
     * 
     * Both the 409 body and the 200 body carry `submissions`, the number of rows at stake. It counts the form's WHOLE inbox — every market, not the share belonging to the one a request names — because that is what the cascade takes. It is the only figure a merchant has to judge this by, so read it before allowing the cascade, and `GET /v1/forms/submissions?form_id=…` is how to see what they are first.
     * 
     * The policy is a guard on THIS route, not a database constraint: the cascade is what the database does on its own, and a client that removes the row by some other path gets it with nothing in front of it.
     *
     * @param {string} id - The form, by id.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsDelete(id: string, idempotencyKey?: string): Promise<Models.FormDeleteResult>;
    formsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.FormDeleteResult> {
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

        const apiPath = '/v1/forms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The whole form: `definition` — the flat FormKit node array the storefront renders verbatim — plus `settings`, `status` and `slug`.
     * 
     * This is the route for an id you are already holding: a submission's `form_id`, a row the Cockpit list handed you. A storefront resolving a PAGE does not come here, because it has a slug and not an id — `GET /v1/forms?slug=contact&status=live&limit=1` is the call that answers that, and the `status` filter is what keeps a half-built form off a live page. There is no filtering on this route at all: a `draft` form comes back exactly like a published one, so a caller that must not render a draft has to check `status` itself.
     * 
     * Nothing is folded in on the way out. The `definition` is returned in the language it was authored in — the per-form `i18n` overlay is applied by the storefront BFF, not by this API — and the submissions the form has collected are neither included nor counted here. The inbox for one form is `GET /v1/forms/submissions?form_id=…`, and it is worth asking for before a delete: see `DELETE /v1/forms/{id}`.
     *
     * @param {string} params.id - The form, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Form>}
     */
    formsGet(params: { id: string }): Promise<Models.Form>;
    /**
     * The whole form: `definition` — the flat FormKit node array the storefront renders verbatim — plus `settings`, `status` and `slug`.
     * 
     * This is the route for an id you are already holding: a submission's `form_id`, a row the Cockpit list handed you. A storefront resolving a PAGE does not come here, because it has a slug and not an id — `GET /v1/forms?slug=contact&status=live&limit=1` is the call that answers that, and the `status` filter is what keeps a half-built form off a live page. There is no filtering on this route at all: a `draft` form comes back exactly like a published one, so a caller that must not render a draft has to check `status` itself.
     * 
     * Nothing is folded in on the way out. The `definition` is returned in the language it was authored in — the per-form `i18n` overlay is applied by the storefront BFF, not by this API — and the submissions the form has collected are neither included nor counted here. The inbox for one form is `GET /v1/forms/submissions?form_id=…`, and it is worth asking for before a delete: see `DELETE /v1/forms/{id}`.
     *
     * @param {string} id - The form, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Form>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsGet(id: string): Promise<Models.Form>;
    formsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Form> {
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

        const apiPath = '/v1/forms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A partial update over everything a create may set — `definition`, `settings`, `status`, `name`, `slug`, `metadata` — where an omitted field keeps the value it has. It is the write behind the Form Builder's save, and equally behind the one-field change that publishes a form by moving `status` from `draft` to `live`. `updated_at` is stamped on every call, so it is the column an editor sorts by.
     * 
     * An editor may send the whole record back. `id`, `created_at` and `updated_at` in the body are ignored rather than refused, so a save that echoes the stored form works; a body that carries nothing else is an empty change. An `id` other than the path's, or a `tenant_id` other than the request's, is not an echo: it is refused with 400 and the code `store_owned_field`, naming the field.
     * 
     * The same field ceiling applies as on the create, or a form would simply grow past it later: the tenant's `max_form_fields` is counted over the nodes of the NEW `definition` that carry a non-empty `name`, and a definition above it is refused with 422 rather than stored truncated.
     * 
     * Moving `slug` is the edit to think about twice. It is unique per tenant, so a rename onto a slug another form holds is a 409 — but it is the rename that SUCCEEDS that changes behaviour, because the slug is how a storefront page resolves this form: change it and the page naming the old one resolves nothing. The submissions already collected are unaffected either way; each keeps the slug it arrived under in its own `form_slug`, which is exactly what that copy is for.
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.campaignRef - The campaign this form belongs to — the id of a campaign in the campaigns app, written by that app when it claims the form (`PUT /v1/forms/{id} { campaign_ref }`, null releases it). Copied onto every submission as `campaign_ref`, and used as the contact's `lead_source_ref`. Null for a form no campaign claimed. Not a uuid → 400.
     * @param {object[]} params.definition - The form itself: a FormKit schema, held as a flat ARRAY of nodes (it defaults to `[]`, never to an object) and rendered verbatim by the storefront.

Read it as the field list. Every node carrying a non-empty `name` collects one value and writes it into a submission's `data` under exactly that name — the example below produces `{"company": …, "email": …, "message": …}` — while `$el` content nodes and `$rxStep` step markers collect nothing. Order is render order, and a `$rxStep` marker starts a new wizard step.

See the `FormKitNode` schema for what a node may carry.

On the way IN a node is any object: this is unconstrained jsonb, FormKit owns the grammar, and the one rule this app applies is the tenant's `max_form_fields` ceiling counted over the nodes with a non-empty `name`. Anything that is not an array at all is a 400.
     * @param {string} params.leadStage - The contact stage a sender is filed at in the customers app: a person not known yet is created at this stage, a subscriber (or a bare contact nobody placed) is moved to it, anybody further along is left where they are. Default 'lead'; a newsletter form says 'subscriber'; null means the form files no contact at all (an RMA form, a job application).
     * @param {object} params.metadata - Free-form metadata on the FORM, which this app neither reads nor writes: yours to key however an integration needs, stored and returned verbatim. (The metadata this app does write is on a SUBMISSION — see `FormSubmissionMetadata`.)
     * @param {string} params.name - What this form is called in the Cockpit's form list. Operator-facing only — the storefront never renders it, so renaming a form breaks no page.
     * @param {{ actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }} params.settings - Submit label, success message, the form's own recipient, and the keys the Cockpit's Form Builder writes (locales, default_locale, event_name, i18n, actions) — see the `FormSettings` schema for what each is read by. Any other key is refused with 400 `unknown_setting` naming it; a value of the wrong type with 400 `invalid_setting`; a `notify_email` that is not an e-mail address with 400 `invalid_recipient`. Nothing is required.
     * @param {string} params.slug - URL-safe identifier, unique per tenant. This is the name a storefront resolves a form by (`GET /v1/forms?slug=contact&status=live&limit=1`), so it is part of the page's contract: changing it changes which form a page renders. Lower-case letters, digits and inner hyphens. Taken already? That is the 409 — one slug answers for one form.
     * @param {FormStatus} params.status - Lifecycle. `draft` while it is being built; `live` once the storefront may render it — the cover BFF resolves live forms only, so a draft is a 404 on the storefront and never a broken page; `archived` for a form that is kept for its submissions but no longer offered. Default 'draft'.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Form>}
     */
    formsUpdate(params: { id: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, name?: string, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string }): Promise<Models.Form>;
    /**
     * A partial update over everything a create may set — `definition`, `settings`, `status`, `name`, `slug`, `metadata` — where an omitted field keeps the value it has. It is the write behind the Form Builder's save, and equally behind the one-field change that publishes a form by moving `status` from `draft` to `live`. `updated_at` is stamped on every call, so it is the column an editor sorts by.
     * 
     * An editor may send the whole record back. `id`, `created_at` and `updated_at` in the body are ignored rather than refused, so a save that echoes the stored form works; a body that carries nothing else is an empty change. An `id` other than the path's, or a `tenant_id` other than the request's, is not an echo: it is refused with 400 and the code `store_owned_field`, naming the field.
     * 
     * The same field ceiling applies as on the create, or a form would simply grow past it later: the tenant's `max_form_fields` is counted over the nodes of the NEW `definition` that carry a non-empty `name`, and a definition above it is refused with 422 rather than stored truncated.
     * 
     * Moving `slug` is the edit to think about twice. It is unique per tenant, so a rename onto a slug another form holds is a 409 — but it is the rename that SUCCEEDS that changes behaviour, because the slug is how a storefront page resolves this form: change it and the page naming the old one resolves nothing. The submissions already collected are unaffected either way; each keeps the slug it arrived under in its own `form_slug`, which is exactly what that copy is for.
     *
     * @param {string} id - The form, by id.
     * @param {string} campaignRef - The campaign this form belongs to — the id of a campaign in the campaigns app, written by that app when it claims the form (`PUT /v1/forms/{id} { campaign_ref }`, null releases it). Copied onto every submission as `campaign_ref`, and used as the contact's `lead_source_ref`. Null for a form no campaign claimed. Not a uuid → 400.
     * @param {object[]} definition - The form itself: a FormKit schema, held as a flat ARRAY of nodes (it defaults to `[]`, never to an object) and rendered verbatim by the storefront.

Read it as the field list. Every node carrying a non-empty `name` collects one value and writes it into a submission's `data` under exactly that name — the example below produces `{"company": …, "email": …, "message": …}` — while `$el` content nodes and `$rxStep` step markers collect nothing. Order is render order, and a `$rxStep` marker starts a new wizard step.

See the `FormKitNode` schema for what a node may carry.

On the way IN a node is any object: this is unconstrained jsonb, FormKit owns the grammar, and the one rule this app applies is the tenant's `max_form_fields` ceiling counted over the nodes with a non-empty `name`. Anything that is not an array at all is a 400.
     * @param {string} leadStage - The contact stage a sender is filed at in the customers app: a person not known yet is created at this stage, a subscriber (or a bare contact nobody placed) is moved to it, anybody further along is left where they are. Default 'lead'; a newsletter form says 'subscriber'; null means the form files no contact at all (an RMA form, a job application).
     * @param {object} metadata - Free-form metadata on the FORM, which this app neither reads nor writes: yours to key however an integration needs, stored and returned verbatim. (The metadata this app does write is on a SUBMISSION — see `FormSubmissionMetadata`.)
     * @param {string} name - What this form is called in the Cockpit's form list. Operator-facing only — the storefront never renders it, so renaming a form breaks no page.
     * @param {{ actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }} settings - Submit label, success message, the form's own recipient, and the keys the Cockpit's Form Builder writes (locales, default_locale, event_name, i18n, actions) — see the `FormSettings` schema for what each is read by. Any other key is refused with 400 `unknown_setting` naming it; a value of the wrong type with 400 `invalid_setting`; a `notify_email` that is not an e-mail address with 400 `invalid_recipient`. Nothing is required.
     * @param {string} slug - URL-safe identifier, unique per tenant. This is the name a storefront resolves a form by (`GET /v1/forms?slug=contact&status=live&limit=1`), so it is part of the page's contract: changing it changes which form a page renders. Lower-case letters, digits and inner hyphens. Taken already? That is the 409 — one slug answers for one form.
     * @param {FormStatus} status - Lifecycle. `draft` while it is being built; `live` once the storefront may render it — the cover BFF resolves live forms only, so a draft is a 404 on the storefront and never a broken page; `archived` for a form that is kept for its submissions but no longer offered. Default 'draft'.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Form>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsUpdate(id: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, name?: string, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string): Promise<Models.Form>;
    formsUpdate(
        paramsOrFirst: { id: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, name?: string, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string } | string,
        ...rest: [(string)?, (object[])?, (string)?, (object)?, (string)?, ({ actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null })?, (string)?, (FormStatus)?, (string)?]    
    ): Promise<Models.Form> {
        let params: { id: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, name?: string, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, campaignRef?: string, definition?: object[], leadStage?: string, metadata?: object, name?: string, settings?: { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null }, slug?: string, status?: FormStatus, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                campaignRef: rest[0] as string,
                definition: rest[1] as object[],
                leadStage: rest[2] as string,
                metadata: rest[3] as object,
                name: rest[4] as string,
                settings: rest[5] as { actions?: object[] | null; default_locale?: string | null; event_name?: string | null; i18n?: object | null; locales?: string[] | null; notify_email?: string | null; submit_label?: string | null; success_message?: string | null },
                slug: rest[6] as string,
                status: rest[7] as FormStatus,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const campaignRef = params.campaignRef;
        const definition = params.definition;
        const leadStage = params.leadStage;
        const metadata = params.metadata;
        const name = params.name;
        const settings = params.settings;
        const slug = params.slug;
        const status = params.status;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof campaignRef !== 'undefined') {
            apiPayload['campaign_ref'] = campaignRef;
        }
        if (typeof definition !== 'undefined') {
            apiPayload['definition'] = definition;
        }
        if (typeof leadStage !== 'undefined') {
            apiPayload['lead_stage'] = leadStage;
        }
        if (typeof metadata !== 'undefined') {
            apiPayload['metadata'] = metadata;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof settings !== 'undefined') {
            apiPayload['settings'] = Client.toWireKeys(settings, {"defaultLocale":{"wire":"default_locale","children":null},"eventName":{"wire":"event_name","children":null},"notifyEmail":{"wire":"notify_email","children":null},"submitLabel":{"wire":"submit_label","children":null},"successMessage":{"wire":"success_message","children":null}});
        }
        if (typeof slug !== 'undefined') {
            apiPayload['slug'] = slug;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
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
     * What a submission to this form sets off, in plain words and in order — worded from the stored form alone, in the caller's language (`Accept-Language`: English when asked for, German otherwise).
     * 
     * `steps` is a checklist: the thank-you text, the recipient the submission is reported to (the form's own, else the tenant's fallback), the contact the sender is filed as, one step per consent field (a double opt-in into the mailing list for its subscription type) and the campaign. What the form does is `state: ok`; a gap the merchant can close — a draft, no thank-you text, no recipient, no consent field, a contact stage with no e-mail or phone input — is `state: warning` with an `action` (`route`, `label`) leading to where it is closed.
     * 
     * `elsewhere` names what other areas may do with a submission — an audience with a rule on this form, an automation starting on `form.submitted` — as hints: they are decided there and not known here. `advanced` holds the technical facts the screens used to lead with: the event, a custom event name, where the recipient comes from and the storefront hand-offs (webhook, entity).
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormAfterSubmit>}
     */
    formsAfterSubmit(params: { id: string, acceptLanguage?: string }): Promise<Models.FormAfterSubmit>;
    /**
     * What a submission to this form sets off, in plain words and in order — worded from the stored form alone, in the caller's language (`Accept-Language`: English when asked for, German otherwise).
     * 
     * `steps` is a checklist: the thank-you text, the recipient the submission is reported to (the form's own, else the tenant's fallback), the contact the sender is filed as, one step per consent field (a double opt-in into the mailing list for its subscription type) and the campaign. What the form does is `state: ok`; a gap the merchant can close — a draft, no thank-you text, no recipient, no consent field, a contact stage with no e-mail or phone input — is `state: warning` with an `action` (`route`, `label`) leading to where it is closed.
     * 
     * `elsewhere` names what other areas may do with a submission — an audience with a rule on this form, an automation starting on `form.submitted` — as hints: they are decided there and not known here. `advanced` holds the technical facts the screens used to lead with: the event, a custom event name, where the recipient comes from and the storefront hand-offs (webhook, entity).
     *
     * @param {string} id - The form, by id.
     * @param {string} acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormAfterSubmit>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsAfterSubmit(id: string, acceptLanguage?: string): Promise<Models.FormAfterSubmit>;
    formsAfterSubmit(
        paramsOrFirst: { id: string, acceptLanguage?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.FormAfterSubmit> {
        let params: { id: string, acceptLanguage?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, acceptLanguage?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                acceptLanguage: rest[0] as string            
            };
        }
        
        const id = params.id;
        const acceptLanguage = params.acceptLanguage;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/{id}/after-submit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof acceptLanguage !== 'undefined') {
            apiHeaders["Accept-Language"] = Client.simpleValue(acceptLanguage, false, false);
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * "Ready to go?" for one form, in the caller's language: `ready` and one item per thing a form needs — fields that ask something, an e-mail or phone input beside a consent field, a consent field, a thank-you text, a recipient, and the status.
     * 
     * `state` is `ok`, `warning` (shown, does not block) or `error` (blocks: no field asks anything, or a consent field nobody can be written to). An empty value is never `ok`. A gap carries an `action` (`label`, `route`) leading to where it is closed. The list is advisory: publishing a form refuses none of it.
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormChecklist>}
     */
    formsChecklist(params: { id: string, acceptLanguage?: string }): Promise<Models.FormChecklist>;
    /**
     * "Ready to go?" for one form, in the caller's language: `ready` and one item per thing a form needs — fields that ask something, an e-mail or phone input beside a consent field, a consent field, a thank-you text, a recipient, and the status.
     * 
     * `state` is `ok`, `warning` (shown, does not block) or `error` (blocks: no field asks anything, or a consent field nobody can be written to). An empty value is never `ok`. A gap carries an `action` (`label`, `route`) leading to where it is closed. The list is advisory: publishing a form refuses none of it.
     *
     * @param {string} id - The form, by id.
     * @param {string} acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormChecklist>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsChecklist(id: string, acceptLanguage?: string): Promise<Models.FormChecklist>;
    formsChecklist(
        paramsOrFirst: { id: string, acceptLanguage?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.FormChecklist> {
        let params: { id: string, acceptLanguage?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, acceptLanguage?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                acceptLanguage: rest[0] as string            
            };
        }
        
        const id = params.id;
        const acceptLanguage = params.acceptLanguage;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/{id}/checklist'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof acceptLanguage !== 'undefined') {
            apiHeaders["Accept-Language"] = Client.simpleValue(acceptLanguage, false, false);
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Submissions in the last 30 days against the 30 days before, and how many of the recent ones ticked a consent — test submissions and spam left out and counted as left out. In the caller's language.
     * 
     * `rows` is a bar list (`label`, `value`, `display`, `sub`, `share`, a `footer` row for what was left out). The figures count at most the newest 5,000 submissions of the 60 days. `orders` is null: the orders that followed a submission are not counted yet.
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormFigures>}
     */
    formsFigures(params: { id: string, acceptLanguage?: string }): Promise<Models.FormFigures>;
    /**
     * Submissions in the last 30 days against the 30 days before, and how many of the recent ones ticked a consent — test submissions and spam left out and counted as left out. In the caller's language.
     * 
     * `rows` is a bar list (`label`, `value`, `display`, `sub`, `share`, a `footer` row for what was left out). The figures count at most the newest 5,000 submissions of the 60 days. `orders` is null: the orders that followed a submission are not counted yet.
     *
     * @param {string} id - The form, by id.
     * @param {string} acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormFigures>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsFigures(id: string, acceptLanguage?: string): Promise<Models.FormFigures>;
    formsFigures(
        paramsOrFirst: { id: string, acceptLanguage?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.FormFigures> {
        let params: { id: string, acceptLanguage?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, acceptLanguage?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                acceptLanguage: rest[0] as string            
            };
        }
        
        const id = params.id;
        const acceptLanguage = params.acceptLanguage;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/{id}/figures'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof acceptLanguage !== 'undefined') {
            apiHeaders["Accept-Language"] = Client.simpleValue(acceptLanguage, false, false);
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A short-lived token that lets this form be test-submitted before it is live. A draft form refuses every submission; a submission that carries this token in `preview_token` is accepted and recorded as a test submission (`is_preview: true`), so an operator can try a form end to end, notifications included, before publishing it.
     * 
     * The token is bound to this one form and expires after `ttl_hours` (default 72, at most 168). It is the only trusted sign of a preview this API has: identity headers do not reach the app and anything else in a body is the caller's own word. Hand it only to the preview, never to a public page. An archived form takes no submissions, preview or not, so it gets no grant.
     * 
     * A grant ends with its expiry, with its form — deleting the form deletes its grants — or when it is revoked: `GET /v1/forms/{id}/preview-grants` lists a form's grants and `DELETE /v1/forms/{id}/preview-grants/{grant_id}` revokes one.
     *
     * @param {string} params.id - The form, by id.
     * @param {number} params.ttlHours - How long the token is valid, in hours. Default 72.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormPreviewGrant>}
     */
    formsPreviewGrant(params: { id: string, ttlHours?: number, idempotencyKey?: string }): Promise<Models.FormPreviewGrant>;
    /**
     * A short-lived token that lets this form be test-submitted before it is live. A draft form refuses every submission; a submission that carries this token in `preview_token` is accepted and recorded as a test submission (`is_preview: true`), so an operator can try a form end to end, notifications included, before publishing it.
     * 
     * The token is bound to this one form and expires after `ttl_hours` (default 72, at most 168). It is the only trusted sign of a preview this API has: identity headers do not reach the app and anything else in a body is the caller's own word. Hand it only to the preview, never to a public page. An archived form takes no submissions, preview or not, so it gets no grant.
     * 
     * A grant ends with its expiry, with its form — deleting the form deletes its grants — or when it is revoked: `GET /v1/forms/{id}/preview-grants` lists a form's grants and `DELETE /v1/forms/{id}/preview-grants/{grant_id}` revokes one.
     *
     * @param {string} id - The form, by id.
     * @param {number} ttlHours - How long the token is valid, in hours. Default 72.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormPreviewGrant>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsPreviewGrant(id: string, ttlHours?: number, idempotencyKey?: string): Promise<Models.FormPreviewGrant>;
    formsPreviewGrant(
        paramsOrFirst: { id: string, ttlHours?: number, idempotencyKey?: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<Models.FormPreviewGrant> {
        let params: { id: string, ttlHours?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, ttlHours?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                ttlHours: rest[0] as number,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const ttlHours = params.ttlHours;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/{id}/preview-grant'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof ttlHours !== 'undefined') {
            apiPayload['ttl_hours'] = ttlHours;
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
     * Every preview grant issued for this form, newest first, live or expired — so an operator can see who handed out a test link and until when, and revoke one that should not run its course.
     * 
     * A listed grant never carries its token. The token is what lets a draft be test-submitted, and it is shown once, in the answer that issues it; a list is read far more widely than a grant is issued. `expired` says whether the grant still opens the form.
     *
     * @param {string} params.id - The form, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormPreviewGrantList>}
     */
    formsPreviewGrantsList(params: { id: string }): Promise<Models.FormPreviewGrantList>;
    /**
     * Every preview grant issued for this form, newest first, live or expired — so an operator can see who handed out a test link and until when, and revoke one that should not run its course.
     * 
     * A listed grant never carries its token. The token is what lets a draft be test-submitted, and it is shown once, in the answer that issues it; a list is read far more widely than a grant is issued. `expired` says whether the grant still opens the form.
     *
     * @param {string} id - The form, by id.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormPreviewGrantList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsPreviewGrantsList(id: string): Promise<Models.FormPreviewGrantList>;
    formsPreviewGrantsList(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.FormPreviewGrantList> {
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

        const apiPath = '/v1/forms/{id}/preview-grants'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Ends one preview grant before it expires. From this answer on, a submission carrying its token is refused with 422 `preview_grant_invalid`, as a token nobody issued is.
     * 
     * Test submissions already recorded under the grant stay: they are cleared by the retention sweep on the test-submission period, or one by one. Revoking is permanent; issue a new grant for a new test.
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.grantId - The id of the grant, from the list or from the answer that issued it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormPreviewGrantRevoked>}
     */
    formsPreviewGrantsRevoke(params: { id: string, grantId: string, idempotencyKey?: string }): Promise<Models.FormPreviewGrantRevoked>;
    /**
     * Ends one preview grant before it expires. From this answer on, a submission carrying its token is refused with 422 `preview_grant_invalid`, as a token nobody issued is.
     * 
     * Test submissions already recorded under the grant stay: they are cleared by the retention sweep on the test-submission period, or one by one. Revoking is permanent; issue a new grant for a new test.
     *
     * @param {string} id - The form, by id.
     * @param {string} grantId - The id of the grant, from the list or from the answer that issued it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormPreviewGrantRevoked>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsPreviewGrantsRevoke(id: string, grantId: string, idempotencyKey?: string): Promise<Models.FormPreviewGrantRevoked>;
    formsPreviewGrantsRevoke(
        paramsOrFirst: { id: string, grantId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.FormPreviewGrantRevoked> {
        let params: { id: string, grantId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, grantId: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                grantId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const grantId = params.grantId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof grantId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "grantId"');
        }

        const apiPath = '/v1/forms/{id}/preview-grants/{grant_id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id))).replace('{grant_id}', encodeURIComponent(Client.simpleValue(grantId)));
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
     * How this form is put on a storefront page, and the slug and preview facts that belong with sharing rather than beside Save. In the caller's language.
     * 
     * A form is embedded through the Experience Studio's Form block, which names it by `slug`; only a `live` form is `embeddable`. `link` is null: the storefront offers no page of its own per form, so there is no address to hand out. `preview_grants_active` counts the preview links that still open the form — never their tokens, which are shown once when issued (`POST /v1/forms/{id}/preview-grant`).
     *
     * @param {string} params.id - The form, by id.
     * @param {string} params.acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormShare>}
     */
    formsShare(params: { id: string, acceptLanguage?: string }): Promise<Models.FormShare>;
    /**
     * How this form is put on a storefront page, and the slug and preview facts that belong with sharing rather than beside Save. In the caller's language.
     * 
     * A form is embedded through the Experience Studio's Form block, which names it by `slug`; only a `live` form is `embeddable`. `link` is null: the storefront offers no page of its own per form, so there is no address to hand out. `preview_grants_active` counts the preview links that still open the form — never their tokens, which are shown once when issued (`POST /v1/forms/{id}/preview-grant`).
     *
     * @param {string} id - The form, by id.
     * @param {string} acceptLanguage - English when it starts with `en`, German otherwise.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FormShare>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    formsShare(id: string, acceptLanguage?: string): Promise<Models.FormShare>;
    formsShare(
        paramsOrFirst: { id: string, acceptLanguage?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.FormShare> {
        let params: { id: string, acceptLanguage?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, acceptLanguage?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                acceptLanguage: rest[0] as string            
            };
        }
        
        const id = params.id;
        const acceptLanguage = params.acceptLanguage;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/forms/{id}/share'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof acceptLanguage !== 'undefined') {
            apiHeaders["Accept-Language"] = Client.simpleValue(acceptLanguage, false, false);
        }

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
