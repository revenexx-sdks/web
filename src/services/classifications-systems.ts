import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { ClassificationsSystemsOptionsKind } from '../enums/classifications-systems-options-kind';

export class ClassificationsSystems {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The classes of the release in use that match, with the tenant's labels laid over and its hidden classes left out. Own classes that match come first, on the first page only; `page.total` counts both. A page may hold fewer than `per_page` standard classes when some were hidden (`page.hidden` says how many). When the service cannot be reached, the classes in the lookup table and the own classes answer, marked `standards_reachable: false`; a `parent` filter then finds own classes only.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.q - Text to find in a code, a label or a synonym.
     * @param {string} params.parent - Only the classes directly under this group or class.
     * @param {string} params.kind - Only this level: 'group', 'class', …
     * @param {string} params.release - Read this release (its id or its version) instead of the one in use. Must be a release offered to the tenant.
     * @param {string} params.lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @param {number} params.page - Page, from 1 (default 1).
     * @param {number} params.perPage - Classes per page of the standard (default 100, max 500).
     * @param {boolean} params.includeHidden - true puts the entries the tenant hid back into the answer, marked `hidden: true` — for the screen that unhides them. Default false.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ClassSearch>}
     */
    classificationsSystemsClasses(params: { system: string, q?: string, parent?: string, kind?: string, release?: string, lang?: string, page?: number, perPage?: number, includeHidden?: boolean }): Promise<Models.ClassSearch>;
    /**
     * The classes of the release in use that match, with the tenant's labels laid over and its hidden classes left out. Own classes that match come first, on the first page only; `page.total` counts both. A page may hold fewer than `per_page` standard classes when some were hidden (`page.hidden` says how many). When the service cannot be reached, the classes in the lookup table and the own classes answer, marked `standards_reachable: false`; a `parent` filter then finds own classes only.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} q - Text to find in a code, a label or a synonym.
     * @param {string} parent - Only the classes directly under this group or class.
     * @param {string} kind - Only this level: 'group', 'class', …
     * @param {string} release - Read this release (its id or its version) instead of the one in use. Must be a release offered to the tenant.
     * @param {string} lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @param {number} page - Page, from 1 (default 1).
     * @param {number} perPage - Classes per page of the standard (default 100, max 500).
     * @param {boolean} includeHidden - true puts the entries the tenant hid back into the answer, marked `hidden: true` — for the screen that unhides them. Default false.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ClassSearch>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsSystemsClasses(system: string, q?: string, parent?: string, kind?: string, release?: string, lang?: string, page?: number, perPage?: number, includeHidden?: boolean): Promise<Models.ClassSearch>;
    classificationsSystemsClasses(
        paramsOrFirst: { system: string, q?: string, parent?: string, kind?: string, release?: string, lang?: string, page?: number, perPage?: number, includeHidden?: boolean } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (boolean)?]    
    ): Promise<Models.ClassSearch> {
        let params: { system: string, q?: string, parent?: string, kind?: string, release?: string, lang?: string, page?: number, perPage?: number, includeHidden?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, q?: string, parent?: string, kind?: string, release?: string, lang?: string, page?: number, perPage?: number, includeHidden?: boolean };
        } else {
            params = {
                system: paramsOrFirst as string,
                q: rest[0] as string,
                parent: rest[1] as string,
                kind: rest[2] as string,
                release: rest[3] as string,
                lang: rest[4] as string,
                page: rest[5] as number,
                perPage: rest[6] as number,
                includeHidden: rest[7] as boolean            
            };
        }
        
        const system = params.system;
        const q = params.q;
        const parent = params.parent;
        const kind = params.kind;
        const release = params.release;
        const lang = params.lang;
        const page = params.page;
        const perPage = params.perPage;
        const includeHidden = params.includeHidden;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/systems/{system}/classes'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "q", q);
        Client.appendQuery(uri, "parent", parent);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "release", release);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "include_hidden", includeHidden);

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
     * Up to 500 classes in one call, each as the single class read answers it (the tenant's labels laid over, hidden features and values left out, own features after the standard's, own classes with their own features) — without the class it hangs under. The standard is read once for all of them and each kind of adaptation once. `missing` names the codes neither the release nor the own classes hold. `adaptations_version` changes when an own label or a hidden entry of the standard does: a caller that keeps classes for a while (an import, from chunk to chunk) reads them again when it changes. An empty `codes` answers the version alone. Reads only.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string[]} params.codes - 
     * @param {boolean} params.includeHidden - 
     * @param {string[]} params.languages - 
     * @param {string} params.release - Read this release instead of the one in use.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdaptedClasses>}
     */
    classificationsSystemsClassesBatch(params: { system: string, codes?: string[], includeHidden?: boolean, languages?: string[], release?: string, idempotencyKey?: string }): Promise<Models.AdaptedClasses>;
    /**
     * Up to 500 classes in one call, each as the single class read answers it (the tenant's labels laid over, hidden features and values left out, own features after the standard's, own classes with their own features) — without the class it hangs under. The standard is read once for all of them and each kind of adaptation once. `missing` names the codes neither the release nor the own classes hold. `adaptations_version` changes when an own label or a hidden entry of the standard does: a caller that keeps classes for a while (an import, from chunk to chunk) reads them again when it changes. An empty `codes` answers the version alone. Reads only.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string[]} codes - 
     * @param {boolean} includeHidden - 
     * @param {string[]} languages - 
     * @param {string} release - Read this release instead of the one in use.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdaptedClasses>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsSystemsClassesBatch(system: string, codes?: string[], includeHidden?: boolean, languages?: string[], release?: string, idempotencyKey?: string): Promise<Models.AdaptedClasses>;
    classificationsSystemsClassesBatch(
        paramsOrFirst: { system: string, codes?: string[], includeHidden?: boolean, languages?: string[], release?: string, idempotencyKey?: string } | string,
        ...rest: [(string[])?, (boolean)?, (string[])?, (string)?, (string)?]    
    ): Promise<Models.AdaptedClasses> {
        let params: { system: string, codes?: string[], includeHidden?: boolean, languages?: string[], release?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, codes?: string[], includeHidden?: boolean, languages?: string[], release?: string, idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                codes: rest[0] as string[],
                includeHidden: rest[1] as boolean,
                languages: rest[2] as string[],
                release: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const system = params.system;
        const codes = params.codes;
        const includeHidden = params.includeHidden;
        const languages = params.languages;
        const release = params.release;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/systems/{system}/classes/batch'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        if (typeof codes !== 'undefined') {
            apiPayload['codes'] = codes;
        }
        if (typeof includeHidden !== 'undefined') {
            apiPayload['include_hidden'] = includeHidden;
        }
        if (typeof languages !== 'undefined') {
            apiPayload['languages'] = languages;
        }
        if (typeof release !== 'undefined') {
            apiPayload['release'] = release;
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
     * A class and the features it asks for in the release, each with its data type, unit and allowed values — the form a product is classified in. The tenant's labels are laid over, hidden features and values removed, and the tenant's own features follow the standard's, ordered by their `sort`. An own class answers with its own features only. A hidden class read directly is answered, marked `hidden`.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.classCode - A class (or group) of the system — the standard's own code, or the code of an own class.
     * @param {string} params.release - Read this release (its id or its version) instead of the one in use. Must be a release offered to the tenant.
     * @param {string} params.lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @param {boolean} params.includeHidden - true puts the entries the tenant hid back into the answer, marked `hidden: true` — for the screen that unhides them. Default false.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdaptedClassWithFeatures>}
     */
    classificationsSystemsClass(params: { system: string, classCode: string, release?: string, lang?: string, includeHidden?: boolean }): Promise<Models.AdaptedClassWithFeatures>;
    /**
     * A class and the features it asks for in the release, each with its data type, unit and allowed values — the form a product is classified in. The tenant's labels are laid over, hidden features and values removed, and the tenant's own features follow the standard's, ordered by their `sort`. An own class answers with its own features only. A hidden class read directly is answered, marked `hidden`.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} classCode - A class (or group) of the system — the standard's own code, or the code of an own class.
     * @param {string} release - Read this release (its id or its version) instead of the one in use. Must be a release offered to the tenant.
     * @param {string} lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @param {boolean} includeHidden - true puts the entries the tenant hid back into the answer, marked `hidden: true` — for the screen that unhides them. Default false.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AdaptedClassWithFeatures>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsSystemsClass(system: string, classCode: string, release?: string, lang?: string, includeHidden?: boolean): Promise<Models.AdaptedClassWithFeatures>;
    classificationsSystemsClass(
        paramsOrFirst: { system: string, classCode: string, release?: string, lang?: string, includeHidden?: boolean } | string,
        ...rest: [(string)?, (string)?, (string)?, (boolean)?]    
    ): Promise<Models.AdaptedClassWithFeatures> {
        let params: { system: string, classCode: string, release?: string, lang?: string, includeHidden?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, classCode: string, release?: string, lang?: string, includeHidden?: boolean };
        } else {
            params = {
                system: paramsOrFirst as string,
                classCode: rest[0] as string,
                release: rest[1] as string,
                lang: rest[2] as string,
                includeHidden: rest[3] as boolean            
            };
        }
        
        const system = params.system;
        const classCode = params.classCode;
        const release = params.release;
        const lang = params.lang;
        const includeHidden = params.includeHidden;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }
        if (typeof classCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "classCode"');
        }

        const apiPath = '/v1/classifications/systems/{system}/classes/{class_code}'.replace('{system}', encodeURIComponent(Client.simpleValue(system))).replace('{class_code}', encodeURIComponent(Client.simpleValue(classCode)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "release", release);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "include_hidden", includeHidden);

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
     * The allowed values of one feature in one class, adapted like the class read, for a select that loads its options as the user types.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} params.classCode - A class (or group) of the system — the standard's own code, or the code of an own class.
     * @param {string} params.featureCode - A feature the class carries — the standard's code, or an own feature's.
     * @param {string} params.q - Text to find in a value's code or label.
     * @param {number} params.limit - Values per page (default 100, max 500).
     * @param {number} params.offset - Values to skip (default 0).
     * @param {string} params.release - Read this release (its id or its version) instead of the one in use. Must be a release offered to the tenant.
     * @param {string} params.lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @param {boolean} params.includeHidden - true puts the entries the tenant hid back into the answer, marked `hidden: true` — for the screen that unhides them. Default false.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FeatureValues>}
     */
    classificationsSystemsValues(params: { system: string, classCode: string, featureCode: string, q?: string, limit?: number, offset?: number, release?: string, lang?: string, includeHidden?: boolean }): Promise<Models.FeatureValues>;
    /**
     * The allowed values of one feature in one class, adapted like the class read, for a select that loads its options as the user types.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string} classCode - A class (or group) of the system — the standard's own code, or the code of an own class.
     * @param {string} featureCode - A feature the class carries — the standard's code, or an own feature's.
     * @param {string} q - Text to find in a value's code or label.
     * @param {number} limit - Values per page (default 100, max 500).
     * @param {number} offset - Values to skip (default 0).
     * @param {string} release - Read this release (its id or its version) instead of the one in use. Must be a release offered to the tenant.
     * @param {string} lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @param {boolean} includeHidden - true puts the entries the tenant hid back into the answer, marked `hidden: true` — for the screen that unhides them. Default false.
     * @throws {RevenexxException}
     * @returns {Promise<Models.FeatureValues>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsSystemsValues(system: string, classCode: string, featureCode: string, q?: string, limit?: number, offset?: number, release?: string, lang?: string, includeHidden?: boolean): Promise<Models.FeatureValues>;
    classificationsSystemsValues(
        paramsOrFirst: { system: string, classCode: string, featureCode: string, q?: string, limit?: number, offset?: number, release?: string, lang?: string, includeHidden?: boolean } | string,
        ...rest: [(string)?, (string)?, (string)?, (number)?, (number)?, (string)?, (string)?, (boolean)?]    
    ): Promise<Models.FeatureValues> {
        let params: { system: string, classCode: string, featureCode: string, q?: string, limit?: number, offset?: number, release?: string, lang?: string, includeHidden?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, classCode: string, featureCode: string, q?: string, limit?: number, offset?: number, release?: string, lang?: string, includeHidden?: boolean };
        } else {
            params = {
                system: paramsOrFirst as string,
                classCode: rest[0] as string,
                featureCode: rest[1] as string,
                q: rest[2] as string,
                limit: rest[3] as number,
                offset: rest[4] as number,
                release: rest[5] as string,
                lang: rest[6] as string,
                includeHidden: rest[7] as boolean            
            };
        }
        
        const system = params.system;
        const classCode = params.classCode;
        const featureCode = params.featureCode;
        const q = params.q;
        const limit = params.limit;
        const offset = params.offset;
        const release = params.release;
        const lang = params.lang;
        const includeHidden = params.includeHidden;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }
        if (typeof classCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "classCode"');
        }
        if (typeof featureCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "featureCode"');
        }

        const apiPath = '/v1/classifications/systems/{system}/classes/{class_code}/features/{feature_code}/values'.replace('{system}', encodeURIComponent(Client.simpleValue(system))).replace('{class_code}', encodeURIComponent(Client.simpleValue(classCode))).replace('{feature_code}', encodeURIComponent(Client.simpleValue(featureCode)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "q", q);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "release", release);
        Client.appendQuery(uri, "lang", lang);
        Client.appendQuery(uri, "include_hidden", includeHidden);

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
     * The codes of the release in use as choices for a picker that searches as the operator types: `code`, `label` (per language, the tenant's own labels laid over) and `description` (the code again, for the line beside the name). Own classes, features and values come with the standard's, marked `origin: own`. Hidden entries are offered too, marked. During an outage classes answer from the lookup table and the own classes (`standards_reachable: false`); the other kinds are a 503.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {ClassificationsSystemsOptionsKind} params.kind - What to offer: 'class' (default), 'feature', 'value' or 'unit'.
     * @param {string} params.q - Text to find in a code or a label (a class also by a synonym).
     * @param {string} params.xclass - With kind 'feature': only the features this class asks for. With kind 'value': only the values this class allows — of `feature` when it is named, else of any of its features.
     * @param {string} params.feature - With kind 'value': only the values of this feature.
     * @param {number} params.limit - Choices to answer (default 50, max 200).
     * @param {string} params.lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CodeChoices>}
     */
    classificationsSystemsOptions(params: { system: string, kind?: ClassificationsSystemsOptionsKind, q?: string, xclass?: string, feature?: string, limit?: number, lang?: string }): Promise<Models.CodeChoices>;
    /**
     * The codes of the release in use as choices for a picker that searches as the operator types: `code`, `label` (per language, the tenant's own labels laid over) and `description` (the code again, for the line beside the name). Own classes, features and values come with the standard's, marked `origin: own`. Hidden entries are offered too, marked. During an outage classes answer from the lookup table and the own classes (`standards_reachable: false`); the other kinds are a 503.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {ClassificationsSystemsOptionsKind} kind - What to offer: 'class' (default), 'feature', 'value' or 'unit'.
     * @param {string} q - Text to find in a code or a label (a class also by a synonym).
     * @param {string} xclass - With kind 'feature': only the features this class asks for. With kind 'value': only the values this class allows — of `feature` when it is named, else of any of its features.
     * @param {string} feature - With kind 'value': only the values of this feature.
     * @param {number} limit - Choices to answer (default 50, max 200).
     * @param {string} lang - Languages to answer labels in, comma-separated. Absent: the languages in use for the standard.
     * @throws {RevenexxException}
     * @returns {Promise<Models.CodeChoices>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsSystemsOptions(system: string, kind?: ClassificationsSystemsOptionsKind, q?: string, xclass?: string, feature?: string, limit?: number, lang?: string): Promise<Models.CodeChoices>;
    classificationsSystemsOptions(
        paramsOrFirst: { system: string, kind?: ClassificationsSystemsOptionsKind, q?: string, xclass?: string, feature?: string, limit?: number, lang?: string } | string,
        ...rest: [(ClassificationsSystemsOptionsKind)?, (string)?, (string)?, (string)?, (number)?, (string)?]    
    ): Promise<Models.CodeChoices> {
        let params: { system: string, kind?: ClassificationsSystemsOptionsKind, q?: string, xclass?: string, feature?: string, limit?: number, lang?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, kind?: ClassificationsSystemsOptionsKind, q?: string, xclass?: string, feature?: string, limit?: number, lang?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                kind: rest[0] as ClassificationsSystemsOptionsKind,
                q: rest[1] as string,
                xclass: rest[2] as string,
                feature: rest[3] as string,
                limit: rest[4] as number,
                lang: rest[5] as string            
            };
        }
        
        const system = params.system;
        const kind = params.kind;
        const q = params.q;
        const xclass = params.xclass;
        const feature = params.feature;
        const limit = params.limit;
        const lang = params.lang;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/systems/{system}/options'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "q", q);
        Client.appendQuery(uri, "class", xclass);
        Client.appendQuery(uri, "feature", feature);
        Client.appendQuery(uri, "limit", limit);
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
     * Up to 5000 codes of classes, features, values and units in one call — for an import, and for the products app checking a value. Each code is answered found (with its adapted label, `origin`, `verified`, and `hidden` when the tenant hid it), missing (the release does not hold it), or unverified (the service could not be reached and the lookup table did not know it). Own classes, features and values are answered by this app. Every found code is recorded in the lookup table; a code that arrives during an outage is recorded as not verified rather than refused. Nothing is changed in the standard.
     *
     * @param {string} params.system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string[]} params.classes - 
     * @param {string[]} params.features - 
     * @param {string[]} params.languages - 
     * @param {string} params.release - Read this release instead of the one in use.
     * @param {string[]} params.units - 
     * @param {string[]} params.values - 
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Resolution>}
     */
    classificationsSystemsResolve(params: { system: string, classes?: string[], features?: string[], languages?: string[], release?: string, units?: string[], values?: string[], idempotencyKey?: string }): Promise<Models.Resolution>;
    /**
     * Up to 5000 codes of classes, features, values and units in one call — for an import, and for the products app checking a value. Each code is answered found (with its adapted label, `origin`, `verified`, and `hidden` when the tenant hid it), missing (the release does not hold it), or unverified (the service could not be reached and the lookup table did not know it). Own classes, features and values are answered by this app. Every found code is recorded in the lookup table; a code that arrives during an outage is recorded as not verified rather than refused. Nothing is changed in the standard.
     *
     * @param {string} system - The classification system, by its code: ETIM, ECLASS, UNSPSC, GS1_GPC, a revenexx standard or one of the tenant's own. Compared in capitals.
     * @param {string[]} classes - 
     * @param {string[]} features - 
     * @param {string[]} languages - 
     * @param {string} release - Read this release instead of the one in use.
     * @param {string[]} units - 
     * @param {string[]} values - 
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Resolution>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    classificationsSystemsResolve(system: string, classes?: string[], features?: string[], languages?: string[], release?: string, units?: string[], values?: string[], idempotencyKey?: string): Promise<Models.Resolution>;
    classificationsSystemsResolve(
        paramsOrFirst: { system: string, classes?: string[], features?: string[], languages?: string[], release?: string, units?: string[], values?: string[], idempotencyKey?: string } | string,
        ...rest: [(string[])?, (string[])?, (string[])?, (string)?, (string[])?, (string[])?, (string)?]    
    ): Promise<Models.Resolution> {
        let params: { system: string, classes?: string[], features?: string[], languages?: string[], release?: string, units?: string[], values?: string[], idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { system: string, classes?: string[], features?: string[], languages?: string[], release?: string, units?: string[], values?: string[], idempotencyKey?: string };
        } else {
            params = {
                system: paramsOrFirst as string,
                classes: rest[0] as string[],
                features: rest[1] as string[],
                languages: rest[2] as string[],
                release: rest[3] as string,
                units: rest[4] as string[],
                values: rest[5] as string[],
                idempotencyKey: rest[6] as string            
            };
        }
        
        const system = params.system;
        const classes = params.classes;
        const features = params.features;
        const languages = params.languages;
        const release = params.release;
        const units = params.units;
        const values = params.values;
        const idempotencyKey = params.idempotencyKey;

        if (typeof system === 'undefined') {
            throw new RevenexxException('Missing required parameter: "system"');
        }

        const apiPath = '/v1/classifications/systems/{system}/resolve'.replace('{system}', encodeURIComponent(Client.simpleValue(system)));
        const apiPayload: Payload = {};
        if (typeof classes !== 'undefined') {
            apiPayload['classes'] = classes;
        }
        if (typeof features !== 'undefined') {
            apiPayload['features'] = features;
        }
        if (typeof languages !== 'undefined') {
            apiPayload['languages'] = languages;
        }
        if (typeof release !== 'undefined') {
            apiPayload['release'] = release;
        }
        if (typeof units !== 'undefined') {
            apiPayload['units'] = units;
        }
        if (typeof values !== 'undefined') {
            apiPayload['values'] = values;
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
