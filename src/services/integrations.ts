import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { IntegrationsListDeadLettersStatus } from '../enums/integrations-list-dead-letters-status';
import { Fields } from '../enums/fields';
import { VcsTriggerMode } from '../enums/vcs-trigger-mode';
import { ReleaseMode } from '../enums/release-mode';
import { CubesCreateVcsDeploymentType } from '../enums/cubes-create-vcs-deployment-type';
import { IntegrationsListTenantRunsStatus } from '../enums/integrations-list-tenant-runs-status';
import { TriggerType } from '../enums/trigger-type';
import { Sort } from '../enums/sort';
import { Direction } from '../enums/direction';
import { Include } from '../enums/include';
import { BlobDefinitionVersion } from '../enums/blob-definition-version';
import { ExecutionMode } from '../enums/execution-mode';
import { IncludePayloads } from '../enums/include-payloads';
import { IntegrationsCreateTriggerType } from '../enums/integrations-create-trigger-type';

export class Integrations {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Returns the latest registered version of each credential type.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string })[] }>}
     */
    integrationsListCredentialTypes(): Promise<{ data?: ({ auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string })[] }> {

        const apiPath = '/v1/integrations/credential-types';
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
     * Returns the latest registered version of the credential type identified
     * by its namespaced slug.
     *
     * @param {string} params.slug - Namespaced credential type slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string } }>}
     */
    integrationsGetCredentialType(params: { slug: string }): Promise<{ data?: { auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string } }>;
    /**
     * Returns the latest registered version of the credential type identified
     * by its namespaced slug.
     *
     * @param {string} slug - Namespaced credential type slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetCredentialType(slug: string): Promise<{ data?: { auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string } }>;
    integrationsGetCredentialType(
        paramsOrFirst: { slug: string } | string    
    ): Promise<{ data?: { auth_kind?: string; description?: string; fields?: any[]; icon?: string | null; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; name?: string; network?: { hostField?: string; kind?: string; portField?: string }; slug?: string; version?: string } }> {
        let params: { slug: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string };
        } else {
            params = {
                slug: paramsOrFirst as string            
            };
        }
        
        const slug = params.slug;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/integrations/credential-types/{slug}'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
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
     * Returns the current tenant's credential instances, optionally filtered to
     * a single credential type via `?type={slug}`. Secrets are never exposed.
     *
     * @param {string} params.type - Filter by credential type slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }[] }>}
     */
    integrationsListCredentials(params?: { type?: string }): Promise<{ data?: { created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }[] }>;
    /**
     * Returns the current tenant's credential instances, optionally filtered to
     * a single credential type via `?type={slug}`. Secrets are never exposed.
     *
     * @param {string} type - Filter by credential type slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListCredentials(type?: string): Promise<{ data?: { created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }[] }>;
    integrationsListCredentials(
        paramsOrFirst?: { type?: string } | string    
    ): Promise<{ data?: { created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }[] }> {
        let params: { type?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { type?: string };
        } else {
            params = {
                type: paramsOrFirst as string            
            };
        }
        
        const type = params.type;


        const apiPath = '/v1/integrations/credentials';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "type", type);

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
     * Validates the submitted `config` against the credential type's declared
     * fields, then stores it encrypted. Returns 201 with the masked instance.
     * 
     * An optional `network` routes the credential through one of the tenant's
     * VPN routes (PO-829). It is accepted only for a type that declares which
     * fields a route replaces, and only for an existing route of the kind the
     * type declares; otherwise 422 naming `network`. Those fields are then not
     * required, because the route supplies them.
     *
     * @param {object} params.config - Connection data for the credential type. The accepted fields are defined by the type manifest; stored encrypted and never returned.
     * @param {string} params.credentialTypeSlug - Slug of a registered credential type the instance is created for. Must match an existing stored value.
     * @param {string} params.name - Human-readable label, unique per tenant. Must not be greater than 191 characters.
     * @param {string} params.network - How the credential reaches its system: null for the public internet, or a VPN route of the tenant. Only for a credential type that declares which fields a route replaces, and the route must be of the kind the type declares. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>}
     */
    integrationsCreateCredential(params: { config: object, credentialTypeSlug: string, name: string, network?: string }): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>;
    /**
     * Validates the submitted `config` against the credential type's declared
     * fields, then stores it encrypted. Returns 201 with the masked instance.
     * 
     * An optional `network` routes the credential through one of the tenant's
     * VPN routes (PO-829). It is accepted only for a type that declares which
     * fields a route replaces, and only for an existing route of the kind the
     * type declares; otherwise 422 naming `network`. Those fields are then not
     * required, because the route supplies them.
     *
     * @param {object} config - Connection data for the credential type. The accepted fields are defined by the type manifest; stored encrypted and never returned.
     * @param {string} credentialTypeSlug - Slug of a registered credential type the instance is created for. Must match an existing stored value.
     * @param {string} name - Human-readable label, unique per tenant. Must not be greater than 191 characters.
     * @param {string} network - How the credential reaches its system: null for the public internet, or a VPN route of the tenant. Only for a credential type that declares which fields a route replaces, and the route must be of the kind the type declares. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreateCredential(config: object, credentialTypeSlug: string, name: string, network?: string): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>;
    integrationsCreateCredential(
        paramsOrFirst: { config: object, credentialTypeSlug: string, name: string, network?: string } | object,
        ...rest: [(string)?, (string)?, (string)?]    
    ): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }> {
        let params: { config: object, credentialTypeSlug: string, name: string, network?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('config' in paramsOrFirst || 'credentialTypeSlug' in paramsOrFirst || 'name' in paramsOrFirst || 'network' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { config: object, credentialTypeSlug: string, name: string, network?: string };
        } else {
            params = {
                config: paramsOrFirst as object,
                credentialTypeSlug: rest[0] as string,
                name: rest[1] as string,
                network: rest[2] as string            
            };
        }
        
        const config = params.config;
        const credentialTypeSlug = params.credentialTypeSlug;
        const name = params.name;
        const network = params.network;

        if (typeof config === 'undefined') {
            throw new RevenexxException('Missing required parameter: "config"');
        }
        if (typeof credentialTypeSlug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "credentialTypeSlug"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/integrations/credentials';
        const apiPayload: Payload = {};
        if (typeof config !== 'undefined') {
            apiPayload['config'] = config;
        }
        if (typeof credentialTypeSlug !== 'undefined') {
            apiPayload['credential_type_slug'] = credentialTypeSlug;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof network !== 'undefined') {
            apiPayload['network'] = network;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Runs the broker connection test against an inline type + config, before
     * the instance is persisted. Non-blocking. An optional `network` tests
     * through that VPN route, checked as on create; a route that cannot be
     * used answers `ok: false` with its `code`.
     *
     * @param {object} params.config - Inline connection data to exercise the type's connection test, before any instance is persisted.
     * @param {string} params.credentialTypeSlug - Slug of the credential type to test the inline config against. Must match an existing stored value.
     * @param {string} params.network - A VPN route to test through, of the kind the type declares; its current endpoint replaces the declared fields for this test. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<{ message?: string; ok?: boolean }>}
     */
    integrationsTestCredentialDraft(params: { config: object, credentialTypeSlug: string, network?: string }): Promise<{ message?: string; ok?: boolean }>;
    /**
     * Runs the broker connection test against an inline type + config, before
     * the instance is persisted. Non-blocking. An optional `network` tests
     * through that VPN route, checked as on create; a route that cannot be
     * used answers `ok: false` with its `code`.
     *
     * @param {object} config - Inline connection data to exercise the type's connection test, before any instance is persisted.
     * @param {string} credentialTypeSlug - Slug of the credential type to test the inline config against. Must match an existing stored value.
     * @param {string} network - A VPN route to test through, of the kind the type declares; its current endpoint replaces the declared fields for this test. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<{ message?: string; ok?: boolean }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsTestCredentialDraft(config: object, credentialTypeSlug: string, network?: string): Promise<{ message?: string; ok?: boolean }>;
    integrationsTestCredentialDraft(
        paramsOrFirst: { config: object, credentialTypeSlug: string, network?: string } | object,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ message?: string; ok?: boolean }> {
        let params: { config: object, credentialTypeSlug: string, network?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('config' in paramsOrFirst || 'credentialTypeSlug' in paramsOrFirst || 'network' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { config: object, credentialTypeSlug: string, network?: string };
        } else {
            params = {
                config: paramsOrFirst as object,
                credentialTypeSlug: rest[0] as string,
                network: rest[1] as string            
            };
        }
        
        const config = params.config;
        const credentialTypeSlug = params.credentialTypeSlug;
        const network = params.network;

        if (typeof config === 'undefined') {
            throw new RevenexxException('Missing required parameter: "config"');
        }
        if (typeof credentialTypeSlug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "credentialTypeSlug"');
        }

        const apiPath = '/v1/integrations/credentials/test';
        const apiPayload: Payload = {};
        if (typeof config !== 'undefined') {
            apiPayload['config'] = config;
        }
        if (typeof credentialTypeSlug !== 'undefined') {
            apiPayload['credential_type_slug'] = credentialTypeSlug;
        }
        if (typeof network !== 'undefined') {
            apiPayload['network'] = network;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete a credential
     *
     * @param {string} params.id - The ID of the credential.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     */
    integrationsDeleteCredential(params: { id: string }): Promise<string>;
    /**
     * Delete a credential
     *
     * @param {string} id - The ID of the credential.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsDeleteCredential(id: string): Promise<string>;
    integrationsDeleteCredential(
        paramsOrFirst: { id: string } | string    
    ): Promise<string> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/credentials/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "text/plain",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload,
            'text'
        );
    }

    /**
     * Show a credential
     *
     * @param {string} params.id - The ID of the credential.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>}
     */
    integrationsGetCredential(params: { id: string }): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>;
    /**
     * Show a credential
     *
     * @param {string} id - The ID of the credential.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetCredential(id: string): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>;
    integrationsGetCredential(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/credentials/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Updates the name, `config` and/or `network`. When `config` is supplied it
     * is re-validated against the credential type's declared fields; a
     * `network` is checked as on create, and `null` returns the credential to
     * the public internet. A secret left blank keeps the stored one — unless the
     * same edit changes any other value: a stored secret is only sent where it
     * was entered for, so that edit is refused and the secret has to be entered
     * again.
     *
     * @param {string} params.id - The ID of the credential.
     * @param {object} params.config - Replacement connection data, re-validated against the credential type manifest. Optional; stored encrypted and never returned.
     * @param {string} params.name - New human-readable label, unique per tenant. Optional. Must not be greater than 191 characters.
     * @param {string} params.network - How the credential reaches its system: null for the public internet, or a VPN route of the tenant of the kind the type declares. Optional; omitted keeps the stored value.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>}
     */
    integrationsUpdateCredential(params: { id: string, config?: object, name?: string, network?: string }): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>;
    /**
     * Updates the name, `config` and/or `network`. When `config` is supplied it
     * is re-validated against the credential type's declared fields; a
     * `network` is checked as on create, and `null` returns the credential to
     * the public internet. A secret left blank keeps the stored one — unless the
     * same edit changes any other value: a stored secret is only sent where it
     * was entered for, so that edit is refused and the secret has to be entered
     * again.
     *
     * @param {string} id - The ID of the credential.
     * @param {object} config - Replacement connection data, re-validated against the credential type manifest. Optional; stored encrypted and never returned.
     * @param {string} name - New human-readable label, unique per tenant. Optional. Must not be greater than 191 characters.
     * @param {string} network - How the credential reaches its system: null for the public internet, or a VPN route of the tenant of the kind the type declares. Optional; omitted keeps the stored value.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsUpdateCredential(id: string, config?: object, name?: string, network?: string): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }>;
    integrationsUpdateCredential(
        paramsOrFirst: { id: string, config?: object, name?: string, network?: string } | string,
        ...rest: [(object)?, (string)?, (string)?]    
    ): Promise<{ created_at?: string; credential_type_slug?: string; id?: number; name?: string; public_config?: object; status?: string; tenant_id?: string; updated_at?: string }> {
        let params: { id: string, config?: object, name?: string, network?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, config?: object, name?: string, network?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                config: rest[0] as object,
                name: rest[1] as string,
                network: rest[2] as string            
            };
        }
        
        const id = params.id;
        const config = params.config;
        const name = params.name;
        const network = params.network;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/credentials/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof config !== 'undefined') {
            apiPayload['config'] = config;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof network !== 'undefined') {
            apiPayload['network'] = network;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Runs the credential type's connection test in the broker against the
     * stored config and records the outcome on the instance (`last_test_at`,
     * `last_test_ok`, `last_test_message`), so the answer to "do these
     * credentials actually work?" survives a reload — `status` cannot answer
     * that, it only tracks the OAuth refresh lifecycle. The stored config is
     * never modified.
     * 
     * `message` — answered and stored alike — is either one string or one
     * sentence per language (`{"de": "…", "en": "…"}`), as the credential type
     * wrote it (PO-400); the reader picks the language. Rows tested before that
     * hold a plain string.
     * 
     * An optional `config` tests an edit before it is saved: the stored config
     * with these values laid over it, exactly as an update would merge them — a
     * secret left blank keeps the stored one, unless the same edit changes any
     * other value, which is refused (422). Such a test is recorded only when
     * the values it tried are the stored ones; `recorded` says which it was. It
     * takes the `update` ability rather than `view`, because an overlay that
     * keeps a stored secret and changes where it is sent (a host, a base URL)
     * would otherwise hand that secret to whoever can read the credential.
     * 
     * A credential with a `network` is tested through that VPN route
     * (PO-829): the route's current endpoint replaces the fields the type
     * declares, and the stored values are left as they are. An optional
     * `network` tries another route (or `null`, the public internet) the way
     * an edit is tried. A route that cannot be used answers `ok: false` with
     * `code` `VPN_UNAVAILABLE` (its connection is not active) or
     * `VPN_ROUTE_MISSING` (it is gone), and is not recorded: it says nothing
     * about the access data.
     *
     * @param {string} params.id - The ID of the credential.
     * @param {object} params.config - Edited connection data to try instead of the stored data, merged over it the way an update merges. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<({ last_test_at?: string; last_test_ok?: boolean; message?: string | null; ok?: boolean; recorded?: boolean }) | { last_test_at?: string; last_test_ok?: boolean; message?: string; ok?: boolean; recorded?: boolean } | ({ code?: string; last_test_at?: string | null; last_test_ok?: string | null; message?: string; ok?: boolean; recorded?: boolean })>}
     */
    integrationsTestCredential(params: { id: string, config?: object }): Promise<({ last_test_at?: string; last_test_ok?: boolean; message?: string | null; ok?: boolean; recorded?: boolean }) | { last_test_at?: string; last_test_ok?: boolean; message?: string; ok?: boolean; recorded?: boolean } | ({ code?: string; last_test_at?: string | null; last_test_ok?: string | null; message?: string; ok?: boolean; recorded?: boolean })>;
    /**
     * Runs the credential type's connection test in the broker against the
     * stored config and records the outcome on the instance (`last_test_at`,
     * `last_test_ok`, `last_test_message`), so the answer to "do these
     * credentials actually work?" survives a reload — `status` cannot answer
     * that, it only tracks the OAuth refresh lifecycle. The stored config is
     * never modified.
     * 
     * `message` — answered and stored alike — is either one string or one
     * sentence per language (`{"de": "…", "en": "…"}`), as the credential type
     * wrote it (PO-400); the reader picks the language. Rows tested before that
     * hold a plain string.
     * 
     * An optional `config` tests an edit before it is saved: the stored config
     * with these values laid over it, exactly as an update would merge them — a
     * secret left blank keeps the stored one, unless the same edit changes any
     * other value, which is refused (422). Such a test is recorded only when
     * the values it tried are the stored ones; `recorded` says which it was. It
     * takes the `update` ability rather than `view`, because an overlay that
     * keeps a stored secret and changes where it is sent (a host, a base URL)
     * would otherwise hand that secret to whoever can read the credential.
     * 
     * A credential with a `network` is tested through that VPN route
     * (PO-829): the route's current endpoint replaces the fields the type
     * declares, and the stored values are left as they are. An optional
     * `network` tries another route (or `null`, the public internet) the way
     * an edit is tried. A route that cannot be used answers `ok: false` with
     * `code` `VPN_UNAVAILABLE` (its connection is not active) or
     * `VPN_ROUTE_MISSING` (it is gone), and is not recorded: it says nothing
     * about the access data.
     *
     * @param {string} id - The ID of the credential.
     * @param {object} config - Edited connection data to try instead of the stored data, merged over it the way an update merges. Optional.
     * @throws {RevenexxException}
     * @returns {Promise<({ last_test_at?: string; last_test_ok?: boolean; message?: string | null; ok?: boolean; recorded?: boolean }) | { last_test_at?: string; last_test_ok?: boolean; message?: string; ok?: boolean; recorded?: boolean } | ({ code?: string; last_test_at?: string | null; last_test_ok?: string | null; message?: string; ok?: boolean; recorded?: boolean })>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsTestCredential(id: string, config?: object): Promise<({ last_test_at?: string; last_test_ok?: boolean; message?: string | null; ok?: boolean; recorded?: boolean }) | { last_test_at?: string; last_test_ok?: boolean; message?: string; ok?: boolean; recorded?: boolean } | ({ code?: string; last_test_at?: string | null; last_test_ok?: string | null; message?: string; ok?: boolean; recorded?: boolean })>;
    integrationsTestCredential(
        paramsOrFirst: { id: string, config?: object } | string,
        ...rest: [(object)?]    
    ): Promise<({ last_test_at?: string; last_test_ok?: boolean; message?: string | null; ok?: boolean; recorded?: boolean }) | { last_test_at?: string; last_test_ok?: boolean; message?: string; ok?: boolean; recorded?: boolean } | ({ code?: string; last_test_at?: string | null; last_test_ok?: string | null; message?: string; ok?: boolean; recorded?: boolean })> {
        let params: { id: string, config?: object };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, config?: object };
        } else {
            params = {
                id: paramsOrFirst as string,
                config: rest[0] as object            
            };
        }
        
        const id = params.id;
        const config = params.config;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/credentials/{id}/test'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof config !== 'undefined') {
            apiPayload['config'] = config;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Every trigger firing across the tenant that never became a run, newest
     * first. Optionally narrowed by handling state, by workflow and by a time
     * window.
     * 
     * The sibling of `GET /v1/runs`: a firing that produced a run belongs
     * there, one that produced none belongs here. Each row names the workflow
     * it belongs to, which the per-workflow list can leave to the request path
     * and this one cannot.
     * 
     * No total is reported — `GET /v1/dead-letters/summary` answers "how many",
     * including the count of those still waiting.
     *
     * @param {IntegrationsListDeadLettersStatus[]} params.status - Restrict to firings in these handling states. One value, or several comma-separated (pending, replayed, discarded).
     * @param {number} params.workflowId - Restrict to firings of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} params.since - Only firings captured at or after this instant. Must be a valid date.
     * @param {string} params.until - Only firings captured at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} params.page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} params.perPage - Firings per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {string} params.search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { created_at?: string; id?: number; reason: string; source?: string; status?: string; trigger_handle?: string; trigger_id?: number; updated_at?: string; workflow_id?: number; workflow_name: string }[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>}
     */
    integrationsListDeadLetters(params?: { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string }): Promise<{ data?: { created_at?: string; id?: number; reason: string; source?: string; status?: string; trigger_handle?: string; trigger_id?: number; updated_at?: string; workflow_id?: number; workflow_name: string }[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>;
    /**
     * Every trigger firing across the tenant that never became a run, newest
     * first. Optionally narrowed by handling state, by workflow and by a time
     * window.
     * 
     * The sibling of `GET /v1/runs`: a firing that produced a run belongs
     * there, one that produced none belongs here. Each row names the workflow
     * it belongs to, which the per-workflow list can leave to the request path
     * and this one cannot.
     * 
     * No total is reported — `GET /v1/dead-letters/summary` answers "how many",
     * including the count of those still waiting.
     *
     * @param {IntegrationsListDeadLettersStatus[]} status - Restrict to firings in these handling states. One value, or several comma-separated (pending, replayed, discarded).
     * @param {number} workflowId - Restrict to firings of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} since - Only firings captured at or after this instant. Must be a valid date.
     * @param {string} until - Only firings captured at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} perPage - Firings per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {string} search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { created_at?: string; id?: number; reason: string; source?: string; status?: string; trigger_handle?: string; trigger_id?: number; updated_at?: string; workflow_id?: number; workflow_name: string }[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListDeadLetters(status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string): Promise<{ data?: { created_at?: string; id?: number; reason: string; source?: string; status?: string; trigger_handle?: string; trigger_id?: number; updated_at?: string; workflow_id?: number; workflow_name: string }[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>;
    integrationsListDeadLetters(
        paramsOrFirst?: { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string } | IntegrationsListDeadLettersStatus[],
        ...rest: [(number)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ data?: { created_at?: string; id?: number; reason: string; source?: string; status?: string; trigger_handle?: string; trigger_id?: number; updated_at?: string; workflow_id?: number; workflow_name: string }[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }> {
        let params: { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('status' in paramsOrFirst || 'workflowId' in paramsOrFirst || 'since' in paramsOrFirst || 'until' in paramsOrFirst || 'page' in paramsOrFirst || 'perPage' in paramsOrFirst || 'search' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string };
        } else {
            params = {
                status: paramsOrFirst as IntegrationsListDeadLettersStatus[],
                workflowId: rest[0] as number,
                since: rest[1] as string,
                until: rest[2] as string,
                page: rest[3] as number,
                perPage: rest[4] as number,
                search: rest[5] as string            
            };
        }
        
        const status = params.status;
        const workflowId = params.workflowId;
        const since = params.since;
        const until = params.until;
        const page = params.page;
        const perPage = params.perPage;
        const search = params.search;


        const apiPath = '/v1/integrations/dead-letters';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "workflow_id", workflowId);
        Client.appendQuery(uri, "since", since);
        Client.appendQuery(uri, "until", until);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "search", search);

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
     * How many firings never became runs, broken down by handling state, under
     * exactly the narrowing `GET /v1/dead-letters` accepts.
     * 
     * `by_status.pending` is the count the studio shows on its Missed runs tab
     * and on the dashboard: the firings still waiting to be sent through or put
     * aside. Every state appears, zeros included, so "none waiting" cannot read
     * as "not loaded yet".
     *
     * @param {IntegrationsListDeadLettersStatus[]} params.status - Restrict to firings in these handling states. One value, or several comma-separated (pending, replayed, discarded).
     * @param {number} params.workflowId - Restrict to firings of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} params.since - Only firings captured at or after this instant. Must be a valid date.
     * @param {string} params.until - Only firings captured at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} params.page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} params.perPage - Firings per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {string} params.search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { by_status: { discarded?: number; pending?: number; replayed?: number }; total: number } }>}
     */
    integrationsGetDeadLettersSummary(params?: { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string }): Promise<{ data?: { by_status: { discarded?: number; pending?: number; replayed?: number }; total: number } }>;
    /**
     * How many firings never became runs, broken down by handling state, under
     * exactly the narrowing `GET /v1/dead-letters` accepts.
     * 
     * `by_status.pending` is the count the studio shows on its Missed runs tab
     * and on the dashboard: the firings still waiting to be sent through or put
     * aside. Every state appears, zeros included, so "none waiting" cannot read
     * as "not loaded yet".
     *
     * @param {IntegrationsListDeadLettersStatus[]} status - Restrict to firings in these handling states. One value, or several comma-separated (pending, replayed, discarded).
     * @param {number} workflowId - Restrict to firings of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} since - Only firings captured at or after this instant. Must be a valid date.
     * @param {string} until - Only firings captured at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} perPage - Firings per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {string} search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { by_status: { discarded?: number; pending?: number; replayed?: number }; total: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetDeadLettersSummary(status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string): Promise<{ data?: { by_status: { discarded?: number; pending?: number; replayed?: number }; total: number } }>;
    integrationsGetDeadLettersSummary(
        paramsOrFirst?: { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string } | IntegrationsListDeadLettersStatus[],
        ...rest: [(number)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ data?: { by_status: { discarded?: number; pending?: number; replayed?: number }; total: number } }> {
        let params: { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('status' in paramsOrFirst || 'workflowId' in paramsOrFirst || 'since' in paramsOrFirst || 'until' in paramsOrFirst || 'page' in paramsOrFirst || 'perPage' in paramsOrFirst || 'search' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { status?: IntegrationsListDeadLettersStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, search?: string };
        } else {
            params = {
                status: paramsOrFirst as IntegrationsListDeadLettersStatus[],
                workflowId: rest[0] as number,
                since: rest[1] as string,
                until: rest[2] as string,
                page: rest[3] as number,
                perPage: rest[4] as number,
                search: rest[5] as string            
            };
        }
        
        const status = params.status;
        const workflowId = params.workflowId;
        const since = params.since;
        const until = params.until;
        const page = params.page;
        const perPage = params.perPage;
        const search = params.search;


        const apiPath = '/v1/integrations/dead-letters/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "workflow_id", workflowId);
        Client.appendQuery(uri, "since", since);
        Client.appendQuery(uri, "until", until);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "search", search);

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
     * Marks the dead letter `discarded` without starting a run.
     *
     * @param {string} params.id - The dead letter id.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string }>}
     */
    integrationsDiscardDeadLetter(params: { id: string }): Promise<{ id?: number; status?: string }>;
    /**
     * Marks the dead letter `discarded` without starting a run.
     *
     * @param {string} id - The dead letter id.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsDiscardDeadLetter(id: string): Promise<{ id?: number; status?: string }>;
    integrationsDiscardDeadLetter(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ id?: number; status?: string }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/dead-letters/{id}/discard'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Starts a fresh run from the captured trigger payload + handle. Requires
     * the workflow to be runnable again; marks the dead letter `replayed`.
     *
     * @param {string} params.id - The dead letter id.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string; workflow_id?: number }>}
     */
    integrationsReplayDeadLetter(params: { id: string }): Promise<{ id?: number; status?: string; workflow_id?: number }>;
    /**
     * Starts a fresh run from the captured trigger payload + handle. Requires
     * the workflow to be runnable again; marks the dead letter `replayed`.
     *
     * @param {string} id - The dead letter id.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsReplayDeadLetter(id: string): Promise<{ id?: number; status?: string; workflow_id?: number }>;
    integrationsReplayDeadLetter(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ id?: number; status?: string; workflow_id?: number }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/dead-letters/{id}/replay'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Returns the registered nodes ordered by `slug` ascending, then
     * semver descending. Optionally filters to a single namespace via the
     * `namespace` query parameter.
     *
     * @param {string} params.namespace - Filter by the slug-derived namespace (e.g. `revenexx`).
     * @param {string} params.fields - Return a slim projection of each manifest. Only `summary` is accepted: it keeps what a listing needs to name, draw and group a node (`slug`, `version`, `category`, `name`, `description`, `icon`, `groups`, `paletteOrder`, `keywords`, `images`, `iteration`, and the ports trimmed to what an edge is drawn between) and leaves out the settings schemas — including the per-field `dynamic` / `dependsOn` / `dynamic-schema` markers, which a `config:resolve` walk has to read from the full manifest. The response then carries `"fields": "summary"` next to `data`.
     * @param {Fields} params.fieldsBody - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ channel_version?: boolean; created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string })[] }>}
     */
    integrationsListNodes(params?: { namespace?: string, fields?: string, fieldsBody?: Fields }): Promise<{ data?: ({ channel_version?: boolean; created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string })[] }>;
    /**
     * Returns the registered nodes ordered by `slug` ascending, then
     * semver descending. Optionally filters to a single namespace via the
     * `namespace` query parameter.
     *
     * @param {string} namespace - Filter by the slug-derived namespace (e.g. `revenexx`).
     * @param {string} fields - Return a slim projection of each manifest. Only `summary` is accepted: it keeps what a listing needs to name, draw and group a node (`slug`, `version`, `category`, `name`, `description`, `icon`, `groups`, `paletteOrder`, `keywords`, `images`, `iteration`, and the ports trimmed to what an edge is drawn between) and leaves out the settings schemas — including the per-field `dynamic` / `dependsOn` / `dynamic-schema` markers, which a `config:resolve` walk has to read from the full manifest. The response then carries `"fields": "summary"` next to `data`.
     * @param {Fields} fieldsBody - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ channel_version?: boolean; created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string })[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListNodes(namespace?: string, fields?: string, fieldsBody?: Fields): Promise<{ data?: ({ channel_version?: boolean; created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string })[] }>;
    integrationsListNodes(
        paramsOrFirst?: { namespace?: string, fields?: string, fieldsBody?: Fields } | string,
        ...rest: [(string)?, (Fields)?]    
    ): Promise<{ data?: ({ channel_version?: boolean; created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string })[] }> {
        let params: { namespace?: string, fields?: string, fieldsBody?: Fields };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { namespace?: string, fields?: string, fieldsBody?: Fields };
        } else {
            params = {
                namespace: paramsOrFirst as string,
                fields: rest[0] as string,
                fieldsBody: rest[1] as Fields            
            };
        }
        
        const namespace = params.namespace;
        const fields = params.fields;
        const fieldsBody = params.fieldsBody;


        const apiPath = '/v1/integrations/nodes';
        const apiPayload: Payload = {};
        if (typeof fieldsBody !== 'undefined') {
            apiPayload['fields'] = fieldsBody;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "namespace", namespace);
        Client.appendQuery(uri, "fields", fields);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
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
     * Returns the registered versions for a given slug, semver-descending.
     * The slug must match at least one stored row, otherwise a 404 is
     * returned — there's no representation for "an empty list of
     * versions". The response intentionally only contains version
     * strings; callers that need the full row should follow up with
     * `GET /nodes/{slug}/{version}`.
     *
     * @param {string} params.slug - Full node slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: string[] }>}
     */
    integrationsListNodeVersions(params: { slug: string }): Promise<{ data?: string[] }>;
    /**
     * Returns the registered versions for a given slug, semver-descending.
     * The slug must match at least one stored row, otherwise a 404 is
     * returned — there's no representation for "an empty list of
     * versions". The response intentionally only contains version
     * strings; callers that need the full row should follow up with
     * `GET /nodes/{slug}/{version}`.
     *
     * @param {string} slug - Full node slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: string[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListNodeVersions(slug: string): Promise<{ data?: string[] }>;
    integrationsListNodeVersions(
        paramsOrFirst: { slug: string } | string    
    ): Promise<{ data?: string[] }> {
        let params: { slug: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string };
        } else {
            params = {
                slug: paramsOrFirst as string            
            };
        }
        
        const slug = params.slug;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/integrations/nodes/{slug}/versions'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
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
     * Returns a single node by `(slug, version)`. The version may be the
     * literal string `latest`, in which case the highest semver registered
     * for the slug is returned, or `channel`, in which case the version the
     * tenant's release channel resolves to is returned — what a workflow step
     * pinned to `channel` runs.
     *
     * @param {string} params.slug - Full node slug.
     * @param {string} params.version - Semver, or the alias `latest` or `channel`.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string }>}
     */
    integrationsGetNode(params: { slug: string, version: string }): Promise<{ created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string }>;
    /**
     * Returns a single node by `(slug, version)`. The version may be the
     * literal string `latest`, in which case the highest semver registered
     * for the slug is returned, or `channel`, in which case the version the
     * tenant's release channel resolves to is returned — what a workflow step
     * pinned to `channel` runs.
     *
     * @param {string} slug - Full node slug.
     * @param {string} version - Semver, or the alias `latest` or `channel`.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetNode(slug: string, version: string): Promise<{ created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string }>;
    integrationsGetNode(
        paramsOrFirst: { slug: string, version: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ created_at?: string; has_bundle?: boolean; manifest?: object; manifest_version?: string; name?: string; namespace?: string; package?: { icon?: string | null; label?: string; name?: string; version?: string }; package_position?: number; release_state?: string | null; retired?: boolean; retired_at?: string | null; retirement_reason?: string | null; slug?: string; updated_at?: string; version?: string }> {
        let params: { slug: string, version: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string, version: string };
        } else {
            params = {
                slug: paramsOrFirst as string,
                version: rest[0] as string            
            };
        }
        
        const slug = params.slug;
        const version = params.version;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }
        if (typeof version === 'undefined') {
            throw new RevenexxException('Missing required parameter: "version"');
        }

        const apiPath = '/v1/integrations/nodes/{slug}/{version}'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug))).replace('{version}', encodeURIComponent(Client.simpleValue(version)));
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
     * Counts the workflows, across every tenant, and the templates whose
     * definition uses this version — as numbers only, since they belong to
     * other tenants. The publisher reads this before retiring a version.
     *
     * @param {string} params.slug - Full node slug.
     * @param {string} params.version - Exact semver; the alias `latest` is rejected.
     * @throws {RevenexxException}
     * @returns {Promise<{ retired?: boolean; slug?: string; usage?: { active_workflows?: number; templates?: number; tenants?: number; workflows?: number }; version?: string }>}
     */
    integrationsGetNodeUsage(params: { slug: string, version: string }): Promise<{ retired?: boolean; slug?: string; usage?: { active_workflows?: number; templates?: number; tenants?: number; workflows?: number }; version?: string }>;
    /**
     * Counts the workflows, across every tenant, and the templates whose
     * definition uses this version — as numbers only, since they belong to
     * other tenants. The publisher reads this before retiring a version.
     *
     * @param {string} slug - Full node slug.
     * @param {string} version - Exact semver; the alias `latest` is rejected.
     * @throws {RevenexxException}
     * @returns {Promise<{ retired?: boolean; slug?: string; usage?: { active_workflows?: number; templates?: number; tenants?: number; workflows?: number }; version?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetNodeUsage(slug: string, version: string): Promise<{ retired?: boolean; slug?: string; usage?: { active_workflows?: number; templates?: number; tenants?: number; workflows?: number }; version?: string }>;
    integrationsGetNodeUsage(
        paramsOrFirst: { slug: string, version: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ retired?: boolean; slug?: string; usage?: { active_workflows?: number; templates?: number; tenants?: number; workflows?: number }; version?: string }> {
        let params: { slug: string, version: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string, version: string };
        } else {
            params = {
                slug: paramsOrFirst as string,
                version: rest[0] as string            
            };
        }
        
        const slug = params.slug;
        const version = params.version;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }
        if (typeof version === 'undefined') {
            throw new RevenexxException('Missing required parameter: "version"');
        }

        const apiPath = '/v1/integrations/nodes/{slug}/{version}/usage'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug))).replace('{version}', encodeURIComponent(Client.simpleValue(version)));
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
     * Get a list of all the project's integration node packages. You can use the query params to filter your results.
     *
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: name, enabled, deploymentId, buildCommand, installCommand, installationId
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.IntegrationList>}
     */
    integrationsListPackages(params?: { queries?: string[], search?: string, total?: boolean }): Promise<Models.IntegrationList>;
    /**
     * Get a list of all the project's integration node packages. You can use the query params to filter your results.
     *
     * @param {string[]} queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: name, enabled, deploymentId, buildCommand, installCommand, installationId
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.IntegrationList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListPackages(queries?: string[], search?: string, total?: boolean): Promise<Models.IntegrationList>;
    integrationsListPackages(
        paramsOrFirst?: { queries?: string[], search?: string, total?: boolean } | string[],
        ...rest: [(string)?, (boolean)?]    
    ): Promise<Models.IntegrationList> {
        let params: { queries?: string[], search?: string, total?: boolean };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { queries?: string[], search?: string, total?: boolean };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean            
            };
        }
        
        const queries = params.queries;
        const search = params.search;
        const total = params.total;


        const apiPath = '/v1/integrations/packages';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "queries", queries);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "total", total);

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
     * Create a new integration node package.
     *
     * @param {string} params.integrationId - Integration ID. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string} params.name - Integration name. Max length: 128 chars.
     * @param {boolean} params.enabled - Is integration enabled?
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, build logs and errors are excluded.
     * @param {string} params.providerBranch - Production branch for the repo linked to the integration.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the integration.
     * @param {string} params.providerRootDirectory - Path to the package in the linked repo.
     * @param {boolean} params.providerSilentMode - In silent mode, no comments are made on commits and pull requests.
     * @param {boolean} params.vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Integration>}
     */
    integrationsCreatePackage(params: { integrationId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode }): Promise<Models.Integration>;
    /**
     * Create a new integration node package.
     *
     * @param {string} integrationId - Integration ID. Choose a custom ID or generate a random ID with `ID.unique()`.
     * @param {string} name - Integration name. Max length: 128 chars.
     * @param {boolean} enabled - Is integration enabled?
     * @param {string} installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} logging - When disabled, build logs and errors are excluded.
     * @param {string} providerBranch - Production branch for the repo linked to the integration.
     * @param {string} providerRepositoryId - Repository ID of the repo linked to the integration.
     * @param {string} providerRootDirectory - Path to the package in the linked repo.
     * @param {boolean} providerSilentMode - In silent mode, no comments are made on commits and pull requests.
     * @param {boolean} vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Integration>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreatePackage(integrationId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode): Promise<Models.Integration>;
    integrationsCreatePackage(
        paramsOrFirst: { integrationId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (boolean)?, (boolean)?, (VcsTriggerMode)?]    
    ): Promise<Models.Integration> {
        let params: { integrationId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { integrationId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        } else {
            params = {
                integrationId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean,
                installationId: rest[2] as string,
                logging: rest[3] as boolean,
                providerBranch: rest[4] as string,
                providerRepositoryId: rest[5] as string,
                providerRootDirectory: rest[6] as string,
                providerSilentMode: rest[7] as boolean,
                vcsPreviewsEnabled: rest[8] as boolean,
                vcsTriggerMode: rest[9] as VcsTriggerMode            
            };
        }
        
        const integrationId = params.integrationId;
        const name = params.name;
        const enabled = params.enabled;
        const installationId = params.installationId;
        const logging = params.logging;
        const providerBranch = params.providerBranch;
        const providerRepositoryId = params.providerRepositoryId;
        const providerRootDirectory = params.providerRootDirectory;
        const providerSilentMode = params.providerSilentMode;
        const vcsPreviewsEnabled = params.vcsPreviewsEnabled;
        const vcsTriggerMode = params.vcsTriggerMode;

        if (typeof integrationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "integrationId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/integrations/packages';
        const apiPayload: Payload = {};
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof installationId !== 'undefined') {
            apiPayload['installationId'] = installationId;
        }
        if (typeof integrationId !== 'undefined') {
            apiPayload['integrationId'] = integrationId;
        }
        if (typeof logging !== 'undefined') {
            apiPayload['logging'] = logging;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof providerBranch !== 'undefined') {
            apiPayload['providerBranch'] = providerBranch;
        }
        if (typeof providerRepositoryId !== 'undefined') {
            apiPayload['providerRepositoryId'] = providerRepositoryId;
        }
        if (typeof providerRootDirectory !== 'undefined') {
            apiPayload['providerRootDirectory'] = providerRootDirectory;
        }
        if (typeof providerSilentMode !== 'undefined') {
            apiPayload['providerSilentMode'] = providerSilentMode;
        }
        if (typeof vcsPreviewsEnabled !== 'undefined') {
            apiPayload['vcsPreviewsEnabled'] = vcsPreviewsEnabled;
        }
        if (typeof vcsTriggerMode !== 'undefined') {
            apiPayload['vcsTriggerMode'] = vcsTriggerMode;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete an integration by its unique ID.
     *
     * @param {string} params.packageId - Node package ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    integrationsDeletePackage(params: { packageId: string }): Promise<{}>;
    /**
     * Delete an integration by its unique ID.
     *
     * @param {string} packageId - Node package ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsDeletePackage(packageId: string): Promise<{}>;
    integrationsDeletePackage(
        paramsOrFirst: { packageId: string } | string    
    ): Promise<{}> {
        let params: { packageId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string };
        } else {
            params = {
                packageId: paramsOrFirst as string            
            };
        }
        
        const packageId = params.packageId;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get an integration by its unique ID.
     *
     * @param {string} params.packageId - Node package ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Integration>}
     */
    integrationsGetPackage(params: { packageId: string }): Promise<Models.Integration>;
    /**
     * Get an integration by its unique ID.
     *
     * @param {string} packageId - Node package ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Integration>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetPackage(packageId: string): Promise<Models.Integration>;
    integrationsGetPackage(
        paramsOrFirst: { packageId: string } | string    
    ): Promise<Models.Integration> {
        let params: { packageId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string };
        } else {
            params = {
                packageId: paramsOrFirst as string            
            };
        }
        
        const packageId = params.packageId;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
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
     * Update an integration by its unique ID.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {string} params.name - Integration name. Max length: 128 chars.
     * @param {boolean} params.enabled - Is integration enabled?
     * @param {string} params.installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} params.logging - When disabled, build logs and errors are excluded.
     * @param {string} params.providerBranch - Production branch for the repo linked to the integration.
     * @param {string} params.providerRepositoryId - Repository ID of the repo linked to the integration.
     * @param {string} params.providerRootDirectory - Path to the package in the linked repo.
     * @param {boolean} params.providerSilentMode - In silent mode, no comments are made on commits and pull requests.
     * @param {boolean} params.vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} params.vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Integration>}
     */
    integrationsUpdatePackage(params: { packageId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode }): Promise<Models.Integration>;
    /**
     * Update an integration by its unique ID.
     *
     * @param {string} packageId - Node package ID.
     * @param {string} name - Integration name. Max length: 128 chars.
     * @param {boolean} enabled - Is integration enabled?
     * @param {string} installationId - Installation ID of the platform's VCS (Version Control System) integration to deploy from.
     * @param {boolean} logging - When disabled, build logs and errors are excluded.
     * @param {string} providerBranch - Production branch for the repo linked to the integration.
     * @param {string} providerRepositoryId - Repository ID of the repo linked to the integration.
     * @param {string} providerRootDirectory - Path to the package in the linked repo.
     * @param {boolean} providerSilentMode - In silent mode, no comments are made on commits and pull requests.
     * @param {boolean} vcsPreviewsEnabled - Whether pull request events create preview deployments and PR comments.
     * @param {VcsTriggerMode} vcsTriggerMode - Controls when a VCS deployment is triggered. "push" deploys on every branch push, "tag" deploys only when a tag is pushed or a GitHub release is published.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Integration>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsUpdatePackage(packageId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode): Promise<Models.Integration>;
    integrationsUpdatePackage(
        paramsOrFirst: { packageId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode } | string,
        ...rest: [(string)?, (boolean)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (boolean)?, (boolean)?, (VcsTriggerMode)?]    
    ): Promise<Models.Integration> {
        let params: { packageId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, name: string, enabled?: boolean, installationId?: string, logging?: boolean, providerBranch?: string, providerRepositoryId?: string, providerRootDirectory?: string, providerSilentMode?: boolean, vcsPreviewsEnabled?: boolean, vcsTriggerMode?: VcsTriggerMode };
        } else {
            params = {
                packageId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean,
                installationId: rest[2] as string,
                logging: rest[3] as boolean,
                providerBranch: rest[4] as string,
                providerRepositoryId: rest[5] as string,
                providerRootDirectory: rest[6] as string,
                providerSilentMode: rest[7] as boolean,
                vcsPreviewsEnabled: rest[8] as boolean,
                vcsTriggerMode: rest[9] as VcsTriggerMode            
            };
        }
        
        const packageId = params.packageId;
        const name = params.name;
        const enabled = params.enabled;
        const installationId = params.installationId;
        const logging = params.logging;
        const providerBranch = params.providerBranch;
        const providerRepositoryId = params.providerRepositoryId;
        const providerRootDirectory = params.providerRootDirectory;
        const providerSilentMode = params.providerSilentMode;
        const vcsPreviewsEnabled = params.vcsPreviewsEnabled;
        const vcsTriggerMode = params.vcsTriggerMode;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof installationId !== 'undefined') {
            apiPayload['installationId'] = installationId;
        }
        if (typeof logging !== 'undefined') {
            apiPayload['logging'] = logging;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof providerBranch !== 'undefined') {
            apiPayload['providerBranch'] = providerBranch;
        }
        if (typeof providerRepositoryId !== 'undefined') {
            apiPayload['providerRepositoryId'] = providerRepositoryId;
        }
        if (typeof providerRootDirectory !== 'undefined') {
            apiPayload['providerRootDirectory'] = providerRootDirectory;
        }
        if (typeof providerSilentMode !== 'undefined') {
            apiPayload['providerSilentMode'] = providerSilentMode;
        }
        if (typeof vcsPreviewsEnabled !== 'undefined') {
            apiPayload['vcsPreviewsEnabled'] = vcsPreviewsEnabled;
        }
        if (typeof vcsTriggerMode !== 'undefined') {
            apiPayload['vcsTriggerMode'] = vcsTriggerMode;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get a list of all the integration's code deployments. You can use the query params to filter your results.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {string[]} params.queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: buildSize, sourceSize, totalSize, buildDuration, status, activate, type
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeploymentList>}
     */
    integrationsListPackageDeployments(params: { packageId: string, queries?: string[], search?: string, total?: boolean }): Promise<Models.DeploymentList>;
    /**
     * Get a list of all the integration's code deployments. You can use the query params to filter your results.
     *
     * @param {string} packageId - Node package ID.
     * @param {string[]} queries - Result filters, paging and ordering. Repeat the parameter once per query — `?queries=…&queries=…` — and make each value a JSON object, e.g. `{"method":"limit","values":[25]}`. The bracketed spellings `queries[]=` and `queries[0]=` are accepted too; the `limit(25)` call syntax is not. See “Query parameters” in this document's introduction. Filterable attributes, besides `$id`, `$createdAt`, `$updatedAt` and `$sequence`: buildSize, sourceSize, totalSize, buildDuration, status, activate, type
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DeploymentList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListPackageDeployments(packageId: string, queries?: string[], search?: string, total?: boolean): Promise<Models.DeploymentList>;
    integrationsListPackageDeployments(
        paramsOrFirst: { packageId: string, queries?: string[], search?: string, total?: boolean } | string,
        ...rest: [(string[])?, (string)?, (boolean)?]    
    ): Promise<Models.DeploymentList> {
        let params: { packageId: string, queries?: string[], search?: string, total?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, queries?: string[], search?: string, total?: boolean };
        } else {
            params = {
                packageId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean            
            };
        }
        
        const packageId = params.packageId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/deployments'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "queries", queries);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "total", total);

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
     * Create a new integration deployment from a gzipped tar archive of the node package directory. The build publishes the package and registers the version in the integrations registry as a release round.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {File} params.code - Gzip file with the node package directory (package.json at its root). When used with the CLI, pass the path to the package directory, and the CLI will package it.
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @param {ReleaseMode} params.releaseMode - Release mode: `deploy` releases the version once its round is approved; `preview` makes it a candidate the vendor accepts after checking it.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    integrationsCreatePackageDeployment(params: { packageId: string, code: File, activate?: boolean, releaseMode?: ReleaseMode, onProgress?: (progress: UploadProgress) => void }): Promise<Models.Deployment>;
    /**
     * Create a new integration deployment from a gzipped tar archive of the node package directory. The build publishes the package and registers the version in the integrations registry as a release round.
     *
     * @param {string} packageId - Node package ID.
     * @param {File} code - Gzip file with the node package directory (package.json at its root). When used with the CLI, pass the path to the package directory, and the CLI will package it.
     * @param {boolean} activate - Automatically activate the deployment when it is finished building.
     * @param {ReleaseMode} releaseMode - Release mode: `deploy` releases the version once its round is approved; `preview` makes it a candidate the vendor accepts after checking it.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreatePackageDeployment(packageId: string, code: File, activate?: boolean, releaseMode?: ReleaseMode, onProgress?: (progress: UploadProgress) => void): Promise<Models.Deployment>;
    integrationsCreatePackageDeployment(
        paramsOrFirst: { packageId: string, code: File, activate?: boolean, releaseMode?: ReleaseMode, onProgress?: (progress: UploadProgress) => void } | string,
        ...rest: [(File)?, (boolean)?, (ReleaseMode)?,((progress: UploadProgress) => void)?]    
    ): Promise<Models.Deployment> {
        let params: { packageId: string, code: File, activate?: boolean, releaseMode?: ReleaseMode };
        let onProgress: ((progress: UploadProgress) => void);
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, code: File, activate?: boolean, releaseMode?: ReleaseMode };
            onProgress = (paramsOrFirst as { onProgress?: (progress: UploadProgress) => void } | undefined)?.onProgress as ((progress: UploadProgress) => void);
        } else {
            params = {
                packageId: paramsOrFirst as string,
                code: rest[0] as File,
                activate: rest[1] as boolean,
                releaseMode: rest[2] as ReleaseMode            
            };
            onProgress = rest[3] as ((progress: UploadProgress) => void);
        }
        
        const packageId = params.packageId;
        const code = params.code;
        const activate = params.activate;
        const releaseMode = params.releaseMode;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }
        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/deployments'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof releaseMode !== 'undefined') {
            apiPayload['releaseMode'] = releaseMode;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "multipart/form-data",
            "accept": "application/json",
        }

        return this.client.chunkedUpload(
            'post',
            uri,
            apiHeaders,
            apiPayload,
            onProgress
        );
    }

    /**
     * Create a deployment when an integration is connected to VCS.
     * 
     * This endpoint lets you create a deployment from a branch or commit.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {string} params.reference - VCS reference to create deployment from. Depending on type this can be: branch name, commit hash
     * @param {CubesCreateVcsDeploymentType} params.type - Type of reference passed. Allowed values are: branch, commit
     * @param {boolean} params.activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    integrationsCreatePackageVcsDeployment(params: { packageId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean }): Promise<Models.Deployment>;
    /**
     * Create a deployment when an integration is connected to VCS.
     * 
     * This endpoint lets you create a deployment from a branch or commit.
     *
     * @param {string} packageId - Node package ID.
     * @param {string} reference - VCS reference to create deployment from. Depending on type this can be: branch name, commit hash
     * @param {CubesCreateVcsDeploymentType} type - Type of reference passed. Allowed values are: branch, commit
     * @param {boolean} activate - Automatically activate the deployment when it is finished building.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreatePackageVcsDeployment(packageId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean): Promise<Models.Deployment>;
    integrationsCreatePackageVcsDeployment(
        paramsOrFirst: { packageId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean } | string,
        ...rest: [(string)?, (CubesCreateVcsDeploymentType)?, (boolean)?]    
    ): Promise<Models.Deployment> {
        let params: { packageId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, reference: string, type: CubesCreateVcsDeploymentType, activate?: boolean };
        } else {
            params = {
                packageId: paramsOrFirst as string,
                reference: rest[0] as string,
                type: rest[1] as CubesCreateVcsDeploymentType,
                activate: rest[2] as boolean            
            };
        }
        
        const packageId = params.packageId;
        const reference = params.reference;
        const type = params.type;
        const activate = params.activate;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }
        if (typeof reference === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reference"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/deployments/vcs'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        if (typeof activate !== 'undefined') {
            apiPayload['activate'] = activate;
        }
        if (typeof reference !== 'undefined') {
            apiPayload['reference'] = reference;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Get an integration deployment by its unique ID.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {string} params.deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    integrationsGetPackageDeployment(params: { packageId: string, deploymentId: string }): Promise<Models.Deployment>;
    /**
     * Get an integration deployment by its unique ID.
     *
     * @param {string} packageId - Node package ID.
     * @param {string} deploymentId - Deployment ID.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetPackageDeployment(packageId: string, deploymentId: string): Promise<Models.Deployment>;
    integrationsGetPackageDeployment(
        paramsOrFirst: { packageId: string, deploymentId: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.Deployment> {
        let params: { packageId: string, deploymentId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, deploymentId: string };
        } else {
            params = {
                packageId: paramsOrFirst as string,
                deploymentId: rest[0] as string            
            };
        }
        
        const packageId = params.packageId;
        const deploymentId = params.deploymentId;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }
        if (typeof deploymentId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "deploymentId"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/deployments/{deploymentId}'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId))).replace('{deploymentId}', encodeURIComponent(Client.simpleValue(deploymentId)));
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
     * List the release rounds of this integration as the
     * integrations registry holds them: version, round number,
     * state (submitted, candidate, approved, rejected), release
     * mode, gate results, decision deadline and rejection reason.
     *
     * @param {string} params.packageId - Node package ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    integrationsListPackageReleases(params: { packageId: string }): Promise<{}>;
    /**
     * List the release rounds of this integration as the
     * integrations registry holds them: version, round number,
     * state (submitted, candidate, approved, rejected), release
     * mode, gate results, decision deadline and rejection reason.
     *
     * @param {string} packageId - Node package ID.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListPackageReleases(packageId: string): Promise<{}>;
    integrationsListPackageReleases(
        paramsOrFirst: { packageId: string } | string    
    ): Promise<{}> {
        let params: { packageId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string };
        } else {
            params = {
                packageId: paramsOrFirst as string            
            };
        }
        
        const packageId = params.packageId;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/releases'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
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
     * Accept a preview candidate of this integration after checking
     * it. Without `version` the version of the latest registered
     * deployment is accepted; without `rc` its newest candidate
     * round. Only the integration's vendor can accept, and only a
     * candidate in preview mode.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {number} params.rc - Release round to accept. Defaults to the newest candidate round of the version.
     * @param {string} params.version - Version to accept. Defaults to the version of the latest registered deployment.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    integrationsAcceptPackageRelease(params: { packageId: string, rc?: number, version?: string }): Promise<{}>;
    /**
     * Accept a preview candidate of this integration after checking
     * it. Without `version` the version of the latest registered
     * deployment is accepted; without `rc` its newest candidate
     * round. Only the integration's vendor can accept, and only a
     * candidate in preview mode.
     *
     * @param {string} packageId - Node package ID.
     * @param {number} rc - Release round to accept. Defaults to the newest candidate round of the version.
     * @param {string} version - Version to accept. Defaults to the version of the latest registered deployment.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsAcceptPackageRelease(packageId: string, rc?: number, version?: string): Promise<{}>;
    integrationsAcceptPackageRelease(
        paramsOrFirst: { packageId: string, rc?: number, version?: string } | string,
        ...rest: [(number)?, (string)?]    
    ): Promise<{}> {
        let params: { packageId: string, rc?: number, version?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, rc?: number, version?: string };
        } else {
            params = {
                packageId: paramsOrFirst as string,
                rc: rest[0] as number,
                version: rest[1] as string            
            };
        }
        
        const packageId = params.packageId;
        const rc = params.rc;
        const version = params.version;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/releases/accept'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        if (typeof rc !== 'undefined') {
            apiPayload['rc'] = rc;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Rebuild the source a release of this integration was built
     * from, so its release gates run again and a new release round
     * opens. Picks the newest deployment whose manifest names this
     * version; `commit` narrows it to that commit.
     *
     * @param {string} params.packageId - Node package ID.
     * @param {string} params.version - Version to rebuild.
     * @param {string} params.commit - Commit SHA the round recorded (7 to 64 hex characters). Optional.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     */
    integrationsRebuildPackageRelease(params: { packageId: string, version: string, commit?: string }): Promise<Models.Deployment>;
    /**
     * Rebuild the source a release of this integration was built
     * from, so its release gates run again and a new release round
     * opens. Picks the newest deployment whose manifest names this
     * version; `commit` narrows it to that commit.
     *
     * @param {string} packageId - Node package ID.
     * @param {string} version - Version to rebuild.
     * @param {string} commit - Commit SHA the round recorded (7 to 64 hex characters). Optional.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Deployment>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsRebuildPackageRelease(packageId: string, version: string, commit?: string): Promise<Models.Deployment>;
    integrationsRebuildPackageRelease(
        paramsOrFirst: { packageId: string, version: string, commit?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Deployment> {
        let params: { packageId: string, version: string, commit?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { packageId: string, version: string, commit?: string };
        } else {
            params = {
                packageId: paramsOrFirst as string,
                version: rest[0] as string,
                commit: rest[1] as string            
            };
        }
        
        const packageId = params.packageId;
        const version = params.version;
        const commit = params.commit;

        if (typeof packageId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "packageId"');
        }
        if (typeof version === 'undefined') {
            throw new RevenexxException('Missing required parameter: "version"');
        }

        const apiPath = '/v1/integrations/packages/{packageId}/releases/rebuild'.replace('{packageId}', encodeURIComponent(Client.simpleValue(packageId)));
        const apiPayload: Payload = {};
        if (typeof commit !== 'undefined') {
            apiPayload['commit'] = commit;
        }
        if (typeof version !== 'undefined') {
            apiPayload['version'] = version;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Newest first, across every workflow the tenant owns, and optionally in
     * another order — by when a run started, or by how long it took. Optionally
     * narrowed by outcome, by the kind of trigger that
     * started the run, by workflow, and by a time window; the filters narrow
     * together, and the order applies to what they left.
     * 
     * The rows are leaner than the per-workflow list's: a run's `result` and
     * captured trigger payload are not included, because they can run to
     * megabytes each. Read them from `GET /workflows/{workflowId}/runs/{runId}`.
     * 
     * No total is reported. `GET /v1/runs/summary` answers "how many", and
     * answers it under the same narrowing — a page cannot, and pretending
     * otherwise is what made clients read every page to count.
     *
     * @param {IntegrationsListTenantRunsStatus[]} params.status - Restrict to runs in these statuses. One value, or several comma-separated (pending, running, completed, failed, cancelled, terminated).
     * @param {number} params.workflowId - Restrict to runs of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} params.since - Only runs created at or after this instant. Must be a valid date.
     * @param {string} params.until - Only runs created at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} params.page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} params.perPage - Runs per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {TriggerType} params.triggerType - Restrict to runs started by this kind of trigger (manual, schedule, webhook, event).
     * @param {string} params.search - optional Narrow to runs of workflows whose name contains this text (case-insensitive).
     * @param {Sort} params.sort - Which order to read the list in (created_at, started_at, duration). Defaults to `created_at`. `duration` is the time between a run starting and finishing. A run the chosen column cannot describe — one that never started, or one still running — is listed last whichever direction is asked for. Ordering is always broken by the run id, so paging never repeats or loses a row.
     * @param {Direction} params.direction - Which way to read the order: `desc` (the default) or `asc`.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ completed_at?: string; created_at?: string; error?: string | null; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string | null; updated_at?: string; workflow_id?: number; workflow_name: string })[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>}
     */
    integrationsListTenantRuns(params?: { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction }): Promise<{ data?: ({ completed_at?: string; created_at?: string; error?: string | null; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string | null; updated_at?: string; workflow_id?: number; workflow_name: string })[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>;
    /**
     * Newest first, across every workflow the tenant owns, and optionally in
     * another order — by when a run started, or by how long it took. Optionally
     * narrowed by outcome, by the kind of trigger that
     * started the run, by workflow, and by a time window; the filters narrow
     * together, and the order applies to what they left.
     * 
     * The rows are leaner than the per-workflow list's: a run's `result` and
     * captured trigger payload are not included, because they can run to
     * megabytes each. Read them from `GET /workflows/{workflowId}/runs/{runId}`.
     * 
     * No total is reported. `GET /v1/runs/summary` answers "how many", and
     * answers it under the same narrowing — a page cannot, and pretending
     * otherwise is what made clients read every page to count.
     *
     * @param {IntegrationsListTenantRunsStatus[]} status - Restrict to runs in these statuses. One value, or several comma-separated (pending, running, completed, failed, cancelled, terminated).
     * @param {number} workflowId - Restrict to runs of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} since - Only runs created at or after this instant. Must be a valid date.
     * @param {string} until - Only runs created at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} perPage - Runs per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {TriggerType} triggerType - Restrict to runs started by this kind of trigger (manual, schedule, webhook, event).
     * @param {string} search - optional Narrow to runs of workflows whose name contains this text (case-insensitive).
     * @param {Sort} sort - Which order to read the list in (created_at, started_at, duration). Defaults to `created_at`. `duration` is the time between a run starting and finishing. A run the chosen column cannot describe — one that never started, or one still running — is listed last whichever direction is asked for. Ordering is always broken by the run id, so paging never repeats or loses a row.
     * @param {Direction} direction - Which way to read the order: `desc` (the default) or `asc`.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ completed_at?: string; created_at?: string; error?: string | null; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string | null; updated_at?: string; workflow_id?: number; workflow_name: string })[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListTenantRuns(status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction): Promise<{ data?: ({ completed_at?: string; created_at?: string; error?: string | null; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string | null; updated_at?: string; workflow_id?: number; workflow_name: string })[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }>;
    integrationsListTenantRuns(
        paramsOrFirst?: { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction } | IntegrationsListTenantRunsStatus[],
        ...rest: [(number)?, (string)?, (string)?, (number)?, (number)?, (TriggerType)?, (string)?, (Sort)?, (Direction)?]    
    ): Promise<{ data?: ({ completed_at?: string; created_at?: string; error?: string | null; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string | null; updated_at?: string; workflow_id?: number; workflow_name: string })[]; meta?: { current_page?: number; has_more: boolean; per_page?: number } }> {
        let params: { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('status' in paramsOrFirst || 'workflowId' in paramsOrFirst || 'since' in paramsOrFirst || 'until' in paramsOrFirst || 'page' in paramsOrFirst || 'perPage' in paramsOrFirst || 'triggerType' in paramsOrFirst || 'search' in paramsOrFirst || 'sort' in paramsOrFirst || 'direction' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction };
        } else {
            params = {
                status: paramsOrFirst as IntegrationsListTenantRunsStatus[],
                workflowId: rest[0] as number,
                since: rest[1] as string,
                until: rest[2] as string,
                page: rest[3] as number,
                perPage: rest[4] as number,
                triggerType: rest[5] as TriggerType,
                search: rest[6] as string,
                sort: rest[7] as Sort,
                direction: rest[8] as Direction            
            };
        }
        
        const status = params.status;
        const workflowId = params.workflowId;
        const since = params.since;
        const until = params.until;
        const page = params.page;
        const perPage = params.perPage;
        const triggerType = params.triggerType;
        const search = params.search;
        const sort = params.sort;
        const direction = params.direction;


        const apiPath = '/v1/integrations/runs';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "workflow_id", workflowId);
        Client.appendQuery(uri, "since", since);
        Client.appendQuery(uri, "until", until);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "trigger_type", triggerType);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "sort", sort);
        Client.appendQuery(uri, "direction", direction);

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
     * One row per workflow that has ever run — its most recent run — newest
     * workflow first. Workflows that have never run are absent rather than
     * present-and-empty.
     * 
     * Its own endpoint because it is a different question from the feed, not a
     * page of it. `specs/workflows.md` AC-4 promises a row says how its workflow
     * last ran, and that a workflow which never ran claims no outcome at all —
     * so reading it off the first page of the tenant's runs would make a
     * workflow whose last run happens to be older than a hundred others claim it
     * had never run, which is the mirror of the lie that criterion forbids.
     * 
     * Unpaged: there is at most one row per workflow, the same bound
     * `GET /v1/workflows` already lives with.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { completed_at?: string; created_at?: string; error?: string; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string; updated_at?: string; workflow_id?: number; workflow_name?: string }[] }>}
     */
    integrationsListLatestRuns(): Promise<{ data?: { completed_at?: string; created_at?: string; error?: string; id?: number; started_at?: string; status?: string; temporal_run_id?: string; temporal_workflow_id?: string; trigger_handle?: string; trigger_type?: string; updated_at?: string; workflow_id?: number; workflow_name?: string }[] }> {

        const apiPath = '/v1/integrations/runs/latest-per-workflow';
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
     * How many runs the tenant has, broken down by outcome, under exactly the
     * narrowing `GET /v1/runs` accepts — so a figure and the list beside it can
     * never disagree.
     * 
     * Separate from the list on purpose. Coupling "how many" to "which page" is
     * what made clients read every page to count, and a tenant-wide COUNT on a
     * list that refreshes itself every few seconds is the most expensive query
     * this surface could ask for. Asked on its own, it can be asked less often.
     * 
     * Every status is present, zeros included. An absent key would leave "none
     * of those" and "not loaded" reading alike, which is the confusion these
     * figures exist to remove.
     *
     * @param {IntegrationsListTenantRunsStatus[]} params.status - Restrict to runs in these statuses. One value, or several comma-separated (pending, running, completed, failed, cancelled, terminated).
     * @param {number} params.workflowId - Restrict to runs of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} params.since - Only runs created at or after this instant. Must be a valid date.
     * @param {string} params.until - Only runs created at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} params.page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} params.perPage - Runs per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {TriggerType} params.triggerType - Restrict to runs started by this kind of trigger (manual, schedule, webhook, event).
     * @param {string} params.search - Restrict to runs whose workflow's name contains this text (case-insensitive). Must not be greater than 200 characters.
     * @param {Sort} params.sort - Which order to read the list in (created_at, started_at, duration). Defaults to `created_at`. `duration` is the time between a run starting and finishing. A run the chosen column cannot describe — one that never started, or one still running — is listed last whichever direction is asked for. Ordering is always broken by the run id, so paging never repeats or loses a row.
     * @param {Direction} params.direction - Which way to read the order: `desc` (the default) or `asc`.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { by_status: { cancelled?: number; completed?: number; failed?: number; pending?: number; running?: number; terminated?: number }; in_flight: number; total: number } }>}
     */
    integrationsGetRunsSummary(params?: { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction }): Promise<{ data?: { by_status: { cancelled?: number; completed?: number; failed?: number; pending?: number; running?: number; terminated?: number }; in_flight: number; total: number } }>;
    /**
     * How many runs the tenant has, broken down by outcome, under exactly the
     * narrowing `GET /v1/runs` accepts — so a figure and the list beside it can
     * never disagree.
     * 
     * Separate from the list on purpose. Coupling "how many" to "which page" is
     * what made clients read every page to count, and a tenant-wide COUNT on a
     * list that refreshes itself every few seconds is the most expensive query
     * this surface could ask for. Asked on its own, it can be asked less often.
     * 
     * Every status is present, zeros included. An absent key would leave "none
     * of those" and "not loaded" reading alike, which is the confusion these
     * figures exist to remove.
     *
     * @param {IntegrationsListTenantRunsStatus[]} status - Restrict to runs in these statuses. One value, or several comma-separated (pending, running, completed, failed, cancelled, terminated).
     * @param {number} workflowId - Restrict to runs of one workflow. A workflow of another tenant is rejected. Must be at least 1.
     * @param {string} since - Only runs created at or after this instant. Must be a valid date.
     * @param {string} until - Only runs created at or before this instant. Must not precede `since`. Must be a valid date. Must be a date after or equal to <code>since</code>.
     * @param {number} page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} perPage - Runs per page. Clamped to the configured maximum (100) rather than rejected.
     * @param {TriggerType} triggerType - Restrict to runs started by this kind of trigger (manual, schedule, webhook, event).
     * @param {string} search - Restrict to runs whose workflow's name contains this text (case-insensitive). Must not be greater than 200 characters.
     * @param {Sort} sort - Which order to read the list in (created_at, started_at, duration). Defaults to `created_at`. `duration` is the time between a run starting and finishing. A run the chosen column cannot describe — one that never started, or one still running — is listed last whichever direction is asked for. Ordering is always broken by the run id, so paging never repeats or loses a row.
     * @param {Direction} direction - Which way to read the order: `desc` (the default) or `asc`.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { by_status: { cancelled?: number; completed?: number; failed?: number; pending?: number; running?: number; terminated?: number }; in_flight: number; total: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetRunsSummary(status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction): Promise<{ data?: { by_status: { cancelled?: number; completed?: number; failed?: number; pending?: number; running?: number; terminated?: number }; in_flight: number; total: number } }>;
    integrationsGetRunsSummary(
        paramsOrFirst?: { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction } | IntegrationsListTenantRunsStatus[],
        ...rest: [(number)?, (string)?, (string)?, (number)?, (number)?, (TriggerType)?, (string)?, (Sort)?, (Direction)?]    
    ): Promise<{ data?: { by_status: { cancelled?: number; completed?: number; failed?: number; pending?: number; running?: number; terminated?: number }; in_flight: number; total: number } }> {
        let params: { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('status' in paramsOrFirst || 'workflowId' in paramsOrFirst || 'since' in paramsOrFirst || 'until' in paramsOrFirst || 'page' in paramsOrFirst || 'perPage' in paramsOrFirst || 'triggerType' in paramsOrFirst || 'search' in paramsOrFirst || 'sort' in paramsOrFirst || 'direction' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { status?: IntegrationsListTenantRunsStatus[], workflowId?: number, since?: string, until?: string, page?: number, perPage?: number, triggerType?: TriggerType, search?: string, sort?: Sort, direction?: Direction };
        } else {
            params = {
                status: paramsOrFirst as IntegrationsListTenantRunsStatus[],
                workflowId: rest[0] as number,
                since: rest[1] as string,
                until: rest[2] as string,
                page: rest[3] as number,
                perPage: rest[4] as number,
                triggerType: rest[5] as TriggerType,
                search: rest[6] as string,
                sort: rest[7] as Sort,
                direction: rest[8] as Direction            
            };
        }
        
        const status = params.status;
        const workflowId = params.workflowId;
        const since = params.since;
        const until = params.until;
        const page = params.page;
        const perPage = params.perPage;
        const triggerType = params.triggerType;
        const search = params.search;
        const sort = params.sort;
        const direction = params.direction;


        const apiPath = '/v1/integrations/runs/summary';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "workflow_id", workflowId);
        Client.appendQuery(uri, "since", since);
        Client.appendQuery(uri, "until", until);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "trigger_type", triggerType);
        Client.appendQuery(uri, "search", search);
        Client.appendQuery(uri, "sort", sort);
        Client.appendQuery(uri, "direction", direction);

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
     * Every `schedule` trigger across every workflow, and nothing else — a
     * webhook or a manual trigger is not a schedule and is not listed.
     * 
     * Served whole rather than paged, like the tenant's workflows and
     * credentials: there is one row per schedule, the page that shows them
     * narrows and sorts them in the browser, and a count of what is live is only
     * true if it covers all of them. `meta` therefore describes the whole
     * tenant, not a page.
     *
     * @param {boolean} params.active - Restrict to live (`true`) or paused (`false`) schedules.
     * @param {string} params.timezone - Restrict to schedules that run in this timezone. Matches the effective zone, so the platform default also matches schedules that carry none. The zones actually in use are reported as `meta.timezones`.
     * @param {number} params.nextFireCount - How many upcoming firings each schedule reports (1–10). Defaults to 1. Must be at least 1. Must not be greater than 10.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ active: boolean; created_at?: string; handle?: string; id?: number; name?: string | null; schedule: { cron?: string; holds_firings?: boolean; last_dispatch_at?: string; last_run?: { completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }; next_fire_at?: string; next_fire_times?: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string }; updated_at?: string; workflow_active: boolean; workflow_id?: number; workflow_name: string })[]; meta?: { live_count: number; timezones: string[]; total?: number } }>}
     */
    integrationsListSchedules(params?: { active?: boolean, timezone?: string, nextFireCount?: number }): Promise<{ data?: ({ active: boolean; created_at?: string; handle?: string; id?: number; name?: string | null; schedule: { cron?: string; holds_firings?: boolean; last_dispatch_at?: string; last_run?: { completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }; next_fire_at?: string; next_fire_times?: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string }; updated_at?: string; workflow_active: boolean; workflow_id?: number; workflow_name: string })[]; meta?: { live_count: number; timezones: string[]; total?: number } }>;
    /**
     * Every `schedule` trigger across every workflow, and nothing else — a
     * webhook or a manual trigger is not a schedule and is not listed.
     * 
     * Served whole rather than paged, like the tenant's workflows and
     * credentials: there is one row per schedule, the page that shows them
     * narrows and sorts them in the browser, and a count of what is live is only
     * true if it covers all of them. `meta` therefore describes the whole
     * tenant, not a page.
     *
     * @param {boolean} active - Restrict to live (`true`) or paused (`false`) schedules.
     * @param {string} timezone - Restrict to schedules that run in this timezone. Matches the effective zone, so the platform default also matches schedules that carry none. The zones actually in use are reported as `meta.timezones`.
     * @param {number} nextFireCount - How many upcoming firings each schedule reports (1–10). Defaults to 1. Must be at least 1. Must not be greater than 10.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ active: boolean; created_at?: string; handle?: string; id?: number; name?: string | null; schedule: { cron?: string; holds_firings?: boolean; last_dispatch_at?: string; last_run?: { completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }; next_fire_at?: string; next_fire_times?: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string }; updated_at?: string; workflow_active: boolean; workflow_id?: number; workflow_name: string })[]; meta?: { live_count: number; timezones: string[]; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListSchedules(active?: boolean, timezone?: string, nextFireCount?: number): Promise<{ data?: ({ active: boolean; created_at?: string; handle?: string; id?: number; name?: string | null; schedule: { cron?: string; holds_firings?: boolean; last_dispatch_at?: string; last_run?: { completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }; next_fire_at?: string; next_fire_times?: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string }; updated_at?: string; workflow_active: boolean; workflow_id?: number; workflow_name: string })[]; meta?: { live_count: number; timezones: string[]; total?: number } }>;
    integrationsListSchedules(
        paramsOrFirst?: { active?: boolean, timezone?: string, nextFireCount?: number } | boolean,
        ...rest: [(string)?, (number)?]    
    ): Promise<{ data?: ({ active: boolean; created_at?: string; handle?: string; id?: number; name?: string | null; schedule: { cron?: string; holds_firings?: boolean; last_dispatch_at?: string; last_run?: { completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }; next_fire_at?: string; next_fire_times?: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string }; updated_at?: string; workflow_active: boolean; workflow_id?: number; workflow_name: string })[]; meta?: { live_count: number; timezones: string[]; total?: number } }> {
        let params: { active?: boolean, timezone?: string, nextFireCount?: number };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { active?: boolean, timezone?: string, nextFireCount?: number };
        } else {
            params = {
                active: paramsOrFirst as boolean,
                timezone: rest[0] as string,
                nextFireCount: rest[1] as number            
            };
        }
        
        const active = params.active;
        const timezone = params.timezone;
        const nextFireCount = params.nextFireCount;


        const apiPath = '/v1/integrations/schedules';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "timezone", timezone);
        Client.appendQuery(uri, "next_fire_count", nextFireCount);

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
     * Returns the alphabetically sorted secrets of the current tenant in `data` —
     * key plus timestamps, never the value. `updated_at` is when the value was
     * last written, which is what "when was this last rotated" asks for;
     * overwriting a secret with the same plaintext still counts as a write.
     * 
     * Replaces the earlier `{"keys": [...]}` envelope. Every consumer of this
     * endpoint is first-party and reads `data`.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { created_at?: string; key?: string; updated_at?: string }[] }>}
     */
    integrationsListSecrets(): Promise<{ data?: { created_at?: string; key?: string; updated_at?: string }[] }> {

        const apiPath = '/v1/integrations/secrets';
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
     * Upserts a secret value for the given key within the current tenant.
     * Returns 201 on creation, 200 on update. The value is never echoed back.
     *
     * @param {string} params.key - Env-style key, must match `^[A-Z0-9_]+$`.
     * @param {string} params.value - The secret value.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; key?: string; updated_at?: string }>}
     */
    integrationsCreateSecret(params: { key: string, value: string }): Promise<{ created_at?: string; key?: string; updated_at?: string }>;
    /**
     * Upserts a secret value for the given key within the current tenant.
     * Returns 201 on creation, 200 on update. The value is never echoed back.
     *
     * @param {string} key - Env-style key, must match `^[A-Z0-9_]+$`.
     * @param {string} value - The secret value.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; key?: string; updated_at?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreateSecret(key: string, value: string): Promise<{ created_at?: string; key?: string; updated_at?: string }>;
    integrationsCreateSecret(
        paramsOrFirst: { key: string, value: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ created_at?: string; key?: string; updated_at?: string }> {
        let params: { key: string, value: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, value: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                value: rest[0] as string            
            };
        }
        
        const key = params.key;
        const value = params.value;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof value === 'undefined') {
            throw new RevenexxException('Missing required parameter: "value"');
        }

        const apiPath = '/v1/integrations/secrets';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Removes the secret identified by `{key}` for the current tenant. The
     * lookup is explicitly scoped to the current tenant, so a key belonging
     * to another tenant — or one that does not exist at all — yields a 404
     * without leaking existence either way.
     *
     * @param {string} params.key - The secret key to update.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     */
    integrationsDeleteSecret(params: { key: string }): Promise<string>;
    /**
     * Removes the secret identified by `{key}` for the current tenant. The
     * lookup is explicitly scoped to the current tenant, so a key belonging
     * to another tenant — or one that does not exist at all — yields a 404
     * without leaking existence either way.
     *
     * @param {string} key - The secret key to update.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsDeleteSecret(key: string): Promise<string>;
    integrationsDeleteSecret(
        paramsOrFirst: { key: string } | string    
    ): Promise<string> {
        let params: { key: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string };
        } else {
            params = {
                key: paramsOrFirst as string            
            };
        }
        
        const key = params.key;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/integrations/secrets/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "text/plain",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload,
            'text'
        );
    }

    /**
     * Replaces the value of an existing secret. The key is immutable — create
     * a new secret and delete the old one if you need to rename a key. Returns
     * 404 if the key does not exist for the current tenant.
     *
     * @param {string} params.key - The secret key to update.
     * @param {string} params.value - The new secret value.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; key?: string; updated_at?: string }>}
     */
    integrationsUpdateSecret(params: { key: string, value: string }): Promise<{ created_at?: string; key?: string; updated_at?: string }>;
    /**
     * Replaces the value of an existing secret. The key is immutable — create
     * a new secret and delete the old one if you need to rename a key. Returns
     * 404 if the key does not exist for the current tenant.
     *
     * @param {string} key - The secret key to update.
     * @param {string} value - The new secret value.
     * @throws {RevenexxException}
     * @returns {Promise<{ created_at?: string; key?: string; updated_at?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsUpdateSecret(key: string, value: string): Promise<{ created_at?: string; key?: string; updated_at?: string }>;
    integrationsUpdateSecret(
        paramsOrFirst: { key: string, value: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ created_at?: string; key?: string; updated_at?: string }> {
        let params: { key: string, value: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { key: string, value: string };
        } else {
            params = {
                key: paramsOrFirst as string,
                value: rest[0] as string            
            };
        }
        
        const key = params.key;
        const value = params.value;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }
        if (typeof value === 'undefined') {
            throw new RevenexxException('Missing required parameter: "value"');
        }

        const apiPath = '/v1/integrations/secrets/{key}'.replace('{key}', encodeURIComponent(Client.simpleValue(key)));
        const apiPayload: Payload = {};
        if (typeof value !== 'undefined') {
            apiPayload['value'] = value;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'patch',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Returns the latest registered version of each template, without the
     * (heavy) embedded workflow `definition` blob — that ships on `show`, or here
     * with `include=definition`.
     * 
     * `include=definition` returns each template in the same shape `show` does,
     * so a gallery can read the definitions behind several cards in one request
     * instead of one request per card. It has to name the templates it wants via
     * `slugs`: the definitions are the heavy part, and a batch over the whole
     * catalogue is the very answer this exists to avoid. A slug nobody published
     * is left out rather than refused, and an empty `slugs` is an empty answer.
     *
     * @param {string} params.include - Add each template's `blob_version`, `definition` and `triggers`, exactly as `show` returns them. Only `definition` is accepted, and only together with `slugs`.
     * @param {string} params.slugs - Comma-separated namespaced slugs to narrow the list to, at most 100. Required with `include=definition`; an empty value asks for nothing and answers an empty list.
     * @param {Include} params.includeBody - 
     * @param {string} params.slugsBody - `present_with` rather than `required_with`: asking for definitions
has to say which templates they belong to, while `slugs=` — what a
client building `slugs=${cards.join(',')}` sends for an empty
gallery — asks for nothing and gets an empty list, not a 422.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ category?: string; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; vendors?: string[]; version?: string })[] }>}
     */
    integrationsListTemplates(params?: { include?: string, slugs?: string, includeBody?: Include, slugsBody?: string }): Promise<{ data?: ({ category?: string; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; vendors?: string[]; version?: string })[] }>;
    /**
     * Returns the latest registered version of each template, without the
     * (heavy) embedded workflow `definition` blob — that ships on `show`, or here
     * with `include=definition`.
     * 
     * `include=definition` returns each template in the same shape `show` does,
     * so a gallery can read the definitions behind several cards in one request
     * instead of one request per card. It has to name the templates it wants via
     * `slugs`: the definitions are the heavy part, and a batch over the whole
     * catalogue is the very answer this exists to avoid. A slug nobody published
     * is left out rather than refused, and an empty `slugs` is an empty answer.
     *
     * @param {string} include - Add each template's `blob_version`, `definition` and `triggers`, exactly as `show` returns them. Only `definition` is accepted, and only together with `slugs`.
     * @param {string} slugs - Comma-separated namespaced slugs to narrow the list to, at most 100. Required with `include=definition`; an empty value asks for nothing and answers an empty list.
     * @param {Include} includeBody - 
     * @param {string} slugsBody - `present_with` rather than `required_with`: asking for definitions
has to say which templates they belong to, while `slugs=` — what a
client building `slugs=${cards.join(',')}` sends for an empty
gallery — asks for nothing and gets an empty list, not a 422.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ category?: string; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; vendors?: string[]; version?: string })[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListTemplates(include?: string, slugs?: string, includeBody?: Include, slugsBody?: string): Promise<{ data?: ({ category?: string; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; vendors?: string[]; version?: string })[] }>;
    integrationsListTemplates(
        paramsOrFirst?: { include?: string, slugs?: string, includeBody?: Include, slugsBody?: string } | string,
        ...rest: [(string)?, (Include)?, (string)?]    
    ): Promise<{ data?: ({ category?: string; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; vendors?: string[]; version?: string })[] }> {
        let params: { include?: string, slugs?: string, includeBody?: Include, slugsBody?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { include?: string, slugs?: string, includeBody?: Include, slugsBody?: string };
        } else {
            params = {
                include: paramsOrFirst as string,
                slugs: rest[0] as string,
                includeBody: rest[1] as Include,
                slugsBody: rest[2] as string            
            };
        }
        
        const include = params.include;
        const slugs = params.slugs;
        const includeBody = params.includeBody;
        const slugsBody = params.slugsBody;


        const apiPath = '/v1/integrations/templates';
        const apiPayload: Payload = {};
        if (typeof includeBody !== 'undefined') {
            apiPayload['include'] = includeBody;
        }
        if (typeof slugsBody !== 'undefined') {
            apiPayload['slugs'] = slugsBody;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "include", include);
        Client.appendQuery(uri, "slugs", slugs);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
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
     * Returns the latest registered version of the template identified by its
     * namespaced slug, including the embedded workflow `definition` used to
     * instantiate a new workflow.
     *
     * @param {string} params.slug - Namespaced template slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { blob_version?: string; category?: string; definition?: { edges?: any[]; name?: string; nodeManifestVersion?: string; nodes?: any[] }; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; triggers?: { config?: { cron?: string }; handle?: string; type?: string }[]; vendors?: string[]; version?: string } }>}
     */
    integrationsGetTemplate(params: { slug: string }): Promise<{ data?: { blob_version?: string; category?: string; definition?: { edges?: any[]; name?: string; nodeManifestVersion?: string; nodes?: any[] }; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; triggers?: { config?: { cron?: string }; handle?: string; type?: string }[]; vendors?: string[]; version?: string } }>;
    /**
     * Returns the latest registered version of the template identified by its
     * namespaced slug, including the embedded workflow `definition` used to
     * instantiate a new workflow.
     *
     * @param {string} slug - Namespaced template slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { blob_version?: string; category?: string; definition?: { edges?: any[]; name?: string; nodeManifestVersion?: string; nodes?: any[] }; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; triggers?: { config?: { cron?: string }; handle?: string; type?: string }[]; vendors?: string[]; version?: string } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetTemplate(slug: string): Promise<{ data?: { blob_version?: string; category?: string; definition?: { edges?: any[]; name?: string; nodeManifestVersion?: string; nodes?: any[] }; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; triggers?: { config?: { cron?: string }; handle?: string; type?: string }[]; vendors?: string[]; version?: string } }>;
    integrationsGetTemplate(
        paramsOrFirst: { slug: string } | string    
    ): Promise<{ data?: { blob_version?: string; category?: string; definition?: { edges?: any[]; name?: string; nodeManifestVersion?: string; nodes?: any[] }; description?: string | null; icon?: string; images?: { alt?: { en?: string }; category?: string; src?: string; title?: { en?: string } }[]; industries?: string[]; level?: string; name?: string; shortDescription?: string; slug?: string; triggerTypes?: string[]; triggers?: { config?: { cron?: string }; handle?: string; type?: string }[]; vendors?: string[]; version?: string } }> {
        let params: { slug: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string };
        } else {
            params = {
                slug: paramsOrFirst as string            
            };
        }
        
        const slug = params.slug;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/integrations/templates/{slug}'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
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
     * Creates a new workflow (and its triggers) for the current tenant from the
     * template's blueprint. Trigger handles are regenerated so repeated installs
     * never collide; the workflow and all triggers start inactive. Returns the
     * created workflow.
     *
     * @param {string} params.slug - Namespaced template slug.
     * @param {any[][]} params.credentialBindings - Must be a valid UUID.
     * @param {string} params.name - Optional workflow name override; defaults to the template name. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string }>}
     */
    integrationsInstantiateTemplate(params: { slug: string, credentialBindings?: any[][], name?: string }): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string }>;
    /**
     * Creates a new workflow (and its triggers) for the current tenant from the
     * template's blueprint. Trigger handles are regenerated so repeated installs
     * never collide; the workflow and all triggers start inactive. Returns the
     * created workflow.
     *
     * @param {string} slug - Namespaced template slug.
     * @param {any[][]} credentialBindings - Must be a valid UUID.
     * @param {string} name - Optional workflow name override; defaults to the template name. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsInstantiateTemplate(slug: string, credentialBindings?: any[][], name?: string): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string }>;
    integrationsInstantiateTemplate(
        paramsOrFirst: { slug: string, credentialBindings?: any[][], name?: string } | string,
        ...rest: [(any[][])?, (string)?]    
    ): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string }> {
        let params: { slug: string, credentialBindings?: any[][], name?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string, credentialBindings?: any[][], name?: string };
        } else {
            params = {
                slug: paramsOrFirst as string,
                credentialBindings: rest[0] as any[][],
                name: rest[1] as string            
            };
        }
        
        const slug = params.slug;
        const credentialBindings = params.credentialBindings;
        const name = params.name;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/integrations/templates/{slug}/instantiate'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
        const apiPayload: Payload = {};
        if (typeof credentialBindings !== 'undefined') {
            apiPayload['credential_bindings'] = credentialBindings;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Lists the credential types and secret keys the template's workflow
     * references, cross-referenced against the current tenant (how many
     * credential instances already exist, whether each secret key is stored) so
     * an install UI can have the user provision what is missing first.
     *
     * @param {string} params.slug - Namespaced template slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { credentialTypes?: { authKind?: string; existingInstances?: number; fields?: any[]; name?: string; registered?: boolean; slug?: string; usedBy?: { configKey?: string; nodeId?: string }[]; version?: string }[]; secrets?: any[] } }>}
     */
    integrationsGetTemplateRequirements(params: { slug: string }): Promise<{ data?: { credentialTypes?: { authKind?: string; existingInstances?: number; fields?: any[]; name?: string; registered?: boolean; slug?: string; usedBy?: { configKey?: string; nodeId?: string }[]; version?: string }[]; secrets?: any[] } }>;
    /**
     * Lists the credential types and secret keys the template's workflow
     * references, cross-referenced against the current tenant (how many
     * credential instances already exist, whether each secret key is stored) so
     * an install UI can have the user provision what is missing first.
     *
     * @param {string} slug - Namespaced template slug.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { credentialTypes?: { authKind?: string; existingInstances?: number; fields?: any[]; name?: string; registered?: boolean; slug?: string; usedBy?: { configKey?: string; nodeId?: string }[]; version?: string }[]; secrets?: any[] } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetTemplateRequirements(slug: string): Promise<{ data?: { credentialTypes?: { authKind?: string; existingInstances?: number; fields?: any[]; name?: string; registered?: boolean; slug?: string; usedBy?: { configKey?: string; nodeId?: string }[]; version?: string }[]; secrets?: any[] } }>;
    integrationsGetTemplateRequirements(
        paramsOrFirst: { slug: string } | string    
    ): Promise<{ data?: { credentialTypes?: { authKind?: string; existingInstances?: number; fields?: any[]; name?: string; registered?: boolean; slug?: string; usedBy?: { configKey?: string; nodeId?: string }[]; version?: string }[]; secrets?: any[] } }> {
        let params: { slug: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { slug: string };
        } else {
            params = {
                slug: paramsOrFirst as string            
            };
        }
        
        const slug = params.slug;

        if (typeof slug === 'undefined') {
            throw new RevenexxException('Missing required parameter: "slug"');
        }

        const apiPath = '/v1/integrations/templates/{slug}/requirements'.replace('{slug}', encodeURIComponent(Client.simpleValue(slug)));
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
     * Returns the workflows owned by the current tenant, ordered by name.
     *
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: ({ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string })[] }>}
     */
    integrationsListWorkflows(): Promise<{ data?: ({ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string })[] }> {

        const apiPath = '/v1/integrations/workflows';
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
     * Persists a new workflow under the current tenant. The `name` must be
     * unique within the tenant. The `blob` is validated against the schema
     * registered for the supplied `blob_definition_version`.
     *
     * @param {BlobDefinitionVersion} params.blobDefinitionVersion - Identifier of the blob schema version. See `GET /v1/schemas/workflow`.
     * @param {string} params.name - Human-readable workflow name (unique per tenant). Must not be greater than 255 characters.
     * @param {boolean} params.active - Whether the workflow is active. Defaults to true when omitted.
     * @param {object} params.blob - The workflow definition payload. Must match the schema for the supplied version.
     * @param {string} params.description - Optional free-text description.
     * @param {ExecutionMode} params.executionMode - Execution policy for run mode resolution. One of: async_only, sync_only, caller_decides. Defaults to async_only.
     * @param {({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]} params.triggers - Optional set of trigger rows to sync alongside the workflow.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>}
     */
    integrationsCreateWorkflow(params: { blobDefinitionVersion: BlobDefinitionVersion, name: string, active?: boolean, blob?: object, description?: string, executionMode?: ExecutionMode, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] }): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>;
    /**
     * Persists a new workflow under the current tenant. The `name` must be
     * unique within the tenant. The `blob` is validated against the schema
     * registered for the supplied `blob_definition_version`.
     *
     * @param {BlobDefinitionVersion} blobDefinitionVersion - Identifier of the blob schema version. See `GET /v1/schemas/workflow`.
     * @param {string} name - Human-readable workflow name (unique per tenant). Must not be greater than 255 characters.
     * @param {boolean} active - Whether the workflow is active. Defaults to true when omitted.
     * @param {object} blob - The workflow definition payload. Must match the schema for the supplied version.
     * @param {string} description - Optional free-text description.
     * @param {ExecutionMode} executionMode - Execution policy for run mode resolution. One of: async_only, sync_only, caller_decides. Defaults to async_only.
     * @param {({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]} triggers - Optional set of trigger rows to sync alongside the workflow.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreateWorkflow(blobDefinitionVersion: BlobDefinitionVersion, name: string, active?: boolean, blob?: object, description?: string, executionMode?: ExecutionMode, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>;
    integrationsCreateWorkflow(
        paramsOrFirst: { blobDefinitionVersion: BlobDefinitionVersion, name: string, active?: boolean, blob?: object, description?: string, executionMode?: ExecutionMode, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] } | BlobDefinitionVersion,
        ...rest: [(string)?, (boolean)?, (object)?, (string)?, (ExecutionMode)?, (({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[])?]    
    ): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }> {
        let params: { blobDefinitionVersion: BlobDefinitionVersion, name: string, active?: boolean, blob?: object, description?: string, executionMode?: ExecutionMode, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('blobDefinitionVersion' in paramsOrFirst || 'name' in paramsOrFirst || 'active' in paramsOrFirst || 'blob' in paramsOrFirst || 'description' in paramsOrFirst || 'executionMode' in paramsOrFirst || 'triggers' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { blobDefinitionVersion: BlobDefinitionVersion, name: string, active?: boolean, blob?: object, description?: string, executionMode?: ExecutionMode, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] };
        } else {
            params = {
                blobDefinitionVersion: paramsOrFirst as BlobDefinitionVersion,
                name: rest[0] as string,
                active: rest[1] as boolean,
                blob: rest[2] as object,
                description: rest[3] as string,
                executionMode: rest[4] as ExecutionMode,
                triggers: rest[5] as ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]            
            };
        }
        
        const blobDefinitionVersion = params.blobDefinitionVersion;
        const name = params.name;
        const active = params.active;
        const blob = params.blob;
        const description = params.description;
        const executionMode = params.executionMode;
        const triggers = params.triggers;

        if (typeof blobDefinitionVersion === 'undefined') {
            throw new RevenexxException('Missing required parameter: "blobDefinitionVersion"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/integrations/workflows';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof blob !== 'undefined') {
            apiPayload['blob'] = blob;
        }
        if (typeof blobDefinitionVersion !== 'undefined') {
            apiPayload['blob_definition_version'] = blobDefinitionVersion;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof executionMode !== 'undefined') {
            apiPayload['execution_mode'] = executionMode;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof triggers !== 'undefined') {
            apiPayload['triggers'] = triggers;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Removes the workflow identified by `{id}` for the current tenant.
     * Associated history rows are removed via cascade.
     *
     * @param {string} params.id - The workflow id.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     */
    integrationsDeleteWorkflow(params: { id: string }): Promise<string>;
    /**
     * Removes the workflow identified by `{id}` for the current tenant.
     * Associated history rows are removed via cascade.
     *
     * @param {string} id - The workflow id.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsDeleteWorkflow(id: string): Promise<string>;
    integrationsDeleteWorkflow(
        paramsOrFirst: { id: string } | string    
    ): Promise<string> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/workflows/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "text/plain",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload,
            'text'
        );
    }

    /**
     * Returns a single workflow by id within the current tenant.
     *
     * @param {string} params.id - The workflow id.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>}
     */
    integrationsGetWorkflow(params: { id: string }): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>;
    /**
     * Returns a single workflow by id within the current tenant.
     *
     * @param {string} id - The workflow id.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetWorkflow(id: string): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>;
    integrationsGetWorkflow(
        paramsOrFirst: { id: string } | string    
    ): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }> {
        let params: { id: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string };
        } else {
            params = {
                id: paramsOrFirst as string            
            };
        }
        
        const id = params.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/integrations/workflows/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * Performs a full-replace update of the workflow with the given id. All
     * domain fields are required. The `revision` counter is incremented
     * exactly when the supplied `blob` differs from the stored one, in which
     * case the previous revision is snapshotted into the workflow history.
     *
     * @param {string} params.id - The workflow id.
     * @param {boolean} params.active - Whether the workflow is active.
     * @param {BlobDefinitionVersion} params.blobDefinitionVersion - Identifier of the blob schema version. See `GET /v1/schemas/workflow`.
     * @param {ExecutionMode} params.executionMode - Execution policy for run mode resolution. One of: async_only, sync_only, caller_decides.
     * @param {string} params.name - Human-readable workflow name (unique per tenant). Must not be greater than 255 characters.
     * @param {object} params.blob - The workflow definition payload. Must match the schema for the supplied version.
     * @param {string} params.description - Optional free-text description.
     * @param {({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]} params.triggers - Optional set of trigger rows to sync alongside the workflow.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>}
     */
    integrationsUpdateWorkflow(params: { id: string, active: boolean, blobDefinitionVersion: BlobDefinitionVersion, executionMode: ExecutionMode, name: string, blob?: object, description?: string, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] }): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>;
    /**
     * Performs a full-replace update of the workflow with the given id. All
     * domain fields are required. The `revision` counter is incremented
     * exactly when the supplied `blob` differs from the stored one, in which
     * case the previous revision is snapshotted into the workflow history.
     *
     * @param {string} id - The workflow id.
     * @param {boolean} active - Whether the workflow is active.
     * @param {BlobDefinitionVersion} blobDefinitionVersion - Identifier of the blob schema version. See `GET /v1/schemas/workflow`.
     * @param {ExecutionMode} executionMode - Execution policy for run mode resolution. One of: async_only, sync_only, caller_decides.
     * @param {string} name - Human-readable workflow name (unique per tenant). Must not be greater than 255 characters.
     * @param {object} blob - The workflow definition payload. Must match the schema for the supplied version.
     * @param {string} description - Optional free-text description.
     * @param {({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]} triggers - Optional set of trigger rows to sync alongside the workflow.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsUpdateWorkflow(id: string, active: boolean, blobDefinitionVersion: BlobDefinitionVersion, executionMode: ExecutionMode, name: string, blob?: object, description?: string, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }>;
    integrationsUpdateWorkflow(
        paramsOrFirst: { id: string, active: boolean, blobDefinitionVersion: BlobDefinitionVersion, executionMode: ExecutionMode, name: string, blob?: object, description?: string, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] } | string,
        ...rest: [(boolean)?, (BlobDefinitionVersion)?, (ExecutionMode)?, (string)?, (object)?, (string)?, (({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[])?]    
    ): Promise<{ active?: boolean; blob?: object; blob_definition_version?: string; created_at?: string; description?: string | null; id?: number; name?: string; revision?: number; saved_at?: string; saved_by_email?: string; saved_by_name?: string; saved_by_sub?: string; updated_at?: string; warnings?: any[] }> {
        let params: { id: string, active: boolean, blobDefinitionVersion: BlobDefinitionVersion, executionMode: ExecutionMode, name: string, blob?: object, description?: string, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, active: boolean, blobDefinitionVersion: BlobDefinitionVersion, executionMode: ExecutionMode, name: string, blob?: object, description?: string, triggers?: ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[] };
        } else {
            params = {
                id: paramsOrFirst as string,
                active: rest[0] as boolean,
                blobDefinitionVersion: rest[1] as BlobDefinitionVersion,
                executionMode: rest[2] as ExecutionMode,
                name: rest[3] as string,
                blob: rest[4] as object,
                description: rest[5] as string,
                triggers: rest[6] as ({ active?: boolean; config?: object | null; handle?: string; name?: string | null; type?: 'manual' | 'schedule' | 'webhook' | 'event' })[]            
            };
        }
        
        const id = params.id;
        const active = params.active;
        const blobDefinitionVersion = params.blobDefinitionVersion;
        const executionMode = params.executionMode;
        const name = params.name;
        const blob = params.blob;
        const description = params.description;
        const triggers = params.triggers;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof active === 'undefined') {
            throw new RevenexxException('Missing required parameter: "active"');
        }
        if (typeof blobDefinitionVersion === 'undefined') {
            throw new RevenexxException('Missing required parameter: "blobDefinitionVersion"');
        }
        if (typeof executionMode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "executionMode"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/integrations/workflows/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof blob !== 'undefined') {
            apiPayload['blob'] = blob;
        }
        if (typeof blobDefinitionVersion !== 'undefined') {
            apiPayload['blob_definition_version'] = blobDefinitionVersion;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof executionMode !== 'undefined') {
            apiPayload['execution_mode'] = executionMode;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof triggers !== 'undefined') {
            apiPayload['triggers'] = triggers;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Newest first. Only firings for the addressed workflow, scoped to the
     * authenticated tenant.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {number} params.page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} params.perPage - Number of dead letters per page (1–100). Defaults to 25. Must be at least 1. Must not be greater than 100.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>}
     */
    integrationsListWorkflowDeadLetters(params: { workflowId: string, page?: number, perPage?: number }): Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>;
    /**
     * Newest first. Only firings for the addressed workflow, scoped to the
     * authenticated tenant.
     *
     * @param {string} workflowId - The workflow id.
     * @param {number} page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} perPage - Number of dead letters per page (1–100). Defaults to 25. Must be at least 1. Must not be greater than 100.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListWorkflowDeadLetters(workflowId: string, page?: number, perPage?: number): Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>;
    integrationsListWorkflowDeadLetters(
        paramsOrFirst: { workflowId: string, page?: number, perPage?: number } | string,
        ...rest: [(number)?, (number)?]    
    ): Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }> {
        let params: { workflowId: string, page?: number, perPage?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, page?: number, perPage?: number };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                page: rest[0] as number,
                perPage: rest[1] as number            
            };
        }
        
        const workflowId = params.workflowId;
        const page = params.page;
        const perPage = params.perPage;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/dead-letters'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);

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
     * Returns all runs for the workflow, newest first unless another order is
     * asked for — by when a run started, or by how long it took. The orders and
     * their names are the tenant-wide feed's (`GET /v1/runs`), and so is
     * `trigger_type`: the kind of trigger that started a run, null when that
     * trigger has since been deleted or the run predates it being recorded.
     * It narrows by outcome and by trigger kind with the feed's parameters too,
     * and the total counts what the narrowing leaves.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {number} params.page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} params.perPage - Number of runs per page (1–100). Defaults to 25. Must be at least 1. Must not be greater than 100.
     * @param {IntegrationsListTenantRunsStatus[]} params.status - Restrict to runs in these statuses. One value, or several comma-separated (pending, running, completed, failed, cancelled, terminated).
     * @param {TriggerType} params.triggerType - Restrict to runs started by this kind of trigger (manual, schedule, webhook, event).
     * @param {Sort} params.sort - Which order to read the list in (created_at, started_at, duration). Defaults to `created_at`. `duration` is the time between a run starting and finishing. A run the chosen column cannot describe — one that never started, or one still running — is listed last whichever direction is asked for. Ordering is always broken by the run id, so paging never repeats or loses a row.
     * @param {Direction} params.direction - Which way to read the order: `desc` (the default) or `asc`.
     * @param {string} params.workflowIdQuery - 
     * @param {string} params.since - 
     * @param {string} params.until - 
     * @param {string} params.search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>}
     */
    integrationsListRuns(params: { workflowId: string, page?: number, perPage?: number, status?: IntegrationsListTenantRunsStatus[], triggerType?: TriggerType, sort?: Sort, direction?: Direction, workflowIdQuery?: string, since?: string, until?: string, search?: string }): Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>;
    /**
     * Returns all runs for the workflow, newest first unless another order is
     * asked for — by when a run started, or by how long it took. The orders and
     * their names are the tenant-wide feed's (`GET /v1/runs`), and so is
     * `trigger_type`: the kind of trigger that started a run, null when that
     * trigger has since been deleted or the run predates it being recorded.
     * It narrows by outcome and by trigger kind with the feed's parameters too,
     * and the total counts what the narrowing leaves.
     *
     * @param {string} workflowId - The workflow id.
     * @param {number} page - Page number to retrieve (1-based). Defaults to 1. Must be at least 1.
     * @param {number} perPage - Number of runs per page (1–100). Defaults to 25. Must be at least 1. Must not be greater than 100.
     * @param {IntegrationsListTenantRunsStatus[]} status - Restrict to runs in these statuses. One value, or several comma-separated (pending, running, completed, failed, cancelled, terminated).
     * @param {TriggerType} triggerType - Restrict to runs started by this kind of trigger (manual, schedule, webhook, event).
     * @param {Sort} sort - Which order to read the list in (created_at, started_at, duration). Defaults to `created_at`. `duration` is the time between a run starting and finishing. A run the chosen column cannot describe — one that never started, or one still running — is listed last whichever direction is asked for. Ordering is always broken by the run id, so paging never repeats or loses a row.
     * @param {Direction} direction - Which way to read the order: `desc` (the default) or `asc`.
     * @param {string} workflowIdQuery - 
     * @param {string} since - 
     * @param {string} until - 
     * @param {string} search - 
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListRuns(workflowId: string, page?: number, perPage?: number, status?: IntegrationsListTenantRunsStatus[], triggerType?: TriggerType, sort?: Sort, direction?: Direction, workflowIdQuery?: string, since?: string, until?: string, search?: string): Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }>;
    integrationsListRuns(
        paramsOrFirst: { workflowId: string, page?: number, perPage?: number, status?: IntegrationsListTenantRunsStatus[], triggerType?: TriggerType, sort?: Sort, direction?: Direction, workflowIdQuery?: string, since?: string, until?: string, search?: string } | string,
        ...rest: [(number)?, (number)?, (IntegrationsListTenantRunsStatus[])?, (TriggerType)?, (Sort)?, (Direction)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<{ data?: any[]; meta?: { current_page?: number; last_page?: number; per_page?: number; total?: number } }> {
        let params: { workflowId: string, page?: number, perPage?: number, status?: IntegrationsListTenantRunsStatus[], triggerType?: TriggerType, sort?: Sort, direction?: Direction, workflowIdQuery?: string, since?: string, until?: string, search?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, page?: number, perPage?: number, status?: IntegrationsListTenantRunsStatus[], triggerType?: TriggerType, sort?: Sort, direction?: Direction, workflowIdQuery?: string, since?: string, until?: string, search?: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                page: rest[0] as number,
                perPage: rest[1] as number,
                status: rest[2] as IntegrationsListTenantRunsStatus[],
                triggerType: rest[3] as TriggerType,
                sort: rest[4] as Sort,
                direction: rest[5] as Direction,
                workflowIdQuery: rest[6] as string,
                since: rest[7] as string,
                until: rest[8] as string,
                search: rest[9] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const page = params.page;
        const perPage = params.perPage;
        const status = params.status;
        const triggerType = params.triggerType;
        const sort = params.sort;
        const direction = params.direction;
        const workflowIdQuery = params.workflowIdQuery;
        const since = params.since;
        const until = params.until;
        const search = params.search;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "page", page);
        Client.appendQuery(uri, "per_page", perPage);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "trigger_type", triggerType);
        Client.appendQuery(uri, "sort", sort);
        Client.appendQuery(uri, "direction", direction);
        Client.appendQuery(uri, "workflow_id", workflowIdQuery);
        Client.appendQuery(uri, "since", since);
        Client.appendQuery(uri, "until", until);
        Client.appendQuery(uri, "search", search);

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
     * Execution behavior depends on workflow `execution_mode` and optional
     * request `mode`:
     * 
     * - Async: starts the run and returns HTTP 202 with status `running`.
     * - Sync: waits for worker completion and returns HTTP 200/422/504/503
     *   with the final outcome.
     * 
     * For `caller_decides`, omitting `mode` defaults to async execution.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.mode - optional Requested run mode. Allowed: `sync`, `async`. Resolution depends on workflow execution_mode policy.
     * @param {string} params.triggerHandle - UUID handle of the trigger to run as. Optional; defaults to the workflow's manual trigger. Must be a valid UUID.
     * @param {object} params.triggerPayload - optional Arbitrary trigger payload forwarded to the workflow.
     * @throws {RevenexxException}
     * @returns {Promise<{ completed_at?: string; id?: number; result?: { "node-1"?: { ok?: boolean } }; status?: string; workflow_id?: number } | { id?: number; started_at?: string; status?: string; temporal_workflow_id?: string; workflow_id?: number }>}
     */
    integrationsCreateRun(params: { workflowId: string, mode?: string, triggerHandle?: string, triggerPayload?: object }): Promise<{ completed_at?: string; id?: number; result?: { "node-1"?: { ok?: boolean } }; status?: string; workflow_id?: number } | { id?: number; started_at?: string; status?: string; temporal_workflow_id?: string; workflow_id?: number }>;
    /**
     * Execution behavior depends on workflow `execution_mode` and optional
     * request `mode`:
     * 
     * - Async: starts the run and returns HTTP 202 with status `running`.
     * - Sync: waits for worker completion and returns HTTP 200/422/504/503
     *   with the final outcome.
     * 
     * For `caller_decides`, omitting `mode` defaults to async execution.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} mode - optional Requested run mode. Allowed: `sync`, `async`. Resolution depends on workflow execution_mode policy.
     * @param {string} triggerHandle - UUID handle of the trigger to run as. Optional; defaults to the workflow's manual trigger. Must be a valid UUID.
     * @param {object} triggerPayload - optional Arbitrary trigger payload forwarded to the workflow.
     * @throws {RevenexxException}
     * @returns {Promise<{ completed_at?: string; id?: number; result?: { "node-1"?: { ok?: boolean } }; status?: string; workflow_id?: number } | { id?: number; started_at?: string; status?: string; temporal_workflow_id?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreateRun(workflowId: string, mode?: string, triggerHandle?: string, triggerPayload?: object): Promise<{ completed_at?: string; id?: number; result?: { "node-1"?: { ok?: boolean } }; status?: string; workflow_id?: number } | { id?: number; started_at?: string; status?: string; temporal_workflow_id?: string; workflow_id?: number }>;
    integrationsCreateRun(
        paramsOrFirst: { workflowId: string, mode?: string, triggerHandle?: string, triggerPayload?: object } | string,
        ...rest: [(string)?, (string)?, (object)?]    
    ): Promise<{ completed_at?: string; id?: number; result?: { "node-1"?: { ok?: boolean } }; status?: string; workflow_id?: number } | { id?: number; started_at?: string; status?: string; temporal_workflow_id?: string; workflow_id?: number }> {
        let params: { workflowId: string, mode?: string, triggerHandle?: string, triggerPayload?: object };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, mode?: string, triggerHandle?: string, triggerPayload?: object };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                mode: rest[0] as string,
                triggerHandle: rest[1] as string,
                triggerPayload: rest[2] as object            
            };
        }
        
        const workflowId = params.workflowId;
        const mode = params.mode;
        const triggerHandle = params.triggerHandle;
        const triggerPayload = params.triggerPayload;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId)));
        const apiPayload: Payload = {};
        if (typeof mode !== 'undefined') {
            apiPayload['mode'] = mode;
        }
        if (typeof triggerHandle !== 'undefined') {
            apiPayload['trigger_handle'] = triggerHandle;
        }
        if (typeof triggerPayload !== 'undefined') {
            apiPayload['trigger_payload'] = triggerPayload;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Returns the current state of a workflow run. If the run is still
     * in progress, the worker is polled for the latest Temporal status.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @throws {RevenexxException}
     * @returns {Promise<{ completed_at?: string; id?: number; result?: object; status?: string; workflow_id?: number }>}
     */
    integrationsGetRun(params: { workflowId: string, runId: string }): Promise<{ completed_at?: string; id?: number; result?: object; status?: string; workflow_id?: number }>;
    /**
     * Returns the current state of a workflow run. If the run is still
     * in progress, the worker is polled for the latest Temporal status.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @throws {RevenexxException}
     * @returns {Promise<{ completed_at?: string; id?: number; result?: object; status?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetRun(workflowId: string, runId: string): Promise<{ completed_at?: string; id?: number; result?: object; status?: string; workflow_id?: number }>;
    integrationsGetRun(
        paramsOrFirst: { workflowId: string, runId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ completed_at?: string; id?: number; result?: object; status?: string; workflow_id?: number }> {
        let params: { workflowId: string, runId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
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
     * Requests graceful cancellation of a still-running run: Temporal delivers a
     * cancellation signal to the workflow, which may run cleanup before closing.
     * The run stays `running` until the next status reconcile flips it to
     * `cancelled`, so this returns HTTP 202.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @param {string} params.reason - Optional human-readable reason recorded on the Temporal execution and in the audit trail. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string; workflow_id?: number }>}
     */
    integrationsCancelRun(params: { workflowId: string, runId: string, reason?: string }): Promise<{ id?: number; status?: string; workflow_id?: number }>;
    /**
     * Requests graceful cancellation of a still-running run: Temporal delivers a
     * cancellation signal to the workflow, which may run cleanup before closing.
     * The run stays `running` until the next status reconcile flips it to
     * `cancelled`, so this returns HTTP 202.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @param {string} reason - Optional human-readable reason recorded on the Temporal execution and in the audit trail. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCancelRun(workflowId: string, runId: string, reason?: string): Promise<{ id?: number; status?: string; workflow_id?: number }>;
    integrationsCancelRun(
        paramsOrFirst: { workflowId: string, runId: string, reason?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ id?: number; status?: string; workflow_id?: number }> {
        let params: { workflowId: string, runId: string, reason?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string, reason?: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string,
                reason: rest[1] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;
        const reason = params.reason;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/cancel'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Returns the execution description (status, timing, history length,
     * parent linkage) via {@see WorkflowExecutionInspector}. The inspector
     * transparently routes between a live Temporal call and the local
     * snapshot taken when the run reached a terminal status; the response
     * carries a `source` field of `"temporal"` or `"snapshot"` so clients
     * know which view they are seeing.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { run_id?: string; status?: string; workflow_id?: string }; source?: string }>}
     */
    integrationsGetRunDetails(params: { workflowId: string, runId: string }): Promise<{ data?: { run_id?: string; status?: string; workflow_id?: string }; source?: string }>;
    /**
     * Returns the execution description (status, timing, history length,
     * parent linkage) via {@see WorkflowExecutionInspector}. The inspector
     * transparently routes between a live Temporal call and the local
     * snapshot taken when the run reached a terminal status; the response
     * carries a `source` field of `"temporal"` or `"snapshot"` so clients
     * know which view they are seeing.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { run_id?: string; status?: string; workflow_id?: string }; source?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetRunDetails(workflowId: string, runId: string): Promise<{ data?: { run_id?: string; status?: string; workflow_id?: string }; source?: string }>;
    integrationsGetRunDetails(
        paramsOrFirst: { workflowId: string, runId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ data?: { run_id?: string; status?: string; workflow_id?: string }; source?: string }> {
        let params: { workflowId: string, runId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/details'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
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
     * Returns one page of history events via {@see WorkflowExecutionInspector}.
     * Like the details endpoint, the response is hybrid-routed and carries
     * a `source` field. The `next_page_token` is opaque (source-tagged with
     * `tmp:` or `snp:`); pass it verbatim to the next call. Note that
     * switching sources mid-pagination resets to page 1 (the response's
     * `source` will change), which the client should treat as a fresh
     * pagination.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @param {string} params.pageToken - Opaque continuation token returned by the previous page. Omit for the first page. Must not be greater than 8192 characters.
     * @param {number} params.pageSize - Maximum number of history events per page (1–1000). Defaults to the server-configured value. Must be at least 1. Must not be greater than 1000.
     * @throws {RevenexxException}
     * @returns {Promise<({ data?: { event_id?: number; event_type?: string }[]; next_page_token?: string | null; source?: string }) | ({ data?: { event_id?: number }[]; next_page_token?: string | null; source?: string })>}
     */
    integrationsGetRunHistory(params: { workflowId: string, runId: string, pageToken?: string, pageSize?: number }): Promise<({ data?: { event_id?: number; event_type?: string }[]; next_page_token?: string | null; source?: string }) | ({ data?: { event_id?: number }[]; next_page_token?: string | null; source?: string })>;
    /**
     * Returns one page of history events via {@see WorkflowExecutionInspector}.
     * Like the details endpoint, the response is hybrid-routed and carries
     * a `source` field. The `next_page_token` is opaque (source-tagged with
     * `tmp:` or `snp:`); pass it verbatim to the next call. Note that
     * switching sources mid-pagination resets to page 1 (the response's
     * `source` will change), which the client should treat as a fresh
     * pagination.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @param {string} pageToken - Opaque continuation token returned by the previous page. Omit for the first page. Must not be greater than 8192 characters.
     * @param {number} pageSize - Maximum number of history events per page (1–1000). Defaults to the server-configured value. Must be at least 1. Must not be greater than 1000.
     * @throws {RevenexxException}
     * @returns {Promise<({ data?: { event_id?: number; event_type?: string }[]; next_page_token?: string | null; source?: string }) | ({ data?: { event_id?: number }[]; next_page_token?: string | null; source?: string })>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetRunHistory(workflowId: string, runId: string, pageToken?: string, pageSize?: number): Promise<({ data?: { event_id?: number; event_type?: string }[]; next_page_token?: string | null; source?: string }) | ({ data?: { event_id?: number }[]; next_page_token?: string | null; source?: string })>;
    integrationsGetRunHistory(
        paramsOrFirst: { workflowId: string, runId: string, pageToken?: string, pageSize?: number } | string,
        ...rest: [(string)?, (string)?, (number)?]    
    ): Promise<({ data?: { event_id?: number; event_type?: string }[]; next_page_token?: string | null; source?: string }) | ({ data?: { event_id?: number }[]; next_page_token?: string | null; source?: string })> {
        let params: { workflowId: string, runId: string, pageToken?: string, pageSize?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string, pageToken?: string, pageSize?: number };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string,
                pageToken: rest[1] as string,
                pageSize: rest[2] as number            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;
        const pageToken = params.pageToken;
        const pageSize = params.pageSize;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/history'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "page_token", pageToken);
        Client.appendQuery(uri, "page_size", pageSize);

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
     * Resets the underlying Temporal execution to the workflow-task boundary
     * before the failed step and re-drives it: already-completed steps keep
     * their results, the failed step and everything downstream re-execute. The
     * resumed run is tracked as a new run linked via `resumed_from_run_id`.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The id of the failed run to resume.
     * @param {string} params.reason - Optional human-readable reason recorded on the Temporal execution and in the audit trail. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; resumed_from_run_id?: number; status?: string; workflow_id?: number }>}
     */
    integrationsResumeRun(params: { workflowId: string, runId: string, reason?: string }): Promise<{ id?: number; resumed_from_run_id?: number; status?: string; workflow_id?: number }>;
    /**
     * Resets the underlying Temporal execution to the workflow-task boundary
     * before the failed step and re-drives it: already-completed steps keep
     * their results, the failed step and everything downstream re-execute. The
     * resumed run is tracked as a new run linked via `resumed_from_run_id`.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The id of the failed run to resume.
     * @param {string} reason - Optional human-readable reason recorded on the Temporal execution and in the audit trail. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; resumed_from_run_id?: number; status?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsResumeRun(workflowId: string, runId: string, reason?: string): Promise<{ id?: number; resumed_from_run_id?: number; status?: string; workflow_id?: number }>;
    integrationsResumeRun(
        paramsOrFirst: { workflowId: string, runId: string, reason?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ id?: number; resumed_from_run_id?: number; status?: string; workflow_id?: number }> {
        let params: { workflowId: string, runId: string, reason?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string, reason?: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string,
                reason: rest[1] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;
        const reason = params.reason;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/resume'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Starts a fresh run from the inputs (trigger payload + trigger handle) of
     * an existing run, linking the new run to its source via
     * `retried_from_run_id`. The source run may be in any state; the re-run
     * always executes against the workflow's currently-built bundle and runs
     * asynchronously.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The id of the run to re-run.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; retried_from_run_id?: number; status?: string; workflow_id?: number }>}
     */
    integrationsRetryRun(params: { workflowId: string, runId: string }): Promise<{ id?: number; retried_from_run_id?: number; status?: string; workflow_id?: number }>;
    /**
     * Starts a fresh run from the inputs (trigger payload + trigger handle) of
     * an existing run, linking the new run to its source via
     * `retried_from_run_id`. The source run may be in any state; the re-run
     * always executes against the workflow's currently-built bundle and runs
     * asynchronously.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The id of the run to re-run.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; retried_from_run_id?: number; status?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsRetryRun(workflowId: string, runId: string): Promise<{ id?: number; retried_from_run_id?: number; status?: string; workflow_id?: number }>;
    integrationsRetryRun(
        paramsOrFirst: { workflowId: string, runId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ id?: number; retried_from_run_id?: number; status?: string; workflow_id?: number }> {
        let params: { workflowId: string, runId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/retry'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Issues the built-in `__stack_trace` query against the workflow worker
     * and returns the formatted stack trace as plain text. Only meaningful
     * while the run is still executing; terminal runs return 409.
     * 
     * This is where the *workflow* is suspended, not where a step failed. For
     * the latter, a failed step's `error.frames` on the steps endpoint names
     * the line the node's author wrote.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @throws {RevenexxException}
     * @returns {Promise<{ stack_trace?: string }>}
     */
    integrationsGetRunStackTrace(params: { workflowId: string, runId: string }): Promise<{ stack_trace?: string }>;
    /**
     * Issues the built-in `__stack_trace` query against the workflow worker
     * and returns the formatted stack trace as plain text. Only meaningful
     * while the run is still executing; terminal runs return 409.
     * 
     * This is where the *workflow* is suspended, not where a step failed. For
     * the latter, a failed step's `error.frames` on the steps endpoint names
     * the line the node's author wrote.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @throws {RevenexxException}
     * @returns {Promise<{ stack_trace?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsGetRunStackTrace(workflowId: string, runId: string): Promise<{ stack_trace?: string }>;
    integrationsGetRunStackTrace(
        paramsOrFirst: { workflowId: string, runId: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ stack_trace?: string }> {
        let params: { workflowId: string, runId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/stack-trace'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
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
     * Projects the run's flat Temporal history into an ordered list of node
     * executions (one per scheduling, so a looped node yields one step per
     * iteration) for the step-through replay inspector: per node the status,
     * timing, duration, decoded input/config/output and any error. Like the
     * history endpoint the response is hybrid-routed and carries a `source`
     * field (`snapshot` for terminal snapshotted runs, `temporal` for live
     * reads). Node ids match the workflow blob's canvas node ids.
     * 
     * A failed step's `error` carries the failure's `code` (as `type`) and a
     * bounded `message`, and never a stack trace. Where the failure came from
     * a node's own code it also carries `frames`: the author's file relative
     * to the package it belongs to, a 1-based line and column, and the
     * function name where one was recorded, innermost first. Only frames
     * inside a node package appear. `frames` is absent where the failure
     * produced none, or where the artifact the run executed has no source map
     * stored — which is the case for every run recorded before this existed.
     * 
     * A step skipped because a branch of a split delivered nothing — a dead
     * end, after which the merger closing that split and every step behind it
     * do not run — comes back as an entry of its own after the steps that ran:
     * `status` `skipped`, `skip_reason` `dead_end`, `dead_end_branch` the
     * 1-based position of the dead branch among the connections leaving the
     * splitter port, `dead_end_splitter` that port as `{node_id, port}` (the
     * node id may be a trigger handle), and every other field null. Such an
     * entry names a node of the workflow as the run executed it, with that
     * node's slug from then (a node deleted or renamed since keeps its entry),
     * never one that also ran in the same run, and appears once the run has
     * completed; runs recorded before this existed have none.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @param {IncludePayloads} params.includePayloads - Whether to decode and include each step's input/config/output payloads. Defaults to true.
     * @throws {RevenexxException}
     * @returns {Promise<({ run?: { completed_at?: string; started_at?: string; status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: { frames?: { column?: number; file?: string; line?: number; name?: string }[]; message?: string; type?: string }; input?: object; node_id?: string; node_slug?: string; output?: string | null; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] })>}
     */
    integrationsListRunSteps(params: { workflowId: string, runId: string, includePayloads?: IncludePayloads }): Promise<({ run?: { completed_at?: string; started_at?: string; status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: { frames?: { column?: number; file?: string; line?: number; name?: string }[]; message?: string; type?: string }; input?: object; node_id?: string; node_slug?: string; output?: string | null; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] })>;
    /**
     * Projects the run's flat Temporal history into an ordered list of node
     * executions (one per scheduling, so a looped node yields one step per
     * iteration) for the step-through replay inspector: per node the status,
     * timing, duration, decoded input/config/output and any error. Like the
     * history endpoint the response is hybrid-routed and carries a `source`
     * field (`snapshot` for terminal snapshotted runs, `temporal` for live
     * reads). Node ids match the workflow blob's canvas node ids.
     * 
     * A failed step's `error` carries the failure's `code` (as `type`) and a
     * bounded `message`, and never a stack trace. Where the failure came from
     * a node's own code it also carries `frames`: the author's file relative
     * to the package it belongs to, a 1-based line and column, and the
     * function name where one was recorded, innermost first. Only frames
     * inside a node package appear. `frames` is absent where the failure
     * produced none, or where the artifact the run executed has no source map
     * stored — which is the case for every run recorded before this existed.
     * 
     * A step skipped because a branch of a split delivered nothing — a dead
     * end, after which the merger closing that split and every step behind it
     * do not run — comes back as an entry of its own after the steps that ran:
     * `status` `skipped`, `skip_reason` `dead_end`, `dead_end_branch` the
     * 1-based position of the dead branch among the connections leaving the
     * splitter port, `dead_end_splitter` that port as `{node_id, port}` (the
     * node id may be a trigger handle), and every other field null. Such an
     * entry names a node of the workflow as the run executed it, with that
     * node's slug from then (a node deleted or renamed since keeps its entry),
     * never one that also ran in the same run, and appears once the run has
     * completed; runs recorded before this existed have none.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @param {IncludePayloads} includePayloads - Whether to decode and include each step's input/config/output payloads. Defaults to true.
     * @throws {RevenexxException}
     * @returns {Promise<({ run?: { completed_at?: string; started_at?: string; status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: { frames?: { column?: number; file?: string; line?: number; name?: string }[]; message?: string; type?: string }; input?: object; node_id?: string; node_slug?: string; output?: string | null; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] })>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListRunSteps(workflowId: string, runId: string, includePayloads?: IncludePayloads): Promise<({ run?: { completed_at?: string; started_at?: string; status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: { frames?: { column?: number; file?: string; line?: number; name?: string }[]; message?: string; type?: string }; input?: object; node_id?: string; node_slug?: string; output?: string | null; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] })>;
    integrationsListRunSteps(
        paramsOrFirst: { workflowId: string, runId: string, includePayloads?: IncludePayloads } | string,
        ...rest: [(string)?, (IncludePayloads)?]    
    ): Promise<({ run?: { completed_at?: string; started_at?: string; status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string | null; duration_ms?: number; error?: { frames?: { column?: number; file?: string; line?: number; name?: string }[]; message?: string; type?: string }; input?: object; node_id?: string; node_slug?: string; output?: string | null; scheduled_event_id?: number; status?: string })[] }) | ({ run?: { status?: string }; source?: string; steps?: ({ activity_type?: string; attempt?: number; branch?: string; duration_ms?: number; error?: string | null; input?: object; node_id?: string; node_slug?: string; output?: object; scheduled_event_id?: number; status?: string })[] })> {
        let params: { workflowId: string, runId: string, includePayloads?: IncludePayloads };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string, includePayloads?: IncludePayloads };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string,
                includePayloads: rest[1] as IncludePayloads            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;
        const includePayloads = params.includePayloads;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/steps'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "include_payloads", includePayloads);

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
     * Forcefully terminates a still-running run with no cleanup and flips it to
     * `terminated` immediately.
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.runId - The run id.
     * @param {string} params.reason - Optional human-readable reason recorded on the Temporal execution and in the audit trail. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string; workflow_id?: number }>}
     */
    integrationsTerminateRun(params: { workflowId: string, runId: string, reason?: string }): Promise<{ id?: number; status?: string; workflow_id?: number }>;
    /**
     * Forcefully terminates a still-running run with no cleanup and flips it to
     * `terminated` immediately.
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} runId - The run id.
     * @param {string} reason - Optional human-readable reason recorded on the Temporal execution and in the audit trail. Must not be greater than 255 characters.
     * @throws {RevenexxException}
     * @returns {Promise<{ id?: number; status?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsTerminateRun(workflowId: string, runId: string, reason?: string): Promise<{ id?: number; status?: string; workflow_id?: number }>;
    integrationsTerminateRun(
        paramsOrFirst: { workflowId: string, runId: string, reason?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<{ id?: number; status?: string; workflow_id?: number }> {
        let params: { workflowId: string, runId: string, reason?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, runId: string, reason?: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                runId: rest[0] as string,
                reason: rest[1] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const runId = params.runId;
        const reason = params.reason;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof runId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "runId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/runs/{runId}/terminate'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{runId}', encodeURIComponent(Client.simpleValue(runId)));
        const apiPayload: Payload = {};
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * List triggers for a workflow
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {number} params.nextFireCount - optional How many upcoming firings each schedule reports (1–10). Defaults to 1.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; name?: string; type?: string; updated_at?: string; workflow_id?: number }[] } | ({ data?: ({ active?: boolean; config?: { cron?: string; timezone?: string }; created_at?: string; handle?: string; id?: number; name?: string | null; schedule?: ({ cron?: string; holds_firings: boolean; last_dispatch_at?: string | null; last_run?: ({ completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }) | null; next_fire_at?: string; next_fire_times: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string | null }) | null; type?: string; updated_at?: string; workflow_id?: number })[] })>}
     */
    integrationsListTriggers(params: { workflowId: string, nextFireCount?: number }): Promise<{ data?: { active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; name?: string; type?: string; updated_at?: string; workflow_id?: number }[] } | ({ data?: ({ active?: boolean; config?: { cron?: string; timezone?: string }; created_at?: string; handle?: string; id?: number; name?: string | null; schedule?: ({ cron?: string; holds_firings: boolean; last_dispatch_at?: string | null; last_run?: ({ completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }) | null; next_fire_at?: string; next_fire_times: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string | null }) | null; type?: string; updated_at?: string; workflow_id?: number })[] })>;
    /**
     * List triggers for a workflow
     *
     * @param {string} workflowId - The workflow id.
     * @param {number} nextFireCount - optional How many upcoming firings each schedule reports (1–10). Defaults to 1.
     * @throws {RevenexxException}
     * @returns {Promise<{ data?: { active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; name?: string; type?: string; updated_at?: string; workflow_id?: number }[] } | ({ data?: ({ active?: boolean; config?: { cron?: string; timezone?: string }; created_at?: string; handle?: string; id?: number; name?: string | null; schedule?: ({ cron?: string; holds_firings: boolean; last_dispatch_at?: string | null; last_run?: ({ completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }) | null; next_fire_at?: string; next_fire_times: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string | null }) | null; type?: string; updated_at?: string; workflow_id?: number })[] })>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsListTriggers(workflowId: string, nextFireCount?: number): Promise<{ data?: { active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; name?: string; type?: string; updated_at?: string; workflow_id?: number }[] } | ({ data?: ({ active?: boolean; config?: { cron?: string; timezone?: string }; created_at?: string; handle?: string; id?: number; name?: string | null; schedule?: ({ cron?: string; holds_firings: boolean; last_dispatch_at?: string | null; last_run?: ({ completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }) | null; next_fire_at?: string; next_fire_times: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string | null }) | null; type?: string; updated_at?: string; workflow_id?: number })[] })>;
    integrationsListTriggers(
        paramsOrFirst: { workflowId: string, nextFireCount?: number } | string,
        ...rest: [(number)?]    
    ): Promise<{ data?: { active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; name?: string; type?: string; updated_at?: string; workflow_id?: number }[] } | ({ data?: ({ active?: boolean; config?: { cron?: string; timezone?: string }; created_at?: string; handle?: string; id?: number; name?: string | null; schedule?: ({ cron?: string; holds_firings: boolean; last_dispatch_at?: string | null; last_run?: ({ completed_at?: string; error?: string | null; id?: number; started_at?: string; status?: string }) | null; next_fire_at?: string; next_fire_times: { at?: string; local?: string }[]; not_firing_reason?: string | null; timezone?: string; timezone_source?: string | null }) | null; type?: string; updated_at?: string; workflow_id?: number })[] })> {
        let params: { workflowId: string, nextFireCount?: number };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, nextFireCount?: number };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                nextFireCount: rest[0] as number            
            };
        }
        
        const workflowId = params.workflowId;
        const nextFireCount = params.nextFireCount;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/triggers'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "next_fire_count", nextFireCount);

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
     * Create a trigger
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.handle - Stable UUID referenced by the workflow blob edges. Must be unique per tenant. Must be a valid UUID.
     * @param {IntegrationsCreateTriggerType} params.type - Trigger entry-point type.
     * @param {boolean} params.active - Whether the trigger is enabled. Defaults to true.
     * @param {object} params.config - Per-type trigger configuration. Fields depend on `type`: webhook → `method` (required HTTP method), optional `public` (expose via the inbound ingress, ADR-0066 — provisioning returns `inbound_secret` once), `authProfile` (ingress verification profile: none|token|basic|hmac-generic|stripe|standard-webhooks; default token) and `authConfig`, whose keys belong to the chosen profile (token: header, prefix; basic: username; hmac-generic: header, prefix, algorithm sha256|sha512, encoding hex|base64; none, stripe, standard-webhooks: none; mode enforce|annotate for all of them) — a key another profile owns is rejected. `secretRef` is deprecated — superseded by authProfile/authConfig; still accepted, and still read when a workflow template declares its required secrets, but it verifies nothing on the inbound path. schedule → `cron` (required) and optional `timezone` (IANA); manual → none.
     * @param {string} params.name - Optional human-readable label.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>}
     */
    integrationsCreateTrigger(params: { workflowId: string, handle: string, type: IntegrationsCreateTriggerType, active?: boolean, config?: object, name?: string }): Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>;
    /**
     * Create a trigger
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} handle - Stable UUID referenced by the workflow blob edges. Must be unique per tenant. Must be a valid UUID.
     * @param {IntegrationsCreateTriggerType} type - Trigger entry-point type.
     * @param {boolean} active - Whether the trigger is enabled. Defaults to true.
     * @param {object} config - Per-type trigger configuration. Fields depend on `type`: webhook → `method` (required HTTP method), optional `public` (expose via the inbound ingress, ADR-0066 — provisioning returns `inbound_secret` once), `authProfile` (ingress verification profile: none|token|basic|hmac-generic|stripe|standard-webhooks; default token) and `authConfig`, whose keys belong to the chosen profile (token: header, prefix; basic: username; hmac-generic: header, prefix, algorithm sha256|sha512, encoding hex|base64; none, stripe, standard-webhooks: none; mode enforce|annotate for all of them) — a key another profile owns is rejected. `secretRef` is deprecated — superseded by authProfile/authConfig; still accepted, and still read when a workflow template declares its required secrets, but it verifies nothing on the inbound path. schedule → `cron` (required) and optional `timezone` (IANA); manual → none.
     * @param {string} name - Optional human-readable label.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsCreateTrigger(workflowId: string, handle: string, type: IntegrationsCreateTriggerType, active?: boolean, config?: object, name?: string): Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>;
    integrationsCreateTrigger(
        paramsOrFirst: { workflowId: string, handle: string, type: IntegrationsCreateTriggerType, active?: boolean, config?: object, name?: string } | string,
        ...rest: [(string)?, (IntegrationsCreateTriggerType)?, (boolean)?, (object)?, (string)?]    
    ): Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }> {
        let params: { workflowId: string, handle: string, type: IntegrationsCreateTriggerType, active?: boolean, config?: object, name?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, handle: string, type: IntegrationsCreateTriggerType, active?: boolean, config?: object, name?: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                handle: rest[0] as string,
                type: rest[1] as IntegrationsCreateTriggerType,
                active: rest[2] as boolean,
                config: rest[3] as object,
                name: rest[4] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const handle = params.handle;
        const type = params.type;
        const active = params.active;
        const config = params.config;
        const name = params.name;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof handle === 'undefined') {
            throw new RevenexxException('Missing required parameter: "handle"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/triggers'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof config !== 'undefined') {
            apiPayload['config'] = config;
        }
        if (typeof handle !== 'undefined') {
            apiPayload['handle'] = handle;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Generates a fresh ingest secret on the trigger's ingress endpoint. The
     * previous secret stops working immediately. Only available for webhook
     * triggers that are exposed via the inbound ingress (`config.public`).
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.triggerHandle - The trigger's UUID handle.
     * @throws {RevenexxException}
     * @returns {Promise<{ inbound_secret?: string }>}
     */
    integrationsRotateTriggerSecret(params: { workflowId: string, triggerHandle: string }): Promise<{ inbound_secret?: string }>;
    /**
     * Generates a fresh ingest secret on the trigger's ingress endpoint. The
     * previous secret stops working immediately. Only available for webhook
     * triggers that are exposed via the inbound ingress (`config.public`).
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} triggerHandle - The trigger's UUID handle.
     * @throws {RevenexxException}
     * @returns {Promise<{ inbound_secret?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsRotateTriggerSecret(workflowId: string, triggerHandle: string): Promise<{ inbound_secret?: string }>;
    integrationsRotateTriggerSecret(
        paramsOrFirst: { workflowId: string, triggerHandle: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ inbound_secret?: string }> {
        let params: { workflowId: string, triggerHandle: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, triggerHandle: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                triggerHandle: rest[0] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const triggerHandle = params.triggerHandle;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof triggerHandle === 'undefined') {
            throw new RevenexxException('Missing required parameter: "triggerHandle"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/triggers/{triggerHandle}/rotate-secret'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{triggerHandle}', encodeURIComponent(Client.simpleValue(triggerHandle)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * Delete a trigger
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.triggerId - The trigger id.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     */
    integrationsDeleteTrigger(params: { workflowId: string, triggerId: string }): Promise<string>;
    /**
     * Delete a trigger
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} triggerId - The trigger id.
     * @throws {RevenexxException}
     * @returns {Promise<string>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsDeleteTrigger(workflowId: string, triggerId: string): Promise<string>;
    integrationsDeleteTrigger(
        paramsOrFirst: { workflowId: string, triggerId: string } | string,
        ...rest: [(string)?]    
    ): Promise<string> {
        let params: { workflowId: string, triggerId: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, triggerId: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                triggerId: rest[0] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const triggerId = params.triggerId;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof triggerId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "triggerId"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/triggers/{triggerId}'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{triggerId}', encodeURIComponent(Client.simpleValue(triggerId)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "text/plain",
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload,
            'text'
        );
    }

    /**
     * Update a trigger
     *
     * @param {string} params.workflowId - The workflow id.
     * @param {string} params.triggerId - The trigger id.
     * @param {boolean} params.active - Whether the trigger is enabled.
     * @param {IntegrationsCreateTriggerType} params.type - Trigger entry-point type.
     * @param {object} params.config - Per-type trigger configuration. Fields depend on `type`: webhook → `method` (required HTTP method), optional `public` (expose via the inbound ingress, ADR-0066 — provisioning returns `inbound_secret` once), `authProfile` (ingress verification profile: none|token|basic|hmac-generic|stripe|standard-webhooks; default token) and `authConfig`, whose keys belong to the chosen profile (token: header, prefix; basic: username; hmac-generic: header, prefix, algorithm sha256|sha512, encoding hex|base64; none, stripe, standard-webhooks: none; mode enforce|annotate for all of them) — a key another profile owns is rejected. `secretRef` is deprecated — superseded by authProfile/authConfig; still accepted, and still read when a workflow template declares its required secrets, but it verifies nothing on the inbound path. schedule → `cron` (required) and optional `timezone` (IANA); manual → none.
     * @param {string} params.name - Optional human-readable label.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>}
     */
    integrationsUpdateTrigger(params: { workflowId: string, triggerId: string, active: boolean, type: IntegrationsCreateTriggerType, config?: object, name?: string }): Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>;
    /**
     * Update a trigger
     *
     * @param {string} workflowId - The workflow id.
     * @param {string} triggerId - The trigger id.
     * @param {boolean} active - Whether the trigger is enabled.
     * @param {IntegrationsCreateTriggerType} type - Trigger entry-point type.
     * @param {object} config - Per-type trigger configuration. Fields depend on `type`: webhook → `method` (required HTTP method), optional `public` (expose via the inbound ingress, ADR-0066 — provisioning returns `inbound_secret` once), `authProfile` (ingress verification profile: none|token|basic|hmac-generic|stripe|standard-webhooks; default token) and `authConfig`, whose keys belong to the chosen profile (token: header, prefix; basic: username; hmac-generic: header, prefix, algorithm sha256|sha512, encoding hex|base64; none, stripe, standard-webhooks: none; mode enforce|annotate for all of them) — a key another profile owns is rejected. `secretRef` is deprecated — superseded by authProfile/authConfig; still accepted, and still read when a workflow template declares its required secrets, but it verifies nothing on the inbound path. schedule → `cron` (required) and optional `timezone` (IANA); manual → none.
     * @param {string} name - Optional human-readable label.
     * @throws {RevenexxException}
     * @returns {Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    integrationsUpdateTrigger(workflowId: string, triggerId: string, active: boolean, type: IntegrationsCreateTriggerType, config?: object, name?: string): Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }>;
    integrationsUpdateTrigger(
        paramsOrFirst: { workflowId: string, triggerId: string, active: boolean, type: IntegrationsCreateTriggerType, config?: object, name?: string } | string,
        ...rest: [(string)?, (boolean)?, (IntegrationsCreateTriggerType)?, (object)?, (string)?]    
    ): Promise<{ active?: boolean; config?: { inbound?: { endpoint_id?: string; url?: string }; method?: string; public?: boolean }; created_at?: string; handle?: string; id?: number; inbound_secret?: string; name?: string; type?: string; updated_at?: string; workflow_id?: number }> {
        let params: { workflowId: string, triggerId: string, active: boolean, type: IntegrationsCreateTriggerType, config?: object, name?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { workflowId: string, triggerId: string, active: boolean, type: IntegrationsCreateTriggerType, config?: object, name?: string };
        } else {
            params = {
                workflowId: paramsOrFirst as string,
                triggerId: rest[0] as string,
                active: rest[1] as boolean,
                type: rest[2] as IntegrationsCreateTriggerType,
                config: rest[3] as object,
                name: rest[4] as string            
            };
        }
        
        const workflowId = params.workflowId;
        const triggerId = params.triggerId;
        const active = params.active;
        const type = params.type;
        const config = params.config;
        const name = params.name;

        if (typeof workflowId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "workflowId"');
        }
        if (typeof triggerId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "triggerId"');
        }
        if (typeof active === 'undefined') {
            throw new RevenexxException('Missing required parameter: "active"');
        }
        if (typeof type === 'undefined') {
            throw new RevenexxException('Missing required parameter: "type"');
        }

        const apiPath = '/v1/integrations/workflows/{workflowId}/triggers/{triggerId}'.replace('{workflowId}', encodeURIComponent(Client.simpleValue(workflowId))).replace('{triggerId}', encodeURIComponent(Client.simpleValue(triggerId)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof config !== 'undefined') {
            apiPayload['config'] = config;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
