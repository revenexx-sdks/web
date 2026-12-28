import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { CustomersContactsListStatus } from '../enums/customers-contacts-list-status';
import { CustomersContactsListShopAccess } from '../enums/customers-contacts-list-shop-access';
import { OrderApprovalMode } from '../enums/order-approval-mode';
import { RegistrationStatus } from '../enums/registration-status';
import { LeadSource } from '../enums/lead-source';
import { Trashed } from '../enums/trashed';
import { ContactCreateRequestRegistrationStatus } from '../enums/contact-create-request-registration-status';
import { ContactStatus } from '../enums/contact-status';
import { ContactActivityKind } from '../enums/contact-activity-kind';
import { ContactRevokeAccessRequestReason } from '../enums/contact-revoke-access-request-reason';

export class CustomersContacts {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * A contact event is one entry on a customer's timeline: an activity somebody logged (a call, a visit, a meeting, a note) or a registration decision this app recorded itself. Every entry is keyed by a CONTACT and stamped with the organization derived from that contact, so a company's history is one indexed read rather than a join. What was filed is never edited and nothing is deleted, which is what makes it usable as evidence; only the follow-up half — due date, assignee, done — changes, through PUT /customers/contact_events/{id}. The activity feed, filtered by whichever column the question needs: `contact_id` for one person, `organization_id` for a whole company, `kind` for one type of activity. `kind: "system"` is this app's own registration decision trail (`registration.submitted` / `.approved` / `.rejected`), and no caller may file one of those. Paged with `limit`/`offset`/`order`; newest first is `order=occurred_at.desc`. A SALES USER is answered only the entries of the organizations in their data scope for `revenexx.customers.activities.read`, and the entries of a person whose `owner_id` is their own code: any other entry is absent from a list and its total, and a 404 at its address. A list reaches an owned person's entries outside that scope only by `contact_id=<that person>`; an unfiltered list is narrowed by company.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the timeline entry.
     * @param {string} params.contactId - Filter to one person's timeline.
     * @param {string} params.organizationId - Filter to one company timeline — the whole history, without fanning out over its people.
     * @param {string} params.kind - Filter by entry kind. One of the tenant's own activity types (GET /customers/contact-event-kinds); 'system' is the registration decision trail and is the one a caller may not file.
     * @param {string} params.name - Filter by event name — registration.submitted | registration.approved | registration.rejected | activity.<kind>. This one IS this app's own vocabulary, not the tenant's.
     * @param {string} params.subject - Filter to rows whose `subject` is exactly this value. One line a person can scan in a timeline. Required for an activity; a decision row carries the app's own wording.
     * @param {string} params.actor - Filter to rows whose `actor` is exactly this value. Who logged the entry — free text as the client supplied it (operator id or email). Null for a row the app wrote itself.
     * @param {string} params.occurredAt - Exact timestamp equality on when it happened — there is no range filter on this API. Use `order=occurred_at.desc` with limit/offset to walk a timeline.
     * @param {string} params.dueAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When a follow-up is due. Null for an entry that is not a follow-up.
     * @param {string} params.assignee - Filter to rows whose `assignee` is exactly this value. Who does the follow-up, as the caller named them. Null when nobody was named.
     * @param {string} params.doneAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the follow-up was done — set by POST /customers/contact_events/{id}/done or PUT /customers/contact_events/{id}. Null while it is open.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the row was written. Together with `occurred_at` this is what tells a late entry from a live one.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { actor?: string; assignee?: string; contact_id?: string; created_at?: string; done_at?: string; due_at?: string; id?: string; kind?: string; name?: string; occurred_at?: string; organization_id?: string; subject?: string }; items?: Models.ContactEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersContactEventsList(params?: { id?: string, contactId?: string, organizationId?: string, kind?: string, name?: string, subject?: string, actor?: string, occurredAt?: string, dueAt?: string, assignee?: string, doneAt?: string, createdAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { actor?: string; assignee?: string; contact_id?: string; created_at?: string; done_at?: string; due_at?: string; id?: string; kind?: string; name?: string; occurred_at?: string; organization_id?: string; subject?: string }; items?: Models.ContactEvent[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'contactId', 'organizationId', 'kind', 'name', 'subject', 'actor', 'occurredAt', 'dueAt', 'assignee', 'doneAt', 'createdAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const contactId = params?.contactId;
        const organizationId = params?.organizationId;
        const kind = params?.kind;
        const name = params?.name;
        const subject = params?.subject;
        const actor = params?.actor;
        const occurredAt = params?.occurredAt;
        const dueAt = params?.dueAt;
        const assignee = params?.assignee;
        const doneAt = params?.doneAt;
        const createdAt = params?.createdAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/customers/contact_events';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "subject", subject);
        Client.appendQuery(uri, "actor", actor);
        Client.appendQuery(uri, "occurred_at", occurredAt);
        Client.appendQuery(uri, "due_at", dueAt);
        Client.appendQuery(uri, "assignee", assignee);
        Client.appendQuery(uri, "done_at", doneAt);
        Client.appendQuery(uri, "created_at", createdAt);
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
     * A contact event is one entry on a customer's timeline: an activity somebody logged (a call, a visit, a meeting, a note) or a registration decision this app recorded itself. Every entry is keyed by a CONTACT and stamped with the organization derived from that contact, so a company's history is one indexed read rather than a join. What was filed is never edited and nothing is deleted, which is what makes it usable as evidence; only the follow-up half — due date, assignee, done — changes, through PUT /customers/contact_events/{id}. One timeline entry by id. What was filed is what was recorded at the time; the due date, the assignee and the done date are as they stand now. A SALES USER is answered only the entries of the organizations in their data scope for `revenexx.customers.activities.read`, and the entries of a person whose `owner_id` is their own code: any other entry is absent from a list and its total, and a 404 at its address. A list reaches an owned person's entries outside that scope only by `contact_id=<that person>`; an unfiltered list is narrowed by company.
     *
     * @param {string} params.id - The contact event to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     */
    customersContactEventsGet(params: { id: string }): Promise<Models.ContactEvent> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact_events/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A contact is a PERSON, and the unit that logs in: one platform user, one email address, one role held inside its organization. A contact without an organization is a standalone buyer rather than an error, and two people at the same company are two contacts sharing an `organization_id`. The people list, and the read behind an approval queue: `registration_status=pending` is every application waiting for a decision. Every column is a filter — `external_user_id` in particular is how a storefront turns a platform auth id back into a customer — and the page is `limit`/`offset`/`order`. A SALES USER is answered only the contacts of the organizations in their data scope for `revenexx.customers.contacts.read`, and the contacts whose `owner_id` is their own code, with or without a company: any other contact is absent from a list and its total, and a 404 at its address. A list reaches the owned contacts outside that scope only by `owner_id=<own code>`; an unfiltered list is narrowed by company.
     *
     * @param {string} params.id - Filter to exactly one person.
     * @param {string} params.organizationId - Filter to one company's people. The company address book.
     * @param {string} params.email - Filter by exact email — the one lookup that is guaranteed to return at most one person, because the address is unique per tenant.
     * @param {string} params.username - Filter to rows whose `username` is exactly this value. What this person types instead of an address, unique within the tenant where it is set. Free text the shop assigns or the buyer chooses — a customer number with a name behind it, a works login, whatever the trade already says. It exists because an address is not something every B2B buyer has, and because a customer number alone names a company rather than a person.
     * @param {string} params.firstName - Filter to rows whose `first_name` is exactly this value. Given name. Optional: an ERP import often has only a mailbox.
     * @param {string} params.lastName - Filter to rows whose `last_name` is exactly this value. Family name. Optional for the same reason.
     * @param {string} params.phone - Filter to rows whose `phone` is exactly this value. Direct number of this person, as somebody typed it — free text, no format is enforced or normalized. E.164 is what an integration should send.
     * @param {string} params.jobTitle - Filter to rows whose `job_title` is exactly this value. What this person does at the company — free text on purpose, because it is a title and not a grant. The permission ladder is `role`; overloading a job title with authority silently un-grants everyone the day the ledger is enforced.
     * @param {string} params.salutation - Filter to rows whose `salutation` is exactly this value. How this person is addressed — free text as the storefront's form offered it (Herr, Frau, Dr., Mx.), not a code. Mail templates print it as given.
     * @param {string} params.role - Filter by role. One of the tenant's own roles (GET /customers/roles) — a tenant that never edited the ledger has viewer, requester, buyer, approver, admin.
     * @param {CustomersContactsListStatus} params.status - Filter by status.
     * @param {CustomersContactsListShopAccess} params.shopAccess - Filter to rows whose `shop_access` is exactly this value. Whether this person can buy in the shop, in one word: 'can_order', 'invited' (the invitation went out), 'pending' (an application nobody decided), 'blocked' (access revoked) or 'none' (never invited, or rejected). Derived from `status`, `registration_status` and `invited_at`, never written.
     * @param {string} params.invitedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the last shop invitation was sent. Set by POST …/invite and …/reinvite; null while none went out.
     * @param {string} params.accessBlockedReason - Filter to rows whose `access_blocked_reason` is exactly this value. Why this person's shop access was revoked, in the tenant's default language. Set by POST …/revoke-access, cleared by …/restore-access.
     * @param {OrderApprovalMode} params.orderApprovalMode - Filter to rows whose `order_approval_mode` is exactly this value. How far `revenexx.orders.approve` is meant to reach for this person: 'none' (the default), 'limited' (up to `order_approval_limit`) or 'unlimited'. Meaningful only with a role that grants `revenexx.orders.approve`; the grant comes from the role. Recorded for the merchant and for procurement's tiered sign-off; the orders app does not read it — whoever holds revenexx.orders.approve approves or rejects a colleague's order of any amount.
     * @param {number} params.orderApprovalLimit - Filter to rows whose `order_approval_limit` is exactly this value. Amount ceiling for this person, in the market's currency: with the `revenexx.orders.approve` permission it is the most they are meant to sign off. Set exactly when `order_approval_mode` is 'limited', and then above 0; null otherwise. An amount, never a grant — the grant comes from the role. Recorded for the merchant and for procurement's tiered sign-off; the orders app does not read it — whoever holds revenexx.orders.approve approves or rejects a colleague's order of any amount.
     * @param {RegistrationStatus} params.registrationStatus - Filter by registration state. `pending` IS the approval inbox — there is no second entity for it.
     * @param {string} params.registrationDecidedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When a merchant approved or rejected the application. Null while nobody has decided.
     * @param {string} params.registrationDecidedBy - Filter to rows whose `registration_decided_by` is exactly this value. Who decided — free text as the deciding client supplied it (an operator id or an email address), not a resolvable user reference.
     * @param {string} params.registrationReason - Filter to rows whose `registration_reason` is exactly this value. Why the application was declined. Always recorded here; whether the APPLICANT is ever told it is the tenant's `registration_reason_disclosed` setting, because that is a legal decision and not a template one.
     * @param {string} params.locale - Filter to rows whose `locale` is exactly this value. The language this person is written to in — BCP 47, and one of the store's configured locales. Null falls back to the store default.
     * @param {boolean} params.consentMarketing - Filter to rows whose `consent_marketing` is exactly this value. Whether this person may be sent marketing email. A MIRROR of the consent app (revenexx/marketing-consents): true while the person holds at least one confirmed email subscription there, written by this app from that app's events and its hourly sweep. What a contact segment for a campaign selects on. False until they say yes. Where the consent app is not installed, an import or an edit may still set it.
     * @param {string} params.lifecycleStage - Filter to rows whose `lifecycle_stage` is exactly this value. Where this PERSON stands in the marketing and sales funnel — a separate axis from the company's stage and from shop access. One of the tenant's contact lifecycle stages (GET /customers/contact-lifecycle-stages), seeded subscriber, lead, mql, sql, opportunity, customer. Null for a person nobody placed in the funnel. Every change is announced as `contact.lifecycle_changed`.
     * @param {string} params.lifecycleChangedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When `lifecycle_stage` last changed. Written by this app.
     * @param {LeadSource} params.leadSource - Filter to rows whose `lead_source` is exactly this value. How the person first came: form, campaign, import, trade_fair, newsletter, referral or manual. Null when nobody said.
     * @param {string} params.leadSourceRef - Filter to rows whose `lead_source_ref` is exactly this value. What exactly they came through — a campaign id, `form:{form_id}:{submission_id}`, a fair code. Free text the caller supplied; a campaign counts a lead whose ref is its id.
     * @param {string} params.ownerId - Filter to rows whose `owner_id` is exactly this value. The sales rep who owns this person, as the rep CODE of the sales-reps app. Set by POST /customers/contacts/{contact_id}/handover, a create or an edit; a code the sales-reps app does not know is refused (`unknown_owner`), and where that app cannot be asked the code is taken as given.
     * @param {number} params.leadScore - Filter to rows whose `lead_score` is exactly this value. A score marketing writes — a whole number from 0, higher is warmer. Null until something scores the person; this app computes nothing.
     * @param {string} params.consentMarketingSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the consent mirror last changed `consent_marketing`. Null while the mirror never touched the row.
     * @param {boolean} params.isPrimary - Filter to the primary contacts — with `organization_id`, the one person a merchant calls first at that company.
     * @param {string} params.externalUserId - Find the contact behind a platform user id. What a storefront session resolves with when it has an auth id and needs the customer record.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. Id of this person in the system the record came from — an ERP contact number, a CRM id. Nullable, because a contact created in the shop has none and never will, and unique per tenant where it is set, which is what lets a repeated import find the row it wrote last time instead of adding a second one. Distinct from `external_user_id`, which points at the platform account: this one points OUT of the platform.
     * @param {string} params.sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} params.deletedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this person was moved to the trash, or null while it is live. A person in the trash is left out of every list unless `trashed` asks for it, cannot sign in or be signed in for, and is deleted for good by a second DELETE or by the daily purge.
     * @param {string} params.deletedBy - Filter to rows whose `deleted_by` is exactly this value. Who moved it to the trash, as the platform named them — an email, or `system`. Null while it is live.
     * @param {string} params.deletedById - Filter to rows whose `deleted_by_id` is exactly this value. The platform subject of whoever moved it to the trash. Kept beside the name so the person can be pseudonymised later without losing who acted. Null while it is live, and for the system.
     * @param {string} params.trashBatch - Filter to rows whose `trash_batch` is exactly this value. The trash action this record went with. An organization and the contacts it took along share one; a restore brings back exactly the records that carry it.
     * @param {string} params.purgeAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the daily purge deletes it for good unless it is restored first: `deleted_at` plus the tenant's trash retention (30 days unless the tenant says otherwise). Null while it is live, and while the tenant has switched the automatic purge off.
     * @param {string} params.purgeBlockedReason - Filter to rows whose `purge_blocked_reason` is exactly this value. Why the purge could not delete it for good — an open order, a quote, a price list another app still holds. Null when nothing stopped it. Cleared by a restore.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this person record was created in this app.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {Trashed} params.trashed - Whether the trash is part of the answer. `exclude` (the default) leaves records in the trash out, `only` answers the trash itself, `include` both. A call acting for a buyer is always `exclude`.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @param {string} params.deletionRequestedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the person closed their own account (POST /customers/my/account/close). They are deleted for good thirty days later at the latest, whatever the trash retention says. Null when the merchant deleted them, and cleared by a restore. Server-owned.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { access_blocked_reason?: string; consent_marketing?: string; consent_marketing_synced_at?: string; created_at?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; deletion_requested_at?: string; email?: string; external_id?: string; external_user_id?: string; first_name?: string; id?: string; invited_at?: string; is_primary?: string; job_title?: string; last_name?: string; lead_score?: string; lead_source?: string; lead_source_ref?: string; lifecycle_changed_at?: string; lifecycle_stage?: string; locale?: string; order_approval_limit?: string; order_approval_mode?: string; organization_id?: string; owner_id?: string; phone?: string; purge_at?: string; purge_blocked_reason?: string; registration_decided_at?: string; registration_decided_by?: string; registration_reason?: string; registration_status?: string; role?: string; salutation?: string; shop_access?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; username?: string }; items?: Models.Contact[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersContactsList(params?: { id?: string, organizationId?: string, email?: string, username?: string, firstName?: string, lastName?: string, phone?: string, jobTitle?: string, salutation?: string, role?: string, status?: CustomersContactsListStatus, shopAccess?: CustomersContactsListShopAccess, invitedAt?: string, accessBlockedReason?: string, orderApprovalMode?: OrderApprovalMode, orderApprovalLimit?: number, registrationStatus?: RegistrationStatus, registrationDecidedAt?: string, registrationDecidedBy?: string, registrationReason?: string, locale?: string, consentMarketing?: boolean, lifecycleStage?: string, lifecycleChangedAt?: string, leadSource?: LeadSource, leadSourceRef?: string, ownerId?: string, leadScore?: number, consentMarketingSyncedAt?: string, isPrimary?: boolean, externalUserId?: string, externalId?: string, sourceSyncedAt?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeAt?: string, purgeBlockedReason?: string, createdAt?: string, updatedAt?: string, trashed?: Trashed, limit?: number, offset?: number, order?: string, deletionRequestedAt?: string }): Promise<{ filter?: { access_blocked_reason?: string; consent_marketing?: string; consent_marketing_synced_at?: string; created_at?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; deletion_requested_at?: string; email?: string; external_id?: string; external_user_id?: string; first_name?: string; id?: string; invited_at?: string; is_primary?: string; job_title?: string; last_name?: string; lead_score?: string; lead_source?: string; lead_source_ref?: string; lifecycle_changed_at?: string; lifecycle_stage?: string; locale?: string; order_approval_limit?: string; order_approval_mode?: string; organization_id?: string; owner_id?: string; phone?: string; purge_at?: string; purge_blocked_reason?: string; registration_decided_at?: string; registration_decided_by?: string; registration_reason?: string; registration_status?: string; role?: string; salutation?: string; shop_access?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; username?: string }; items?: Models.Contact[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'organizationId', 'email', 'username', 'firstName', 'lastName', 'phone', 'jobTitle', 'salutation', 'role', 'status', 'shopAccess', 'invitedAt', 'accessBlockedReason', 'orderApprovalMode', 'orderApprovalLimit', 'registrationStatus', 'registrationDecidedAt', 'registrationDecidedBy', 'registrationReason', 'locale', 'consentMarketing', 'lifecycleStage', 'lifecycleChangedAt', 'leadSource', 'leadSourceRef', 'ownerId', 'leadScore', 'consentMarketingSyncedAt', 'isPrimary', 'externalUserId', 'externalId', 'sourceSyncedAt', 'deletedAt', 'deletedBy', 'deletedById', 'trashBatch', 'purgeAt', 'purgeBlockedReason', 'createdAt', 'updatedAt', 'trashed', 'limit', 'offset', 'order', 'deletionRequestedAt']);
        const id = params?.id;
        const organizationId = params?.organizationId;
        const email = params?.email;
        const username = params?.username;
        const firstName = params?.firstName;
        const lastName = params?.lastName;
        const phone = params?.phone;
        const jobTitle = params?.jobTitle;
        const salutation = params?.salutation;
        const role = params?.role;
        const status = params?.status;
        const shopAccess = params?.shopAccess;
        const invitedAt = params?.invitedAt;
        const accessBlockedReason = params?.accessBlockedReason;
        const orderApprovalMode = params?.orderApprovalMode;
        const orderApprovalLimit = params?.orderApprovalLimit;
        const registrationStatus = params?.registrationStatus;
        const registrationDecidedAt = params?.registrationDecidedAt;
        const registrationDecidedBy = params?.registrationDecidedBy;
        const registrationReason = params?.registrationReason;
        const locale = params?.locale;
        const consentMarketing = params?.consentMarketing;
        const lifecycleStage = params?.lifecycleStage;
        const lifecycleChangedAt = params?.lifecycleChangedAt;
        const leadSource = params?.leadSource;
        const leadSourceRef = params?.leadSourceRef;
        const ownerId = params?.ownerId;
        const leadScore = params?.leadScore;
        const consentMarketingSyncedAt = params?.consentMarketingSyncedAt;
        const isPrimary = params?.isPrimary;
        const externalUserId = params?.externalUserId;
        const externalId = params?.externalId;
        const sourceSyncedAt = params?.sourceSyncedAt;
        const deletedAt = params?.deletedAt;
        const deletedBy = params?.deletedBy;
        const deletedById = params?.deletedById;
        const trashBatch = params?.trashBatch;
        const purgeAt = params?.purgeAt;
        const purgeBlockedReason = params?.purgeBlockedReason;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const trashed = params?.trashed;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const deletionRequestedAt = params?.deletionRequestedAt;


        const apiPath = '/v1/customers/contacts';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "username", username);
        Client.appendQuery(uri, "first_name", firstName);
        Client.appendQuery(uri, "last_name", lastName);
        Client.appendQuery(uri, "phone", phone);
        Client.appendQuery(uri, "job_title", jobTitle);
        Client.appendQuery(uri, "salutation", salutation);
        Client.appendQuery(uri, "role", role);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "shop_access", shopAccess);
        Client.appendQuery(uri, "invited_at", invitedAt);
        Client.appendQuery(uri, "access_blocked_reason", accessBlockedReason);
        Client.appendQuery(uri, "order_approval_mode", orderApprovalMode);
        Client.appendQuery(uri, "order_approval_limit", orderApprovalLimit);
        Client.appendQuery(uri, "registration_status", registrationStatus);
        Client.appendQuery(uri, "registration_decided_at", registrationDecidedAt);
        Client.appendQuery(uri, "registration_decided_by", registrationDecidedBy);
        Client.appendQuery(uri, "registration_reason", registrationReason);
        Client.appendQuery(uri, "locale", locale);
        Client.appendQuery(uri, "consent_marketing", consentMarketing);
        Client.appendQuery(uri, "lifecycle_stage", lifecycleStage);
        Client.appendQuery(uri, "lifecycle_changed_at", lifecycleChangedAt);
        Client.appendQuery(uri, "lead_source", leadSource);
        Client.appendQuery(uri, "lead_source_ref", leadSourceRef);
        Client.appendQuery(uri, "owner_id", ownerId);
        Client.appendQuery(uri, "lead_score", leadScore);
        Client.appendQuery(uri, "consent_marketing_synced_at", consentMarketingSyncedAt);
        Client.appendQuery(uri, "is_primary", isPrimary);
        Client.appendQuery(uri, "external_user_id", externalUserId);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
        Client.appendQuery(uri, "deleted_at", deletedAt);
        Client.appendQuery(uri, "deleted_by", deletedBy);
        Client.appendQuery(uri, "deleted_by_id", deletedById);
        Client.appendQuery(uri, "trash_batch", trashBatch);
        Client.appendQuery(uri, "purge_at", purgeAt);
        Client.appendQuery(uri, "purge_blocked_reason", purgeBlockedReason);
        Client.appendQuery(uri, "deletion_requested_at", deletionRequestedAt);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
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
     * A contact is a PERSON, and the unit that logs in: one platform user, one email address, one role held inside its organization. A contact without an organization is a standalone buyer rather than an error, and two people at the same company are two contacts sharing an `organization_id`. Creates the person and their platform login together, so a contact that exists can always sign in. `role` names one of this tenant's own roles and decides what they may do; `registration_status` may only be set to `pending` or `approved` here, because a rejection has to carry a reason and that is the reject route's job. Two rows of this tenant may not share `email`, `external_user_id` (while external_user_id IS NOT NULL), `external_id` (while external_id IS NOT NULL) or `username` (while username IS NOT NULL). A SALES USER creates a person at a company in their data scope for `revenexx.customers.contacts.manage` (another company is a 404), or a lead without a company under `revenexx.customers.leads.manage`: such a person starts at the stage `lead` when none is named, may not be a `customer`, and has no login. A person at a stage short of `customer` is owned by the sales user; another `owner_id` is refused. They may send the person's name, email, username, phone, job title, salutation, role, locale, `is_primary` and the pipeline fields; a registration status, an invitation, the access status, the approval limit, the consent flag, the settings, the metadata and the source keys are refused. No invitation is sent.
     *
     * @param {string} params.email - One of the things this person can sign in with, unique within the tenant where it is set. Changing it changes the platform login with it. It is OPTIONAL: B2B buyers without an address of their own are a routine case, and they sign in by username instead. Two people sharing one address is still not possible — a shared purchasing mailbox is one contact, not several.
     * @param {string} params.createdAt - When this person record was created in this app. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {string} params.externalId - Id of this person in the system the record came from — an ERP contact number, a CRM id. Nullable, because a contact created in the shop has none and never will, and unique per tenant where it is set, which is what lets a repeated import find the row it wrote last time instead of adding a second one. Distinct from `external_user_id`, which points at the platform account: this one points OUT of the platform. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {string} params.firstName - Given name. Optional: an ERP import often has only a mailbox.
     * @param {boolean} params.isPrimary - The main contact of its organization — who a merchant calls first. At most one per company is the intent; the tenant's `primary_contact_required` setting decides whether the last one may be demoted or deleted.
     * @param {string} params.jobTitle - What this person does at the company — free text on purpose, because it is a title and not a grant. The permission ladder is `role`; overloading a job title with authority silently un-grants everyone the day the ledger is enforced.
     * @param {string} params.lastName - Family name. Optional for the same reason.
     * @param {string} params.locale - The language this person is written to in — BCP 47, and one of the store's configured locales. Null falls back to the store default.
     * @param {number} params.orderApprovalLimit - Amount ceiling for this person, in the market's currency: with the `revenexx.orders.approve` permission it is the most they are meant to sign off. Set exactly when `order_approval_mode` is 'limited', and then above 0; null otherwise. An amount, never a grant — the grant comes from the role. Recorded for the merchant and for procurement's tiered sign-off; the orders app does not read it — whoever holds revenexx.orders.approve approves or rejects a colleague's order of any amount. Required with `order_approval_mode` 'limited' and refused with any other mode (400 `limited_mode_requires_limit` / `limit_requires_limited_mode`).
     * @param {OrderApprovalMode} params.orderApprovalMode - How far `revenexx.orders.approve` is meant to reach for this person: 'none' (the default), 'limited' (up to `order_approval_limit`) or 'unlimited'. Meaningful only with a role that grants `revenexx.orders.approve`; the grant comes from the role. Recorded for the merchant and for procurement's tiered sign-off; the orders app does not read it — whoever holds revenexx.orders.approve approves or rejects a colleague's order of any amount. Default 'none'. Leaving 'limited' without sending `order_approval_limit` clears the amount.
     * @param {string} params.organizationId - The company this person belongs to. NULL is a legitimate state, not a defect: a standalone buyer with no company behind them. Deleting the organization sets this null and keeps the person. Membership is mirrored to the platform team.
     * @param {string} params.phone - Direct number of this person, as somebody typed it — free text, no format is enforced or normalized. E.164 is what an integration should send.
     * @param {ContactCreateRequestRegistrationStatus} params.registrationStatus - Where this person's own application stands: 'approved' (the default, and what an open store creates), 'pending' while a merchant has yet to decide, 'rejected' once they declined. Only the approve/reject routes move it; it is ignored on an ordinary update. On CREATE only, and only to file the contact as an application: 'pending' creates the platform user disabled and routes the contact through approve/reject.
     * @param {string} params.role - The person's role INSIDE its organization, and the only thing permissions are derived from. One of the tenant's own roles (GET /customers/roles); a tenant that never edited the ledger has viewer, requester, buyer, approver, admin. Also the team role on the platform mirror. There is no global role — the same person in two companies is two contacts. A tenant that never edited the ledger has viewer, requester, buyer, approver, admin; a create without a role gets the one flagged as default, and a role the tenant does not keep is a 400.
     * @param {string} params.salutation - How this person is addressed — free text as the storefront's form offered it (Herr, Frau, Dr., Mx.), not a code. Mail templates print it as given.
     * @param {ContactStatus} params.status - Whether this person may act: 'invited' has been created but has not accepted, 'active' works, 'blocked' cannot log in. A create through the API defaults to 'invited'; a self-registration in an open store lands 'active'. Default 'invited' on create.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersContactsCreate(params: { email: string, createdAt?: string, externalId?: string, firstName?: string, isPrimary?: boolean, jobTitle?: string, lastName?: string, locale?: string, orderApprovalLimit?: number, orderApprovalMode?: OrderApprovalMode, organizationId?: string, phone?: string, registrationStatus?: ContactCreateRequestRegistrationStatus, role?: string, salutation?: string, status?: ContactStatus, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['email', 'createdAt', 'externalId', 'firstName', 'isPrimary', 'jobTitle', 'lastName', 'locale', 'orderApprovalLimit', 'orderApprovalMode', 'organizationId', 'phone', 'registrationStatus', 'role', 'salutation', 'status', 'idempotencyKey']);
        const email = params?.email;
        const createdAt = params?.createdAt;
        const externalId = params?.externalId;
        const firstName = params?.firstName;
        const isPrimary = params?.isPrimary;
        const jobTitle = params?.jobTitle;
        const lastName = params?.lastName;
        const locale = params?.locale;
        const orderApprovalLimit = params?.orderApprovalLimit;
        const orderApprovalMode = params?.orderApprovalMode;
        const organizationId = params?.organizationId;
        const phone = params?.phone;
        const registrationStatus = params?.registrationStatus;
        const role = params?.role;
        const salutation = params?.salutation;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof email === 'undefined') {
            throw new RevenexxException('Missing required parameter: "email"');
        }

        const apiPath = '/v1/customers/contacts';
        const apiPayload: Payload = {};
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof firstName !== 'undefined') {
            apiPayload['first_name'] = firstName;
        }
        if (typeof isPrimary !== 'undefined') {
            apiPayload['is_primary'] = isPrimary;
        }
        if (typeof jobTitle !== 'undefined') {
            apiPayload['job_title'] = jobTitle;
        }
        if (typeof lastName !== 'undefined') {
            apiPayload['last_name'] = lastName;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof orderApprovalLimit !== 'undefined') {
            apiPayload['order_approval_limit'] = orderApprovalLimit;
        }
        if (typeof orderApprovalMode !== 'undefined') {
            apiPayload['order_approval_mode'] = orderApprovalMode;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof registrationStatus !== 'undefined') {
            apiPayload['registration_status'] = registrationStatus;
        }
        if (typeof role !== 'undefined') {
            apiPayload['role'] = role;
        }
        if (typeof salutation !== 'undefined') {
            apiPayload['salutation'] = salutation;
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
     * What `POST /customers/contacts/{contact_id}/password` does, for up to 50 people in one call: a move from another shop, or a list of test logins. Each entry names one person by `contact_id`, `external_id`, `email` or `username` and carries `password` or `password_hash`. Each entry succeeds or fails on its own and the answer says which, in the order sent. Nobody is mailed. Merchant only.
     *
     * @param {{ contact_id?: string; email?: string; external_id?: string; password?: string; password_hash?: string; username?: string }[]} params.items - One entry per person.
     * @param {string} params.actor - Who set them, for the timeline.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactSetPasswordsResponse>}
     */
    customersContactsSetPasswords(params: { items: { contact_id?: string; email?: string; external_id?: string; password?: string; password_hash?: string; username?: string }[], actor?: string, idempotencyKey?: string }): Promise<Models.ContactSetPasswordsResponse> {
        Client.onlyParams(arguments, ['items', 'actor', 'idempotencyKey']);
        const items = params?.items;
        const actor = params?.actor;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof items === 'undefined') {
            throw new RevenexxException('Missing required parameter: "items"');
        }

        const apiPath = '/v1/customers/contacts/passwords';
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof items !== 'undefined') {
            apiPayload['items'] = Client.toWireKeys(items, {"contactId":{"wire":"contact_id","children":null},"externalId":{"wire":"external_id","children":null},"passwordHash":{"wire":"password_hash","children":null}});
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
     * Deletes every contact in the trash for good, oldest first and at most fifty per call, each checked on its own exactly like a second DELETE. A contact something still blocks stays in the trash and is listed with the reason; the rest go. POST again while `more` is true. An administrator's right, never a buyer's.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactTrashEmptyResult>}
     */
    customersContactsTrashEmpty(params?: { idempotencyKey?: string }): Promise<Models.ContactTrashEmptyResult> {
        Client.onlyParams(arguments, ['idempotencyKey']);
        const idempotencyKey = params?.idempotencyKey;


        const apiPath = '/v1/customers/contacts/trash/empty';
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
     * This is how a call, a visit, a meeting, an email or a plain note reaches one person's timeline. It writes a contact_events row with kind != 'system' and emits contact_event.created, so an activity travels on the same bus as a registration decision and a timeline is one query rather than a union. organization_id is DERIVED from the contact, never taken from the body — an activity cannot be filed under a company the person does not belong to. A SALES USER needs `revenexx.customers.activities.manage` and reaches only the people, companies and entries of the organizations in their data scope for that key, and the people they own (`owner_id` is their code) with their entries: any other one is a 404, and nothing is written.
     *
     * @param {string} params.contactId - The person the entry is about. The organization is derived from them.
     * @param {string} params.subject - One line a person can scan in a timeline. Required — an entry nobody can read at a glance is not worth the row.
     * @param {string} params.actor - Who logged it (operator id or email). Free text; this app does not resolve it.
     * @param {string} params.assignee - Who does the follow-up — a name or a sales-rep code, as the caller names them. Free text; this app does not resolve it.
     * @param {string} params.dueAt - When the follow-up is due. Makes the entry a follow-up: it is listed under Follow-ups until POST /customers/contact_events/{id}/done. Null or absent: a plain entry.
     * @param {ContactActivityKind} params.kind - What happened. 'system' is deliberately NOT accepted — those rows are the registration decision trail and are written by the approve/reject routes. Default 'note'.
     * @param {string} params.note - The long form. Stored inside the event payload as `note`, not as a column of its own.
     * @param {string} params.occurredAt - When it actually happened. Defaults to now — a call logged on Monday about Friday should say Friday.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     */
    customersContactsEventsCreate(params: { contactId: string, subject: string, actor?: string, assignee?: string, dueAt?: string, kind?: ContactActivityKind, note?: string, occurredAt?: string, idempotencyKey?: string }): Promise<Models.ContactEvent> {
        Client.onlyParams(arguments, ['contactId', 'subject', 'actor', 'assignee', 'dueAt', 'kind', 'note', 'occurredAt', 'idempotencyKey']);
        const contactId = params?.contactId;
        const subject = params?.subject;
        const actor = params?.actor;
        const assignee = params?.assignee;
        const dueAt = params?.dueAt;
        const kind = params?.kind;
        const note = params?.note;
        const occurredAt = params?.occurredAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }
        if (typeof subject === 'undefined') {
            throw new RevenexxException('Missing required parameter: "subject"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/events'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
        }
        if (typeof dueAt !== 'undefined') {
            apiPayload['due_at'] = dueAt;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof occurredAt !== 'undefined') {
            apiPayload['occurred_at'] = occurredAt;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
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
     * Repair the one contact an import leaves unable to sign in. A contact created through this API is mirrored as a platform login in the same call; a contact written straight into the record by a migration or an ERP feed is not, and reads as a customer everywhere while being able to do nothing — no password, no recovery, and "no account found for that address" as the only explanation. This call creates the missing login and links it. It is idempotent: a contact that already has one is answered with it and `created` false, and nothing is touched, so a whole import is healed with one call per contact and is safe to re-run. It takes no password — the person is handed to `POST /customers/auth/recovery` and mints their own. It mirrors the state it finds: a blocked contact, or one whose registration is still pending or rejected, gets its login created DISABLED, so a repair can never hand access to somebody who was refused it. A contact in the trash gets none and is answered 409 `in_trash`, with the address that restores it. And it delivers nothing at all — telling the person is what the invitation is for.
     *
     * @param {string} params.contactId - The person whose login is missing.
     * @param {string} params.createdBy - Who ordered the repair, for the timeline entry. An automated sweep names itself here.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactIdentityResponse>}
     */
    customersContactsIdentity(params: { contactId: string, createdBy?: string, idempotencyKey?: string }): Promise<Models.ContactIdentityResponse> {
        Client.onlyParams(arguments, ['contactId', 'createdBy', 'idempotencyKey']);
        const contactId = params?.contactId;
        const createdBy = params?.createdBy;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/identity'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof createdBy !== 'undefined') {
            apiPayload['created_by'] = createdBy;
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
     * Tell somebody they were added to a company. A deliberate act rather than a side effect of creating the contact: a merchant entering a colleague from a business card is not always ready to mail them, and "added" and "told" are different decisions. No secret travels — the platform team membership is confirmed as it is created, so there is nothing to accept; the message says "you are in, here is the way in". Unlike the auth mails, a failure here IS a failure: the identity service sends nothing for this occasion, so this is the only message the person gets.
     *
     * @param {string} params.contactId - The person being told. They are already a member — this only sends the message.
     * @param {string} params.invitedBy - Who did the inviting, as the recipient should read it. Absent, the company name is used — "Beispiel GmbH invited you" reads better than the name of somebody they have never heard of. Ignored on a buyer's call: the mail then names the buyer, because a name in the shop's own mail is a claim the shop makes.
     * @param {string} params.url - Where the invitation points — the storefront sign-in, normally. There is no token in it: the person is already a member and only has to sign in. Absent, the shop's first link origin is used, and `invited_at` is stamped either way.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactInviteResponse>}
     */
    customersContactsInvite(params: { contactId: string, invitedBy?: string, url?: string, idempotencyKey?: string }): Promise<Models.ContactInviteResponse> {
        Client.onlyParams(arguments, ['contactId', 'invitedBy', 'url', 'idempotencyKey']);
        const contactId = params?.contactId;
        const invitedBy = params?.invitedBy;
        const url = params?.url;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/invite'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof invitedBy !== 'undefined') {
            apiPayload['invited_by'] = invitedBy;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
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
     * For a person a mailed reset does not reach: a login by customer number without an address, a shop whose mail is not switched on yet, a move from another shop. A person without a login gets one first. `password` sets or replaces the password and ends every session of the login. `password_hash` takes over a bcrypt hash: only for a login that has no password, so an import run twice never brings back a password its owner changed since. The state is mirrored: a blocked person can sign in with it once they are let in again. The password is never answered or written on the timeline; the timeline says who set it and when. Nobody is mailed unless `notify` is true, and that mail does not carry the password. Merchant only.
     *
     * @param {string} params.contactId - The person whose password is set.
     * @param {string} params.actor - Who set it, for the timeline. A signed-in operator is named by the platform instead.
     * @param {boolean} params.notify - Mail the person that their password was changed. Only a person with an email address.
     * @param {string} params.password - The new password, 8 to 256 characters. Exactly one of `password` and `password_hash`.
     * @param {string} params.passwordHash - A bcrypt hash from the shop the person comes from (`$2y$`, `$2a$` or `$2b$`). Taken only for a login that has no password yet.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactSetPasswordResponse>}
     */
    customersContactsSetPassword(params: { contactId: string, actor?: string, notify?: boolean, password?: string, passwordHash?: string, idempotencyKey?: string }): Promise<Models.ContactSetPasswordResponse> {
        Client.onlyParams(arguments, ['contactId', 'actor', 'notify', 'password', 'passwordHash', 'idempotencyKey']);
        const contactId = params?.contactId;
        const actor = params?.actor;
        const notify = params?.notify;
        const password = params?.password;
        const passwordHash = params?.passwordHash;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/password'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof notify !== 'undefined') {
            apiPayload['notify'] = notify;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof passwordHash !== 'undefined') {
            apiPayload['password_hash'] = passwordHash;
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
     * Computed from contacts.role on every call — the grants are never persisted, so this always reflects the role the contact holds right now.
     *
     * @param {string} params.contactId - The person whose grants are being read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPermissions>}
     */
    customersContactsPermissions(params: { contactId: string }): Promise<Models.ContactPermissions> {
        Client.onlyParams(arguments, ['contactId']);
        const contactId = params?.contactId;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/permissions'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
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
     * Only reachable for a contact whose registration_status is 'pending' or 'rejected' (approving a rejection reinstates it). Enables the platform user FIRST — the password the applicant chose at submit time works immediately, no new credential is issued — then sets registration_status='approved' and status='active', and un-blocks the organization this registration itself founded. Approving an already-approved registration is a no-op that emits nothing, so a retry is safe. Writes a contact_events row named 'registration.approved'.
     *
     * @param {string} params.contactId - The applicant. It is the CONTACT that is approved — the organization it founded is unblocked with it.
     * @param {string} params.decidedBy - Who approved it — recorded on the contact and carried in the event. Free text (operator id or email). An operator the gateway authenticated is recorded as themselves instead, so the Cockpit sends none.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersRegistrationsApprove(params: { contactId: string, decidedBy?: string, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['contactId', 'decidedBy', 'idempotencyKey']);
        const contactId = params?.contactId;
        const decidedBy = params?.decidedBy;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/registration/approve'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof decidedBy !== 'undefined') {
            apiPayload['decided_by'] = decidedBy;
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
     * Only reachable from 'pending'. Sets registration_status='rejected' and status='blocked', keeps the platform user in place but disabled — the email must not fall free for a silent second identity, and the merchant keeps the record. Delete the contact to remove both. 'reason' is mandatory and is stored on the contact plus carried in the event payload, so the applicant can be told why. Rejecting an already-rejected registration is a no-op. Writes a contact_events row named 'registration.rejected'.
     *
     * @param {string} params.contactId - The applicant being declined.
     * @param {string} params.reason - Why the application was declined. Always stored on the contact. It only reaches the APPLICANT when the tenant's registration_reason_disclosed setting is on — the event payload then carries it, and so does the 403 the login answers.
     * @param {string} params.decidedBy - Who rejected it — recorded on the contact and carried in the event. An operator the gateway authenticated is recorded as themselves instead.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersRegistrationsReject(params: { contactId: string, reason: string, decidedBy?: string, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['contactId', 'reason', 'decidedBy', 'idempotencyKey']);
        const contactId = params?.contactId;
        const reason = params?.reason;
        const decidedBy = params?.decidedBy;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/registration/reject'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof decidedBy !== 'undefined') {
            apiPayload['decided_by'] = decidedBy;
        }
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
     * For somebody who has not taken the first invitation up: the same mail again, and `invited_at` moves. Only while the shop access says 'invited'. Without a `url` the shop's first link origin is where it points.
     *
     * @param {string} params.contactId - The person whose invitation is sent again.
     * @param {string} params.url - Where the invitation points. The first link origin when absent.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersContactsReinvite(params: { contactId: string, url?: string, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['contactId', 'url', 'idempotencyKey']);
        const contactId = params?.contactId;
        const url = params?.url;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/reinvite'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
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
     * The status returns to 'active', the reason is cleared, and the login is switched on again — unless the person is an application nobody decided, whose login stays off until approval.
     *
     * @param {string} params.contactId - The person whose access comes back.
     * @param {string} params.actor - Who gave it back.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersContactsRestoreAccess(params: { contactId: string, actor?: string, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['contactId', 'actor', 'idempotencyKey']);
        const contactId = params?.contactId;
        const actor = params?.actor;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/restore-access'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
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
     * The login is switched off, the status becomes 'blocked' with the reason, and `contact.blocked` is published — the same as an edit to 'blocked', with the reason on the record and on the timeline. The record, the role and the history stay.
     *
     * @param {string} params.contactId - The person whose access is revoked.
     * @param {ContactRevokeAccessRequestReason} params.reason - Why the access is revoked. Stored as its words in the tenant's default language.
     * @param {string} params.actor - Who revoked it.
     * @param {string} params.note - What happened, in the merchant's own words. Stored on the timeline entry.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersContactsRevokeAccess(params: { contactId: string, reason: ContactRevokeAccessRequestReason, actor?: string, note?: string, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['contactId', 'reason', 'actor', 'note', 'idempotencyKey']);
        const contactId = params?.contactId;
        const reason = params?.reason;
        const actor = params?.actor;
        const note = params?.note;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/customers/contacts/{contact_id}/revoke-access'.replace('{contact_id}', encodeURIComponent(Client.simpleValue(contactId)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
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
     * A contact is a PERSON, and the unit that logs in: one platform user, one email address, one role held inside its organization. A contact without an organization is a standalone buyer rather than an error, and two people at the same company are two contacts sharing an `organization_id`. The first DELETE moves the contact to the trash: it keeps everything that points at it, leaves every list, and can no longer sign in or be signed in for. The person's platform login is switched off and every session ended, but kept — so a restore needs no new invitation. A second DELETE on a contact already in the trash deletes it for good, with its platform user — refused while another app still holds an open order, quote, purchase request or approval, an enabled punchout account, a punchout account naming the person as its fallback contact, a customer price list, an active cost centre or a personal voucher. An app that does not answer blocks too. The daily purge runs the same delete once the tenant's trash retention has run out.
     *
     * @param {string} params.id - The contact to delete.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactDeleteResult>}
     */
    customersContactsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.ContactDeleteResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contacts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A contact is a PERSON, and the unit that logs in: one platform user, one email address, one role held inside its organization. A contact without an organization is a standalone buyer rather than an error, and two people at the same company are two contacts sharing an `organization_id`. One person by id. What they are ALLOWED to do is not in here: permissions are derived from `role` at read time and answered by `GET /customers/contacts/{contact_id}/permissions`. A SALES USER is answered only the contacts of the organizations in their data scope for `revenexx.customers.contacts.read`, and the contacts whose `owner_id` is their own code, with or without a company: any other contact is absent from a list and its total, and a 404 at its address. A list reaches the owned contacts outside that scope only by `owner_id=<own code>`; an unfiltered list is narrowed by company.
     *
     * @param {string} params.id - The contact to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersContactsGet(params: { id: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contacts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A contact is a PERSON, and the unit that logs in: one platform user, one email address, one role held inside its organization. A contact without an organization is a standalone buyer rather than an error, and two people at the same company are two contacts sharing an `organization_id`. A partial update — send only what changes. `external_user_id` and every `registration_*` column are ignored: the link to platform auth is mirror-managed, and registration state is only ever moved by the approve and reject routes, which record why. Two rows of this tenant may not share `email`, `external_user_id` (while external_user_id IS NOT NULL), `external_id` (while external_id IS NOT NULL) or `username` (while username IS NOT NULL). A SALES USER reaches only the people of the organizations in their data scope for `revenexx.customers.contacts.manage`, and the people they own (`owner_id` is their code): any other person is a 404. Without that key the edit is a 403 `permission_missing`, and nothing is written.
     *
     * @param {string} params.id - The contact to update.
     * @param {string} params.email - One of the things this person can sign in with, unique within the tenant where it is set. Changing it changes the platform login with it. It is OPTIONAL: B2B buyers without an address of their own are a routine case, and they sign in by username instead. Two people sharing one address is still not possible — a shared purchasing mailbox is one contact, not several.
     * @param {string} params.externalId - Id of this person in the system the record came from — an ERP contact number, a CRM id. Nullable, because a contact created in the shop has none and never will, and unique per tenant where it is set, which is what lets a repeated import find the row it wrote last time instead of adding a second one. Distinct from `external_user_id`, which points at the platform account: this one points OUT of the platform. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {string} params.firstName - Given name. Optional: an ERP import often has only a mailbox.
     * @param {boolean} params.isPrimary - The main contact of its organization — who a merchant calls first. At most one per company is the intent; the tenant's `primary_contact_required` setting decides whether the last one may be demoted or deleted.
     * @param {string} params.jobTitle - What this person does at the company — free text on purpose, because it is a title and not a grant. The permission ladder is `role`; overloading a job title with authority silently un-grants everyone the day the ledger is enforced.
     * @param {string} params.lastName - Family name. Optional for the same reason.
     * @param {string} params.locale - The language this person is written to in — BCP 47, and one of the store's configured locales. Null falls back to the store default.
     * @param {number} params.orderApprovalLimit - Amount ceiling for this person, in the market's currency: with the `revenexx.orders.approve` permission it is the most they are meant to sign off. Set exactly when `order_approval_mode` is 'limited', and then above 0; null otherwise. An amount, never a grant — the grant comes from the role. Recorded for the merchant and for procurement's tiered sign-off; the orders app does not read it — whoever holds revenexx.orders.approve approves or rejects a colleague's order of any amount. Required with `order_approval_mode` 'limited' and refused with any other mode (400 `limited_mode_requires_limit` / `limit_requires_limited_mode`).
     * @param {OrderApprovalMode} params.orderApprovalMode - How far `revenexx.orders.approve` is meant to reach for this person: 'none' (the default), 'limited' (up to `order_approval_limit`) or 'unlimited'. Meaningful only with a role that grants `revenexx.orders.approve`; the grant comes from the role. Recorded for the merchant and for procurement's tiered sign-off; the orders app does not read it — whoever holds revenexx.orders.approve approves or rejects a colleague's order of any amount. Default 'none'. Leaving 'limited' without sending `order_approval_limit` clears the amount.
     * @param {string} params.organizationId - The company this person belongs to. NULL is a legitimate state, not a defect: a standalone buyer with no company behind them. Deleting the organization sets this null and keeps the person. Membership is mirrored to the platform team.
     * @param {string} params.phone - Direct number of this person, as somebody typed it — free text, no format is enforced or normalized. E.164 is what an integration should send.
     * @param {string} params.role - The person's role INSIDE its organization, and the only thing permissions are derived from. One of the tenant's own roles (GET /customers/roles); a tenant that never edited the ledger has viewer, requester, buyer, approver, admin. Also the team role on the platform mirror. There is no global role — the same person in two companies is two contacts. A tenant that never edited the ledger has viewer, requester, buyer, approver, admin; a create without a role gets the one flagged as default, and a role the tenant does not keep is a 400.
     * @param {string} params.salutation - How this person is addressed — free text as the storefront's form offered it (Herr, Frau, Dr., Mx.), not a code. Mail templates print it as given.
     * @param {ContactStatus} params.status - Whether this person may act: 'invited' has been created but has not accepted, 'active' works, 'blocked' cannot log in. A create through the API defaults to 'invited'; a self-registration in an open store lands 'active'. Default 'invited' on create.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Contact>}
     */
    customersContactsUpdate(params: { id: string, email?: string, externalId?: string, firstName?: string, isPrimary?: boolean, jobTitle?: string, lastName?: string, locale?: string, orderApprovalLimit?: number, orderApprovalMode?: OrderApprovalMode, organizationId?: string, phone?: string, role?: string, salutation?: string, status?: ContactStatus, idempotencyKey?: string }): Promise<Models.Contact> {
        Client.onlyParams(arguments, ['id', 'email', 'externalId', 'firstName', 'isPrimary', 'jobTitle', 'lastName', 'locale', 'orderApprovalLimit', 'orderApprovalMode', 'organizationId', 'phone', 'role', 'salutation', 'status', 'idempotencyKey']);
        const id = params?.id;
        const email = params?.email;
        const externalId = params?.externalId;
        const firstName = params?.firstName;
        const isPrimary = params?.isPrimary;
        const jobTitle = params?.jobTitle;
        const lastName = params?.lastName;
        const locale = params?.locale;
        const orderApprovalLimit = params?.orderApprovalLimit;
        const orderApprovalMode = params?.orderApprovalMode;
        const organizationId = params?.organizationId;
        const phone = params?.phone;
        const role = params?.role;
        const salutation = params?.salutation;
        const status = params?.status;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contacts/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof firstName !== 'undefined') {
            apiPayload['first_name'] = firstName;
        }
        if (typeof isPrimary !== 'undefined') {
            apiPayload['is_primary'] = isPrimary;
        }
        if (typeof jobTitle !== 'undefined') {
            apiPayload['job_title'] = jobTitle;
        }
        if (typeof lastName !== 'undefined') {
            apiPayload['last_name'] = lastName;
        }
        if (typeof locale !== 'undefined') {
            apiPayload['locale'] = locale;
        }
        if (typeof orderApprovalLimit !== 'undefined') {
            apiPayload['order_approval_limit'] = orderApprovalLimit;
        }
        if (typeof orderApprovalMode !== 'undefined') {
            apiPayload['order_approval_mode'] = orderApprovalMode;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof role !== 'undefined') {
            apiPayload['role'] = role;
        }
        if (typeof salutation !== 'undefined') {
            apiPayload['salutation'] = salutation;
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
     * „Personendaten löschen“ — a person's erasure request under Art. 17 GDPR. It skips the trash: the contact is deleted for good right away, in the trash or not, with its platform user, its addresses and its timeline. The same checks as a final delete apply, because an open order keeps its buyer until it is closed (Art. 17(3)(b)); documents already issued keep their own snapshot in the apps that hold them. Pseudonymising the person in the record history is not done by this call yet — `history_pseudonymised` says so.
     *
     * @param {string} params.id - The person to erase.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEraseResult>}
     */
    customersContactsErase(params: { id: string, idempotencyKey?: string }): Promise<Models.ContactEraseResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contacts/{id}/erase'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Brings a contact back from the trash and switches its login back on unless the record itself says no (blocked, or an undecided registration). Refused while its organization is in the trash: restoring the organization brings back the contacts that went with it. Needs the same right as the delete.
     *
     * @param {string} params.id - The contact to restore.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactRestoreResult>}
     */
    customersContactsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.ContactRestoreResult> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contacts/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The buyer leaves. They are signed out everywhere, cannot sign in any more and are gone from every list at once; what is stored about them is deleted for good when the tenant's trash retention runs out, thirty days later at the latest. Until then the merchant can restore the person. Their company, its orders and its documents stay. The call names nobody: it closes the account of the buyer the session belongs to.
     *
     * @param {boolean} params.confirm - Must be `true`: the buyer was told what happens and agreed.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AccountCloseResult>}
     */
    customersMyAccountClose(params: { confirm: boolean, idempotencyKey?: string }): Promise<Models.AccountCloseResult> {
        Client.onlyParams(arguments, ['confirm', 'idempotencyKey']);
        const confirm = params?.confirm;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof confirm === 'undefined') {
            throw new RevenexxException('Missing required parameter: "confirm"');
        }

        const apiPath = '/v1/customers/my/account/close';
        const apiPayload: Payload = {};
        if (typeof confirm !== 'undefined') {
            apiPayload['confirm'] = confirm;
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
     * The order preferences of the buyer the session belongs to: whether every order needs a reference, what happens to missing stock, the default order list, Quick Checkout, how the listing looks and which mails they want. Personal, not the company's: a colleague keeps their own. A buyer who never saved any is answered an empty object, and the storefront applies its own defaults.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerPreferences>}
     */
    customersMyPreferencesGet(): Promise<Models.BuyerPreferences> {

        const apiPath = '/v1/customers/my/preferences';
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
     * Replaces the whole set: a key left out is a preference the buyer no longer holds. Stored on the buyer's own contact, so the same preferences are there on every device they sign in on. Checked against the declared shape before anything is written.
     *
     * @param {{ backorder?: 'partial' | 'complete'; default_order_list_id?: string | null; display?: { hide_prices?: boolean; layout?: 'list' | 'grid'; only_available?: boolean; per_page?: number; sort?: string | null; start_page?: string | null }; notifications?: { backorder_date_changed?: boolean; invoice?: boolean; list_item_discounted?: boolean; shipped?: boolean }; quick_checkout?: { billing_address_id?: string | null; enabled?: boolean; payment_method?: string | null; shipping_address_id?: string | null; shipping_method?: string | null }; require_reference?: boolean }} params.preferences - The buyer's own order preferences. Every key is optional: a key left out is one the buyer never chose, and the storefront applies its own default.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.BuyerPreferences>}
     */
    customersMyPreferencesReplace(params: { preferences: { backorder?: 'partial' | 'complete'; default_order_list_id?: string | null; display?: { hide_prices?: boolean; layout?: 'list' | 'grid'; only_available?: boolean; per_page?: number; sort?: string | null; start_page?: string | null }; notifications?: { backorder_date_changed?: boolean; invoice?: boolean; list_item_discounted?: boolean; shipped?: boolean }; quick_checkout?: { billing_address_id?: string | null; enabled?: boolean; payment_method?: string | null; shipping_address_id?: string | null; shipping_method?: string | null }; require_reference?: boolean }, idempotencyKey?: string }): Promise<Models.BuyerPreferences> {
        Client.onlyParams(arguments, ['preferences', 'idempotencyKey']);
        const preferences = params?.preferences;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof preferences === 'undefined') {
            throw new RevenexxException('Missing required parameter: "preferences"');
        }

        const apiPath = '/v1/customers/my/preferences';
        const apiPayload: Payload = {};
        if (typeof preferences !== 'undefined') {
            apiPayload['preferences'] = Client.toWireKeys(preferences, {"defaultOrderListId":{"wire":"default_order_list_id","children":null},"display":{"wire":"display","children":{"hidePrices":{"wire":"hide_prices","children":null},"onlyAvailable":{"wire":"only_available","children":null},"perPage":{"wire":"per_page","children":null},"startPage":{"wire":"start_page","children":null}}},"notifications":{"wire":"notifications","children":{"backorderDateChanged":{"wire":"backorder_date_changed","children":null},"listItemDiscounted":{"wire":"list_item_discounted","children":null}}},"quickCheckout":{"wire":"quick_checkout","children":{"billingAddressId":{"wire":"billing_address_id","children":null},"paymentMethod":{"wire":"payment_method","children":null},"shippingAddressId":{"wire":"shipping_address_id","children":null},"shippingMethod":{"wire":"shipping_method","children":null}}},"requireReference":{"wire":"require_reference","children":null}});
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
     * Same row as the contact route, reached from the organization. With 'contact_id' the entry is filed under that person, who must belong to THIS organization — the picker offering the contacts is not filtered, so the membership check here is what stops a call with one company being filed under someone else's person. Without 'contact_id' the entry is on the company alone and names no person: a message to a whole company, for instance (7.1.0). A SALES USER needs `revenexx.customers.activities.manage` and reaches only the people, companies and entries of the organizations in their data scope for that key, and the people they own (`owner_id` is their code) with their entries: any other one is a 404, and nothing is written.
     *
     * @param {string} params.organizationId - The company the entry is filed under. A `contact_id` in the body has to belong to it.
     * @param {string} params.subject - One line a person can scan in a timeline. Required — an entry nobody can read at a glance is not worth the row.
     * @param {string} params.actor - Who logged it (operator id or email). Free text; this app does not resolve it.
     * @param {string} params.assignee - Who does the follow-up — a name or a sales-rep code, as the caller names them. Free text; this app does not resolve it.
     * @param {string} params.contactId - The person dealt with. Must be a contact of this organization. Absent or null: an entry on the company alone.
     * @param {string} params.dueAt - When the follow-up is due. Makes the entry a follow-up: it is listed under Follow-ups until POST /customers/contact_events/{id}/done. Null or absent: a plain entry.
     * @param {ContactActivityKind} params.kind - What happened. 'system' is deliberately NOT accepted — those rows are the registration decision trail and are written by the approve/reject routes. Default 'note'.
     * @param {string} params.note - The long form. Stored inside the event payload as `note`, not as a column of its own.
     * @param {string} params.occurredAt - When it actually happened. Defaults to now — a call logged on Monday about Friday should say Friday.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     */
    customersOrganizationsEventsCreate(params: { organizationId: string, subject: string, actor?: string, assignee?: string, contactId?: string, dueAt?: string, kind?: ContactActivityKind, note?: string, occurredAt?: string, idempotencyKey?: string }): Promise<Models.ContactEvent> {
        Client.onlyParams(arguments, ['organizationId', 'subject', 'actor', 'assignee', 'contactId', 'dueAt', 'kind', 'note', 'occurredAt', 'idempotencyKey']);
        const organizationId = params?.organizationId;
        const subject = params?.subject;
        const actor = params?.actor;
        const assignee = params?.assignee;
        const contactId = params?.contactId;
        const dueAt = params?.dueAt;
        const kind = params?.kind;
        const note = params?.note;
        const occurredAt = params?.occurredAt;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }
        if (typeof subject === 'undefined') {
            throw new RevenexxException('Missing required parameter: "subject"');
        }

        const apiPath = '/v1/customers/organizations/{organization_id}/events'.replace('{organization_id}', encodeURIComponent(Client.simpleValue(organizationId)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof dueAt !== 'undefined') {
            apiPayload['due_at'] = dueAt;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof occurredAt !== 'undefined') {
            apiPayload['occurred_at'] = occurredAt;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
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
