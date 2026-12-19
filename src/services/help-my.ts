import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { HelpAnchorsListSurface } from '../enums/help-anchors-list-surface';
import { Acting } from '../enums/acting';
import { HelpMyProgressKind } from '../enums/help-my-progress-kind';
import { HelpMyProgressState } from '../enums/help-my-progress-state';

export class HelpMy {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Everything a person needs in one call: whether the help is shown at all, the welcome, the start checklist with its state, the live articles and tours with the pages they belong to, the general contact and the form for requests. A guest has no checklist and no welcome. `visible: false` means the surface draws no help.
     *
     * @param {HelpAnchorsListSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {Acting} params.acting - `1` in a session a sales user opened for this buyer: no welcome.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MyHelp>}
     */
    helpMyGet(params?: { surface?: HelpAnchorsListSurface, lang?: string, acting?: Acting }): Promise<Models.MyHelp>;
    /**
     * Everything a person needs in one call: whether the help is shown at all, the welcome, the start checklist with its state, the live articles and tours with the pages they belong to, the general contact and the form for requests. A guest has no checklist and no welcome. `visible: false` means the surface draws no help.
     *
     * @param {HelpAnchorsListSurface} surface - Where the help is shown. Default `shop`.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {Acting} acting - `1` in a session a sales user opened for this buyer: no welcome.
     * @throws {RevenexxException}
     * @returns {Promise<Models.MyHelp>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpMyGet(surface?: HelpAnchorsListSurface, lang?: string, acting?: Acting): Promise<Models.MyHelp>;
    helpMyGet(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface, lang?: string, acting?: Acting } | HelpAnchorsListSurface,
        ...rest: [(string)?, (Acting)?]    
    ): Promise<Models.MyHelp> {
        let params: { surface?: HelpAnchorsListSurface, lang?: string, acting?: Acting };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst || 'lang' in paramsOrFirst || 'acting' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface, lang?: string, acting?: Acting };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface,
                lang: rest[0] as string,
                acting: rest[1] as Acting            
            };
        }
        
        const surface = params.surface;
        const lang = params.lang;
        const acting = params.acting;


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
     * @param {HelpAnchorsListSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpHelpArticle>}
     */
    helpMyArticle(params: { key: string, surface?: HelpAnchorsListSurface, lang?: string }): Promise<Models.HelpHelpArticle>;
    /**
     * The text is plain: blank lines between paragraphs, `- ` before a list item. Never markup.
     *
     * @param {string} key - The article's key.
     * @param {HelpAnchorsListSurface} surface - Where the help is shown. Default `shop`.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpHelpArticle>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpMyArticle(key: string, surface?: HelpAnchorsListSurface, lang?: string): Promise<Models.HelpHelpArticle>;
    helpMyArticle(
        paramsOrFirst: { key: string, surface?: HelpAnchorsListSurface, lang?: string } | string,
        ...rest: [(HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.HelpHelpArticle> {
        let params: { key: string, surface?: HelpAnchorsListSurface, lang?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, surface?: HelpAnchorsListSurface, lang?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                surface: rest[0] as HelpAnchorsListSurface,
                lang: rest[1] as string            
            };
        }
        
        const key = params.key;
        const surface = params.surface;
        const lang = params.lang;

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
     * @param {HelpMyProgressKind} params.kind - 
     * @param {string} params.ref - `welcome`, the tour's key or the checklist item's id.
     * @param {HelpMyProgressState} params.state - 
     * @param {boolean} params.acting - A sales user opened this session for the buyer.
     * @param {boolean} params.counts - With `acting`: let it count for the buyer. A welcome never does.
     * @param {number} params.step - The step reached, from 1.
     * @param {HelpAnchorsListSurface} params.surface - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpProgressStored>}
     */
    helpMyProgress(params: { kind: HelpMyProgressKind, ref: string, state: HelpMyProgressState, acting?: boolean, counts?: boolean, step?: number, surface?: HelpAnchorsListSurface, idempotencyKey?: string }): Promise<Models.HelpProgressStored>;
    /**
     * A guest, and a sales user showing the shop as a buyer without `counts`, store nothing and get `stored: false`. A completed tour stays completed.
     *
     * @param {HelpMyProgressKind} kind - 
     * @param {string} ref - `welcome`, the tour's key or the checklist item's id.
     * @param {HelpMyProgressState} state - 
     * @param {boolean} acting - A sales user opened this session for the buyer.
     * @param {boolean} counts - With `acting`: let it count for the buyer. A welcome never does.
     * @param {number} step - The step reached, from 1.
     * @param {HelpAnchorsListSurface} surface - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpProgressStored>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpMyProgress(kind: HelpMyProgressKind, ref: string, state: HelpMyProgressState, acting?: boolean, counts?: boolean, step?: number, surface?: HelpAnchorsListSurface, idempotencyKey?: string): Promise<Models.HelpProgressStored>;
    helpMyProgress(
        paramsOrFirst: { kind: HelpMyProgressKind, ref: string, state: HelpMyProgressState, acting?: boolean, counts?: boolean, step?: number, surface?: HelpAnchorsListSurface, idempotencyKey?: string } | HelpMyProgressKind,
        ...rest: [(string)?, (HelpMyProgressState)?, (boolean)?, (boolean)?, (number)?, (HelpAnchorsListSurface)?, (string)?]    
    ): Promise<Models.HelpProgressStored> {
        let params: { kind: HelpMyProgressKind, ref: string, state: HelpMyProgressState, acting?: boolean, counts?: boolean, step?: number, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('kind' in paramsOrFirst || 'ref' in paramsOrFirst || 'state' in paramsOrFirst || 'acting' in paramsOrFirst || 'counts' in paramsOrFirst || 'step' in paramsOrFirst || 'surface' in paramsOrFirst || 'idempotencyKey' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { kind: HelpMyProgressKind, ref: string, state: HelpMyProgressState, acting?: boolean, counts?: boolean, step?: number, surface?: HelpAnchorsListSurface, idempotencyKey?: string };
        } else {
            params = {
                kind: paramsOrFirst as HelpMyProgressKind,
                ref: rest[0] as string,
                state: rest[1] as HelpMyProgressState,
                acting: rest[2] as boolean,
                counts: rest[3] as boolean,
                step: rest[4] as number,
                surface: rest[5] as HelpAnchorsListSurface,
                idempotencyKey: rest[6] as string            
            };
        }
        
        const kind = params.kind;
        const ref = params.ref;
        const state = params.state;
        const acting = params.acting;
        const counts = params.counts;
        const step = params.step;
        const surface = params.surface;
        const idempotencyKey = params.idempotencyKey;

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
     * @param {HelpAnchorsListSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {string} params.preview - A preview token.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpHelpTour>}
     */
    helpMyTour(params: { key: string, surface?: HelpAnchorsListSurface, lang?: string, preview?: string }): Promise<Models.HelpHelpTour>;
    /**
     * With a valid preview token a draft is answered too, to whoever holds the token.
     *
     * @param {string} key - The tour's key.
     * @param {HelpAnchorsListSurface} surface - Where the help is shown. Default `shop`.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {string} preview - A preview token.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpHelpTour>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpMyTour(key: string, surface?: HelpAnchorsListSurface, lang?: string, preview?: string): Promise<Models.HelpHelpTour>;
    helpMyTour(
        paramsOrFirst: { key: string, surface?: HelpAnchorsListSurface, lang?: string, preview?: string } | string,
        ...rest: [(HelpAnchorsListSurface)?, (string)?, (string)?]    
    ): Promise<Models.HelpHelpTour> {
        let params: { key: string, surface?: HelpAnchorsListSurface, lang?: string, preview?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, surface?: HelpAnchorsListSurface, lang?: string, preview?: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                surface: rest[0] as HelpAnchorsListSurface,
                lang: rest[1] as string,
                preview: rest[2] as string            
            };
        }
        
        const key = params.key;
        const surface = params.surface;
        const lang = params.lang;
        const preview = params.preview;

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
     * @param {HelpAnchorsListSurface} params.surface - Where the help is shown. Default `shop`.
     * @param {string} params.lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {string} params.q - What to look for.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpSearch>}
     */
    helpMySearch(params?: { surface?: HelpAnchorsListSurface, lang?: string, q?: string }): Promise<Models.HelpSearch>;
    /**
     * Every word has to be found. A hit in the title comes first. From two characters, at most 20 hits, and only what the caller may read.
     *
     * @param {HelpAnchorsListSurface} surface - Where the help is shown. Default `shop`.
     * @param {string} lang - The language, e.g. `de` or `de-DE`. A missing text answers in English, then German.
     * @param {string} q - What to look for.
     * @throws {RevenexxException}
     * @returns {Promise<Models.HelpSearch>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    helpMySearch(surface?: HelpAnchorsListSurface, lang?: string, q?: string): Promise<Models.HelpSearch>;
    helpMySearch(
        paramsOrFirst?: { surface?: HelpAnchorsListSurface, lang?: string, q?: string } | HelpAnchorsListSurface,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.HelpSearch> {
        let params: { surface?: HelpAnchorsListSurface, lang?: string, q?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('surface' in paramsOrFirst || 'lang' in paramsOrFirst || 'q' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { surface?: HelpAnchorsListSurface, lang?: string, q?: string };
        } else {
            params = {
                surface: paramsOrFirst as HelpAnchorsListSurface,
                lang: rest[0] as string,
                q: rest[1] as string            
            };
        }
        
        const surface = params.surface;
        const lang = params.lang;
        const q = params.q;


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
