import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class JourneysJobs {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Executes due steps of all live journeys, oldest first, in chunks, within the budget (setting step_budget_ms). Also the five-minute schedule run-steps.
     *
     * @param {number} params.budgetMs - A shorter budget than the setting.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StepRunResult>}
     */
    journeysJobsSteps(params?: { budgetMs?: number }): Promise<Models.StepRunResult>;
    /**
     * Executes due steps of all live journeys, oldest first, in chunks, within the budget (setting step_budget_ms). Also the five-minute schedule run-steps.
     *
     * @param {number} budgetMs - A shorter budget than the setting.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StepRunResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJobsSteps(budgetMs?: number): Promise<Models.StepRunResult>;
    journeysJobsSteps(
        paramsOrFirst?: { budgetMs?: number } | number    
    ): Promise<Models.StepRunResult> {
        let params: { budgetMs?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { budgetMs?: number };
        } else {
            params = {
                budgetMs: paramsOrFirst as number            
            };
        }
        
        const budgetMs = params.budgetMs;


        const apiPath = '/v1/journeys/steps/run';
        const apiPayload: Payload = {};
        if (typeof budgetMs !== 'undefined') {
            apiPayload['budget_ms'] = budgetMs;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Date triggers that are due today, then the three-hour sweep over carts, orders, subscriptions and audience joins. The sweep is an idempotent backstop to the delivered announcements: it hands each row to the same handler under the same key, so an announcement and its swept row never act twice, and one the platform failed to deliver is still acted on within the hour. The answer also names the templates whose availability the run corrected (`templates_settled`). Also the hourly schedule run-triggers.
     *
     * @param {boolean} params.force - Run date triggers again today, before their time.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TriggerRunResult>}
     */
    journeysJobsTriggers(params?: { force?: boolean }): Promise<Models.TriggerRunResult>;
    /**
     * Date triggers that are due today, then the three-hour sweep over carts, orders, subscriptions and audience joins. The sweep is an idempotent backstop to the delivered announcements: it hands each row to the same handler under the same key, so an announcement and its swept row never act twice, and one the platform failed to deliver is still acted on within the hour. The answer also names the templates whose availability the run corrected (`templates_settled`). Also the hourly schedule run-triggers.
     *
     * @param {boolean} force - Run date triggers again today, before their time.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TriggerRunResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJobsTriggers(force?: boolean): Promise<Models.TriggerRunResult>;
    journeysJobsTriggers(
        paramsOrFirst?: { force?: boolean } | boolean    
    ): Promise<Models.TriggerRunResult> {
        let params: { force?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { force?: boolean };
        } else {
            params = {
                force: paramsOrFirst as boolean            
            };
        }
        
        const force = params.force;


        const apiPath = '/v1/journeys/triggers/run';
        const apiPayload: Payload = {};
        if (typeof force !== 'undefined') {
            apiPayload['force'] = force;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'content-type': 'application/json',
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
