import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class CustomersFollowUps {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Changes who does a follow-up (`assignee`), when it is due (`due_at`) and when it was done (`done_at`) — the address every Cockpit surface edits an entry through. Send only what changes; `null` clears a field: a cleared `done_at` reopens the follow-up, a cleared `due_at` makes it a plain entry again. What was filed stays as filed: `contact_id`, `organization_id`, `kind`, `name`, `subject`, `payload`, `actor` and `occurred_at` — and the store's `id` and `created_at` — are accepted when sent back exactly as stored (a form echoing the whole entry) and refused when they differ. Only a follow-up — a task, or an entry that has a due date once this write lands — can carry `done_at`. A write that changes something publishes `contact_event.updated` with the entry as it stands, the fields that changed and their values before; a write that changes nothing answers the entry as it is and publishes nothing. A SALES USER needs `revenexx.customers.activities.manage` and reaches only the people, companies and entries of the organizations in their data scope for that key, and the people they own (`owner_id` is their code) with their entries: any other one is a 404, and nothing is written.
     *
     * @param {string} params.id - The timeline entry.
     * @param {string} params.assignee - Who does the follow-up — a name or a sales-rep code. Free text; null or empty clears it.
     * @param {string} params.doneAt - When the follow-up was done. Null reopens it. POST /customers/contact_events/{id}/done stamps it with now.
     * @param {string} params.dueAt - When the follow-up is due. Null makes the entry a plain one again.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     */
    customersContactEventsUpdate(params: { id: string, assignee?: string, doneAt?: string, dueAt?: string }): Promise<Models.ContactEvent>;
    /**
     * Changes who does a follow-up (`assignee`), when it is due (`due_at`) and when it was done (`done_at`) — the address every Cockpit surface edits an entry through. Send only what changes; `null` clears a field: a cleared `done_at` reopens the follow-up, a cleared `due_at` makes it a plain entry again. What was filed stays as filed: `contact_id`, `organization_id`, `kind`, `name`, `subject`, `payload`, `actor` and `occurred_at` — and the store's `id` and `created_at` — are accepted when sent back exactly as stored (a form echoing the whole entry) and refused when they differ. Only a follow-up — a task, or an entry that has a due date once this write lands — can carry `done_at`. A write that changes something publishes `contact_event.updated` with the entry as it stands, the fields that changed and their values before; a write that changes nothing answers the entry as it is and publishes nothing. A SALES USER needs `revenexx.customers.activities.manage` and reaches only the people, companies and entries of the organizations in their data scope for that key, and the people they own (`owner_id` is their code) with their entries: any other one is a 404, and nothing is written.
     *
     * @param {string} id - The timeline entry.
     * @param {string} assignee - Who does the follow-up — a name or a sales-rep code. Free text; null or empty clears it.
     * @param {string} doneAt - When the follow-up was done. Null reopens it. POST /customers/contact_events/{id}/done stamps it with now.
     * @param {string} dueAt - When the follow-up is due. Null makes the entry a plain one again.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventsUpdate(id: string, assignee?: string, doneAt?: string, dueAt?: string): Promise<Models.ContactEvent>;
    customersContactEventsUpdate(
        paramsOrFirst: { id: string, assignee?: string, doneAt?: string, dueAt?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.ContactEvent> {
        let params: { id: string, assignee?: string, doneAt?: string, dueAt?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, assignee?: string, doneAt?: string, dueAt?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                assignee: rest[0] as string,
                doneAt: rest[1] as string,
                dueAt: rest[2] as string            
            };
        }
        
        const id = params.id;
        const assignee = params.assignee;
        const doneAt = params.doneAt;
        const dueAt = params.dueAt;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact_events/{id}'.replace('{id}', String(id));
        const apiPayload: Payload = {};
        if (typeof assignee !== 'undefined') {
            apiPayload['assignee'] = assignee;
        }
        if (typeof doneAt !== 'undefined') {
            apiPayload['done_at'] = doneAt;
        }
        if (typeof dueAt !== 'undefined') {
            apiPayload['due_at'] = dueAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A follow-up — a task, or any entry with a due date — is done: `done_at` is set and it leaves every list of open tasks. The entry stays on the timeline as it was filed, and `contact_event.updated` is published with the entry, `changed: ["done_at"]` and the value before. Done twice answers the entry as it is and publishes nothing. A SALES USER needs `revenexx.customers.activities.manage` and reaches only the people, companies and entries of the organizations in their data scope for that key, and the people they own (`owner_id` is their code) with their entries: any other one is a 404, and nothing is written.
     *
     * @param {string} params.id - The timeline entry.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     */
    customersContactEventsDone(params: { id: string }): Promise<Models.ContactEvent>;
    /**
     * A follow-up — a task, or any entry with a due date — is done: `done_at` is set and it leaves every list of open tasks. The entry stays on the timeline as it was filed, and `contact_event.updated` is published with the entry, `changed: ["done_at"]` and the value before. Done twice answers the entry as it is and publishes nothing. A SALES USER needs `revenexx.customers.activities.manage` and reaches only the people, companies and entries of the organizations in their data scope for that key, and the people they own (`owner_id` is their code) with their entries: any other one is a 404, and nothing is written.
     *
     * @param {string} id - The timeline entry.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactEvent>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactEventsDone(id: string): Promise<Models.ContactEvent>;
    customersContactEventsDone(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ContactEvent> {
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

        const apiPath = '/v1/customers/contact_events/{id}/done'.replace('{id}', String(id));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
