import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class Events {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Every event type this tenant's installed apps and platform services declare — what can be published and subscribed to, independent of whether one has fired yet. Each entry says what causes it (`trigger`) and what it carries (`sample`, `data_schema`).
     *
     * @param {string} params.fields - Comma-separated keys to keep on each emit. Omit for the full entry. A consumer that reads two fields should say so: the response carries a sample and a JSON Schema per event, and asking for less is the difference between a few kB and tens. An unknown key is ignored; a list naming nothing this response has returns the full entry rather than an empty one.
     * @throws {RevenexxException}
     * @returns {Promise<{ emits: ({ app: string; channel: boolean; data_schema?: object | null; entity?: string | null; name: string; sample?: object | null; source?: string; topic: string; trigger: 'entity' | 'app' | 'catalog'; vendor: string; version?: string | null })[]; listens: string[] }>}
     */
    eventsGetCatalog(params?: { fields?: string }): Promise<{ emits: ({ app: string; channel: boolean; data_schema?: object | null; entity?: string | null; name: string; sample?: object | null; source?: string; topic: string; trigger: 'entity' | 'app' | 'catalog'; vendor: string; version?: string | null })[]; listens: string[] }>;
    /**
     * Every event type this tenant's installed apps and platform services declare — what can be published and subscribed to, independent of whether one has fired yet. Each entry says what causes it (`trigger`) and what it carries (`sample`, `data_schema`).
     *
     * @param {string} fields - Comma-separated keys to keep on each emit. Omit for the full entry. A consumer that reads two fields should say so: the response carries a sample and a JSON Schema per event, and asking for less is the difference between a few kB and tens. An unknown key is ignored; a list naming nothing this response has returns the full entry rather than an empty one.
     * @throws {RevenexxException}
     * @returns {Promise<{ emits: ({ app: string; channel: boolean; data_schema?: object | null; entity?: string | null; name: string; sample?: object | null; source?: string; topic: string; trigger: 'entity' | 'app' | 'catalog'; vendor: string; version?: string | null })[]; listens: string[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    eventsGetCatalog(fields?: string): Promise<{ emits: ({ app: string; channel: boolean; data_schema?: object | null; entity?: string | null; name: string; sample?: object | null; source?: string; topic: string; trigger: 'entity' | 'app' | 'catalog'; vendor: string; version?: string | null })[]; listens: string[] }>;
    eventsGetCatalog(
        paramsOrFirst?: { fields?: string } | string    
    ): Promise<{ emits: ({ app: string; channel: boolean; data_schema?: object | null; entity?: string | null; name: string; sample?: object | null; source?: string; topic: string; trigger: 'entity' | 'app' | 'catalog'; vendor: string; version?: string | null })[]; listens: string[] }> {
        let params: { fields?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { fields?: string };
        } else {
            params = {
                fields: paramsOrFirst as string            
            };
        }
        
        const fields = params.fields;


        const apiPath = '/v1/events/catalog';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "fields", fields);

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
