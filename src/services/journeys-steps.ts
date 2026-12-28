import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysSteps {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Filter `?journey_version_id=` or `?journey_id=&version=`.
     *
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'.
     * @param {string} params.id - Keep only rows whose `id` equals this.
     * @param {string} params.journeyVersionId - Keep only rows whose `journey_version_id` equals this.
     * @param {string} params.journeyId - Keep only rows whose `journey_id` equals this.
     * @param {string} params.version - Keep only rows whose `version` equals this.
     * @param {string} params.key - Keep only rows whose `key` equals this.
     * @param {string} params.kind - Keep only rows whose `kind` equals this.
     * @param {string} params.label - Keep only rows whose `label` equals this.
     * @param {string} params.nextKey - Keep only rows whose `next_key` equals this.
     * @param {string} params.yesKey - Keep only rows whose `yes_key` equals this.
     * @param {string} params.noKey - Keep only rows whose `no_key` equals this.
     * @param {string} params.position - Keep only rows whose `position` equals this.
     * @throws {RevenexxException}
     * @returns {Promise<{ items?: Models.JourneyStep[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    journeysStepsList(params?: { limit?: number, offset?: number, order?: string, id?: string, journeyVersionId?: string, journeyId?: string, version?: string, key?: string, kind?: string, label?: string, nextKey?: string, yesKey?: string, noKey?: string, position?: string }): Promise<{ items?: Models.JourneyStep[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['limit', 'offset', 'order', 'id', 'journeyVersionId', 'journeyId', 'version', 'key', 'kind', 'label', 'nextKey', 'yesKey', 'noKey', 'position']);
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;
        const id = params?.id;
        const journeyVersionId = params?.journeyVersionId;
        const journeyId = params?.journeyId;
        const version = params?.version;
        const key = params?.key;
        const kind = params?.kind;
        const label = params?.label;
        const nextKey = params?.nextKey;
        const yesKey = params?.yesKey;
        const noKey = params?.noKey;
        const position = params?.position;


        const apiPath = '/v1/journeys/steps';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "journey_version_id", journeyVersionId);
        Client.appendQuery(uri, "journey_id", journeyId);
        Client.appendQuery(uri, "version", version);
        Client.appendQuery(uri, "key", key);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "label", label);
        Client.appendQuery(uri, "next_key", nextKey);
        Client.appendQuery(uri, "yes_key", yesKey);
        Client.appendQuery(uri, "no_key", noKey);
        Client.appendQuery(uri, "position", position);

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
     * Returns one step of one journey version, with its kind, its settings and where it leads. Saving a draft writes its step rows anew, so a row id of a draft does not last. An unknown id answers 404.
     *
     * @param {string} params.id - The row id, as it came back from the list.
     * @throws {RevenexxException}
     * @returns {Promise<Models.JourneyStep>}
     */
    journeysStepsGet(params: { id: string }): Promise<Models.JourneyStep> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/journeys/steps/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
