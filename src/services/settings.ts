import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class Settings {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The tenant's effective settings for the app — the declared schema's defaults merged with stored tenant/market values. Sensitive settings are masked (listed in `masked`, omitted from `settings`).
     *
     * @param {string} params.app - App name, e.g. `pages`.
     * @param {string} params.market - Resolve market-scoped settings for this market code; falls back to the tenant value.
     * @throws {RevenexxException}
     * @returns {Promise<{ app: string; from_ledger?: string[]; market?: string; masked: string[]; settings: object; stored?: string[] }>}
     */
    settingsGetAppSettings(params: { app: string, market?: string }): Promise<{ app: string; from_ledger?: string[]; market?: string; masked: string[]; settings: object; stored?: string[] }>;
    /**
     * The tenant's effective settings for the app — the declared schema's defaults merged with stored tenant/market values. Sensitive settings are masked (listed in `masked`, omitted from `settings`).
     *
     * @param {string} app - App name, e.g. `pages`.
     * @param {string} market - Resolve market-scoped settings for this market code; falls back to the tenant value.
     * @throws {RevenexxException}
     * @returns {Promise<{ app: string; from_ledger?: string[]; market?: string; masked: string[]; settings: object; stored?: string[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    settingsGetAppSettings(app: string, market?: string): Promise<{ app: string; from_ledger?: string[]; market?: string; masked: string[]; settings: object; stored?: string[] }>;
    settingsGetAppSettings(
        paramsOrFirst: { app: string, market?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ app: string; from_ledger?: string[]; market?: string; masked: string[]; settings: object; stored?: string[] }> {
        let params: { app: string, market?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { app: string, market?: string };
        } else {
            params = {
                app: paramsOrFirst as string,
                market: rest[0] as string            
            };
        }
        
        const app = params.app;
        const market = params.market;

        if (typeof app === 'undefined') {
            throw new RevenexxException('Missing required parameter: "app"');
        }

        const apiPath = '/v1/settings/apps/{app}'.replace('{app}', encodeURIComponent(Client.simpleValue(app)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "market", market);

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
     * The domains the tenant bound to a Sales Portal theme in Experience Studio, with the pages a sign-in, new-password and invitation link on each opens. A sales rep's mailed links point at these. Never among the storefronts.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ portals: ({ host: string; is_primary: boolean; links: { invitation: string; invitation_declared: boolean; recovery: string; recovery_declared: boolean; sign_in: string; sign_in_declared: boolean }; origin: string; theme: { name?: string; vendor?: string } | null })[] }>}
     */
    settingsListPortals(): Promise<{ portals: ({ host: string; is_primary: boolean; links: { invitation: string; invitation_declared: boolean; recovery: string; recovery_declared: boolean; sign_in: string; sign_in_declared: boolean }; origin: string; theme: { name?: string; vendor?: string } | null })[] }> {

        const apiPath = '/v1/settings/portals';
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
     * The shops the tenant runs: its active web domains in Experience Studio, with the market each is bound to and the page a sign-in link on it lands on. Sign-in and account links point at these.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ storefronts: ({ default_locale: string | null; host: string; is_primary: boolean; links: { sign_in: string; sign_in_declared: boolean }; market: string | null; origin: string; theme: { name?: string; vendor?: string } | null })[] }>}
     */
    settingsListStorefronts(): Promise<{ storefronts: ({ default_locale: string | null; host: string; is_primary: boolean; links: { sign_in: string; sign_in_declared: boolean }; market: string | null; origin: string; theme: { name?: string; vendor?: string } | null })[] }> {

        const apiPath = '/v1/settings/storefronts';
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
     * The people who sign in to the tenant's Cockpit, for an app that offers one of them — as the person responsible for a task, say. Read by an app only: the request carries the platform's app context, and the app's installation must hold `identity: team` with read access, consented to by the tenant; otherwise the answer is 403 `identity_team_not_granted`. Each member's e-mail address takes the separate grant `identity: team_email`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ team: ({ active: boolean; email?: string | null; id: string; name: string | null })[] }>}
     */
    settingsListTeam(): Promise<{ team: ({ active: boolean; email?: string | null; id: string; name: string | null })[] }> {

        const apiPath = '/v1/settings/team';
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
