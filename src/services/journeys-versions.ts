import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysVersions {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?journey_id=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.journeyId - Keep only rows whose `journey_id` equals this.
     * @param {string} params.version - Keep only rows whose `version` equals this.
     * @param {string} params.state - Keep only rows whose `state` equals this.
     * @param {string} params.entryKey - Keep only rows whose `entry_key` equals this.
     * @param {string} params.stepCount - Keep only rows whose `step_count` equals this.
     * @param {string} params.publishedBy - Keep only rows whose `published_by` equals this.
     * @param {string} params.notes - Keep only rows whose `notes` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.JourneyVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysVersionsList(params?: { limit?: number, offset?: number, order?: string, id?: string, journeyId?: string, version?: string, state?: string, entryKey?: string, stepCount?: string, publishedBy?: string, notes?: string }): Promise<{ items?: Models.JourneyVersion[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'journeyId', 'version', 'state', 'entryKey', 'stepCount', 'publishedBy', 'notes']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const journeyId = params?.journeyId;
        const version = params?.version;
        const state = params?.state;
        const entryKey = params?.entryKey;
        const stepCount = params?.stepCount;
        const publishedBy = params?.publishedBy;
        const notes = params?.notes;


        const apiPath = '/v1/journeys/versions';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "journey_id", journeyId);
        Client.appendQuery(uri, "version", version);
        Client.appendQuery(uri, "state", state);
        Client.appendQuery(uri, "entry_key", entryKey);
        Client.appendQuery(uri, "step_count", stepCount);
        Client.appendQuery(uri, "published_by", publishedBy);
        Client.appendQuery(uri, "notes", notes);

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
     * Returns one version of a journey with its `state` (`draft`, `live` or `retired`), its first step and its whole graph. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyVersion>}
     */
    journeysVersionsGet(params: { id: string }): Promise<Models.JourneyVersion> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/versions/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
