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
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StepRunResult>}
     */
    journeysJobsSteps(params?: { budgetMs?: number, idempotencyKey?: string }): Promise<Models.StepRunResult>;
    /**
     * Executes due steps of all live journeys, oldest first, in chunks, within the budget (setting step_budget_ms). Also the five-minute schedule run-steps.
     *
     * @param {number} budgetMs - A shorter budget than the setting.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.StepRunResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJobsSteps(budgetMs?: number, idempotencyKey?: string): Promise<Models.StepRunResult>;
    journeysJobsSteps(
        paramsOrFirst?: { budgetMs?: number, idempotencyKey?: string } | number,
        ...rest: [(string)?]    
    ): Promise<Models.StepRunResult> {
        let params: { budgetMs?: number, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { budgetMs?: number, idempotencyKey?: string };
        } else {
            params = {
                budgetMs: paramsOrFirst as number,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const budgetMs = params.budgetMs;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/journeys/steps/run';
        const apiPayload: Payload = {};
        if (typeof budgetMs !== 'undefined') {
            apiPayload['budget_ms'] = budgetMs;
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
     * Date triggers that are due today, then the three-hour sweep over carts, orders, subscriptions and audience joins. The sweep is an idempotent backstop to the delivered announcements: it hands each row to the same handler under the same key, so an announcement and its swept row never act twice, and one the platform failed to deliver is still acted on within the hour. The answer also names the templates whose availability the run corrected (`templates_settled`). Also the hourly schedule run-triggers.
     *
     * @param {boolean} params.force - Run date triggers again today, before their time.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TriggerRunResult>}
     */
    journeysJobsTriggers(params?: { force?: boolean, idempotencyKey?: string }): Promise<Models.TriggerRunResult>;
    /**
     * Date triggers that are due today, then the three-hour sweep over carts, orders, subscriptions and audience joins. The sweep is an idempotent backstop to the delivered announcements: it hands each row to the same handler under the same key, so an announcement and its swept row never act twice, and one the platform failed to deliver is still acted on within the hour. The answer also names the templates whose availability the run corrected (`templates_settled`). Also the hourly schedule run-triggers.
     *
     * @param {boolean} force - Run date triggers again today, before their time.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.TriggerRunResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    journeysJobsTriggers(force?: boolean, idempotencyKey?: string): Promise<Models.TriggerRunResult>;
    journeysJobsTriggers(
        paramsOrFirst?: { force?: boolean, idempotencyKey?: string } | boolean,
        ...rest: [(string)?]    
    ): Promise<Models.TriggerRunResult> {
        let params: { force?: boolean, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { force?: boolean, idempotencyKey?: string };
        } else {
            params = {
                force: paramsOrFirst as boolean,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const force = params.force;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/journeys/triggers/run';
        const apiPayload: Payload = {};
        if (typeof force !== 'undefined') {
            apiPayload['force'] = force;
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
