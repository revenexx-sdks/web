import { Models } from './models';
import JSONbigModule from 'json-bigint';
const JSONbigParser = JSONbigModule({ storeAsString: false });
const JSONbigSerializer = JSONbigModule({ useNativeBigInt: true });

const MAX_SAFE = BigInt(Number.MAX_SAFE_INTEGER);
const MIN_SAFE = BigInt(Number.MIN_SAFE_INTEGER);
const MAX_INT64 = BigInt('9223372036854775807');
const MIN_INT64 = BigInt('-9223372036854775808');

function isBigNumber(value: any): boolean {
    return value !== null
        && typeof value === 'object'
        && value._isBigNumber === true
        && typeof value.isInteger === 'function'
        && typeof value.toFixed === 'function'
        && typeof value.toNumber === 'function';
}

function reviver(_key: string, value: any): any {
    if (isBigNumber(value)) {
        if (value.isInteger()) {
            const str = value.toFixed();
            const bi = BigInt(str);
            if (bi >= MIN_SAFE && bi <= MAX_SAFE) {
                return Number(str);
            }
            if (bi >= MIN_INT64 && bi <= MAX_INT64) {
                return bi;
            }
            return value.toNumber();
        }
        return value.toNumber();
    }
    return value;
}

const JSONbig = {
    parse: (text: string) => JSONbigParser.parse(text, reviver),
    stringify: JSONbigSerializer.stringify
};

/**
 * Payload type representing a key-value pair with string keys and any values.
 */
type Payload = {
    [key: string]: any;
}

/**
 * Headers type representing a key-value pair with string keys and string values.
 */
/** One node of an XML body's shape (from the schema's `xml` objects). */
export type XmlNode = {
    /** The type: object, array, string, integer, number, boolean or any. */
    t?: string;
    /** The element or attribute name (`xml.name`). */
    n?: string;
    /** The namespace (`xml.namespace`). */
    ns?: string;
    /** The prefix (`xml.prefix`). */
    p?: string;
    /** The node kind (`xml.nodeType`, `xml.attribute`): element, attribute, text, cdata or none. */
    k?: string;
    /** Whether a list is wrapped in an element of its own (`xml.wrapped`). */
    w?: boolean;
    /** A component in `defs`. */
    ref?: string;
    props?: { [key: string]: XmlNode };
    items?: XmlNode;
    /** Whether an object takes keys beyond its properties. */
    ap?: boolean;
};

/** How an XML body maps onto its schema. */
export type XmlShape = { root: XmlNode; defs?: { [name: string]: XmlNode } };

/** One element of a parsed XML document. */
export type XmlElement = { name: string; attrs: { [name: string]: string }; children: XmlElement[]; text: string };

/** One Server-Sent Event of a streamed response. */
export type ServerSentEvent = {
    /** The event type (`event:`), when the server names one. */
    event?: string;
    /** The data lines (`data:`), joined by newlines. */
    data: string;
    /** The event id (`id:`). */
    id?: string;
    /** The reconnection time the server asks for, in milliseconds (`retry:`). */
    retry?: number;
};

type Headers = {
    [key: string]: string;
}

/**
 * Type representing upload progress information.
 */
type UploadProgress = {
    /**
     * Identifier for the upload progress.
     */
    $id: string;

    /**
     * Current progress of the upload (in percentage).
     */
    progress: number;

    /**
     * Total size uploaded (in bytes) during the upload process.
     */
    sizeUploaded: number;

    /**
     * Total number of chunks that need to be uploaded.
     */
    chunksTotal: number;

    /**
     * Number of chunks that have been successfully uploaded.
     */
    chunksUploaded: number;
}

/**
 * Exception thrown by the  package
 */
class RevenexxException extends Error {
    /**
     * The error code associated with the exception.
     */
    code: number;

    /**
     * The response string associated with the exception.
     */
    response: string;

    /**
     * Error type.
     * See [Error Types](https://revenexx.com/docs/response-codes#errorTypes) for more information.
     */
    type: string;

    /**
     * Initializes a Revenexx Exception.
     *
     * @param {string} message - The error message.
     * @param {number} code - The error code. Default is 0.
     * @param {string} type - The error type. Default is an empty string.
     * @param {string} response - The response string. Default is an empty string.
     */
    constructor(message: string, code: number = 0, type: string = '', response: string = '') {
        super(message);
        this.name = 'RevenexxException';
        this.message = message;
        this.code = code;
        this.type = type;
        this.response = response;
    }
}

/**
 * Client that handles requests to Revenexx
 */
class Client {

    /**
     * Holds configuration such as project.
     */
    config: {
        endpoint: string;
        tenant: string;
        market: string;
        apikeyauth: string;
        bearerauth: string;
    } = {
        endpoint: 'https://api.revenexx.com',
        tenant: '',
        market: '',
        apikeyauth: '',
        bearerauth: '',
    };
    /**
     * Query parameters sent with every request (API keys passed in the query).
     */
    query: { [key: string]: string } = {};

    /**
     * Cookies sent with every request (API keys passed as a cookie). Browsers
     * do not let a script set the Cookie header; there the browser's own
     * cookies are sent instead.
     */
    cookies: { [key: string]: string } = {};

    /**
     * Names of the headers that carry credentials (set by the security
     * scheme setters), left out of operations that take none.
     */
    credentialHeaders: Set<string> = new Set();

    /** Set on the copy `anonymous()` returns. */
    private anonymousRequest = false;

    /** `user:password` for HTTP Digest, answered when the server challenges. */
    digest: string | null = null;

    /**
     * Status and headers of the last response (rate limits, ETags, request
     * ids). Shared with the copies `anonymous()` makes.
     */
    readonly lastResponse: { status: number, headers: { [name: string]: string } } = { status: 0, headers: {} };

    static base64(value: string): string {
        const bytes = new TextEncoder().encode(value);
        let binary = '';
        bytes.forEach((b) => { binary += String.fromCharCode(b); });
        return btoa(binary);
    }

    /**
     * Custom headers for API requests.
     */
    headers: Headers = {
        'x-sdk-name': 'Revenexx Web',
        'x-sdk-platform': '',
        'x-sdk-language': 'web',
        'x-sdk-version': '0.19.0',
    };

    /**
     * Set Endpoint
     *
     * Your project endpoint
     *
     * @param {string} endpoint
     *
     * @returns {this}
     */
    setEndpoint(endpoint: string): this {
        if (!endpoint || typeof endpoint !== 'string') {
            throw new RevenexxException('Endpoint must be a valid string');
        }

        if (!endpoint.startsWith('http://') && !endpoint.startsWith('https://')) {
            throw new RevenexxException('Invalid endpoint URL: ' + endpoint);
        }

        this.config.endpoint = endpoint;

        return this;
    }

    /**
     * Set Tenant
     *
     * The tenant slug your requests are scoped to, sent as the
     * X-Revenexx-Tenant header on every request.
     *
     * @param value string
     *
     * @return {this}
     */
    setTenant(value: string): this {
        this.headers['X-Revenexx-Tenant'] = value;
        this.config.tenant = value;
        return this;
    }

    /**
     * Set Market
     *
     * The active market slug to scope requests to, sent as the
     * X-Revenexx-Market header. Optional — omit it to see only global rows.
     *
     * @param value string
     *
     * @return {this}
     */
    setMarket(value: string): this {
        this.headers['X-Revenexx-Market'] = value;
        this.config.market = value;
        return this;
    }

    /**
     * Set Client Id
     *
     * The id of the public client the app is, e.g. `sales-companion`, sent
     * as the X-Revenexx-Client header. The calls that need it (device
     * registration) read it from here rather than taking it per call.
     *
     * @param value string
     *
     * @return {this}
     */
    setClientId(value: string): this {
        this.headers['X-Revenexx-Client'] = value;
        return this;
    }

    /**
     * Set ApiKeyAuth
     *
     * A gateway-managed scoped API key (rvxk_…).
     *
     * @param value string
     *
     * @return {this}
     */
    setApiKeyAuth(value: string): this {
        this.headers["X-Revenexx-Api-Key"] = value;
        this.credentialHeaders.add("X-Revenexx-Api-Key");
        this.config.apikeyauth = value;
        return this;
    }
    /**
     * Set BearerAuth
     *
     * A Zitadel-issued JWT (Cockpit / interactive callers).
     *
     * @param value string
     *
     * @return {this}
     */
    setBearerAuth(value: string): this {
        this.headers['Authorization'] = value.toLowerCase().startsWith('bearer ') ? value : `Bearer ${value}`;
        this.credentialHeaders.add('Authorization');
        this.config.bearerauth = value;
        return this;
    }

    prepareRequest(method: string, url: URL, headers: Headers = {}, params?: any): { uri: string, options: RequestInit } {
        method = method.toUpperCase();

        headers = Object.assign({}, this.headers, headers);

        const options: RequestInit = {
            method,
            headers,
        };

        // An operation without credentials sends no browser cookies either.
        options.credentials = this.anonymousRequest ? 'omit' : 'include';

        for (const [key, value] of Object.entries(this.query)) {
            if (!url.searchParams.has(key)) {
                url.searchParams.append(key, value);
            }
        }

        const contentType = String(headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();

        if (method === 'GET' || method === 'HEAD') {
            if (params && typeof params === 'object') {
                for (const [key, value] of Object.entries(Client.flatten(params))) {
                    url.searchParams.append(key, value);
                }
            }
        } else if (typeof params === 'undefined') {
            // An optional body the caller left out: nothing is sent.
            delete headers['content-type'];
        } else if (contentType === 'multipart/form-data') {
            // Built as one Blob under a boundary of its own, never as FormData:
            // fetch re-encodes a FormData for a 307/308 redirect under a new
            // boundary but keeps the first content-type (Node 22's fetch does), so
            // the server could not read the upload sent again.
            const { body, type } = Client.multipartBody(params ?? {});
            options.body = body;
            headers['content-type'] = type;
        } else if (contentType === 'application/x-www-form-urlencoded') {
            // Fields serialize as form query parameters do (`style: form`).
            const form = new URL('http://form.invalid');
            for (const [key, value] of Object.entries(params ?? {})) {
                if (value && (value as any)[Client.FORM_FIELD]) {
                    Client.appendQuery(form, key, (value as any).value, (value as any).style, (value as any).explode);
                } else {
                    Client.appendQuery(form, key, value);
                }
            }
            options.body = form.searchParams.toString();
        } else if (/^application\/(jsonl|x-ndjson|x-jsonlines|jsonlines|json-seq)$|\+(jsonl|json-seq)$/.test(contentType)) {
            // One JSON value per line (a JSON text sequence starts each with RS).
            const prefix = contentType.endsWith('json-seq') ? '\u001e' : '';
            options.body = (Array.isArray(params) ? params : [params]).map((item: any) => prefix + JSONbig.stringify(item)).join('\n') + '\n';
        } else if (contentType === 'application/json' || contentType.endsWith('+json') || contentType.endsWith('/json')) {
            options.body = JSONbig.stringify(params);
        } else if ((contentType.startsWith('text/') || contentType.endsWith('+xml') || contentType === 'application/xml') && !(params instanceof Blob || params instanceof ArrayBuffer || ArrayBuffer.isView(params))) {
            // Text is sent as text; a file or bytes for a text type go as they are (below).
            options.body = String(params ?? '');
        } else if (contentType !== '') {
            // Raw bytes: a Blob or File (whose own type, when it has one, is
            // the Content-Type), an ArrayBuffer, a typed array or a string.
            if (params instanceof Blob && params.type) {
                headers['content-type'] = params.type;
            }
            options.body = params as RequestInit["body"];
        }

        return { uri: Client.serializeUrl(url), options };
    }

    /** A value as one form field: strings as they are, everything else as JSON. */
    static formValue(value: any): string {
        if (typeof value === 'string') {
            return value;
        }
        if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
            return String(value);
        }
        return JSONbig.stringify(value);
    }

    /**
     * Adds a query parameter as the OpenAPI document serializes it (`style`
     * and `explode`): `form` (the default) repeats an exploded array
     * (`a=1&a=2`) and spreads an exploded object (`x=1&y=2`), unexploded they
     * become one comma-separated value; `spaceDelimited` and `pipeDelimited`
     * join arrays; `deepObject` writes `a[x]=1`. `json` sends the value as
     * JSON (a parameter described by `content`).
     */
    static appendQuery(url: URL, name: string, value: any, style: string = 'form', explode: boolean = true, json: boolean = false, reserved: boolean = false): void {
        if (typeof value === 'undefined') {
            return;
        }
        if (reserved) {
            const names = Client.reservedQuery.get(url) ?? new Set<string>();
            names.add(name);
            Client.reservedQuery.set(url, names);
        }
        if (json) {
            url.searchParams.append(name, JSONbig.stringify(value));
            return;
        }
        const scalar = (v: any): string => v === null ? '' : (typeof v === 'object' ? JSONbig.stringify(v) : String(v));
        if (Array.isArray(value)) {
            if (style === 'form' && explode) {
                for (const item of value) {
                    url.searchParams.append(name, scalar(item));
                }
                return;
            }
            const separator = style === 'spaceDelimited' ? ' ' : (style === 'pipeDelimited' ? '|' : (style === 'tabDelimited' ? '\t' : ','));
            url.searchParams.append(name, value.map(scalar).join(separator));
            return;
        }
        if (value !== null && typeof value === 'object') {
            const entries = Object.entries(value).filter(([, v]) => typeof v !== 'undefined');
            if (style === 'deepObject') {
                for (const [key, v] of entries) {
                    url.searchParams.append(`${name}[${key}]`, scalar(v));
                }
                return;
            }
            if (explode) {
                for (const [key, v] of entries) {
                    url.searchParams.append(key, scalar(v));
                }
                return;
            }
            url.searchParams.append(name, entries.map(([key, v]) => `${key},${scalar(v)}`).join(','));
            return;
        }
        url.searchParams.append(name, scalar(value));
    }

    /** Query parameters sent with `allowReserved`, per URL. */
    private static reservedQuery: WeakMap<URL, Set<string>> = new WeakMap();

    /**
     * The URL as sent: parameters with `allowReserved` keep RFC 3986
     * reserved characters (`/`, `?`, `:` …) as they are.
     */
    static serializeUrl(url: URL): string {
        const reserved = Client.reservedQuery.get(url);
        if (!reserved || reserved.size === 0) {
            return url.toString();
        }
        const pairs: string[] = [];
        url.searchParams.forEach((value, key) => {
            pairs.push(reserved.has(key)
                ? `${encodeURIComponent(key)}=${encodeURI(value).replace(/%5B/g, '[').replace(/%5D/g, ']')}`
                : new URLSearchParams([[key, value]]).toString());
        });
        const query = pairs.join('&');
        return `${url.origin}${url.pathname}${query ? '?' + query : ''}${url.hash}`;
    }

    /**
     * The Authorization value answering an HTTP Digest challenge (RFC 7616:
     * MD5, SHA-256 and their -sess variants, qop `auth` or none).
     */
    /**
     * The message of an error response: its `error` or `message` (a string,
     * or an object carrying one), an RFC 7807 `detail` / `title`, else the body.
     */
    static errorMessage(data: any, text: string): string {
        const pick = (value: any): string | undefined => (typeof value === 'string' ? value : value && typeof value === 'object' && typeof value.message === 'string' ? value.message : undefined);
        return pick(data?.error) ?? pick(data?.message) ?? pick(data?.detail) ?? pick(data?.title) ?? text;
    }

    static async digestAuthorization(credentials: string, method: string, uri: string, challenge: string): Promise<string> {
        const params: { [key: string]: string } = {};
        const pattern = /([a-z0-9_-]+)\s*=\s*(?:"((?:[^"\\]|\\.)*)"|([^,\s]*))/gi;
        const text = challenge.replace(/^\s*digest\s+/i, '');
        let match: RegExpExecArray | null;
        while ((match = pattern.exec(text)) !== null) {
            params[match[1].toLowerCase()] = match[2] !== undefined ? match[2].replace(/\\(.)/g, '$1') : match[3];
        }
        const separator = credentials.indexOf(':');
        const user = separator < 0 ? credentials : credentials.slice(0, separator);
        const pass = separator < 0 ? '' : credentials.slice(separator + 1);
        const algorithm = (params.algorithm ?? 'MD5').toUpperCase();
        const hash = (value: string): Promise<string> => Client.digestHash(algorithm.startsWith('SHA-256') ? 'sha256' : 'md5', value);
        const cnonce = Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        const nc = '00000001';
        let ha1 = await hash(`${user}:${params.realm ?? ''}:${pass}`);
        if (algorithm.endsWith('-SESS')) {
            ha1 = await hash(`${ha1}:${params.nonce ?? ''}:${cnonce}`);
        }
        const ha2 = await hash(`${method.toUpperCase()}:${uri}`);
        const qop = (params.qop ?? '').split(',').map((q) => q.trim()).includes('auth') ? 'auth' : '';
        const response = await hash(qop ? `${ha1}:${params.nonce ?? ''}:${nc}:${cnonce}:${qop}:${ha2}` : `${ha1}:${params.nonce ?? ''}:${ha2}`);
        const parts = [`username="${user}"`, `realm="${params.realm ?? ''}"`, `nonce="${params.nonce ?? ''}"`, `uri="${uri}"`, `algorithm=${params.algorithm ?? 'MD5'}`, `response="${response}"`];
        if (qop) {
            parts.push(`qop=${qop}`, `nc=${nc}`, `cnonce="${cnonce}"`);
        }
        if (params.opaque !== undefined) {
            parts.push(`opaque="${params.opaque}"`);
        }
        return 'Digest ' + parts.join(', ');
    }

    /** Hex MD5 (no Web Crypto equivalent) or SHA-256 of a UTF-8 string. */
    private static async digestHash(algorithm: 'md5' | 'sha256', value: string): Promise<string> {
        const bytes = new TextEncoder().encode(value);
        const hex = (data: Uint8Array): string => Array.from(data).map((b) => b.toString(16).padStart(2, '0')).join('');
        if (algorithm === 'sha256') {
            return hex(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)));
        }
        const blocks = ((bytes.length + 8) >> 6) + 1;
        const words = new Array<number>(blocks * 16).fill(0);
        bytes.forEach((byte, i) => {
            words[i >> 2] |= byte << ((i % 4) * 8);
        });
        words[bytes.length >> 2] |= 0x80 << ((bytes.length % 4) * 8);
        words[blocks * 16 - 2] = (bytes.length * 8) | 0;
        const shifts = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
        const constants = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0);
        let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
        for (let block = 0; block < words.length; block += 16) {
            let a = a0, b = b0, c = c0, d = d0;
            for (let i = 0; i < 64; i++) {
                const round = i >> 4;
                const f = round === 0 ? (b & c) | (~b & d) : round === 1 ? (d & b) | (~d & c) : round === 2 ? b ^ c ^ d : c ^ (b | ~d);
                const g = round === 0 ? i : round === 1 ? (5 * i + 1) % 16 : round === 2 ? (3 * i + 5) % 16 : (7 * i) % 16;
                const s = shifts[round * 4 + (i % 4)];
                const x = (a + f + constants[i] + words[block + g]) | 0;
                a = d;
                d = c;
                c = b;
                b = (b + ((x << s) | (x >>> (32 - s)))) | 0;
            }
            a0 = (a0 + a) | 0;
            b0 = (b0 + b) | 0;
            c0 = (c0 + c) | 0;
            d0 = (d0 + d) | 0;
        }
        return hex(new Uint8Array(new Int32Array([a0, b0, c0, d0]).buffer));
    }

    /**
     * The same client for an operation that takes no credentials
     * (`security: []`): no credential header, query parameter or cookie.
     */
    anonymous(): this {
        const copy = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
        // Case-insensitive, and Authorization and Cookie always: a credential
        // set with addHeader() is stored lower-cased, beside the security setters.
        const credentials = new Set(['authorization', 'cookie', ...[...this.credentialHeaders].map((name) => name.toLowerCase())]);
        copy.headers = Object.fromEntries(Object.entries(this.headers).filter(([key]) => !credentials.has(key.toLowerCase())));
        copy.query = {};
        copy.cookies = {};
        copy.digest = null;
        copy.anonymousRequest = true;
        return copy;
    }

    /**
     * A multipart part with its own `encoding.contentType`: the value as a
     * blob of that type (JSON for a JSON type, text otherwise). A file keeps
     * its own type.
     */
    static part(value: any, type: string): any {
        if (typeof value === 'undefined' || value === null) {
            return value;
        }
        if (value instanceof Blob) {
            return { [Client.PART]: true, content: value, type };
        }
        const json = /[/+]json\b/.test(type);
        return { [Client.PART]: true, content: typeof value === 'string' && !json ? value : (json ? JSONbig.stringify(value) : String(value)), type };
    }

    /** Marks a value wrapped by part(). */
    static readonly PART = Symbol('part');

    /** Marks a value wrapped by formField(). */
    static readonly FORM_FIELD = Symbol('formField');

    /** A url-encoded field with its own `encoding.style` / `explode`. */
    static formField(value: any, style: string, explode: boolean): any {
        return typeof value === 'undefined' ? value : { [Client.FORM_FIELD]: true, value, style, explode };
    }

    /**
     * A multipart body built part by part, for what FormData cannot say: a
     * part's own Content-Type without a file name (a JSON object, a part
     * with `encoding.contentType`).
     */
    static multipartBody(params: { [key: string]: any }): { body: Blob, type: string } {
        const boundary = '----revenexx' + Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        const chunks: (string | Blob)[] = [];
        const quote = (v: string): string => v.replace(/"/g, '%22').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
        const add = (name: string, content: string | Blob, type?: string, filename?: string): void => {
            chunks.push(`--${boundary}\r\nContent-Disposition: form-data; name="${quote(name)}"${filename !== undefined ? `; filename="${quote(filename)}"` : ''}\r\n${type ? `Content-Type: ${type}\r\n` : ''}\r\n`, content, '\r\n');
        };
        const one = (name: string, value: any): void => {
            if (value && value[Client.PART]) {
                add(name, value.content, value.type, value.content instanceof Blob ? ((value.content as File).name ?? name) : undefined);
            } else if (value instanceof Blob) {
                add(name, value, value.type || 'application/octet-stream', (value as File).name ?? name);
            } else if (value !== null && typeof value === 'object') {
                // A complex value is sent as JSON, typed so (the spec's default).
                add(name, JSONbig.stringify(value), 'application/json');
            } else {
                add(name, Client.formValue(value));
            }
        };
        for (const [key, value] of Object.entries(params)) {
            if (typeof value === 'undefined') {
                continue;
            }
            if (Array.isArray(value)) {
                value.forEach((item) => one(`${key}[]`, item));
            } else {
                one(key, value);
            }
        }
        chunks.push(`--${boundary}--\r\n`);
        return { body: new Blob(chunks), type: `multipart/form-data; boundary=${boundary}` };
    }

    /**
     * A path parameter as the OpenAPI document serializes it: `simple`
     * (`a,b`), `label` (`.a,b`, exploded `.a.b`) or `matrix` (`;id=a,b`,
     * exploded `;id=a;id=b`); objects as `k,v` pairs (`k=v` exploded). Every
     * value is percent-encoded, the delimiters are not.
     */
    static pathValue(value: any, style: string = 'simple', explode: boolean = false, name: string = ''): string {
        const enc = (v: any): string => encodeURIComponent(v === null ? '' : (typeof v === 'object' ? JSONbig.stringify(v) : String(v)));
        const prefix = style === 'matrix' ? ';' : (style === 'label' ? '.' : '');
        const joiner = explode && style === 'label' ? '.' : ',';
        if (Array.isArray(value)) {
            if (style === 'matrix') {
                return explode ? value.map((v) => `;${name}=${enc(v)}`).join('') : `;${name}=${value.map(enc).join(',')}`;
            }
            return prefix + value.map(enc).join(joiner);
        }
        if (value !== null && typeof value === 'object') {
            const entries = Object.entries(value).filter(([, v]) => typeof v !== 'undefined');
            if (style === 'matrix') {
                return explode ? entries.map(([k, v]) => `;${enc(k)}=${enc(v)}`).join('') : `;${name}=${entries.map(([k, v]) => `${enc(k)},${enc(v)}`).join(',')}`;
            }
            return prefix + (explode ? entries.map(([k, v]) => `${enc(k)}=${enc(v)}`).join(joiner) : entries.map(([k, v]) => `${enc(k)},${enc(v)}`).join(','));
        }
        return style === 'matrix' ? `;${name}=${enc(value)}` : prefix + enc(value);
    }

    /**
     * The base URL of an operation with its own `servers`: an absolute URL
     * as it is, a relative one resolved against the client's endpoint.
     */
    static serverBase(endpoint: string, server: string): string {
        return new URL(server, endpoint.endsWith('/') ? endpoint : endpoint + '/').toString().replace(/\/$/, '');
    }

    /**
     * Refuses a call with positional arguments. TypeScript does that itself;
     * from plain JavaScript they would be dropped and the request sent without.
     * An object with one of the `names` is the params, whatever follows it (a
     * callback gets extra arguments); without one it has to be empty.
     */
    static onlyParams(args: ArrayLike<any>, names: string[]): void {
        const params = args[0] ?? {};
        const isObject = typeof params === 'object' && !Array.isArray(params);
        if (isObject && names.some((name) => name in params)) {
            return;
        }
        const proto = isObject ? Object.getPrototypeOf(params) : null;
        const isEmpty = isObject && (proto === null || Object.getPrototypeOf(proto) === null) && Object.values(params).every((value) => value === undefined);
        if (!isEmpty || Array.from(args).slice(1).some((arg) => arg !== undefined)) {
            throw new RevenexxException('Pass the arguments as one object of named parameters (' + names.join(', ') + '). Positional arguments are not supported.');
        }
    }

    /** A path or header parameter in the `simple` style: arrays and objects comma-separated. */
    static simpleValue(value: any, explode: boolean = false, json: boolean = false): string {
        if (json) {
            return JSONbig.stringify(value);
        }
        if (Array.isArray(value)) {
            return value.map((v) => String(v)).join(',');
        }
        if (value !== null && typeof value === 'object') {
            return Object.entries(value).map(([k, v]) => explode ? `${k}=${v}` : `${k},${v}`).join(',');
        }
        return String(value);
    }

    async chunkedUpload(method: string, url: URL, headers: Headers = {}, originalPayload: Payload = {}, onProgress: (progress: UploadProgress) => void, responseType = 'json') {
        const files = Object.values(originalPayload).flatMap((value) => Array.isArray(value) ? value : [value]).filter((value) => value instanceof Blob) as Blob[];
        const size = files.reduce((total, file) => total + file.size, 0);

        // The API takes one multipart body per upload. It has no chunked or
        // resumable protocol — no content-range, no upload id, no per-chunk
        // endpoint — so the whole file always goes in a single request.
        const response = await this.call(method, url, headers, originalPayload, responseType);

        if (onProgress && typeof onProgress === 'function') {
            onProgress({
                $id: response?.$id,
                progress: 100,
                sizeUploaded: size,
                chunksTotal: 1,
                chunksUploaded: 1
            });
        }

        return response;
    }

    async ping(): Promise<string> {
        return this.call('GET', new URL(this.config.endpoint + '/ping'));
    }

    /**
     * A value as an XML document, shaped by its schema's `xml` object:
     * element and attribute names, wrapped lists, namespaces and prefixes,
     * text and CDATA nodes (3.2 `nodeType`).
     */
    static toXml(value: any, shape: XmlShape): string {
        const defs = shape.defs ?? {};
        const resolve = (node: XmlNode): XmlNode => (node.ref ? { ...defs[node.ref], ...node, ref: undefined } : node);
        // Entities are spelled out at run time: a literal one in generated source reads as a templating bug.
        const entity = (name: string): string => '&' + name + ';';
        const esc = (text: string): string => text.replace(/&/g, entity('amp')).replace(/</g, entity('lt')).replace(/>/g, entity('gt')).replace(/"/g, entity('quot'));
        const scalar = (v: any): string => (v === null || typeof v === 'undefined' ? '' : typeof v === 'object' ? JSONbig.stringify(v) : String(v));
        const qname = (node: XmlNode, name: string): string => (node.p ? `${node.p}:` : '') + (node.n ?? name);
        const xmlns = (node: XmlNode): string => (node.ns ? ` xmlns${node.p ? `:${node.p}` : ''}="${esc(node.ns)}"` : '');
        const cdata = (text: string): string => `<![CDATA[${text.split(']]>').join(']]]]><![CDATA[>')}]]>`;
        // An object's attributes and content; a `none` property adds its own here.
        const inner = (v: any, node: XmlNode, declared: { [prefix: string]: string } = {}): [string, string] => {
            let attrs = '';
            let body = '';
            const props = node.props ?? {};
            for (const [key, raw] of Object.entries(props)) {
                const pv = v[key];
                if (typeof pv === 'undefined' || pv === null) {
                    continue;
                }
                const prop = resolve(raw);
                if (prop.k === 'attribute') {
                    // A namespaced attribute needs a prefix bound on its element.
                    let name = qname(prop, key);
                    if (prop.ns) {
                        let prefix = prop.p ?? 'ns';
                        while ((declared[prefix] ?? (node.p === prefix ? node.ns : undefined) ?? prop.ns) !== prop.ns) {
                            prefix += '1';
                        }
                        if (declared[prefix] === undefined && !(node.p === prefix && node.ns === prop.ns)) {
                            attrs += ` xmlns:${prefix}="${esc(prop.ns)}"`;
                        }
                        declared[prefix] = prop.ns;
                        name = `${prefix}:${prop.n ?? key}`;
                    }
                    attrs += ` ${name}="${esc(Array.isArray(pv) ? pv.map(scalar).join(' ') : scalar(pv))}"`;
                } else if (prop.k === 'text') {
                    body += esc(scalar(pv));
                } else if (prop.k === 'cdata') {
                    body += cdata(scalar(pv));
                } else if (prop.k === 'none' && prop.t !== 'array' && typeof pv === 'object') {
                    const [a, b] = inner(pv, prop, declared);
                    attrs += a;
                    body += b;
                } else {
                    body += write(pv, raw, key);
                }
            }
            if (!node.props || node.ap) {
                for (const [key, pv] of Object.entries(v)) {
                    if (!Object.prototype.hasOwnProperty.call(props, key)) {
                        body += write(pv, { t: 'any' }, key);
                    }
                }
            }
            return [attrs, body];
        };
        const write = (v: any, raw: XmlNode, name: string, top = false): string => {
            const node = resolve(raw);
            if (typeof v === 'undefined') {
                return '';
            }
            if (node.t === 'array' || Array.isArray(v)) {
                const list = Array.isArray(v) ? v : [v];
                const item = node.items ?? { t: 'any' };
                // A list is a run of item elements; wrapped, inside one element
                // named like the list (a document always has one root).
                if (node.w || node.k === 'element' || top) {
                    const own = node.n ?? name;
                    const tag = qname(node, own);
                    return `<${tag}${xmlns(node)}>${list.map((x) => write(x, item, own)).join('')}</${tag}>`;
                }
                return list.map((x) => write(x, item, name)).join('');
            }
            const tag = qname(node, name);
            if (v !== null && typeof v === 'object' && (node.t === 'object' || node.t === 'any')) {
                const [attrs, body] = inner(v, node);
                return `<${tag}${xmlns(node)}${attrs}>${body}</${tag}>`;
            }
            return `<${tag}${xmlns(node)}>${node.k === 'cdata' ? cdata(scalar(v)) : esc(scalar(v))}</${tag}>`;
        };
        return '<?xml version="1.0" encoding="UTF-8"?>' + write(value, shape.root, shape.root.n ?? 'root', true);
    }

    /**
     * An XML document read into its schema's shape (the reverse of toXml):
     * typed values, lists from repeated or wrapped elements, attributes and
     * text nodes. Elements match by local name, whatever their prefix.
     */
    static fromXml(text: string, shape: XmlShape): any {
        const defs = shape.defs ?? {};
        const resolve = (node: XmlNode): XmlNode => (node.ref ? { ...defs[node.ref], ...node, ref: undefined } : node);
        const local = (name: string): string => name.slice(name.indexOf(':') + 1);
        const named = (el: XmlElement, name: string): XmlElement[] => el.children.filter((c) => local(c.name) === local(name));
        const coerce = (s: string, node: XmlNode): any => {
            if (node.t === 'integer' || node.t === 'number') {
                return s.trim() === '' ? null : Number(s);
            }
            if (node.t === 'boolean') {
                return s.trim() === 'true' || s.trim() === '1';
            }
            return s;
        };
        const generic = (el: XmlElement): any => {
            const attrs = Object.entries(el.attrs).filter(([k]) => k !== 'xmlns' && !k.startsWith('xmlns:'));
            if (el.children.length === 0 && attrs.length === 0) {
                return el.text;
            }
            const out: any = {};
            for (const [k, v] of attrs) {
                out[local(k)] = v;
            }
            // Attributes and text: the text is kept under `#text`.
            if (el.children.length === 0 && el.text.trim() !== '') {
                out['#text'] = el.text;
            }
            for (const c of el.children) {
                const k = local(c.name);
                const v = generic(c);
                out[k] = Object.prototype.hasOwnProperty.call(out, k) ? ([] as any[]).concat(out[k], v) : v;
            }
            return out;
        };
        const fill = (el: XmlElement, node: XmlNode, out: any): void => {
            for (const [key, raw] of Object.entries(node.props ?? {})) {
                const prop = resolve(raw);
                const name = prop.n ?? key;
                if (prop.k === 'attribute') {
                    const attr = Object.keys(el.attrs).find((k) => local(k) === local(name));
                    if (attr !== undefined) {
                        const item = resolve(prop.items ?? { t: 'string' });
                        out[key] = prop.t === 'array' ? el.attrs[attr].split(/\s+/).filter(Boolean).map((x) => coerce(x, item)) : coerce(el.attrs[attr], prop);
                    }
                } else if (prop.k === 'text' || prop.k === 'cdata') {
                    out[key] = coerce(el.text, prop);
                } else if (prop.t === 'array') {
                    const item = prop.items ?? { t: 'any' };
                    const wrapped = prop.w || prop.k === 'element';
                    const holder = wrapped ? named(el, name)[0] : el;
                    const items = holder ? named(holder, resolve(item).n ?? (wrapped ? name : key)) : [];
                    if (wrapped ? holder : items.length > 0) {
                        out[key] = items.map((c) => read(c, item));
                    }
                } else if (prop.k === 'none' && prop.t === 'object') {
                    out[key] = {};
                    fill(el, prop, out[key]);
                } else {
                    const child = named(el, name)[0];
                    if (child) {
                        out[key] = read(child, raw);
                    }
                }
            }
        };
        const read = (el: XmlElement, raw: XmlNode): any => {
            const node = resolve(raw);
            if (node.t === 'array') {
                const item = node.items ?? { t: 'any' };
                const itemName = resolve(item).n;
                return (itemName ? named(el, itemName) : el.children).map((c) => read(c, item));
            }
            if (node.t === 'object' && node.props) {
                const out: any = {};
                fill(el, node, out);
                if (node.ap) {
                    for (const c of el.children) {
                        const k = local(c.name);
                        if (!Object.prototype.hasOwnProperty.call(node.props ?? {}, k) && !Object.prototype.hasOwnProperty.call(out, k)) {
                            out[k] = generic(c);
                        }
                    }
                }
                return out;
            }
            if (node.t === 'object' || node.t === 'any') {
                return generic(el);
            }
            return coerce(el.text, node);
        };
        return read(Client.parseXml(text), shape.root);
    }

    /**
     * A small, non-validating XML parser: elements, attributes, text, CDATA
     * and character references; the declaration, comments, processing
     * instructions and a DOCTYPE are skipped. Returns the document element.
     */
    static parseXml(text: string): XmlElement {
        const entities: { [name: string]: string } = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
        const decode = (s: string): string => s.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|[A-Za-z]+);/g, (m, e: string) => (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : entities[e] ?? m));
        const doc: XmlElement = { name: '', attrs: {}, children: [], text: '' };
        const stack: XmlElement[] = [doc];
        let i = 0;
        while (i < text.length) {
            const top = stack[stack.length - 1];
            const lt = text.indexOf('<', i);
            if (lt < 0) {
                top.text += decode(text.slice(i));
                break;
            }
            top.text += decode(text.slice(i, lt));
            const skip = (open: string, close: string): boolean => {
                if (!text.startsWith(open, lt)) {
                    return false;
                }
                const end = text.indexOf(close, lt + open.length);
                if (open === '<![CDATA[') {
                    top.text += text.slice(lt + open.length, end < 0 ? text.length : end);
                }
                i = end < 0 ? text.length : end + close.length;
                return true;
            };
            if (skip('<!--', '-->') || skip('<![CDATA[', ']]>') || skip('<?', '?>')) {
                continue;
            }
            if (text.startsWith('<!', lt)) {
                // A DOCTYPE, with an internal subset in brackets when it has one.
                const bracket = text.indexOf('[', lt);
                const close = text.indexOf('>', lt);
                i = bracket >= 0 && bracket < close ? text.indexOf(']>', bracket) + 2 : close + 1;
                if (i <= lt) {
                    break;
                }
                continue;
            }
            let end = lt + 1;
            let quote = '';
            while (end < text.length && (quote !== '' || text[end] !== '>')) {
                if (quote === '' && (text[end] === '"' || text[end] === "'")) {
                    quote = text[end];
                } else if (text[end] === quote) {
                    quote = '';
                }
                end++;
            }
            const tag = text.slice(lt + 1, end);
            i = end + 1;
            if (tag.startsWith('/')) {
                if (stack.length > 1) {
                    stack.pop();
                }
                continue;
            }
            const closed = tag.endsWith('/');
            const body = closed ? tag.slice(0, -1) : tag;
            const name = /^[^\s/>]+/.exec(body)?.[0] ?? '';
            const el: XmlElement = { name, attrs: {}, children: [], text: '' };
            const attribute = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
            const rest = body.slice(name.length);
            for (let m = attribute.exec(rest); m !== null; m = attribute.exec(rest)) {
                el.attrs[m[1]] = decode(m[2] ?? m[3] ?? '');
            }
            top.children.push(el);
            if (!closed) {
                stack.push(el);
            }
        }
        return doc.children[0] ?? doc;
    }

    /**
     * A streamed response, item by item as it arrives: Server-Sent Events
     * (`sse`) or one JSON value per line (`jsonl`, also NDJSON and JSON text
     * sequences). Breaking out of the loop closes the connection.
     */
    async *stream(method: string, url: URL, headers: Headers = {}, params?: any, format: 'sse' | 'jsonl' = 'jsonl'): AsyncGenerator<any> {
        const { uri, options } = this.prepareRequest(method, url, headers, params);
        let response = await fetch(uri, options);
        // Same Digest handshake as call(): answer the challenge once.
        if (response.status === 401 && this.digest && /^\s*digest\s/i.test(response.headers.get('www-authenticate') ?? '')) {
            await response.body?.cancel();
            const target = new URL(uri);
            (options.headers as Headers)['Authorization'] = await Client.digestAuthorization(this.digest, String(options.method), target.pathname + target.search, response.headers.get('www-authenticate') ?? '');
            response = await fetch(uri, options);
        }
        this.lastResponse.status = response.status;
        this.lastResponse.headers = {};
        response.headers.forEach((value, name) => {
            this.lastResponse.headers[name] = value;
        });

        if (response.status >= 400) {
            const text = await response.text();
            let data: any = { message: text };
            try {
                data = JSONbig.parse(text);
            } catch {
                // not JSON: the text is the message
            }
            throw new RevenexxException(Client.errorMessage(data, text), response.status, typeof data?.type === 'string' ? data.type : '', text);
        }
        if (!response.body) {
            return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let event: ServerSentEvent = { data: '' };
        let data: string[] = [];
        let pending = false;
        const line = (text: string): any[] => {
            if (format === 'jsonl') {
                const item = text.split('\u001e').join('').trim();
                return item === '' ? [] : [JSONbig.parse(item)];
            }
            if (text === '') {
                const out = pending ? [{ ...event, data: data.join('\n') }] : [];
                event = { data: '' };
                data = [];
                pending = false;
                return out;
            }
            if (text.startsWith(':')) {
                return [];
            }
            const colon = text.indexOf(':');
            const field = colon < 0 ? text : text.slice(0, colon);
            const value = colon < 0 ? '' : text.slice(colon + 1).replace(/^ /, '');
            if (field === 'data') {
                data.push(value);
                pending = true;
            } else if (field === 'event') {
                event.event = value;
                pending = true;
            } else if (field === 'id') {
                event.id = value;
                pending = true;
            } else if (field === 'retry' && /^\d+$/.test(value)) {
                event.retry = Number(value);
            }
            return [];
        };
        try {
            for (;;) {
                const { value, done } = await reader.read();
                buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
                for (;;) {
                    const match = /\r\n|\r|\n/.exec(buffer);
                    // A trailing CR may be the first half of a CRLF.
                    if (!match || (!done && match[0] === '\r' && match.index === buffer.length - 1)) {
                        break;
                    }
                    const text = buffer.slice(0, match.index);
                    buffer = buffer.slice(match.index + match[0].length);
                    for (const item of line(text)) {
                        yield item;
                    }
                }
                if (done) {
                    if (buffer !== '') {
                        for (const item of line(buffer)) {
                            yield item;
                        }
                    }
                    for (const item of line('')) {
                        yield item;
                    }
                    return;
                }
            }
        } finally {
            await reader.cancel().catch(() => undefined);
        }
    }

    async call(method: string, url: URL, headers: Headers = {}, params?: any, responseType = 'json'): Promise<any> {
        const { uri, options } = this.prepareRequest(method, url, headers, params);

        let data: any = null;

        if (String(options.method).toUpperCase() === 'TRACE') {
            throw new RevenexxException('A browser cannot send TRACE requests (fetch() forbids the method); use the Node SDK for this operation.', 0, 'trace_unsupported', '');
        }

        let response = await fetch(uri, options);

        if (response.status === 401 && this.digest && /^\s*digest\s/i.test(response.headers.get('www-authenticate') ?? '')) {
            const target = new URL(uri);
            (options.headers as Headers)['Authorization'] = await Client.digestAuthorization(this.digest, String(options.method), target.pathname + target.search, response.headers.get('www-authenticate') ?? '');
            response = await fetch(uri, options);
        }

        this.lastResponse.status = response.status;
        this.lastResponse.headers = {};
        response.headers.forEach((value, name) => {
            this.lastResponse.headers[name] = value;
        });

        // type opaque: No-CORS, different-origin response (CORS-issue)
        if (response.type === 'opaque') {
            throw new RevenexxException(
                `Invalid Origin. Register your new client (${window.location.host}) as a new Web platform on your project console dashboard`,
                403,
                "forbidden",
                ""
            );
        }

        const warnings = response.headers.get('x-revenexx-warning');
        if (warnings) {
            warnings.split(';').forEach((warning: string) => console.warn('Warning: ' + warning));
        }

        const responseContentType = response.headers.get('content-type') ?? '';
        const isJson = /[/+]json\b/i.test(responseContentType);

        if (400 > response.status && responseType === 'text') {
            data = await response.text();
        } else if (400 > response.status && responseType === 'arrayBuffer') {
            data = await response.arrayBuffer();
        } else if (isJson) {
            const text = await response.text();
            try {
                data = text === '' ? {} : JSONbig.parse(text);
            } catch {
                // Labelled JSON but not JSON (a proxy's HTML error page): a
                // failure keeps its status with the text as the message.
                if (400 <= response.status) {
                    throw new RevenexxException(text, response.status, '', text);
                }
                throw new RevenexxException('The response is not valid JSON', response.status, 'invalid_json', text);
            }
        } else {
            data = {
                message: await response.text()
            };
        }

        if (400 <= response.status) {
            let responseText = '';
            if (isJson) {
                responseText = JSONbig.stringify(data);
            } else {
                responseText = data?.message;
            }
            throw new RevenexxException(Client.errorMessage(data, responseText), response.status, typeof data?.type === 'string' ? data.type : '', responseText);
        }

        if (data && typeof data === 'object') {
            // Not enumerable: keys, values, spreads and structuredClone see only the response.
            if (!Object.prototype.hasOwnProperty.call(data, 'toString')) {
                Object.defineProperty(data, 'toString', { value: () => JSONbig.stringify(data), enumerable: false, configurable: true, writable: true });
            }
        }

        return data;
    }

    /**
     * Recursively renames an argument's DECLARED keys to their snake_case wire
     * names, using a map generated from the API contract. Free-form subtrees
     * (metadata / user_data — keys absent from the map, with no `children`) are
     * passed through untouched, so user data is never mangled. For arrays the
     * same element map is applied to every item.
     */
    static toWireKeys(value: any, map: Record<string, { wire: string, children: any }>): any {
        if (Array.isArray(value)) {
            return value.map((item) => Client.toWireKeys(item, map));
        }
        if (
            value === null
            || typeof value !== 'object'
            || value instanceof File
            || value instanceof Blob
            || value instanceof Date
        ) {
            return value;
        }
        const output: Record<string, any> = {};
        for (const [key, item] of Object.entries(value)) {
            const entry = Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;
            const wireKey = entry ? entry.wire : key;
            output[wireKey] = (entry && entry.children) ? Client.toWireKeys(item, entry.children) : item;
        }
        return output;
    }

    static flatten(data: Payload, prefix = ''): Payload {
        let output: Payload = {};

        for (const [key, value] of Object.entries(data)) {
            const finalKey = prefix ? prefix + '[' + key +']' : key;
            if (Array.isArray(value)) {
                output = { ...output, ...Client.flatten(value, finalKey) };
            } else {
                output[finalKey] = value;
            }
        }

        return output;
    }
}

export { Client, RevenexxException };
export { Query } from './query';
export type { Models, Payload, UploadProgress };
export type { QueryTypes, QueryTypesList } from './query';
