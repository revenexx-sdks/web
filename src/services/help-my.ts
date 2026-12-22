import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpSurface } from '../enums/help-surface';
import { HelpMyGetActing } from '../enums/help-my-get-acting';
import { HelpProgressKind } from '../enums/help-progress-kind';
import { HelpProgressState } from '../enums/help-progress-state';
import { HelpProgressSurface } from '../enums/help-progress-surface';

export class HelpMy {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Everything a person needs in one call: whether the help is shown at all, the welcome, the start checklist with its state, the live articles and tours with the pages they belong to, the general contact and the form for requests. A guest has no checklist and no welcome. `visible: false` means the surface draws no help.
     *
     * @param {HelpSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {HelpMyGetActing} params.acting - `1` in a session a sales user opened for this buyer: no welcome.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MyHelp>}
     */
    helpMyGet(params?: { surface?: HelpSurface, lang?: string, acting?: HelpMyGetActing }): Promise<Models.MyHelp> {
        Client.onlyParams(arguments, ['surface', 'lang', 'acting']);
        const surface = params?.surface;
        const lang = params?.lang;
        const acting = params?.acting;


        const apiPath = '/v1/help/my';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "acting", acting);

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
     * The text is plain: blank lines between paragraphs, `- ` before a list item. Never markup.
     *
     * @param {string} params.key - The article's key.
     * @param {HelpSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpHelpArticle>}
     */
    helpMyArticle(params: { key: string, surface?: HelpSurface, lang?: string }): Promise<Models.HelpHelpArticle> {
        Client.onlyParams(arguments, ['key', 'surface', 'lang']);
        const key = params?.key;
        const surface = params?.surface;
        const lang = params?.lang;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/help/my/articles/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "lang", lang);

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
     * A guest, and a sales user showing the shop as a buyer without `counts`, store nothing and get `stored: false`. A completed tour stays completed.
     *
     * @param {HelpProgressKind} params.kind - 
     * @param {string} params.ref - `welcome`, the tour's key or the checklist item's id.
     * @param {HelpProgressState} params.state - 
     * @param {boolean} params.acting - A sales user opened this session for the buyer.
     * @param {boolean} params.counts - With `acting`: let it count for the buyer. A welcome never does.
     * @param {number} params.step - The step reached, from 1.
     * @param {HelpProgressSurface} params.surface - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpProgressStored>}
     */
    helpMyProgress(params: { kind: HelpProgressKind, ref: string, state: HelpProgressState, acting?: boolean, counts?: boolean, step?: number, surface?: HelpProgressSurface, idempotencyKey?: string }): Promise<Models.HelpProgressStored> {
        Client.onlyParams(arguments, ['kind', 'ref', 'state', 'acting', 'counts', 'step', 'surface', 'idempotencyKey']);
        const kind = params?.kind;
        const ref = params?.ref;
        const state = params?.state;
        const acting = params?.acting;
        const counts = params?.counts;
        const step = params?.step;
        const surface = params?.surface;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof kind === 'undefined') {
            throw new RevenexxException('Missing required parameter: "kind"');
        }
        if (typeof ref === 'undefined') {
            throw new RevenexxException('Missing required parameter: "ref"');
        }
        if (typeof state === 'undefined') {
            throw new RevenexxException('Missing required parameter: "state"');
        }

        const apiPath = '/v1/help/my/progress';
        const apiPayload: Payload = {};
        if (typeof acting !== 'undefined') {
            apiPayload['acting'] = acting;
        }
        if (typeof counts !== 'undefined') {
            apiPayload['counts'] = counts;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof ref !== 'undefined') {
            apiPayload['ref'] = ref;
        }
        if (typeof state !== 'undefined') {
            apiPayload['state'] = state;
        }
        if (typeof step !== 'undefined') {
            apiPayload['step'] = step;
        }
        if (typeof surface !== 'undefined') {
            apiPayload['surface'] = surface;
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
     * With a valid preview token a draft is answered too, to whoever holds the token.
     *
     * @param {string} params.key - The tour's key.
     * @param {HelpSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {string} params.preview - A preview token.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpHelpTour>}
     */
    helpMyTour(params: { key: string, surface?: HelpSurface, lang?: string, preview?: string }): Promise<Models.HelpHelpTour> {
        Client.onlyParams(arguments, ['key', 'surface', 'lang', 'preview']);
        const key = params?.key;
        const surface = params?.surface;
        const lang = params?.lang;
        const preview = params?.preview;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/help/my/tours/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "preview", preview);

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
     * Every word has to be found. A hit in the title comes first. From two characters, at most 20 hits, and only what the caller may read.
     *
     * @param {HelpSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {string} params.q - What to look for.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpSearch>}
     */
    helpMySearch(params?: { surface?: HelpSurface, lang?: string, q?: string }): Promise<Models.HelpSearch> {
        Client.onlyParams(arguments, ['surface', 'lang', 'q']);
        const surface = params?.surface;
        const lang = params?.lang;
        const q = params?.q;


        const apiPath = '/v1/help/search';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "surface", surface);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "q", q);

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
