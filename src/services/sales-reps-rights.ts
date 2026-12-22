import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { SalesUserMembershipScope } from '../enums/sales-user-membership-scope';
import { SalesRepsRolesListScope } from '../enums/sales-reps-roles-list-scope';
import { SalesRoleCreateRequestScope } from '../enums/sales-role-create-request-scope';
import { SalesRoleUpdateRequestScope } from '../enums/sales-role-update-request-scope';

export class SalesRepsRights {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The active sales users who hold one permission key, through an active role, with a data scope that covers one customer: `all`, or `own` when they carry the customer themselves, or `team` when they or a member of their team carry it (only their own without a team). An app asks it to find whom to tell when something about a customer needs a person with that right; the quotes app asks it for `revenexx.quotes.release`, to tell the people who may release a discount on a quote of that customer. A key in its old name, before it carried its vendor and app, means its new name. Sales users are not let in: the capability does not list `rep`, so the gateway refuses one before this app runs. Unpaged: a tenant has a handful of people per right and customer.
     *
     * @param {string} params.permission - The permission key, e.g. `revenexx.quotes.release`.
     * @param {string} params.organizationId - The customer, as the customers app knows the organization.
     * @throws {RevenexxException}
     * @returns {Promise<Models.PermissionHolders>}
     */
    salesRepsPrincipalHolders(params: { permission: string, organizationId: string }): Promise<Models.PermissionHolders> {
        Client.onlyParams(arguments, ['permission', 'organizationId']);
        const permission = params?.permission;
        const organizationId = params?.organizationId;

        if (typeof permission === 'undefined') {
            throw new RevenexxException('Missing required parameter: "permission"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/sales-reps/principal/holders';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "permission", permission);
        Client.appendQuery(uri, "organization_id", organizationId);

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
     * The capability the API gateway calls for `GET /v1/scope/{dimension}` (`provides_roles.membership`, ADR-0148 §24a), and keeps the answer for 30 seconds. Apps never call it. Sent `{rep_code, dimension, scope}`, it answers `{ids}`: for `customers` the organization ids the person carries (`own`) or every member of their team carries (`team`; only their own without a team), for `owners` the principal references `rep:<code>` of the person or of their team's members.
     *
     * @param {string} params.dimension - What to list: `customers` or `owners`. Any other dimension is answered 422.
     * @param {string} params.repCode - The sales user the gateway resolved.
     * @param {SalesUserMembershipScope} params.scope - The scope to resolve. `all` needs no membership.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesUserMembership>}
     */
    salesRepsPrincipalMembership(params: { dimension: string, repCode: string, scope: SalesUserMembershipScope, idempotencyKey?: string }): Promise<Models.SalesUserMembership> {
        Client.onlyParams(arguments, ['dimension', 'repCode', 'scope', 'idempotencyKey']);
        const dimension = params?.dimension;
        const repCode = params?.repCode;
        const scope = params?.scope;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof dimension === 'undefined') {
            throw new RevenexxException('Missing required parameter: "dimension"');
        }
        if (typeof repCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "repCode"');
        }
        if (typeof scope === 'undefined') {
            throw new RevenexxException('Missing required parameter: "scope"');
        }

        const apiPath = '/v1/sales-reps/principal/membership';
        const apiPayload: Payload = {};
        if (typeof dimension !== 'undefined') {
            apiPayload['dimension'] = dimension;
        }
        if (typeof repCode !== 'undefined') {
            apiPayload['rep_code'] = repCode;
        }
        if (typeof scope !== 'undefined') {
            apiPayload['scope'] = scope;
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
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. The rows, filterable and paged. A tenant that was never seeded reads an empty list here; the seed runs on install and upgrade, on POST /sales-reps/roles/defaults, and whenever a sales user's rights are read.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one — it reads one back and puts it in the path of every later call.
     * @param {string} params.key - Filter to rows whose `key` is exactly this value. The role as STORED, and what a sales user's `roles` list carries. Lowercase letters, digits, '-' and '_', starting with a letter. FIXED once created: every sales user holding the role stores it, so an edit sending another key is refused with 400 `key_immutable` — copy the role under a new key instead. The four built-in roles are `read_only`, `field_sales`, `inside_sales` and `sales_management`.
     * @param {string} params.title - Filter to rows whose `title` is exactly this value. What this role is called, as an administrator reads it when giving it. At least one character; the per-language forms are in `labels`.
     * @param {string} params.description - Filter to rows whose `description` is exactly this value. What this role may do, in one sentence, as an administrator reads it under the choice.
     * @param {SalesRepsRolesListScope} params.scope - Filter to rows whose `scope` is exactly this value. How far this role's keys reach: `own` — the customers the person carries; `team` — the customers every member of the person's team carries (only their own when they have no team); `all` — every customer. It is an attribute of the role, never a key, and it is evaluated per key: a person holding two roles reaches, for each key, as far as the widest role granting it.
     * @param {boolean} params.active - Filter to rows whose `active` is exactly this value. False when the tenant switched this role off: it then grants nothing to anybody holding it, and it is not given anew (409 `role_inactive`). Whoever holds it keeps the code in their list, so switching it back on restores their rights. True by default.
     * @param {boolean} params.isSystem - Filter to rows whose `is_system` is exactly this value. True for one of the four roles this app ships. Such a role is changed like any other but not deleted — it is switched off instead, because the next upgrade would seed it again. Never written.
     * @param {number} params.position - Filter to rows whose `position` is exactly this value. Where this role sits in the order a list offers the roles, ascending. Presentation only.
     * @param {string} params.createdAt - Exact equality — this API has no range filter. To bound a period, sort with `order` and page. When the row was created. Server-set: it is in no request body, and a value sent for it is ignored.
     * @param {string} params.updatedAt - Exact equality — this API has no range filter. To bound a period, sort with `order` and page. When the row was last written. Server-set — every route that changes this row stamps it.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc' — a bare column sorts ascending. The column has to be one this entity has; anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: Models.SalesRoleFilter; items?: Models.SalesRole[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    salesRepsRolesList(params?: { id?: string, key?: string, title?: string, description?: string, scope?: SalesRepsRolesListScope, active?: boolean, isSystem?: boolean, position?: number, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: Models.SalesRoleFilter; items?: Models.SalesRole[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'key', 'title', 'description', 'scope', 'active', 'isSystem', 'position', 'createdAt', 'updatedAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const key = params?.key;
        const title = params?.title;
        const description = params?.description;
        const scope = params?.scope;
        const active = params?.active;
        const isSystem = params?.isSystem;
        const position = params?.position;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/sales-reps/roles';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "key", key);
        Client.appendQuery(uri, "title", title);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "scope", scope);
        Client.appendQuery(uri, "active", active);
        Client.appendQuery(uri, "is_system", isSystem);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. `title` is owed; the key is made from it when left out. A new role grants nothing until it is given keys, and nobody holds it until a sales user's `roles` names it.
     *
     * @param {string} params.title - What this role is called, as an administrator reads it when giving it. At least one character; the per-language forms are in `labels`.
     * @param {boolean} params.active - False when the tenant switched this role off: it then grants nothing to anybody holding it, and it is not given anew (409 `role_inactive`). Whoever holds it keeps the code in their list, so switching it back on restores their rights. True by default. Defaults to true.
     * @param {string} params.description - What this role may do, in one sentence, as an administrator reads it under the choice.
     * @param {object} params.descriptions - The description per language tag, on the same rule as `labels`.
     * @param {string} params.key - The role as STORED, and what a sales user's `roles` list carries. Lowercase letters, digits, '-' and '_', starting with a letter. FIXED once created: every sales user holding the role stores it, so an edit sending another key is refused with 400 `key_immutable` — copy the role under a new key instead. The four built-in roles are `read_only`, `field_sales`, `inside_sales` and `sales_management`. Left out on a create, it is made from the title.
     * @param {object} params.labels - The title per language tag. Answered, and NOT a query parameter — see the note on `metadata`.
     * @param {Record<string, number | null>} params.limits - The named numbers this role states, limit name to number. At the start the only limit is `discount_percent`, the highest discount in percent a holder may give without a release. A role that states none leaves the limit to the person's other roles; when none of them states one, the app enforcing it (quotes) applies its central limit alone. The central limit always caps a role's. Answered, and NOT a query parameter. A null value, or null for the whole object, states no limit.
     * @param {string[]} params.permissions - The permission keys this role grants, as the platform's ledger names them (`revenexx.orders.read`, `revenexx.sales_reps.act_for_buyer`), kept as rows of `role_permissions` — the shape the Cockpit role editor reads. Each key is defined once by the app that enforces it; this app checks only the shape of a key, because the ledger is the platform's. A key written in its old name, without vendor and app (`orders.read`), is stored in its new name. A key that does not apply to sales users is dropped by the gateway before any app sees it. Sent, it replaces the whole set; defaults to none.
     * @param {number} params.position - Where this role sits in the order a list offers the roles, ascending. Presentation only. Defaults to 0.
     * @param {SalesRoleCreateRequestScope} params.scope - How far this role's keys reach: `own` — the customers the person carries; `team` — the customers every member of the person's team carries (only their own when they have no team); `all` — every customer. It is an attribute of the role, never a key, and it is evaluated per key: a person holding two roles reaches, for each key, as far as the widest role granting it. Defaults to own.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesRole>}
     */
    salesRepsRolesCreate(params: { title: string, active?: boolean, description?: string, descriptions?: object, key?: string, labels?: object, limits?: Record<string, number | null>, permissions?: string[], position?: number, scope?: SalesRoleCreateRequestScope, idempotencyKey?: string }): Promise<Models.SalesRole> {
        Client.onlyParams(arguments, ['title', 'active', 'description', 'descriptions', 'key', 'labels', 'limits', 'permissions', 'position', 'scope', 'idempotencyKey']);
        const title = params?.title;
        const active = params?.active;
        const description = params?.description;
        const descriptions = params?.descriptions;
        const key = params?.key;
        const labels = params?.labels;
        const limits = params?.limits;
        const permissions = params?.permissions;
        const position = params?.position;
        const scope = params?.scope;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/sales-reps/roles';
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof limits !== 'undefined') {
            apiPayload['limits'] = limits;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof scope !== 'undefined') {
            apiPayload['scope'] = scope;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * Puts Read-only, Field sales, Inside sales and Sales management into a tenant that does not have them, and leaves the scope, limits and title of every one it does alone — idempotent by key. First it moves roles that still hold permission keys in their old names (without vendor and app) to the new names, and gives every built-in role the catalogue keys it lacks, on every call: a built-in role always holds at least its catalogue keys, so a catalogue key a tenant took from one comes back, and a tenant withholds a key with a role of its own. It never takes a key away and never touches a tenant's own role. The install and upgrade announcements run the same.
     *
     * @param {object} params.data - Request body
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesRoleDefaultsResponse>}
     */
    salesRepsRolesDefaults(params: { data: object, idempotencyKey?: string }): Promise<Models.SalesRoleDefaultsResponse> {
        Client.onlyParams(arguments, ['data', 'idempotencyKey']);
        const data = params?.data;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof data === 'undefined') {
            throw new RevenexxException('Missing required parameter: "data"');
        }

        const apiPath = '/v1/sales-reps/roles/defaults';
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            Object.assign(apiPayload, data);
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
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. Refused for a built-in role, which is switched off instead (the next upgrade would seed it again), and for a role a sales user still holds, whose list would then name nothing.
     *
     * @param {string} params.id - The row id of the role to remove.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    salesRepsRolesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/roles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. One role by its row id. A caller holding a key filters the list with `?key=`.
     *
     * @param {string} params.id - The row id of the role.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesRole>}
     */
    salesRepsRolesGet(params: { id: string }): Promise<Models.SalesRole> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/roles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. A partial update. A change of keys, scope or limits reaches every sales user holding the role within 30 seconds, without a new sign-in, because the gateway asks on every call. A built-in role is changed like any other. `active: false` switches the role off: it then grants nothing, and is not given anew. The key is fixed. `permissions`, when sent, replaces the whole key set.
     *
     * @param {string} params.id - The row id of the role to change.
     * @param {boolean} params.active - False when the tenant switched this role off: it then grants nothing to anybody holding it, and it is not given anew (409 `role_inactive`). Whoever holds it keeps the code in their list, so switching it back on restores their rights. True by default. Defaults to true.
     * @param {string} params.description - What this role may do, in one sentence, as an administrator reads it under the choice.
     * @param {object} params.descriptions - The description per language tag, on the same rule as `labels`.
     * @param {string} params.key - The role as STORED, and what a sales user's `roles` list carries. Lowercase letters, digits, '-' and '_', starting with a letter. FIXED once created: every sales user holding the role stores it, so an edit sending another key is refused with 400 `key_immutable` — copy the role under a new key instead. The four built-in roles are `read_only`, `field_sales`, `inside_sales` and `sales_management`. Left out on a create, it is made from the title.
     * @param {object} params.labels - The title per language tag. Answered, and NOT a query parameter — see the note on `metadata`.
     * @param {Record<string, number | null>} params.limits - The named numbers this role states, limit name to number. At the start the only limit is `discount_percent`, the highest discount in percent a holder may give without a release. A role that states none leaves the limit to the person's other roles; when none of them states one, the app enforcing it (quotes) applies its central limit alone. The central limit always caps a role's. Answered, and NOT a query parameter. A null value, or null for the whole object, states no limit.
     * @param {string[]} params.permissions - The permission keys this role grants, as the platform's ledger names them (`revenexx.orders.read`, `revenexx.sales_reps.act_for_buyer`), kept as rows of `role_permissions` — the shape the Cockpit role editor reads. Each key is defined once by the app that enforces it; this app checks only the shape of a key, because the ledger is the platform's. A key written in its old name, without vendor and app (`orders.read`), is stored in its new name. A key that does not apply to sales users is dropped by the gateway before any app sees it. Sent, it replaces the whole set; defaults to none.
     * @param {number} params.position - Where this role sits in the order a list offers the roles, ascending. Presentation only. Defaults to 0.
     * @param {SalesRoleUpdateRequestScope} params.scope - How far this role's keys reach: `own` — the customers the person carries; `team` — the customers every member of the person's team carries (only their own when they have no team); `all` — every customer. It is an attribute of the role, never a key, and it is evaluated per key: a person holding two roles reaches, for each key, as far as the widest role granting it. Defaults to own.
     * @param {string} params.title - What this role is called, as an administrator reads it when giving it. At least one character; the per-language forms are in `labels`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesRole>}
     */
    salesRepsRolesUpdate(params: { id: string, active?: boolean, description?: string, descriptions?: object, key?: string, labels?: object, limits?: Record<string, number | null>, permissions?: string[], position?: number, scope?: SalesRoleUpdateRequestScope, title?: string, idempotencyKey?: string }): Promise<Models.SalesRole> {
        Client.onlyParams(arguments, ['id', 'active', 'description', 'descriptions', 'key', 'labels', 'limits', 'permissions', 'position', 'scope', 'title', 'idempotencyKey']);
        const id = params?.id;
        const active = params?.active;
        const description = params?.description;
        const descriptions = params?.descriptions;
        const key = params?.key;
        const labels = params?.labels;
        const limits = params?.limits;
        const permissions = params?.permissions;
        const position = params?.position;
        const scope = params?.scope;
        const title = params?.title;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/roles/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof active !== 'undefined') {
            apiPayload['active'] = active;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof descriptions !== 'undefined') {
            apiPayload['descriptions'] = descriptions;
        }
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof labels !== 'undefined') {
            apiPayload['labels'] = labels;
        }
        if (typeof limits !== 'undefined') {
            apiPayload['limits'] = limits;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
        }
        if (typeof scope !== 'undefined') {
            apiPayload['scope'] = scope;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. The new role starts with the keys, scope and limits of this one, active and not built in, under the title sent and a key made from it (or the one sent).
     *
     * @param {string} params.id - The row id of the role to copy.
     * @param {string} params.title - What this role is called, as an administrator reads it when giving it. At least one character; the per-language forms are in `labels`.
     * @param {string} params.key - The role as STORED, and what a sales user's `roles` list carries. Lowercase letters, digits, '-' and '_', starting with a letter. FIXED once created: every sales user holding the role stores it, so an edit sending another key is refused with 400 `key_immutable` — copy the role under a new key instead. The four built-in roles are `read_only`, `field_sales`, `inside_sales` and `sales_management`. Left out, it is made from the title.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesRole>}
     */
    salesRepsRolesCopy(params: { id: string, title: string, key?: string, idempotencyKey?: string }): Promise<Models.SalesRole> {
        Client.onlyParams(arguments, ['id', 'title', 'key', 'idempotencyKey']);
        const id = params?.id;
        const title = params?.title;
        const key = params?.key;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof title === 'undefined') {
            throw new RevenexxException('Missing required parameter: "title"');
        }

        const apiPath = '/v1/sales-reps/roles/{id}/copy'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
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
     * A role is a set of rights a tenant gives its sales users: the permission keys it grants, how far they reach (`own`, `team` or `all`) and the limits it states. A sales user holds several roles, and the union is what they may do. Four are built in — `read_only`, `field_sales`, `inside_sales`, `sales_management` — and a sales user's record stores the keys. The save of the Cockpit role editor, in the shape the customers app set for its roles: `{ permissions }` is the whole set, so a key left out is taken away. It reaches every holder within 30 seconds, without a new sign-in. The keys are kept as rows of `role_permissions`, which the editor reads.
     *
     * @param {string} params.id - The row id of the role.
     * @param {string[]} params.permissions - The permission keys this role grants, as the platform's ledger names them (`revenexx.orders.read`, `revenexx.sales_reps.act_for_buyer`), kept as rows of `role_permissions` — the shape the Cockpit role editor reads. Each key is defined once by the app that enforces it; this app checks only the shape of a key, because the ledger is the platform's. A key written in its old name, without vendor and app (`orders.read`), is stored in its new name. A key that does not apply to sales users is dropped by the gateway before any app sees it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesRole>}
     */
    salesRepsRolesPermissions(params: { id: string, permissions: string[], idempotencyKey?: string }): Promise<Models.SalesRole> {
        Client.onlyParams(arguments, ['id', 'permissions', 'idempotencyKey']);
        const id = params?.id;
        const permissions = params?.permissions;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof permissions === 'undefined') {
            throw new RevenexxException('Missing required parameter: "permissions"');
        }

        const apiPath = '/v1/sales-reps/roles/{id}/permissions'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A team groups sales users: a sales user belongs to at most one (`team_code` on their record), and the scope `team` reaches the customers every member carries. The members are the sales users whose `team_code` names the team: GET /sales-reps/reps?team_code=….
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. The row's own id, generated by the database. A caller never sends one — it reads one back and puts it in the path of every later call.
     * @param {string} params.code - Filter to rows whose `code` is exactly this value. The team as STORED, and what a member's `team_code` carries. Letters, digits, '.', '-' and '_', starting with a letter or a digit. Fixed once created, because every member's record stores it.
     * @param {string} params.name - Filter to rows whose `name` is exactly this value. What the team is called, as a list shows it. At least one character.
     * @param {string} params.description - Filter to rows whose `description` is exactly this value. What the team is, in a sentence. Optional.
     * @param {string} params.createdAt - Exact equality — this API has no range filter. To bound a period, sort with `order` and page. When the row was created. Server-set: it is in no request body, and a value sent for it is ignored.
     * @param {string} params.updatedAt - Exact equality — this API has no range filter. To bound a period, sort with `order` and page. When the row was last written. Server-set — every route that changes this row stamps it.
     * @param {number} params.limit - Page size (default 50, max 200). A larger value is clamped rather than refused.
     * @param {number} params.offset - Row offset for pagination (default 0). Page with `page.total` and `page.hasMore`.
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc' — a bare column sorts ascending. The column has to be one this entity has; anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: Models.SalesTeamFilter; items?: Models.SalesTeam[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    salesRepsTeamsList(params?: { id?: string, code?: string, name?: string, description?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: Models.SalesTeamFilter; items?: Models.SalesTeam[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        Client.onlyParams(arguments, ['id', 'code', 'name', 'description', 'createdAt', 'updatedAt', 'limit', 'offset', 'order']);
        const id = params?.id;
        const code = params?.code;
        const name = params?.name;
        const description = params?.description;
        const createdAt = params?.createdAt;
        const updatedAt = params?.updatedAt;
        const limit = params?.limit;
        const offset = params?.offset;
        const order = params?.order;


        const apiPath = '/v1/sales-reps/teams';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "code", code);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "description", description);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "limit", limit);
        Client.appendQuery(uri, "offset", offset);
        Client.appendQuery(uri, "order", order);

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
     * A team groups sales users: a sales user belongs to at most one (`team_code` on their record), and the scope `team` reaches the customers every member carries. `code` and `name` are owed; the code is fixed once created.
     *
     * @param {string} params.code - The team as STORED, and what a member's `team_code` carries. Letters, digits, '.', '-' and '_', starting with a letter or a digit. Fixed once created, because every member's record stores it.
     * @param {string} params.name - What the team is called, as a list shows it. At least one character.
     * @param {string} params.description - What the team is, in a sentence. Optional.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesTeam>}
     */
    salesRepsTeamsCreate(params: { code: string, name: string, description?: string, idempotencyKey?: string }): Promise<Models.SalesTeam> {
        Client.onlyParams(arguments, ['code', 'name', 'description', 'idempotencyKey']);
        const code = params?.code;
        const name = params?.name;
        const description = params?.description;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof code === 'undefined') {
            throw new RevenexxException('Missing required parameter: "code"');
        }
        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/sales-reps/teams';
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
     * A team groups sales users: a sales user belongs to at most one (`team_code` on their record), and the scope `team` reaches the customers every member carries. Refused while a sales user still belongs to it: move them to another team, or to none, first.
     *
     * @param {string} params.id - The row id of the team.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    salesRepsTeamsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }> {
        Client.onlyParams(arguments, ['id', 'idempotencyKey']);
        const id = params?.id;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/teams/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "accept": "application/json",
        }
        if (typeof idempotencyKey !== 'undefined') {
            apiHeaders["Idempotency-Key"] = Client.simpleValue(idempotencyKey, false, false);
        }

        return this.client.call(
            'delete',
            uri,
            apiHeaders,
            apiPayload
        );
    }

    /**
     * A team groups sales users: a sales user belongs to at most one (`team_code` on their record), and the scope `team` reaches the customers every member carries.
     *
     * @param {string} params.id - The row id of the team.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesTeam>}
     */
    salesRepsTeamsGet(params: { id: string }): Promise<Models.SalesTeam> {
        Client.onlyParams(arguments, ['id']);
        const id = params?.id;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/teams/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A team groups sales users: a sales user belongs to at most one (`team_code` on their record), and the scope `team` reaches the customers every member carries. A partial update of `name` and `description`. The code is fixed.
     *
     * @param {string} params.id - The row id of the team.
     * @param {string} params.code - The team as STORED, and what a member's `team_code` carries. Letters, digits, '.', '-' and '_', starting with a letter or a digit. Fixed once created, because every member's record stores it. May be sent only unchanged.
     * @param {string} params.description - What the team is, in a sentence. Optional.
     * @param {string} params.name - What the team is called, as a list shows it. At least one character.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.SalesTeam>}
     */
    salesRepsTeamsUpdate(params: { id: string, code?: string, description?: string, name?: string, idempotencyKey?: string }): Promise<Models.SalesTeam> {
        Client.onlyParams(arguments, ['id', 'code', 'description', 'name', 'idempotencyKey']);
        const id = params?.id;
        const code = params?.code;
        const description = params?.description;
        const name = params?.name;
        const idempotencyKey = params?.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/sales-reps/teams/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof code !== 'undefined') {
            apiPayload['code'] = code;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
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
            'put',
            uri,
            apiHeaders,
            apiPayload
        );
    }
}
