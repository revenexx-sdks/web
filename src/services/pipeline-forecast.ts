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
    pipelineForecastMonths(params?: { pipelineId?: string, from?: string, to?: string, owner?: string }): Promise<Models.Forecast>;
    /**
     * Open opportunities by the month of their expected close date, a row overdue for passed dates and undated for none, and what was won per month; one row per currency, never converted. `owner=me` always answers; another owner needs the team right and the tenant's switch.
     *
     * @param {string} pipelineId - Only this pipeline.
     * @param {string} from - From this month.
     * @param {string} to - Up to this month.
     * @param {string} owner - Only this owner.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Forecast>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineForecastMonths(pipelineId?: string, from?: string, to?: string, owner?: string): Promise<Models.Forecast>;
    pipelineForecastMonths(
        paramsOrFirst?: { pipelineId?: string, from?: string, to?: string, owner?: string } | string,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<Models.Forecast> {
        let params: { pipelineId?: string, from?: string, to?: string, owner?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { pipelineId?: string, from?: string, to?: string, owner?: string };
        } else {
            params = {
                pipelineId: paramsOrFirst as string,
                from: rest[0] as string,
                to: rest[1] as string,
                owner: rest[2] as string            
            };
        }
        
        const pipelineId = params.pipelineId;
        const from = params.from;
        const to = params.to;
        const owner = params.owner;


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
    pipelineForecastByOwner(params?: { pipelineId?: string, from?: string, to?: string }): Promise<Models.ForecastByOwner>;
    /**
     * The forecast rows per owner, for the opportunities in the scope of the team right, while the tenant's switch forecast_per_person is on.
     *
     * @param {string} pipelineId - Only this pipeline.
     * @param {string} from - From this month.
     * @param {string} to - Up to this month.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ForecastByOwner>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineForecastByOwner(pipelineId?: string, from?: string, to?: string): Promise<Models.ForecastByOwner>;
    pipelineForecastByOwner(
        paramsOrFirst?: { pipelineId?: string, from?: string, to?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.ForecastByOwner> {
        let params: { pipelineId?: string, from?: string, to?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { pipelineId?: string, from?: string, to?: string };
        } else {
            params = {
                pipelineId: paramsOrFirst as string,
                from: rest[0] as string,
                to: rest[1] as string            
            };
        }
        
        const pipelineId = params.pipelineId;
        const from = params.from;
        const to = params.to;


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
    pipelineForecastSummary(params?: { pipelineId?: string }): Promise<Models.Summary>;
    /**
     * Count, open and weighted value of the open opportunities in reach, one total per currency, and per stage and currency for one pipeline.
     *
     * @param {string} pipelineId - Only this pipeline; also answers per stage.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Summary>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    pipelineForecastSummary(pipelineId?: string): Promise<Models.Summary>;
    pipelineForecastSummary(
        paramsOrFirst?: { pipelineId?: string } | string    
    ): Promise<Models.Summary> {
        let params: { pipelineId?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { pipelineId?: string };
        } else {
            params = {
                pipelineId: paramsOrFirst as string            
            };
        }
        
        const pipelineId = params.pipelineId;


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
