import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class PipelineForecast {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Open opportunities by the month of their expected close date, a row overdue for passed dates and undated for none, and what was won per month; one row per currency, never converted. `owner=me` always answers; another owner needs the team right and the tenant's switch.
     *
     * @param {string} params.pipelineId - Only this pipeline.
     * @param {string} params.from - From this month.
     * @param {string} params.to - Up to this month.
     * @param {string} params.owner - Only this owner.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Forecast>}
     */
    pipelineForecastMonths(params?: { pipelineId?: string, from?: string, to?: string, owner?: string }): Promise<Models.Forecast> {
        Client.onlyParams(arguments, ['pipelineId', 'from', 'to', 'owner']);
        const pipelineId = params?.pipelineId;
        const from = params?.from;
        const to = params?.to;
        const owner = params?.owner;


        const apiPath = '/v1/pipeline/forecast';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "pipeline_id", pipelineId);
        Client.appendQuery(uri, "from", from);
        Client.appendQuery(uri, "to", to);
        Client.appendQuery(uri, "owner", owner);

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
     * The forecast rows per owner, for the opportunities in the scope of the team right, while the tenant's switch forecast_per_person is on.
     *
     * @param {string} params.pipelineId - Only this pipeline.
     * @param {string} params.from - From this month.
     * @param {string} params.to - Up to this month.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ForecastByOwner>}
     */
    pipelineForecastByOwner(params?: { pipelineId?: string, from?: string, to?: string }): Promise<Models.ForecastByOwner> {
        Client.onlyParams(arguments, ['pipelineId', 'from', 'to']);
        const pipelineId = params?.pipelineId;
        const from = params?.from;
        const to = params?.to;


        const apiPath = '/v1/pipeline/forecast/by-owner';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "pipeline_id", pipelineId);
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
     * Count, open and weighted value of the open opportunities in reach, one total per currency, and per stage and currency for one pipeline.
     *
     * @param {string} params.pipelineId - Only this pipeline; also answers per stage.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Summary>}
     */
    pipelineForecastSummary(params?: { pipelineId?: string }): Promise<Models.Summary> {
        Client.onlyParams(arguments, ['pipelineId']);
        const pipelineId = params?.pipelineId;


        const apiPath = '/v1/pipeline/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "pipeline_id", pipelineId);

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
