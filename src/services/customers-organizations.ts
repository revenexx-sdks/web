import { Service } from '../service';
import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';

import { Country } from '../enums/country';
import { DeliveryPointType } from '../enums/delivery-point-type';
import { ValidationStatus } from '../enums/validation-status';
import { CustomersOrganizationsListStatus } from '../enums/customers-organizations-list-status';
import { CreditLimitMode } from '../enums/credit-limit-mode';
import { ShippingAdvice } from '../enums/shipping-advice';
import { Trashed } from '../enums/trashed';
import { OrganizationStatus } from '../enums/organization-status';
import { CustomersOrganizationsBlockReason } from '../enums/customers-organizations-block-reason';
import { CustomersOrganizationsBlockKind } from '../enums/customers-organizations-block-kind';
import { CustomersOrganizationsChangeCreditReason } from '../enums/customers-organizations-change-credit-reason';

export class CustomersOrganizations {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * The address type every revenexx app stores a postal address as, and the countries that carry rules for it. `schema` is the JSON Schema (2020-12) itself, with a versioned `$id` (https://schemas.revenexx.com/apps/customers/address/1.1.0.json) an app pins its copy by; only `country_code` is required by the type, and what else an address needs depends on its country. `countries` lists every ISO 3166-1 code with rules, by code and name — read one with GET /customers/address-format/{country}. The same for every tenant: this is a contract, not data.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressFormatIndex>}
     */
    customersAddressFormatList(): Promise<Models.AddressFormatIndex> {

        const apiPath = '/v1/customers/address-format';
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
     * What an address in one country looks like and needs: the fields in the order they are printed, the ones it requires, the postal-code pattern with an example, the word a form shows for each field that varies by country (de/en), the regions as ISO 3166-2 codes, and the contact fields (phone, email) every country takes but never prints. Derived from Google's libaddressinput data. A region the data names only in words carries `code: null`; an address there gives the region by name in `administrative_area_name`.
     *
     * @param {Country} params.country - ISO 3166-1 alpha-2 code, upper case.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressCountryRules>}
     */
    customersAddressFormatGet(params: { country: Country }): Promise<Models.AddressCountryRules>;
    /**
     * What an address in one country looks like and needs: the fields in the order they are printed, the ones it requires, the postal-code pattern with an example, the word a form shows for each field that varies by country (de/en), the regions as ISO 3166-2 codes, and the contact fields (phone, email) every country takes but never prints. Derived from Google's libaddressinput data. A region the data names only in words carries `code: null`; an address there gives the region by name in `administrative_area_name`.
     *
     * @param {Country} country - ISO 3166-1 alpha-2 code, upper case.
     * @throws {RevenexxException}
     * @returns {Promise<Models.AddressCountryRules>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressFormatGet(country: Country): Promise<Models.AddressCountryRules>;
    customersAddressFormatGet(
        paramsOrFirst: { country: Country } | Country    
    ): Promise<Models.AddressCountryRules> {
        let params: { country: Country };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst) && ('country' in paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { country: Country };
        } else {
            params = {
                country: paramsOrFirst as Country            
            };
        }
        
        const country = params.country;

        if (typeof country === 'undefined') {
            throw new RevenexxException('Missing required parameter: "country"');
        }

        const apiPath = '/v1/customers/address-format/{country}'.replace('{country}', encodeURIComponent(Client.simpleValue(country)));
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
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). Every address this tenant holds, filterable by owner (`organization_id`, `contact_id`), by `type` and by any other column. It is how the addresses tab of a company or a person is filled; the page is `limit`/`offset`/`order`. A SALES USER is answered only the addresses of the organizations in their data scope for `revenexx.customers.organizations.read` (`organization_id`): an address held by a contact alone, or by an organization out of scope, is absent from a list and a 404 at its address.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the address.
     * @param {string} params.organizationId - Filter to one owning company.
     * @param {string} params.contactId - Filter to one owning contact — a personal address book.
     * @param {string} params.type - Filter by address type (GET /customers/address-types) — 'billing' or 'shipping' unless the merchant added their own.
     * @param {string} params.company - Filter to rows whose `company` is exactly this value. Company line on the label. Often the owning organization's name, but not always — a delivery to a construction site carries the site.
     * @param {string} params.name - Filter to rows whose `name` is exactly this value. Recipient line on the label — the person or department the parcel is addressed to.
     * @param {string} params.name2 - Filter to rows whose `name2` is exactly this value. The second recipient line: a department beneath a person, an attention line, a c/o. What `street2` is for the street, this is for the recipient — and it is a line of its own rather than more text in `name`, because a label prints two lines and an ERP delivers two fields. Null when there is none.
     * @param {string} params.street - Filter to rows whose `street` is exactly this value. Street and house number, on one line, as the local post expects it. OPTIONAL, because a deliverable address does not always have one: a German PO box is addressed by its number, its postcode and its town, and an ERP that holds thousands of them would otherwise have every one of them refused. The postcode and the town stay required — a PO box has both.
     * @param {string} params.street2 - Filter to rows whose `street2` is exactly this value. The second address line: building, floor, gate, c/o. Null when there is none.
     * @param {string} params.zip - Filter to rows whose `zip` is exactly this value. Postal code, as text — leading zeros are real in most countries. Stored as the country prints it (trimmed, one inner space, upper case). Null where the country has none (Hong Kong, the UAE); whether one is needed is the country's rule (GET /customers/address-format/{country}). The address type calls it `postal_code`.
     * @param {string} params.city - Filter to rows whose `city` is exactly this value. City or town. Null only where the country's rules do not ask for one. The address type calls it `locality`.
     * @param {string} params.region - Filter to rows whose `region` is exactly this value. State, province or Bundesland, as written. Required by some destinations (US, CA, BR, IT, ES, JP, CN, IN), unused by most European ones. The address type calls it `administrative_area_name`; its ISO 3166-2 code is `administrative_area_code`.
     * @param {string} params.country - Filter by ISO 3166-1 alpha-2 country code.
     * @param {string} params.phone - Filter to rows whose `phone` is exactly this value. Phone number for the carrier to reach at this address — often a different one from the contact's own.
     * @param {string} params.email - Filter to rows whose `email` is exactly this value. A mail address for the delivery to this address — tracking, a carrier's notice. Optional, checked as an email, stored trimmed with its domain in lower case; never printed on the label. Where a DOCUMENT is sent is a contact point, not this.
     * @param {string} params.addressLine3 - Filter to rows whose `address_line3` is exactly this value. The third address line, where a country prints one. Null when there is none.
     * @param {string} params.dependentLocality - Filter to rows whose `dependent_locality` is exactly this value. The district within the town that a country prints: a bairro in Brazil, a colonia in Mexico, a dong in Korea.
     * @param {string} params.administrativeAreaCode - Filter to rows whose `administrative_area_code` is exactly this value. The region as an ISO 3166-2 code (`US-CA`, `BR-SP`) — what shipping and tax read. Checked against the country's list where it has one. An address stored before the code existed answers the code its `region` names, when the country lists it.
     * @param {string} params.sortingCode - Filter to rows whose `sorting_code` is exactly this value. A sorting code the post adds after the town — France's CEDEX.
     * @param {string} params.streetName - Filter to rows whose `street_name` is exactly this value. The street on its own, beside `street`, for a system that keeps the house number apart. Not printed: the label prints `street`.
     * @param {string} params.houseNumber - Filter to rows whose `house_number` is exactly this value. The house number on its own, beside `street_name`.
     * @param {string} params.houseNumberAddition - Filter to rows whose `house_number_addition` is exactly this value. What follows the house number: a letter, a stairway, an apartment.
     * @param {DeliveryPointType} params.deliveryPointType - Filter to rows whose `delivery_point_type` is exactly this value. What kind of place receives the delivery: a street address, a Packstation, a post office, a PO box, a military post. Null when nobody said.
     * @param {string} params.deliveryPointId - Filter to rows whose `delivery_point_id` is exactly this value. The number of that delivery point: the Packstation, the PO box.
     * @param {string} params.languageCode - Filter to rows whose `language_code` is exactly this value. The language the address is written in (BCP 47), where a country prints more than one.
     * @param {string} params.script - Filter to rows whose `script` is exactly this value. The script the address is written in (ISO 15924), where it is not Latin.
     * @param {ValidationStatus} params.validationStatus - Filter to rows whose `validation_status` is exactly this value. Whether a verifier has checked the address against the post's own data: 'unchecked' until one has, then 'valid', 'corrected' or 'suspect'. An edit of the address that carries no new verification sets it back to 'unchecked'. A buyer cannot set it.
     * @param {string} params.validatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the address was last verified. Null until it is. An edit of the address that carries no new one clears it.
     * @param {string} params.validationSource - Filter to rows whose `validation_source` is exactly this value. Who verified it — the provider a verifier used.
     * @param {boolean} params.isDefault - Filter to the default addresses. With `type` and an owner, this is the one address a checkout should preselect.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. Id of this address in the system it came from — an ERP address number. Nullable and unique per tenant where it is set. It is also the id a line-based order export has to hand back, because the receiving system names a delivery or invoice address by it rather than by its street.
     * @param {string} params.sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the address was created.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address_line3?: string; administrative_area_code?: string; city?: string; company?: string; contact_id?: string; country?: string; created_at?: string; delivery_point_id?: string; delivery_point_type?: string; dependent_locality?: string; email?: string; external_id?: string; house_number?: string; house_number_addition?: string; id?: string; is_default?: string; language_code?: string; name?: string; name2?: string; organization_id?: string; phone?: string; region?: string; script?: string; sorting_code?: string; source_synced_at?: string; street?: string; street2?: string; street_name?: string; type?: string; updated_at?: string; validated_at?: string; validation_source?: string; validation_status?: string; zip?: string }; items?: Models.Address[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersAddressesList(params?: { id?: string, organizationId?: string, contactId?: string, type?: string, company?: string, name?: string, name2?: string, street?: string, street2?: string, zip?: string, city?: string, region?: string, country?: string, phone?: string, email?: string, addressLine3?: string, dependentLocality?: string, administrativeAreaCode?: string, sortingCode?: string, streetName?: string, houseNumber?: string, houseNumberAddition?: string, deliveryPointType?: DeliveryPointType, deliveryPointId?: string, languageCode?: string, script?: string, validationStatus?: ValidationStatus, validatedAt?: string, validationSource?: string, isDefault?: boolean, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { address_line3?: string; administrative_area_code?: string; city?: string; company?: string; contact_id?: string; country?: string; created_at?: string; delivery_point_id?: string; delivery_point_type?: string; dependent_locality?: string; email?: string; external_id?: string; house_number?: string; house_number_addition?: string; id?: string; is_default?: string; language_code?: string; name?: string; name2?: string; organization_id?: string; phone?: string; region?: string; script?: string; sorting_code?: string; source_synced_at?: string; street?: string; street2?: string; street_name?: string; type?: string; updated_at?: string; validated_at?: string; validation_source?: string; validation_status?: string; zip?: string }; items?: Models.Address[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). Every address this tenant holds, filterable by owner (`organization_id`, `contact_id`), by `type` and by any other column. It is how the addresses tab of a company or a person is filled; the page is `limit`/`offset`/`order`. A SALES USER is answered only the addresses of the organizations in their data scope for `revenexx.customers.organizations.read` (`organization_id`): an address held by a contact alone, or by an organization out of scope, is absent from a list and a 404 at its address.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. Primary key of the address.
     * @param {string} organizationId - Filter to one owning company.
     * @param {string} contactId - Filter to one owning contact — a personal address book.
     * @param {string} type - Filter by address type (GET /customers/address-types) — 'billing' or 'shipping' unless the merchant added their own.
     * @param {string} company - Filter to rows whose `company` is exactly this value. Company line on the label. Often the owning organization's name, but not always — a delivery to a construction site carries the site.
     * @param {string} name - Filter to rows whose `name` is exactly this value. Recipient line on the label — the person or department the parcel is addressed to.
     * @param {string} name2 - Filter to rows whose `name2` is exactly this value. The second recipient line: a department beneath a person, an attention line, a c/o. What `street2` is for the street, this is for the recipient — and it is a line of its own rather than more text in `name`, because a label prints two lines and an ERP delivers two fields. Null when there is none.
     * @param {string} street - Filter to rows whose `street` is exactly this value. Street and house number, on one line, as the local post expects it. OPTIONAL, because a deliverable address does not always have one: a German PO box is addressed by its number, its postcode and its town, and an ERP that holds thousands of them would otherwise have every one of them refused. The postcode and the town stay required — a PO box has both.
     * @param {string} street2 - Filter to rows whose `street2` is exactly this value. The second address line: building, floor, gate, c/o. Null when there is none.
     * @param {string} zip - Filter to rows whose `zip` is exactly this value. Postal code, as text — leading zeros are real in most countries. Stored as the country prints it (trimmed, one inner space, upper case). Null where the country has none (Hong Kong, the UAE); whether one is needed is the country's rule (GET /customers/address-format/{country}). The address type calls it `postal_code`.
     * @param {string} city - Filter to rows whose `city` is exactly this value. City or town. Null only where the country's rules do not ask for one. The address type calls it `locality`.
     * @param {string} region - Filter to rows whose `region` is exactly this value. State, province or Bundesland, as written. Required by some destinations (US, CA, BR, IT, ES, JP, CN, IN), unused by most European ones. The address type calls it `administrative_area_name`; its ISO 3166-2 code is `administrative_area_code`.
     * @param {string} country - Filter by ISO 3166-1 alpha-2 country code.
     * @param {string} phone - Filter to rows whose `phone` is exactly this value. Phone number for the carrier to reach at this address — often a different one from the contact's own.
     * @param {string} email - Filter to rows whose `email` is exactly this value. A mail address for the delivery to this address — tracking, a carrier's notice. Optional, checked as an email, stored trimmed with its domain in lower case; never printed on the label. Where a DOCUMENT is sent is a contact point, not this.
     * @param {string} addressLine3 - Filter to rows whose `address_line3` is exactly this value. The third address line, where a country prints one. Null when there is none.
     * @param {string} dependentLocality - Filter to rows whose `dependent_locality` is exactly this value. The district within the town that a country prints: a bairro in Brazil, a colonia in Mexico, a dong in Korea.
     * @param {string} administrativeAreaCode - Filter to rows whose `administrative_area_code` is exactly this value. The region as an ISO 3166-2 code (`US-CA`, `BR-SP`) — what shipping and tax read. Checked against the country's list where it has one. An address stored before the code existed answers the code its `region` names, when the country lists it.
     * @param {string} sortingCode - Filter to rows whose `sorting_code` is exactly this value. A sorting code the post adds after the town — France's CEDEX.
     * @param {string} streetName - Filter to rows whose `street_name` is exactly this value. The street on its own, beside `street`, for a system that keeps the house number apart. Not printed: the label prints `street`.
     * @param {string} houseNumber - Filter to rows whose `house_number` is exactly this value. The house number on its own, beside `street_name`.
     * @param {string} houseNumberAddition - Filter to rows whose `house_number_addition` is exactly this value. What follows the house number: a letter, a stairway, an apartment.
     * @param {DeliveryPointType} deliveryPointType - Filter to rows whose `delivery_point_type` is exactly this value. What kind of place receives the delivery: a street address, a Packstation, a post office, a PO box, a military post. Null when nobody said.
     * @param {string} deliveryPointId - Filter to rows whose `delivery_point_id` is exactly this value. The number of that delivery point: the Packstation, the PO box.
     * @param {string} languageCode - Filter to rows whose `language_code` is exactly this value. The language the address is written in (BCP 47), where a country prints more than one.
     * @param {string} script - Filter to rows whose `script` is exactly this value. The script the address is written in (ISO 15924), where it is not Latin.
     * @param {ValidationStatus} validationStatus - Filter to rows whose `validation_status` is exactly this value. Whether a verifier has checked the address against the post's own data: 'unchecked' until one has, then 'valid', 'corrected' or 'suspect'. An edit of the address that carries no new verification sets it back to 'unchecked'. A buyer cannot set it.
     * @param {string} validatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the address was last verified. Null until it is. An edit of the address that carries no new one clears it.
     * @param {string} validationSource - Filter to rows whose `validation_source` is exactly this value. Who verified it — the provider a verifier used.
     * @param {boolean} isDefault - Filter to the default addresses. With `type` and an owner, this is the one address a checkout should preselect.
     * @param {string} externalId - Filter to rows whose `external_id` is exactly this value. Id of this address in the system it came from — an ERP address number. Nullable and unique per tenant where it is set. It is also the id a line-based order export has to hand back, because the receiving system names a delivery or invoice address by it rather than by its street.
     * @param {string} sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the address was created.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address_line3?: string; administrative_area_code?: string; city?: string; company?: string; contact_id?: string; country?: string; created_at?: string; delivery_point_id?: string; delivery_point_type?: string; dependent_locality?: string; email?: string; external_id?: string; house_number?: string; house_number_addition?: string; id?: string; is_default?: string; language_code?: string; name?: string; name2?: string; organization_id?: string; phone?: string; region?: string; script?: string; sorting_code?: string; source_synced_at?: string; street?: string; street2?: string; street_name?: string; type?: string; updated_at?: string; validated_at?: string; validation_source?: string; validation_status?: string; zip?: string }; items?: Models.Address[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressesList(id?: string, organizationId?: string, contactId?: string, type?: string, company?: string, name?: string, name2?: string, street?: string, street2?: string, zip?: string, city?: string, region?: string, country?: string, phone?: string, email?: string, addressLine3?: string, dependentLocality?: string, administrativeAreaCode?: string, sortingCode?: string, streetName?: string, houseNumber?: string, houseNumberAddition?: string, deliveryPointType?: DeliveryPointType, deliveryPointId?: string, languageCode?: string, script?: string, validationStatus?: ValidationStatus, validatedAt?: string, validationSource?: string, isDefault?: boolean, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { address_line3?: string; administrative_area_code?: string; city?: string; company?: string; contact_id?: string; country?: string; created_at?: string; delivery_point_id?: string; delivery_point_type?: string; dependent_locality?: string; email?: string; external_id?: string; house_number?: string; house_number_addition?: string; id?: string; is_default?: string; language_code?: string; name?: string; name2?: string; organization_id?: string; phone?: string; region?: string; script?: string; sorting_code?: string; source_synced_at?: string; street?: string; street2?: string; street_name?: string; type?: string; updated_at?: string; validated_at?: string; validation_source?: string; validation_status?: string; zip?: string }; items?: Models.Address[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersAddressesList(
        paramsOrFirst?: { id?: string, organizationId?: string, contactId?: string, type?: string, company?: string, name?: string, name2?: string, street?: string, street2?: string, zip?: string, city?: string, region?: string, country?: string, phone?: string, email?: string, addressLine3?: string, dependentLocality?: string, administrativeAreaCode?: string, sortingCode?: string, streetName?: string, houseNumber?: string, houseNumberAddition?: string, deliveryPointType?: DeliveryPointType, deliveryPointId?: string, languageCode?: string, script?: string, validationStatus?: ValidationStatus, validatedAt?: string, validationSource?: string, isDefault?: boolean, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (DeliveryPointType)?, (string)?, (string)?, (string)?, (ValidationStatus)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { address_line3?: string; administrative_area_code?: string; city?: string; company?: string; contact_id?: string; country?: string; created_at?: string; delivery_point_id?: string; delivery_point_type?: string; dependent_locality?: string; email?: string; external_id?: string; house_number?: string; house_number_addition?: string; id?: string; is_default?: string; language_code?: string; name?: string; name2?: string; organization_id?: string; phone?: string; region?: string; script?: string; sorting_code?: string; source_synced_at?: string; street?: string; street2?: string; street_name?: string; type?: string; updated_at?: string; validated_at?: string; validation_source?: string; validation_status?: string; zip?: string }; items?: Models.Address[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { id?: string, organizationId?: string, contactId?: string, type?: string, company?: string, name?: string, name2?: string, street?: string, street2?: string, zip?: string, city?: string, region?: string, country?: string, phone?: string, email?: string, addressLine3?: string, dependentLocality?: string, administrativeAreaCode?: string, sortingCode?: string, streetName?: string, houseNumber?: string, houseNumberAddition?: string, deliveryPointType?: DeliveryPointType, deliveryPointId?: string, languageCode?: string, script?: string, validationStatus?: ValidationStatus, validatedAt?: string, validationSource?: string, isDefault?: boolean, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, organizationId?: string, contactId?: string, type?: string, company?: string, name?: string, name2?: string, street?: string, street2?: string, zip?: string, city?: string, region?: string, country?: string, phone?: string, email?: string, addressLine3?: string, dependentLocality?: string, administrativeAreaCode?: string, sortingCode?: string, streetName?: string, houseNumber?: string, houseNumberAddition?: string, deliveryPointType?: DeliveryPointType, deliveryPointId?: string, languageCode?: string, script?: string, validationStatus?: ValidationStatus, validatedAt?: string, validationSource?: string, isDefault?: boolean, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                organizationId: rest[0] as string,
                contactId: rest[1] as string,
                type: rest[2] as string,
                company: rest[3] as string,
                name: rest[4] as string,
                name2: rest[5] as string,
                street: rest[6] as string,
                street2: rest[7] as string,
                zip: rest[8] as string,
                city: rest[9] as string,
                region: rest[10] as string,
                country: rest[11] as string,
                phone: rest[12] as string,
                email: rest[13] as string,
                addressLine3: rest[14] as string,
                dependentLocality: rest[15] as string,
                administrativeAreaCode: rest[16] as string,
                sortingCode: rest[17] as string,
                streetName: rest[18] as string,
                houseNumber: rest[19] as string,
                houseNumberAddition: rest[20] as string,
                deliveryPointType: rest[21] as DeliveryPointType,
                deliveryPointId: rest[22] as string,
                languageCode: rest[23] as string,
                script: rest[24] as string,
                validationStatus: rest[25] as ValidationStatus,
                validatedAt: rest[26] as string,
                validationSource: rest[27] as string,
                isDefault: rest[28] as boolean,
                externalId: rest[29] as string,
                sourceSyncedAt: rest[30] as string,
                createdAt: rest[31] as string,
                updatedAt: rest[32] as string,
                limit: rest[33] as number,
                offset: rest[34] as number,
                order: rest[35] as string            
            };
        }
        
        const id = params.id;
        const organizationId = params.organizationId;
        const contactId = params.contactId;
        const type = params.type;
        const company = params.company;
        const name = params.name;
        const name2 = params.name2;
        const street = params.street;
        const street2 = params.street2;
        const zip = params.zip;
        const city = params.city;
        const region = params.region;
        const country = params.country;
        const phone = params.phone;
        const email = params.email;
        const addressLine3 = params.addressLine3;
        const dependentLocality = params.dependentLocality;
        const administrativeAreaCode = params.administrativeAreaCode;
        const sortingCode = params.sortingCode;
        const streetName = params.streetName;
        const houseNumber = params.houseNumber;
        const houseNumberAddition = params.houseNumberAddition;
        const deliveryPointType = params.deliveryPointType;
        const deliveryPointId = params.deliveryPointId;
        const languageCode = params.languageCode;
        const script = params.script;
        const validationStatus = params.validationStatus;
        const validatedAt = params.validatedAt;
        const validationSource = params.validationSource;
        const isDefault = params.isDefault;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/customers/addresses';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "contact_id", contactId);
        Client.appendQuery(uri, "type", type);
        Client.appendQuery(uri, "company", company);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "name2", name2);
        Client.appendQuery(uri, "street", street);
        Client.appendQuery(uri, "street2", street2);
        Client.appendQuery(uri, "zip", zip);
        Client.appendQuery(uri, "city", city);
        Client.appendQuery(uri, "region", region);
        Client.appendQuery(uri, "country", country);
        Client.appendQuery(uri, "phone", phone);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "address_line3", addressLine3);
        Client.appendQuery(uri, "dependent_locality", dependentLocality);
        Client.appendQuery(uri, "administrative_area_code", administrativeAreaCode);
        Client.appendQuery(uri, "sorting_code", sortingCode);
        Client.appendQuery(uri, "street_name", streetName);
        Client.appendQuery(uri, "house_number", houseNumber);
        Client.appendQuery(uri, "house_number_addition", houseNumberAddition);
        Client.appendQuery(uri, "delivery_point_type", deliveryPointType);
        Client.appendQuery(uri, "delivery_point_id", deliveryPointId);
        Client.appendQuery(uri, "language_code", languageCode);
        Client.appendQuery(uri, "script", script);
        Client.appendQuery(uri, "validation_status", validationStatus);
        Client.appendQuery(uri, "validated_at", validatedAt);
        Client.appendQuery(uri, "validation_source", validationSource);
        Client.appendQuery(uri, "is_default", isDefault);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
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
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). `type` names one of this tenant's own address types — billing and shipping are seeded, and a merchant may add a works entrance or a central accounts office without a release of this app. `is_default` picks the one a checkout should preselect for that owner and that type. `country` is the only field a create cannot omit; everything else is optional or defaulted by the database. Two rows of this tenant may not share `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} params.addressLine1 - The address type's name for `street`. A body that carries any of the type's names is read in them alone: `street` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.addressLine2 - The address type's name for `street2`. A body that carries any of the type's names is read in them alone: `street2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.addressLine3 - The third address line, where a country prints one. Null when there is none.
     * @param {string} params.administrativeAreaCode - The region as an ISO 3166-2 code (`US-CA`, `BR-SP`) — what shipping and tax read. Checked against the country's list where it has one. An address stored before the code existed answers the code its `region` names, when the country lists it.
     * @param {string} params.administrativeAreaName - The address type's name for `region`. A body that carries any of the type's names is read in them alone: `region` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.careOf - The address type's name for `name2`. A body that carries any of the type's names is read in them alone: `name2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.city - City or town. Null only where the country's rules do not ask for one. The address type calls it `locality`.
     * @param {string} params.company - Company line on the label. Often the owning organization's name, but not always — a delivery to a construction site carries the site.
     * @param {string} params.contactId - Owning person — a personal address only that contact uses. At least one of organization_id / contact_id is set; both only when the contact belongs to that organization.
     * @param {string} params.country - ISO 3166-1 alpha-2 country code, exactly two letters. Uppercase by convention; it is what shipping and tax both key off. The address type calls it `country_code`.
     * @param {string} params.countryCode - The address type's name for `country`. A body that carries any of the type's names is read in them alone: `country` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.createdAt - When the address was created. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {string} params.deliveryPointId - The number of that delivery point: the Packstation, the PO box.
     * @param {DeliveryPointType} params.deliveryPointType - What kind of place receives the delivery: a street address, a Packstation, a post office, a PO box, a military post. Null when nobody said.
     * @param {string} params.dependentLocality - The district within the town that a country prints: a bairro in Brazil, a colonia in Mexico, a dong in Korea.
     * @param {string} params.email - A mail address for the delivery to this address — tracking, a carrier's notice. Optional, checked as an email, stored trimmed with its domain in lower case; never printed on the label. Where a DOCUMENT is sent is a contact point, not this.
     * @param {string} params.externalId - Id of this address in the system it came from — an ERP address number. Nullable and unique per tenant where it is set. It is also the id a line-based order export has to hand back, because the receiving system names a delivery or invoice address by it rather than by its street. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {string} params.houseNumber - The house number on its own, beside `street_name`.
     * @param {string} params.houseNumberAddition - What follows the house number: a letter, a stairway, an apartment.
     * @param {boolean} params.isDefault - The default address of its owner AND type: one default billing and one default shipping address per owner. Setting it moves the flag off the previous holder. Default false.
     * @param {string} params.languageCode - The language the address is written in (BCP 47), where a country prints more than one.
     * @param {object} params.latin - The same address in Latin script, for an address written in another one: the same keys as the address type, none of them required. Null for an address in Latin script.
     * @param {string} params.locality - The address type's name for `city`. A body that carries any of the type's names is read in them alone: `city` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.name - Recipient line on the label — the person or department the parcel is addressed to.
     * @param {string} params.name2 - The second recipient line: a department beneath a person, an attention line, a c/o. What `street2` is for the street, this is for the recipient — and it is a line of its own rather than more text in `name`, because a label prints two lines and an ERP delivers two fields. Null when there is none.
     * @param {string} params.organizationId - Owning company — a company address, shared by everyone in it. At least one of organization_id / contact_id is set; both only when the contact belongs to this organization.
     * @param {string} params.organizationName - The address type's name for `company`. A body that carries any of the type's names is read in them alone: `company` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.phone - Phone number for the carrier to reach at this address — often a different one from the contact's own.
     * @param {string} params.postalCode - The address type's name for `zip`. A body that carries any of the type's names is read in them alone: `zip` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.recipientName - The address type's name for `name`. A body that carries any of the type's names is read in them alone: `name` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.region - State, province or Bundesland, as written. Required by some destinations (US, CA, BR, IT, ES, JP, CN, IN), unused by most European ones. The address type calls it `administrative_area_name`; its ISO 3166-2 code is `administrative_area_code`.
     * @param {string} params.script - The script the address is written in (ISO 15924), where it is not Latin.
     * @param {string} params.sortingCode - A sorting code the post adds after the town — France's CEDEX.
     * @param {string} params.street - Street and house number, on one line, as the local post expects it. OPTIONAL, because a deliverable address does not always have one: a German PO box is addressed by its number, its postcode and its town, and an ERP that holds thousands of them would otherwise have every one of them refused. The postcode and the town stay required — a PO box has both.
     * @param {string} params.street2 - The second address line: building, floor, gate, c/o. Null when there is none.
     * @param {string} params.streetName - The street on its own, beside `street`, for a system that keeps the house number apart. Not printed: the label prints `street`.
     * @param {string} params.type - What the address is FOR — one of the tenant's own address types (GET /customers/address-types), seeded with billing and shipping. A merchant may add their own (a works entrance, a central accounts office) without a release of this app. A create without it gets the type flagged as default; a type the tenant does not keep is a 400.
     * @param {string} params.validatedAt - When the address was last verified. Null until it is. An edit of the address that carries no new one clears it.
     * @param {string} params.validationSource - Who verified it — the provider a verifier used.
     * @param {ValidationStatus} params.validationStatus - Whether a verifier has checked the address against the post's own data: 'unchecked' until one has, then 'valid', 'corrected' or 'suspect'. An edit of the address that carries no new verification sets it back to 'unchecked'. A buyer cannot set it.
     * @param {string} params.zip - Postal code, as text — leading zeros are real in most countries. Stored as the country prints it (trimmed, one inner space, upper case). Null where the country has none (Hong Kong, the UAE); whether one is needed is the country's rule (GET /customers/address-format/{country}). The address type calls it `postal_code`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Address>}
     */
    customersAddressesCreate(params?: { addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, createdAt?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string }): Promise<Models.Address>;
    /**
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). `type` names one of this tenant's own address types — billing and shipping are seeded, and a merchant may add a works entrance or a central accounts office without a release of this app. `is_default` picks the one a checkout should preselect for that owner and that type. `country` is the only field a create cannot omit; everything else is optional or defaulted by the database. Two rows of this tenant may not share `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} addressLine1 - The address type's name for `street`. A body that carries any of the type's names is read in them alone: `street` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} addressLine2 - The address type's name for `street2`. A body that carries any of the type's names is read in them alone: `street2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} addressLine3 - The third address line, where a country prints one. Null when there is none.
     * @param {string} administrativeAreaCode - The region as an ISO 3166-2 code (`US-CA`, `BR-SP`) — what shipping and tax read. Checked against the country's list where it has one. An address stored before the code existed answers the code its `region` names, when the country lists it.
     * @param {string} administrativeAreaName - The address type's name for `region`. A body that carries any of the type's names is read in them alone: `region` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} careOf - The address type's name for `name2`. A body that carries any of the type's names is read in them alone: `name2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} city - City or town. Null only where the country's rules do not ask for one. The address type calls it `locality`.
     * @param {string} company - Company line on the label. Often the owning organization's name, but not always — a delivery to a construction site carries the site.
     * @param {string} contactId - Owning person — a personal address only that contact uses. At least one of organization_id / contact_id is set; both only when the contact belongs to that organization.
     * @param {string} country - ISO 3166-1 alpha-2 country code, exactly two letters. Uppercase by convention; it is what shipping and tax both key off. The address type calls it `country_code`.
     * @param {string} countryCode - The address type's name for `country`. A body that carries any of the type's names is read in them alone: `country` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} createdAt - When the address was created. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {string} deliveryPointId - The number of that delivery point: the Packstation, the PO box.
     * @param {DeliveryPointType} deliveryPointType - What kind of place receives the delivery: a street address, a Packstation, a post office, a PO box, a military post. Null when nobody said.
     * @param {string} dependentLocality - The district within the town that a country prints: a bairro in Brazil, a colonia in Mexico, a dong in Korea.
     * @param {string} email - A mail address for the delivery to this address — tracking, a carrier's notice. Optional, checked as an email, stored trimmed with its domain in lower case; never printed on the label. Where a DOCUMENT is sent is a contact point, not this.
     * @param {string} externalId - Id of this address in the system it came from — an ERP address number. Nullable and unique per tenant where it is set. It is also the id a line-based order export has to hand back, because the receiving system names a delivery or invoice address by it rather than by its street. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {string} houseNumber - The house number on its own, beside `street_name`.
     * @param {string} houseNumberAddition - What follows the house number: a letter, a stairway, an apartment.
     * @param {boolean} isDefault - The default address of its owner AND type: one default billing and one default shipping address per owner. Setting it moves the flag off the previous holder. Default false.
     * @param {string} languageCode - The language the address is written in (BCP 47), where a country prints more than one.
     * @param {object} latin - The same address in Latin script, for an address written in another one: the same keys as the address type, none of them required. Null for an address in Latin script.
     * @param {string} locality - The address type's name for `city`. A body that carries any of the type's names is read in them alone: `city` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} name - Recipient line on the label — the person or department the parcel is addressed to.
     * @param {string} name2 - The second recipient line: a department beneath a person, an attention line, a c/o. What `street2` is for the street, this is for the recipient — and it is a line of its own rather than more text in `name`, because a label prints two lines and an ERP delivers two fields. Null when there is none.
     * @param {string} organizationId - Owning company — a company address, shared by everyone in it. At least one of organization_id / contact_id is set; both only when the contact belongs to this organization.
     * @param {string} organizationName - The address type's name for `company`. A body that carries any of the type's names is read in them alone: `company` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} phone - Phone number for the carrier to reach at this address — often a different one from the contact's own.
     * @param {string} postalCode - The address type's name for `zip`. A body that carries any of the type's names is read in them alone: `zip` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} recipientName - The address type's name for `name`. A body that carries any of the type's names is read in them alone: `name` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} region - State, province or Bundesland, as written. Required by some destinations (US, CA, BR, IT, ES, JP, CN, IN), unused by most European ones. The address type calls it `administrative_area_name`; its ISO 3166-2 code is `administrative_area_code`.
     * @param {string} script - The script the address is written in (ISO 15924), where it is not Latin.
     * @param {string} sortingCode - A sorting code the post adds after the town — France's CEDEX.
     * @param {string} street - Street and house number, on one line, as the local post expects it. OPTIONAL, because a deliverable address does not always have one: a German PO box is addressed by its number, its postcode and its town, and an ERP that holds thousands of them would otherwise have every one of them refused. The postcode and the town stay required — a PO box has both.
     * @param {string} street2 - The second address line: building, floor, gate, c/o. Null when there is none.
     * @param {string} streetName - The street on its own, beside `street`, for a system that keeps the house number apart. Not printed: the label prints `street`.
     * @param {string} type - What the address is FOR — one of the tenant's own address types (GET /customers/address-types), seeded with billing and shipping. A merchant may add their own (a works entrance, a central accounts office) without a release of this app. A create without it gets the type flagged as default; a type the tenant does not keep is a 400.
     * @param {string} validatedAt - When the address was last verified. Null until it is. An edit of the address that carries no new one clears it.
     * @param {string} validationSource - Who verified it — the provider a verifier used.
     * @param {ValidationStatus} validationStatus - Whether a verifier has checked the address against the post's own data: 'unchecked' until one has, then 'valid', 'corrected' or 'suspect'. An edit of the address that carries no new verification sets it back to 'unchecked'. A buyer cannot set it.
     * @param {string} zip - Postal code, as text — leading zeros are real in most countries. Stored as the country prints it (trimmed, one inner space, upper case). Null where the country has none (Hong Kong, the UAE); whether one is needed is the country's rule (GET /customers/address-format/{country}). The address type calls it `postal_code`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Address>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressesCreate(addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, createdAt?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string): Promise<Models.Address>;
    customersAddressesCreate(
        paramsOrFirst?: { addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, createdAt?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (DeliveryPointType)?, (string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (ValidationStatus)?, (string)?, (string)?]    
    ): Promise<Models.Address> {
        let params: { addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, createdAt?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, createdAt?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string };
        } else {
            params = {
                addressLine1: paramsOrFirst as string,
                addressLine2: rest[0] as string,
                addressLine3: rest[1] as string,
                administrativeAreaCode: rest[2] as string,
                administrativeAreaName: rest[3] as string,
                careOf: rest[4] as string,
                city: rest[5] as string,
                company: rest[6] as string,
                contactId: rest[7] as string,
                country: rest[8] as string,
                countryCode: rest[9] as string,
                createdAt: rest[10] as string,
                deliveryPointId: rest[11] as string,
                deliveryPointType: rest[12] as DeliveryPointType,
                dependentLocality: rest[13] as string,
                email: rest[14] as string,
                externalId: rest[15] as string,
                houseNumber: rest[16] as string,
                houseNumberAddition: rest[17] as string,
                isDefault: rest[18] as boolean,
                languageCode: rest[19] as string,
                latin: rest[20] as object,
                locality: rest[21] as string,
                name: rest[22] as string,
                name2: rest[23] as string,
                organizationId: rest[24] as string,
                organizationName: rest[25] as string,
                phone: rest[26] as string,
                postalCode: rest[27] as string,
                recipientName: rest[28] as string,
                region: rest[29] as string,
                script: rest[30] as string,
                sortingCode: rest[31] as string,
                street: rest[32] as string,
                street2: rest[33] as string,
                streetName: rest[34] as string,
                type: rest[35] as string,
                validatedAt: rest[36] as string,
                validationSource: rest[37] as string,
                validationStatus: rest[38] as ValidationStatus,
                zip: rest[39] as string,
                idempotencyKey: rest[40] as string            
            };
        }
        
        const addressLine1 = params.addressLine1;
        const addressLine2 = params.addressLine2;
        const addressLine3 = params.addressLine3;
        const administrativeAreaCode = params.administrativeAreaCode;
        const administrativeAreaName = params.administrativeAreaName;
        const careOf = params.careOf;
        const city = params.city;
        const company = params.company;
        const contactId = params.contactId;
        const country = params.country;
        const countryCode = params.countryCode;
        const createdAt = params.createdAt;
        const deliveryPointId = params.deliveryPointId;
        const deliveryPointType = params.deliveryPointType;
        const dependentLocality = params.dependentLocality;
        const email = params.email;
        const externalId = params.externalId;
        const houseNumber = params.houseNumber;
        const houseNumberAddition = params.houseNumberAddition;
        const isDefault = params.isDefault;
        const languageCode = params.languageCode;
        const latin = params.latin;
        const locality = params.locality;
        const name = params.name;
        const name2 = params.name2;
        const organizationId = params.organizationId;
        const organizationName = params.organizationName;
        const phone = params.phone;
        const postalCode = params.postalCode;
        const recipientName = params.recipientName;
        const region = params.region;
        const script = params.script;
        const sortingCode = params.sortingCode;
        const street = params.street;
        const street2 = params.street2;
        const streetName = params.streetName;
        const type = params.type;
        const validatedAt = params.validatedAt;
        const validationSource = params.validationSource;
        const validationStatus = params.validationStatus;
        const zip = params.zip;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/customers/addresses';
        const apiPayload: Payload = {};
        if (typeof addressLine1 !== 'undefined') {
            apiPayload['address_line1'] = addressLine1;
        }
        if (typeof addressLine2 !== 'undefined') {
            apiPayload['address_line2'] = addressLine2;
        }
        if (typeof addressLine3 !== 'undefined') {
            apiPayload['address_line3'] = addressLine3;
        }
        if (typeof administrativeAreaCode !== 'undefined') {
            apiPayload['administrative_area_code'] = administrativeAreaCode;
        }
        if (typeof administrativeAreaName !== 'undefined') {
            apiPayload['administrative_area_name'] = administrativeAreaName;
        }
        if (typeof careOf !== 'undefined') {
            apiPayload['care_of'] = careOf;
        }
        if (typeof city !== 'undefined') {
            apiPayload['city'] = city;
        }
        if (typeof company !== 'undefined') {
            apiPayload['company'] = company;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof country !== 'undefined') {
            apiPayload['country'] = country;
        }
        if (typeof countryCode !== 'undefined') {
            apiPayload['country_code'] = countryCode;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof deliveryPointId !== 'undefined') {
            apiPayload['delivery_point_id'] = deliveryPointId;
        }
        if (typeof deliveryPointType !== 'undefined') {
            apiPayload['delivery_point_type'] = deliveryPointType;
        }
        if (typeof dependentLocality !== 'undefined') {
            apiPayload['dependent_locality'] = dependentLocality;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof houseNumber !== 'undefined') {
            apiPayload['house_number'] = houseNumber;
        }
        if (typeof houseNumberAddition !== 'undefined') {
            apiPayload['house_number_addition'] = houseNumberAddition;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof languageCode !== 'undefined') {
            apiPayload['language_code'] = languageCode;
        }
        if (typeof latin !== 'undefined') {
            apiPayload['latin'] = latin;
        }
        if (typeof locality !== 'undefined') {
            apiPayload['locality'] = locality;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof name2 !== 'undefined') {
            apiPayload['name2'] = name2;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof organizationName !== 'undefined') {
            apiPayload['organization_name'] = organizationName;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof postalCode !== 'undefined') {
            apiPayload['postal_code'] = postalCode;
        }
        if (typeof recipientName !== 'undefined') {
            apiPayload['recipient_name'] = recipientName;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        if (typeof script !== 'undefined') {
            apiPayload['script'] = script;
        }
        if (typeof sortingCode !== 'undefined') {
            apiPayload['sorting_code'] = sortingCode;
        }
        if (typeof street !== 'undefined') {
            apiPayload['street'] = street;
        }
        if (typeof street2 !== 'undefined') {
            apiPayload['street2'] = street2;
        }
        if (typeof streetName !== 'undefined') {
            apiPayload['street_name'] = streetName;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof validatedAt !== 'undefined') {
            apiPayload['validated_at'] = validatedAt;
        }
        if (typeof validationSource !== 'undefined') {
            apiPayload['validation_source'] = validationSource;
        }
        if (typeof validationStatus !== 'undefined') {
            apiPayload['validation_status'] = validationStatus;
        }
        if (typeof zip !== 'undefined') {
            apiPayload['zip'] = zip;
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
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). Removes the address. Orders already placed keep the address they were placed with; nothing in this app reaches back. Deleting one takes every `contact_points` row that points at it with it — the foreign keys decide, not this route.
     *
     * @param {string} params.id - The address to delete.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    customersAddressesDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). Removes the address. Orders already placed keep the address they were placed with; nothing in this app reaches back. Deleting one takes every `contact_points` row that points at it with it — the foreign keys decide, not this route.
     *
     * @param {string} id - The address to delete.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressesDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    customersAddressesDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/addresses/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). One address by id, whichever of the two owners it hangs off. A SALES USER is answered only the addresses of the organizations in their data scope for `revenexx.customers.organizations.read` (`organization_id`): an address held by a contact alone, or by an organization out of scope, is absent from a list and a 404 at its address.
     *
     * @param {string} params.id - The address to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Address>}
     */
    customersAddressesGet(params: { id: string }): Promise<Models.Address>;
    /**
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). One address by id, whichever of the two owners it hangs off. A SALES USER is answered only the addresses of the organizations in their data scope for `revenexx.customers.organizations.read` (`organization_id`): an address held by a contact alone, or by an organization out of scope, is absent from a list and a 404 at its address.
     *
     * @param {string} id - The address to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Address>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressesGet(id: string): Promise<Models.Address>;
    customersAddressesGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Address> {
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

        const apiPath = '/v1/customers/addresses/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). A partial update — send only what changes. An empty body is refused rather than answered as a no-op, so a client that built the wrong patch finds out; a body that only repeats the record — a read sent back unchanged — is answered 200 with the record and writes nothing. Two rows of this tenant may not share `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} params.id - The address to update.
     * @param {string} params.addressLine1 - The address type's name for `street`. A body that carries any of the type's names is read in them alone: `street` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.addressLine2 - The address type's name for `street2`. A body that carries any of the type's names is read in them alone: `street2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.addressLine3 - The third address line, where a country prints one. Null when there is none.
     * @param {string} params.administrativeAreaCode - The region as an ISO 3166-2 code (`US-CA`, `BR-SP`) — what shipping and tax read. Checked against the country's list where it has one. An address stored before the code existed answers the code its `region` names, when the country lists it.
     * @param {string} params.administrativeAreaName - The address type's name for `region`. A body that carries any of the type's names is read in them alone: `region` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.careOf - The address type's name for `name2`. A body that carries any of the type's names is read in them alone: `name2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.city - City or town. Null only where the country's rules do not ask for one. The address type calls it `locality`.
     * @param {string} params.company - Company line on the label. Often the owning organization's name, but not always — a delivery to a construction site carries the site.
     * @param {string} params.contactId - Owning person — a personal address only that contact uses. At least one of organization_id / contact_id is set; both only when the contact belongs to that organization.
     * @param {string} params.country - ISO 3166-1 alpha-2 country code, exactly two letters. Uppercase by convention; it is what shipping and tax both key off. The address type calls it `country_code`.
     * @param {string} params.countryCode - The address type's name for `country`. A body that carries any of the type's names is read in them alone: `country` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.deliveryPointId - The number of that delivery point: the Packstation, the PO box.
     * @param {DeliveryPointType} params.deliveryPointType - What kind of place receives the delivery: a street address, a Packstation, a post office, a PO box, a military post. Null when nobody said.
     * @param {string} params.dependentLocality - The district within the town that a country prints: a bairro in Brazil, a colonia in Mexico, a dong in Korea.
     * @param {string} params.email - A mail address for the delivery to this address — tracking, a carrier's notice. Optional, checked as an email, stored trimmed with its domain in lower case; never printed on the label. Where a DOCUMENT is sent is a contact point, not this.
     * @param {string} params.externalId - Id of this address in the system it came from — an ERP address number. Nullable and unique per tenant where it is set. It is also the id a line-based order export has to hand back, because the receiving system names a delivery or invoice address by it rather than by its street. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {string} params.houseNumber - The house number on its own, beside `street_name`.
     * @param {string} params.houseNumberAddition - What follows the house number: a letter, a stairway, an apartment.
     * @param {boolean} params.isDefault - The default address of its owner AND type: one default billing and one default shipping address per owner. Setting it moves the flag off the previous holder. Default false.
     * @param {string} params.languageCode - The language the address is written in (BCP 47), where a country prints more than one.
     * @param {object} params.latin - The same address in Latin script, for an address written in another one: the same keys as the address type, none of them required. Null for an address in Latin script.
     * @param {string} params.locality - The address type's name for `city`. A body that carries any of the type's names is read in them alone: `city` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.name - Recipient line on the label — the person or department the parcel is addressed to.
     * @param {string} params.name2 - The second recipient line: a department beneath a person, an attention line, a c/o. What `street2` is for the street, this is for the recipient — and it is a line of its own rather than more text in `name`, because a label prints two lines and an ERP delivers two fields. Null when there is none.
     * @param {string} params.organizationId - Owning company — a company address, shared by everyone in it. At least one of organization_id / contact_id is set; both only when the contact belongs to this organization.
     * @param {string} params.organizationName - The address type's name for `company`. A body that carries any of the type's names is read in them alone: `company` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.phone - Phone number for the carrier to reach at this address — often a different one from the contact's own.
     * @param {string} params.postalCode - The address type's name for `zip`. A body that carries any of the type's names is read in them alone: `zip` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.recipientName - The address type's name for `name`. A body that carries any of the type's names is read in them alone: `name` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} params.region - State, province or Bundesland, as written. Required by some destinations (US, CA, BR, IT, ES, JP, CN, IN), unused by most European ones. The address type calls it `administrative_area_name`; its ISO 3166-2 code is `administrative_area_code`.
     * @param {string} params.script - The script the address is written in (ISO 15924), where it is not Latin.
     * @param {string} params.sortingCode - A sorting code the post adds after the town — France's CEDEX.
     * @param {string} params.street - Street and house number, on one line, as the local post expects it. OPTIONAL, because a deliverable address does not always have one: a German PO box is addressed by its number, its postcode and its town, and an ERP that holds thousands of them would otherwise have every one of them refused. The postcode and the town stay required — a PO box has both.
     * @param {string} params.street2 - The second address line: building, floor, gate, c/o. Null when there is none.
     * @param {string} params.streetName - The street on its own, beside `street`, for a system that keeps the house number apart. Not printed: the label prints `street`.
     * @param {string} params.type - What the address is FOR — one of the tenant's own address types (GET /customers/address-types), seeded with billing and shipping. A merchant may add their own (a works entrance, a central accounts office) without a release of this app. A create without it gets the type flagged as default; a type the tenant does not keep is a 400.
     * @param {string} params.validatedAt - When the address was last verified. Null until it is. An edit of the address that carries no new one clears it.
     * @param {string} params.validationSource - Who verified it — the provider a verifier used.
     * @param {ValidationStatus} params.validationStatus - Whether a verifier has checked the address against the post's own data: 'unchecked' until one has, then 'valid', 'corrected' or 'suspect'. An edit of the address that carries no new verification sets it back to 'unchecked'. A buyer cannot set it.
     * @param {string} params.zip - Postal code, as text — leading zeros are real in most countries. Stored as the country prints it (trimmed, one inner space, upper case). Null where the country has none (Hong Kong, the UAE); whether one is needed is the country's rule (GET /customers/address-format/{country}). The address type calls it `postal_code`.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Address>}
     */
    customersAddressesUpdate(params: { id: string, addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string }): Promise<Models.Address>;
    /**
     * A postal address used for billing or for shipping, owned by an organization (the company address everyone in it may use), a contact (a private one only that person uses), or both: a person's address inside their company. Both owner columns are nullable and at least one is set. Sending neither is refused (`address_owner_required`), and so is sending both when the contact belongs to another organization (`contact_not_in_organization`). A partial update — send only what changes. An empty body is refused rather than answered as a no-op, so a client that built the wrong patch finds out; a body that only repeats the record — a read sent back unchanged — is answered 200 with the record and writes nothing. Two rows of this tenant may not share `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} id - The address to update.
     * @param {string} addressLine1 - The address type's name for `street`. A body that carries any of the type's names is read in them alone: `street` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} addressLine2 - The address type's name for `street2`. A body that carries any of the type's names is read in them alone: `street2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} addressLine3 - The third address line, where a country prints one. Null when there is none.
     * @param {string} administrativeAreaCode - The region as an ISO 3166-2 code (`US-CA`, `BR-SP`) — what shipping and tax read. Checked against the country's list where it has one. An address stored before the code existed answers the code its `region` names, when the country lists it.
     * @param {string} administrativeAreaName - The address type's name for `region`. A body that carries any of the type's names is read in them alone: `region` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} careOf - The address type's name for `name2`. A body that carries any of the type's names is read in them alone: `name2` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} city - City or town. Null only where the country's rules do not ask for one. The address type calls it `locality`.
     * @param {string} company - Company line on the label. Often the owning organization's name, but not always — a delivery to a construction site carries the site.
     * @param {string} contactId - Owning person — a personal address only that contact uses. At least one of organization_id / contact_id is set; both only when the contact belongs to that organization.
     * @param {string} country - ISO 3166-1 alpha-2 country code, exactly two letters. Uppercase by convention; it is what shipping and tax both key off. The address type calls it `country_code`.
     * @param {string} countryCode - The address type's name for `country`. A body that carries any of the type's names is read in them alone: `country` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} deliveryPointId - The number of that delivery point: the Packstation, the PO box.
     * @param {DeliveryPointType} deliveryPointType - What kind of place receives the delivery: a street address, a Packstation, a post office, a PO box, a military post. Null when nobody said.
     * @param {string} dependentLocality - The district within the town that a country prints: a bairro in Brazil, a colonia in Mexico, a dong in Korea.
     * @param {string} email - A mail address for the delivery to this address — tracking, a carrier's notice. Optional, checked as an email, stored trimmed with its domain in lower case; never printed on the label. Where a DOCUMENT is sent is a contact point, not this.
     * @param {string} externalId - Id of this address in the system it came from — an ERP address number. Nullable and unique per tenant where it is set. It is also the id a line-based order export has to hand back, because the receiving system names a delivery or invoice address by it rather than by its street. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {string} houseNumber - The house number on its own, beside `street_name`.
     * @param {string} houseNumberAddition - What follows the house number: a letter, a stairway, an apartment.
     * @param {boolean} isDefault - The default address of its owner AND type: one default billing and one default shipping address per owner. Setting it moves the flag off the previous holder. Default false.
     * @param {string} languageCode - The language the address is written in (BCP 47), where a country prints more than one.
     * @param {object} latin - The same address in Latin script, for an address written in another one: the same keys as the address type, none of them required. Null for an address in Latin script.
     * @param {string} locality - The address type's name for `city`. A body that carries any of the type's names is read in them alone: `city` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} name - Recipient line on the label — the person or department the parcel is addressed to.
     * @param {string} name2 - The second recipient line: a department beneath a person, an attention line, a c/o. What `street2` is for the street, this is for the recipient — and it is a line of its own rather than more text in `name`, because a label prints two lines and an ERP delivers two fields. Null when there is none.
     * @param {string} organizationId - Owning company — a company address, shared by everyone in it. At least one of organization_id / contact_id is set; both only when the contact belongs to this organization.
     * @param {string} organizationName - The address type's name for `company`. A body that carries any of the type's names is read in them alone: `company` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} phone - Phone number for the carrier to reach at this address — often a different one from the contact's own.
     * @param {string} postalCode - The address type's name for `zip`. A body that carries any of the type's names is read in them alone: `zip` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} recipientName - The address type's name for `name`. A body that carries any of the type's names is read in them alone: `name` beside it is ignored, as are the storefront's camelCase spellings, so a record read and sent back saves unchanged.
     * @param {string} region - State, province or Bundesland, as written. Required by some destinations (US, CA, BR, IT, ES, JP, CN, IN), unused by most European ones. The address type calls it `administrative_area_name`; its ISO 3166-2 code is `administrative_area_code`.
     * @param {string} script - The script the address is written in (ISO 15924), where it is not Latin.
     * @param {string} sortingCode - A sorting code the post adds after the town — France's CEDEX.
     * @param {string} street - Street and house number, on one line, as the local post expects it. OPTIONAL, because a deliverable address does not always have one: a German PO box is addressed by its number, its postcode and its town, and an ERP that holds thousands of them would otherwise have every one of them refused. The postcode and the town stay required — a PO box has both.
     * @param {string} street2 - The second address line: building, floor, gate, c/o. Null when there is none.
     * @param {string} streetName - The street on its own, beside `street`, for a system that keeps the house number apart. Not printed: the label prints `street`.
     * @param {string} type - What the address is FOR — one of the tenant's own address types (GET /customers/address-types), seeded with billing and shipping. A merchant may add their own (a works entrance, a central accounts office) without a release of this app. A create without it gets the type flagged as default; a type the tenant does not keep is a 400.
     * @param {string} validatedAt - When the address was last verified. Null until it is. An edit of the address that carries no new one clears it.
     * @param {string} validationSource - Who verified it — the provider a verifier used.
     * @param {ValidationStatus} validationStatus - Whether a verifier has checked the address against the post's own data: 'unchecked' until one has, then 'valid', 'corrected' or 'suspect'. An edit of the address that carries no new verification sets it back to 'unchecked'. A buyer cannot set it.
     * @param {string} zip - Postal code, as text — leading zeros are real in most countries. Stored as the country prints it (trimmed, one inner space, upper case). Null where the country has none (Hong Kong, the UAE); whether one is needed is the country's rule (GET /customers/address-format/{country}). The address type calls it `postal_code`.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Address>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersAddressesUpdate(id: string, addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string): Promise<Models.Address>;
    customersAddressesUpdate(
        paramsOrFirst: { id: string, addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (DeliveryPointType)?, (string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (object)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (ValidationStatus)?, (string)?, (string)?]    
    ): Promise<Models.Address> {
        let params: { id: string, addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, addressLine1?: string, addressLine2?: string, addressLine3?: string, administrativeAreaCode?: string, administrativeAreaName?: string, careOf?: string, city?: string, company?: string, contactId?: string, country?: string, countryCode?: string, deliveryPointId?: string, deliveryPointType?: DeliveryPointType, dependentLocality?: string, email?: string, externalId?: string, houseNumber?: string, houseNumberAddition?: string, isDefault?: boolean, languageCode?: string, latin?: object, locality?: string, name?: string, name2?: string, organizationId?: string, organizationName?: string, phone?: string, postalCode?: string, recipientName?: string, region?: string, script?: string, sortingCode?: string, street?: string, street2?: string, streetName?: string, type?: string, validatedAt?: string, validationSource?: string, validationStatus?: ValidationStatus, zip?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                addressLine1: rest[0] as string,
                addressLine2: rest[1] as string,
                addressLine3: rest[2] as string,
                administrativeAreaCode: rest[3] as string,
                administrativeAreaName: rest[4] as string,
                careOf: rest[5] as string,
                city: rest[6] as string,
                company: rest[7] as string,
                contactId: rest[8] as string,
                country: rest[9] as string,
                countryCode: rest[10] as string,
                deliveryPointId: rest[11] as string,
                deliveryPointType: rest[12] as DeliveryPointType,
                dependentLocality: rest[13] as string,
                email: rest[14] as string,
                externalId: rest[15] as string,
                houseNumber: rest[16] as string,
                houseNumberAddition: rest[17] as string,
                isDefault: rest[18] as boolean,
                languageCode: rest[19] as string,
                latin: rest[20] as object,
                locality: rest[21] as string,
                name: rest[22] as string,
                name2: rest[23] as string,
                organizationId: rest[24] as string,
                organizationName: rest[25] as string,
                phone: rest[26] as string,
                postalCode: rest[27] as string,
                recipientName: rest[28] as string,
                region: rest[29] as string,
                script: rest[30] as string,
                sortingCode: rest[31] as string,
                street: rest[32] as string,
                street2: rest[33] as string,
                streetName: rest[34] as string,
                type: rest[35] as string,
                validatedAt: rest[36] as string,
                validationSource: rest[37] as string,
                validationStatus: rest[38] as ValidationStatus,
                zip: rest[39] as string,
                idempotencyKey: rest[40] as string            
            };
        }
        
        const id = params.id;
        const addressLine1 = params.addressLine1;
        const addressLine2 = params.addressLine2;
        const addressLine3 = params.addressLine3;
        const administrativeAreaCode = params.administrativeAreaCode;
        const administrativeAreaName = params.administrativeAreaName;
        const careOf = params.careOf;
        const city = params.city;
        const company = params.company;
        const contactId = params.contactId;
        const country = params.country;
        const countryCode = params.countryCode;
        const deliveryPointId = params.deliveryPointId;
        const deliveryPointType = params.deliveryPointType;
        const dependentLocality = params.dependentLocality;
        const email = params.email;
        const externalId = params.externalId;
        const houseNumber = params.houseNumber;
        const houseNumberAddition = params.houseNumberAddition;
        const isDefault = params.isDefault;
        const languageCode = params.languageCode;
        const latin = params.latin;
        const locality = params.locality;
        const name = params.name;
        const name2 = params.name2;
        const organizationId = params.organizationId;
        const organizationName = params.organizationName;
        const phone = params.phone;
        const postalCode = params.postalCode;
        const recipientName = params.recipientName;
        const region = params.region;
        const script = params.script;
        const sortingCode = params.sortingCode;
        const street = params.street;
        const street2 = params.street2;
        const streetName = params.streetName;
        const type = params.type;
        const validatedAt = params.validatedAt;
        const validationSource = params.validationSource;
        const validationStatus = params.validationStatus;
        const zip = params.zip;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/addresses/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof addressLine1 !== 'undefined') {
            apiPayload['address_line1'] = addressLine1;
        }
        if (typeof addressLine2 !== 'undefined') {
            apiPayload['address_line2'] = addressLine2;
        }
        if (typeof addressLine3 !== 'undefined') {
            apiPayload['address_line3'] = addressLine3;
        }
        if (typeof administrativeAreaCode !== 'undefined') {
            apiPayload['administrative_area_code'] = administrativeAreaCode;
        }
        if (typeof administrativeAreaName !== 'undefined') {
            apiPayload['administrative_area_name'] = administrativeAreaName;
        }
        if (typeof careOf !== 'undefined') {
            apiPayload['care_of'] = careOf;
        }
        if (typeof city !== 'undefined') {
            apiPayload['city'] = city;
        }
        if (typeof company !== 'undefined') {
            apiPayload['company'] = company;
        }
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
        }
        if (typeof country !== 'undefined') {
            apiPayload['country'] = country;
        }
        if (typeof countryCode !== 'undefined') {
            apiPayload['country_code'] = countryCode;
        }
        if (typeof deliveryPointId !== 'undefined') {
            apiPayload['delivery_point_id'] = deliveryPointId;
        }
        if (typeof deliveryPointType !== 'undefined') {
            apiPayload['delivery_point_type'] = deliveryPointType;
        }
        if (typeof dependentLocality !== 'undefined') {
            apiPayload['dependent_locality'] = dependentLocality;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof houseNumber !== 'undefined') {
            apiPayload['house_number'] = houseNumber;
        }
        if (typeof houseNumberAddition !== 'undefined') {
            apiPayload['house_number_addition'] = houseNumberAddition;
        }
        if (typeof isDefault !== 'undefined') {
            apiPayload['is_default'] = isDefault;
        }
        if (typeof languageCode !== 'undefined') {
            apiPayload['language_code'] = languageCode;
        }
        if (typeof latin !== 'undefined') {
            apiPayload['latin'] = latin;
        }
        if (typeof locality !== 'undefined') {
            apiPayload['locality'] = locality;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof name2 !== 'undefined') {
            apiPayload['name2'] = name2;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof organizationName !== 'undefined') {
            apiPayload['organization_name'] = organizationName;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof postalCode !== 'undefined') {
            apiPayload['postal_code'] = postalCode;
        }
        if (typeof recipientName !== 'undefined') {
            apiPayload['recipient_name'] = recipientName;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        if (typeof script !== 'undefined') {
            apiPayload['script'] = script;
        }
        if (typeof sortingCode !== 'undefined') {
            apiPayload['sorting_code'] = sortingCode;
        }
        if (typeof street !== 'undefined') {
            apiPayload['street'] = street;
        }
        if (typeof street2 !== 'undefined') {
            apiPayload['street2'] = street2;
        }
        if (typeof streetName !== 'undefined') {
            apiPayload['street_name'] = streetName;
        }
        if (typeof type !== 'undefined') {
            apiPayload['type'] = type;
        }
        if (typeof validatedAt !== 'undefined') {
            apiPayload['validated_at'] = validatedAt;
        }
        if (typeof validationSource !== 'undefined') {
            apiPayload['validation_source'] = validationSource;
        }
        if (typeof validationStatus !== 'undefined') {
            apiPayload['validation_status'] = validationStatus;
        }
        if (typeof zip !== 'undefined') {
            apiPayload['zip'] = zip;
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
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. Every contact point this tenant holds, filtered by `organization_id` for one company, by `kind` for one kind of document, by `is_primary` for the ones actually in use. `?organization_id=…&kind=invoice&is_primary=true` is the single read behind "where does this company's invoice go" — and it answers at most one row, because this app keeps the flag single. The page is `limit`/`offset`/`order`.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the contact point.
     * @param {string} params.organizationId - Filter to one company's document recipients.
     * @param {string} params.addressId - Filter to the points carried on one postal address — the ERP case of a mail address on a delivery address.
     * @param {string} params.kind - Filter by which document goes there. One of the tenant's own document recipient types (GET /customers/contact-point-kinds).
     * @param {string} params.email - Filter to rows whose `email` is exactly this value. The mail address this document is sent to. Nullable, because a point may carry a phone number instead — but a point with neither is refused, since it delivers nothing. Note that the `email` of an address is the delivery's, not a document's: a mail address per document had nowhere to live before these rows.
     * @param {string} params.phone - Filter to rows whose `phone` is exactly this value. The number this document is sent to or announced on — a fax for an order confirmation, a mobile for a delivery notice. Free text, as somebody typed it; E.164 is what an integration should send.
     * @param {boolean} params.isPrimary - Filter to the points actually in use. With `organization_id` and `kind` this answers at most one row, because exactly one point of a kind carries the flag.
     * @param {number} params.position - Filter to rows whose `position` is exactly this value. Where this point sits among the others of its kind, ascending. It orders the ones that are NOT flagged — a fallback list for a caller that wants every invoice recipient rather than the one.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. The key this point has in the system that owns it — an ERP's own id for a document sending address. Unique per tenant where set, so a repeated import updates this row instead of adding a second one. Null for a point somebody typed in here.
     * @param {string} params.sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the point was created.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address_id?: string; created_at?: string; email?: string; external_id?: string; id?: string; is_primary?: string; kind?: string; organization_id?: string; phone?: string; position?: string; source_synced_at?: string; updated_at?: string }; items?: Models.ContactPoint[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersContactPointsList(params?: { id?: string, organizationId?: string, addressId?: string, kind?: string, email?: string, phone?: string, isPrimary?: boolean, position?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { address_id?: string; created_at?: string; email?: string; external_id?: string; id?: string; is_primary?: string; kind?: string; organization_id?: string; phone?: string; position?: string; source_synced_at?: string; updated_at?: string }; items?: Models.ContactPoint[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. Every contact point this tenant holds, filtered by `organization_id` for one company, by `kind` for one kind of document, by `is_primary` for the ones actually in use. `?organization_id=…&kind=invoice&is_primary=true` is the single read behind "where does this company's invoice go" — and it answers at most one row, because this app keeps the flag single. The page is `limit`/`offset`/`order`.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. Primary key of the contact point.
     * @param {string} organizationId - Filter to one company's document recipients.
     * @param {string} addressId - Filter to the points carried on one postal address — the ERP case of a mail address on a delivery address.
     * @param {string} kind - Filter by which document goes there. One of the tenant's own document recipient types (GET /customers/contact-point-kinds).
     * @param {string} email - Filter to rows whose `email` is exactly this value. The mail address this document is sent to. Nullable, because a point may carry a phone number instead — but a point with neither is refused, since it delivers nothing. Note that the `email` of an address is the delivery's, not a document's: a mail address per document had nowhere to live before these rows.
     * @param {string} phone - Filter to rows whose `phone` is exactly this value. The number this document is sent to or announced on — a fax for an order confirmation, a mobile for a delivery notice. Free text, as somebody typed it; E.164 is what an integration should send.
     * @param {boolean} isPrimary - Filter to the points actually in use. With `organization_id` and `kind` this answers at most one row, because exactly one point of a kind carries the flag.
     * @param {number} position - Filter to rows whose `position` is exactly this value. Where this point sits among the others of its kind, ascending. It orders the ones that are NOT flagged — a fallback list for a caller that wants every invoice recipient rather than the one.
     * @param {string} externalId - Filter to rows whose `external_id` is exactly this value. The key this point has in the system that owns it — an ERP's own id for a document sending address. Unique per tenant where set, so a repeated import updates this row instead of adding a second one. Null for a point somebody typed in here.
     * @param {string} sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the point was created.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { address_id?: string; created_at?: string; email?: string; external_id?: string; id?: string; is_primary?: string; kind?: string; organization_id?: string; phone?: string; position?: string; source_synced_at?: string; updated_at?: string }; items?: Models.ContactPoint[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointsList(id?: string, organizationId?: string, addressId?: string, kind?: string, email?: string, phone?: string, isPrimary?: boolean, position?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { address_id?: string; created_at?: string; email?: string; external_id?: string; id?: string; is_primary?: string; kind?: string; organization_id?: string; phone?: string; position?: string; source_synced_at?: string; updated_at?: string }; items?: Models.ContactPoint[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersContactPointsList(
        paramsOrFirst?: { id?: string, organizationId?: string, addressId?: string, kind?: string, email?: string, phone?: string, isPrimary?: boolean, position?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (number)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { address_id?: string; created_at?: string; email?: string; external_id?: string; id?: string; is_primary?: string; kind?: string; organization_id?: string; phone?: string; position?: string; source_synced_at?: string; updated_at?: string }; items?: Models.ContactPoint[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { id?: string, organizationId?: string, addressId?: string, kind?: string, email?: string, phone?: string, isPrimary?: boolean, position?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, organizationId?: string, addressId?: string, kind?: string, email?: string, phone?: string, isPrimary?: boolean, position?: number, externalId?: string, sourceSyncedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                organizationId: rest[0] as string,
                addressId: rest[1] as string,
                kind: rest[2] as string,
                email: rest[3] as string,
                phone: rest[4] as string,
                isPrimary: rest[5] as boolean,
                position: rest[6] as number,
                externalId: rest[7] as string,
                sourceSyncedAt: rest[8] as string,
                createdAt: rest[9] as string,
                updatedAt: rest[10] as string,
                limit: rest[11] as number,
                offset: rest[12] as number,
                order: rest[13] as string            
            };
        }
        
        const id = params.id;
        const organizationId = params.organizationId;
        const addressId = params.addressId;
        const kind = params.kind;
        const email = params.email;
        const phone = params.phone;
        const isPrimary = params.isPrimary;
        const position = params.position;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/customers/contact_points';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "address_id", addressId);
        Client.appendQuery(uri, "kind", kind);
        Client.appendQuery(uri, "email", email);
        Client.appendQuery(uri, "phone", phone);
        Client.appendQuery(uri, "is_primary", isPrimary);
        Client.appendQuery(uri, "position", position);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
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
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. `kind` is required and names one of this tenant's own document recipient types — nothing is defaulted, because a point filed as the wrong document is worse than a point refused. A point needs an `email` or a `phone`, since one with neither delivers nothing. The FIRST point of a kind becomes the one to use on its own; a later one takes over only when it is sent as `is_primary`, which demotes the incumbent in the same call. A create cannot omit `organization_id` and `kind`; everything else is optional or defaulted by the database. Two rows of this tenant may not share the combination of `organization_id` + `kind` (while is_primary) or `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} params.kind - WHICH document goes here — one of the tenant's own document recipient types (GET /customers/contact-point-kinds), seeded with invoice, order_confirmation, shipping_notice and dunning. Required and never defaulted: a point filed as the wrong document is worse than no point at all, because nothing downstream can tell that nobody chose. A merchant whose ERP mails a credit note separately adds their own type without a release of this app. Required on create, and nothing is defaulted: a kind the tenant does not keep is a 400 naming the ones on offer.
     * @param {string} params.organizationId - The company whose document this is. Required — a contact point with no company is an address for nobody, and deleting the company takes its points with it. Fixed once created — the flag that says which point of a kind to use is scoped by the company, so moving a point would move an invariant with it.
     * @param {string} params.addressId - The postal address this point belongs to, for the one case an ERP has it: a mail address carried ON a delivery address, so the notice about a shipment goes to whoever receives it there. Null is the ordinary case and means the point is the company's rather than one address's. It has to be an address of the same company (or of one of its people), and deleting the address takes the point with it.
     * @param {string} params.createdAt - When the point was created. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {string} params.email - The mail address this document is sent to. Nullable, because a point may carry a phone number instead — but a point with neither is refused, since it delivers nothing. Note that the `email` of an address is the delivery's, not a document's: a mail address per document had nowhere to live before these rows.
     * @param {string} params.externalId - The key this point has in the system that owns it — an ERP's own id for a document sending address. Unique per tenant where set, so a repeated import updates this row instead of adding a second one. Null for a point somebody typed in here. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {boolean} params.isPrimary - The point THIS kind of document actually goes to. Exactly one point per company and kind carries it: the first point of a kind is flagged as it is created, flagging another demotes the incumbent, and it is never simply switched off — so the question has one answer while the kind has any point at all, and none only when it has none. The first point of a kind gets it on its own. Sending true on a later one demotes the incumbent in the same call; sending false on the one that holds it is refused — flag the point that should take over instead.
     * @param {string} params.phone - The number this document is sent to or announced on — a fax for an order confirmation, a mobile for a delivery notice. Free text, as somebody typed it; E.164 is what an integration should send.
     * @param {number} params.position - Where this point sits among the others of its kind, ascending. It orders the ones that are NOT flagged — a fallback list for a caller that wants every invoice recipient rather than the one. Default 0.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPoint>}
     */
    customersContactPointsCreate(params: { kind: string, organizationId: string, addressId?: string, createdAt?: string, email?: string, externalId?: string, isPrimary?: boolean, phone?: string, position?: number, idempotencyKey?: string }): Promise<Models.ContactPoint>;
    /**
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. `kind` is required and names one of this tenant's own document recipient types — nothing is defaulted, because a point filed as the wrong document is worse than a point refused. A point needs an `email` or a `phone`, since one with neither delivers nothing. The FIRST point of a kind becomes the one to use on its own; a later one takes over only when it is sent as `is_primary`, which demotes the incumbent in the same call. A create cannot omit `organization_id` and `kind`; everything else is optional or defaulted by the database. Two rows of this tenant may not share the combination of `organization_id` + `kind` (while is_primary) or `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} kind - WHICH document goes here — one of the tenant's own document recipient types (GET /customers/contact-point-kinds), seeded with invoice, order_confirmation, shipping_notice and dunning. Required and never defaulted: a point filed as the wrong document is worse than no point at all, because nothing downstream can tell that nobody chose. A merchant whose ERP mails a credit note separately adds their own type without a release of this app. Required on create, and nothing is defaulted: a kind the tenant does not keep is a 400 naming the ones on offer.
     * @param {string} organizationId - The company whose document this is. Required — a contact point with no company is an address for nobody, and deleting the company takes its points with it. Fixed once created — the flag that says which point of a kind to use is scoped by the company, so moving a point would move an invariant with it.
     * @param {string} addressId - The postal address this point belongs to, for the one case an ERP has it: a mail address carried ON a delivery address, so the notice about a shipment goes to whoever receives it there. Null is the ordinary case and means the point is the company's rather than one address's. It has to be an address of the same company (or of one of its people), and deleting the address takes the point with it.
     * @param {string} createdAt - When the point was created. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {string} email - The mail address this document is sent to. Nullable, because a point may carry a phone number instead — but a point with neither is refused, since it delivers nothing. Note that the `email` of an address is the delivery's, not a document's: a mail address per document had nowhere to live before these rows.
     * @param {string} externalId - The key this point has in the system that owns it — an ERP's own id for a document sending address. Unique per tenant where set, so a repeated import updates this row instead of adding a second one. Null for a point somebody typed in here. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {boolean} isPrimary - The point THIS kind of document actually goes to. Exactly one point per company and kind carries it: the first point of a kind is flagged as it is created, flagging another demotes the incumbent, and it is never simply switched off — so the question has one answer while the kind has any point at all, and none only when it has none. The first point of a kind gets it on its own. Sending true on a later one demotes the incumbent in the same call; sending false on the one that holds it is refused — flag the point that should take over instead.
     * @param {string} phone - The number this document is sent to or announced on — a fax for an order confirmation, a mobile for a delivery notice. Free text, as somebody typed it; E.164 is what an integration should send.
     * @param {number} position - Where this point sits among the others of its kind, ascending. It orders the ones that are NOT flagged — a fallback list for a caller that wants every invoice recipient rather than the one. Default 0.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPoint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointsCreate(kind: string, organizationId: string, addressId?: string, createdAt?: string, email?: string, externalId?: string, isPrimary?: boolean, phone?: string, position?: number, idempotencyKey?: string): Promise<Models.ContactPoint>;
    customersContactPointsCreate(
        paramsOrFirst: { kind: string, organizationId: string, addressId?: string, createdAt?: string, email?: string, externalId?: string, isPrimary?: boolean, phone?: string, position?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (number)?, (string)?]    
    ): Promise<Models.ContactPoint> {
        let params: { kind: string, organizationId: string, addressId?: string, createdAt?: string, email?: string, externalId?: string, isPrimary?: boolean, phone?: string, position?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { kind: string, organizationId: string, addressId?: string, createdAt?: string, email?: string, externalId?: string, isPrimary?: boolean, phone?: string, position?: number, idempotencyKey?: string };
        } else {
            params = {
                kind: paramsOrFirst as string,
                organizationId: rest[0] as string,
                addressId: rest[1] as string,
                createdAt: rest[2] as string,
                email: rest[3] as string,
                externalId: rest[4] as string,
                isPrimary: rest[5] as boolean,
                phone: rest[6] as string,
                position: rest[7] as number,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const kind = params.kind;
        const organizationId = params.organizationId;
        const addressId = params.addressId;
        const createdAt = params.createdAt;
        const email = params.email;
        const externalId = params.externalId;
        const isPrimary = params.isPrimary;
        const phone = params.phone;
        const position = params.position;
        const idempotencyKey = params.idempotencyKey;

        if (typeof kind === 'undefined') {
            throw new RevenexxException('Missing required parameter: "kind"');
        }
        if (typeof organizationId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "organizationId"');
        }

        const apiPath = '/v1/customers/contact_points';
        const apiPayload: Payload = {};
        if (typeof addressId !== 'undefined') {
            apiPayload['address_id'] = addressId;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof isPrimary !== 'undefined') {
            apiPayload['is_primary'] = isPrimary;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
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
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. Removes the point. If it was the flagged one, the next point of that kind takes over — so the kind keeps an answer for as long as it has any point at all, and the company is left with none only once the last one goes. Nothing else in this app points at it, so nothing else goes with it.
     *
     * @param {string} params.id - The contact point to delete.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     */
    customersContactPointsDelete(params: { id: string, idempotencyKey?: string }): Promise<{ deleted?: boolean; id?: string }>;
    /**
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. Removes the point. If it was the flagged one, the next point of that kind takes over — so the kind keeps an answer for as long as it has any point at all, and the company is left with none only once the last one goes. Nothing else in this app points at it, so nothing else goes with it.
     *
     * @param {string} id - The contact point to delete.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<{ deleted?: boolean; id?: string }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointsDelete(id: string, idempotencyKey?: string): Promise<{ deleted?: boolean; id?: string }>;
    customersContactPointsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<{ deleted?: boolean; id?: string }> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact_points/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. One contact point by id.
     *
     * @param {string} params.id - The contact point to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPoint>}
     */
    customersContactPointsGet(params: { id: string }): Promise<Models.ContactPoint>;
    /**
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. One contact point by id.
     *
     * @param {string} id - The contact point to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPoint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointsGet(id: string): Promise<Models.ContactPoint>;
    customersContactPointsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.ContactPoint> {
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

        const apiPath = '/v1/customers/contact_points/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. A partial update — send only what changes. The owning company is fixed (the flag is scoped by it, so moving a point between companies would move an invariant with it) and an empty body is refused, while a body that only repeats the record is answered 200 with it. A flag MOVES rather than switching off: send `is_primary` on the point that should take over, because a kind with points and no flag is a question with no answer. Two rows of this tenant may not share the combination of `organization_id` + `kind` (while is_primary) or `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} params.id - The contact point to update.
     * @param {string} params.addressId - The postal address this point belongs to, for the one case an ERP has it: a mail address carried ON a delivery address, so the notice about a shipment goes to whoever receives it there. Null is the ordinary case and means the point is the company's rather than one address's. It has to be an address of the same company (or of one of its people), and deleting the address takes the point with it.
     * @param {string} params.email - The mail address this document is sent to. Nullable, because a point may carry a phone number instead — but a point with neither is refused, since it delivers nothing. Note that the `email` of an address is the delivery's, not a document's: a mail address per document had nowhere to live before these rows.
     * @param {string} params.externalId - The key this point has in the system that owns it — an ERP's own id for a document sending address. Unique per tenant where set, so a repeated import updates this row instead of adding a second one. Null for a point somebody typed in here. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {boolean} params.isPrimary - The point THIS kind of document actually goes to. Exactly one point per company and kind carries it: the first point of a kind is flagged as it is created, flagging another demotes the incumbent, and it is never simply switched off — so the question has one answer while the kind has any point at all, and none only when it has none. The first point of a kind gets it on its own. Sending true on a later one demotes the incumbent in the same call; sending false on the one that holds it is refused — flag the point that should take over instead.
     * @param {string} params.kind - WHICH document goes here — one of the tenant's own document recipient types (GET /customers/contact-point-kinds), seeded with invoice, order_confirmation, shipping_notice and dunning. Required and never defaulted: a point filed as the wrong document is worse than no point at all, because nothing downstream can tell that nobody chose. A merchant whose ERP mails a credit note separately adds their own type without a release of this app. Required on create, and nothing is defaulted: a kind the tenant does not keep is a 400 naming the ones on offer.
     * @param {string} params.organizationId - The company whose document this is. Required — a contact point with no company is an address for nobody, and deleting the company takes its points with it. Fixed once created — the flag that says which point of a kind to use is scoped by the company, so moving a point would move an invariant with it.
     * @param {string} params.phone - The number this document is sent to or announced on — a fax for an order confirmation, a mobile for a delivery notice. Free text, as somebody typed it; E.164 is what an integration should send.
     * @param {number} params.position - Where this point sits among the others of its kind, ascending. It orders the ones that are NOT flagged — a fallback list for a caller that wants every invoice recipient rather than the one. Default 0.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPoint>}
     */
    customersContactPointsUpdate(params: { id: string, addressId?: string, email?: string, externalId?: string, isPrimary?: boolean, kind?: string, organizationId?: string, phone?: string, position?: number, idempotencyKey?: string }): Promise<Models.ContactPoint>;
    /**
     * A contact point is WHERE one kind of document goes for one company: the invoice to accounts payable, the order confirmation to the buyer who placed it, the shipping notice to goods-in, the dunning letter to whoever settles it. An ERP keeps these as four separate addresses per debtor and they had nowhere to land here — the `email` of an address is the delivery's, not a document's — so these rows create a home rather than moving one. Exactly one point per company and kind is flagged as the one to use. A partial update — send only what changes. The owning company is fixed (the flag is scoped by it, so moving a point between companies would move an invariant with it) and an empty body is refused, while a body that only repeats the record is answered 200 with it. A flag MOVES rather than switching off: send `is_primary` on the point that should take over, because a kind with points and no flag is a question with no answer. Two rows of this tenant may not share the combination of `organization_id` + `kind` (while is_primary) or `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} id - The contact point to update.
     * @param {string} addressId - The postal address this point belongs to, for the one case an ERP has it: a mail address carried ON a delivery address, so the notice about a shipment goes to whoever receives it there. Null is the ordinary case and means the point is the company's rather than one address's. It has to be an address of the same company (or of one of its people), and deleting the address takes the point with it.
     * @param {string} email - The mail address this document is sent to. Nullable, because a point may carry a phone number instead — but a point with neither is refused, since it delivers nothing. Note that the `email` of an address is the delivery's, not a document's: a mail address per document had nowhere to live before these rows.
     * @param {string} externalId - The key this point has in the system that owns it — an ERP's own id for a document sending address. Unique per tenant where set, so a repeated import updates this row instead of adding a second one. Null for a point somebody typed in here. Writable, so a record can be adopted or a wrong id corrected — but it is the key a repeated import matches on, so changing it on a row an import owns makes the next run create a second one rather than update this.
     * @param {boolean} isPrimary - The point THIS kind of document actually goes to. Exactly one point per company and kind carries it: the first point of a kind is flagged as it is created, flagging another demotes the incumbent, and it is never simply switched off — so the question has one answer while the kind has any point at all, and none only when it has none. The first point of a kind gets it on its own. Sending true on a later one demotes the incumbent in the same call; sending false on the one that holds it is refused — flag the point that should take over instead.
     * @param {string} kind - WHICH document goes here — one of the tenant's own document recipient types (GET /customers/contact-point-kinds), seeded with invoice, order_confirmation, shipping_notice and dunning. Required and never defaulted: a point filed as the wrong document is worse than no point at all, because nothing downstream can tell that nobody chose. A merchant whose ERP mails a credit note separately adds their own type without a release of this app. Required on create, and nothing is defaulted: a kind the tenant does not keep is a 400 naming the ones on offer.
     * @param {string} organizationId - The company whose document this is. Required — a contact point with no company is an address for nobody, and deleting the company takes its points with it. Fixed once created — the flag that says which point of a kind to use is scoped by the company, so moving a point would move an invariant with it.
     * @param {string} phone - The number this document is sent to or announced on — a fax for an order confirmation, a mobile for a delivery notice. Free text, as somebody typed it; E.164 is what an integration should send.
     * @param {number} position - Where this point sits among the others of its kind, ascending. It orders the ones that are NOT flagged — a fallback list for a caller that wants every invoice recipient rather than the one. Default 0.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.ContactPoint>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersContactPointsUpdate(id: string, addressId?: string, email?: string, externalId?: string, isPrimary?: boolean, kind?: string, organizationId?: string, phone?: string, position?: number, idempotencyKey?: string): Promise<Models.ContactPoint>;
    customersContactPointsUpdate(
        paramsOrFirst: { id: string, addressId?: string, email?: string, externalId?: string, isPrimary?: boolean, kind?: string, organizationId?: string, phone?: string, position?: number, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (number)?, (string)?]    
    ): Promise<Models.ContactPoint> {
        let params: { id: string, addressId?: string, email?: string, externalId?: string, isPrimary?: boolean, kind?: string, organizationId?: string, phone?: string, position?: number, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, addressId?: string, email?: string, externalId?: string, isPrimary?: boolean, kind?: string, organizationId?: string, phone?: string, position?: number, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                addressId: rest[0] as string,
                email: rest[1] as string,
                externalId: rest[2] as string,
                isPrimary: rest[3] as boolean,
                kind: rest[4] as string,
                organizationId: rest[5] as string,
                phone: rest[6] as string,
                position: rest[7] as number,
                idempotencyKey: rest[8] as string            
            };
        }
        
        const id = params.id;
        const addressId = params.addressId;
        const email = params.email;
        const externalId = params.externalId;
        const isPrimary = params.isPrimary;
        const kind = params.kind;
        const organizationId = params.organizationId;
        const phone = params.phone;
        const position = params.position;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/contact_points/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof addressId !== 'undefined') {
            apiPayload['address_id'] = addressId;
        }
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof externalId !== 'undefined') {
            apiPayload['external_id'] = externalId;
        }
        if (typeof isPrimary !== 'undefined') {
            apiPayload['is_primary'] = isPrimary;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof organizationId !== 'undefined') {
            apiPayload['organization_id'] = organizationId;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof position !== 'undefined') {
            apiPayload['position'] = position;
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
     * Every derived column again, from the rows as they stand: each company's city, revenue of 365 days, last order, main contact and account manager (from the sales-reps app, when it answers), each person's shop access, and how many people hold each role. Every write of this app keeps them already; this is for rows written around it — an import straight into a table — and for the first run after the release that added them. Only what is wrong is written, so it is free to repeat. The hourly metrics tick runs it too.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DerivedRefreshResult>}
     */
    customersDerivedRefresh(params?: { idempotencyKey?: string }): Promise<Models.DerivedRefreshResult>;
    /**
     * Every derived column again, from the rows as they stand: each company's city, revenue of 365 days, last order, main contact and account manager (from the sales-reps app, when it answers), each person's shop access, and how many people hold each role. Every write of this app keeps them already; this is for rows written around it — an import straight into a table — and for the first run after the release that added them. Only what is wrong is written, so it is free to repeat. The hourly metrics tick runs it too.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.DerivedRefreshResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersDerivedRefresh(idempotencyKey?: string): Promise<Models.DerivedRefreshResult>;
    customersDerivedRefresh(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.DerivedRefreshResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/customers/derived/refresh';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * What an organization has BOUGHT, materialized into this app from the orders app: lifetime revenue, revenue over the last 30/90/365 days, order count, average order value, and the first and last order dates. Revenue lives in orders and may not be joined (ADR-0055: no cross-app foreign key, grant or view), so it is pulled on a schedule and stored here — one row per organization, all-zero for a company that never ordered, so that a "never bought anything" rule has something to match. The customer-value list: sort by `revenue_365d` for the best customers, filter `last_order_at` for the dormant ones. Every row carries `computed_at`, and a row is only as current as the last refresh — `GET /customers/organization_metrics/freshness` says how stale the set is before a number is shown to anybody.
     *
     * @param {string} params.id - Filter to rows whose `id` is exactly this value. Primary key of the projection row.
     * @param {string} params.organizationId - Read the metrics of one company.
     * @param {number} params.orderCount - Filter to rows whose `order_count` is exactly this value. Orders ever counted for this company.
     * @param {number} params.orderCount30d - Filter to rows whose `order_count_30d` is exactly this value. Orders in the 30 days before `orders_as_of`. A rolling window, not a calendar month.
     * @param {number} params.orderCount90d - Filter to rows whose `order_count_90d` is exactly this value. Orders in the 90 days before `orders_as_of`.
     * @param {number} params.orderCount365d - Filter to rows whose `order_count_365d` is exactly this value. Orders in the 365 days before `orders_as_of`.
     * @param {number} params.revenueTotal - Filter to rows whose `revenue_total` is exactly this value. Revenue ever counted, in `currency`. Which orders count is the orders app's decision, not this app's.
     * @param {number} params.revenue30d - Filter to rows whose `revenue_30d` is exactly this value. Revenue in the 30 days before `orders_as_of`.
     * @param {number} params.revenue90d - Filter to rows whose `revenue_90d` is exactly this value. Revenue in the 90 days before `orders_as_of`.
     * @param {number} params.revenue365d - Filter to rows whose `revenue_365d` is exactly this value. Revenue in the 365 days before `orders_as_of`. The usual "how big is this customer" number, and the one a key-account rule should read.
     * @param {number} params.avgOrderValue - Filter to rows whose `avg_order_value` is exactly this value. revenue_total / order_count, computed here from the sums rather than averaged upstream. Zero when there are no orders.
     * @param {number} params.avgOrderValue365d - Filter to rows whose `avg_order_value_365d` is exactly this value. revenue_365d / order_count_365d. Zero when there were none in the window.
     * @param {string} params.firstOrderAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company first ordered. Null if it never has — that is what makes it usable as "is this a customer at all?".
     * @param {string} params.lastOrderAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company last ordered. Null if it never has, which is why the virtual `days_since_last_order` rule field never matches those companies: use `last_order_at is_empty` for them.
     * @param {string} params.currency - Filter to rows whose `currency` is exactly this value. The single ISO 4217 currency all counted orders were in. NULL when there were none, and also when there were several — read `currency_mixed` to tell those two apart.
     * @param {boolean} params.currencyMixed - Filter to rows whose `currency_mixed` is exactly this value. True when this company ordered in more than one currency. The sums are still stored (dropping money is worse), but they are not comparable against a threshold, and a rule reading revenue should say so.
     * @param {string} params.ordersAsOf - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. The instant the rolling windows were measured from. Pinned across a chunked refresh, so a multi-call pass cannot let the windows slide underneath it.
     * @param {string} params.computedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last written. The projection is materialized, so this is how stale the numbers are.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the projection row first appeared.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the row last changed. Unchanged numbers are not rewritten, so this can lag `computed_at`.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { avg_order_value?: string; avg_order_value_365d?: string; computed_at?: string; created_at?: string; currency?: string; currency_mixed?: string; first_order_at?: string; id?: string; last_order_at?: string; order_count?: string; order_count_30d?: string; order_count_365d?: string; order_count_90d?: string; orders_as_of?: string; organization_id?: string; revenue_30d?: string; revenue_365d?: string; revenue_90d?: string; revenue_total?: string; updated_at?: string }; items?: Models.OrganizationMetrics[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersOrganizationMetricsList(params?: { id?: string, organizationId?: string, orderCount?: number, orderCount30d?: number, orderCount90d?: number, orderCount365d?: number, revenueTotal?: number, revenue30d?: number, revenue90d?: number, revenue365d?: number, avgOrderValue?: number, avgOrderValue365d?: number, firstOrderAt?: string, lastOrderAt?: string, currency?: string, currencyMixed?: boolean, ordersAsOf?: string, computedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string }): Promise<{ filter?: { avg_order_value?: string; avg_order_value_365d?: string; computed_at?: string; created_at?: string; currency?: string; currency_mixed?: string; first_order_at?: string; id?: string; last_order_at?: string; order_count?: string; order_count_30d?: string; order_count_365d?: string; order_count_90d?: string; orders_as_of?: string; organization_id?: string; revenue_30d?: string; revenue_365d?: string; revenue_90d?: string; revenue_total?: string; updated_at?: string }; items?: Models.OrganizationMetrics[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * What an organization has BOUGHT, materialized into this app from the orders app: lifetime revenue, revenue over the last 30/90/365 days, order count, average order value, and the first and last order dates. Revenue lives in orders and may not be joined (ADR-0055: no cross-app foreign key, grant or view), so it is pulled on a schedule and stored here — one row per organization, all-zero for a company that never ordered, so that a "never bought anything" rule has something to match. The customer-value list: sort by `revenue_365d` for the best customers, filter `last_order_at` for the dormant ones. Every row carries `computed_at`, and a row is only as current as the last refresh — `GET /customers/organization_metrics/freshness` says how stale the set is before a number is shown to anybody.
     *
     * @param {string} id - Filter to rows whose `id` is exactly this value. Primary key of the projection row.
     * @param {string} organizationId - Read the metrics of one company.
     * @param {number} orderCount - Filter to rows whose `order_count` is exactly this value. Orders ever counted for this company.
     * @param {number} orderCount30d - Filter to rows whose `order_count_30d` is exactly this value. Orders in the 30 days before `orders_as_of`. A rolling window, not a calendar month.
     * @param {number} orderCount90d - Filter to rows whose `order_count_90d` is exactly this value. Orders in the 90 days before `orders_as_of`.
     * @param {number} orderCount365d - Filter to rows whose `order_count_365d` is exactly this value. Orders in the 365 days before `orders_as_of`.
     * @param {number} revenueTotal - Filter to rows whose `revenue_total` is exactly this value. Revenue ever counted, in `currency`. Which orders count is the orders app's decision, not this app's.
     * @param {number} revenue30d - Filter to rows whose `revenue_30d` is exactly this value. Revenue in the 30 days before `orders_as_of`.
     * @param {number} revenue90d - Filter to rows whose `revenue_90d` is exactly this value. Revenue in the 90 days before `orders_as_of`.
     * @param {number} revenue365d - Filter to rows whose `revenue_365d` is exactly this value. Revenue in the 365 days before `orders_as_of`. The usual "how big is this customer" number, and the one a key-account rule should read.
     * @param {number} avgOrderValue - Filter to rows whose `avg_order_value` is exactly this value. revenue_total / order_count, computed here from the sums rather than averaged upstream. Zero when there are no orders.
     * @param {number} avgOrderValue365d - Filter to rows whose `avg_order_value_365d` is exactly this value. revenue_365d / order_count_365d. Zero when there were none in the window.
     * @param {string} firstOrderAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company first ordered. Null if it never has — that is what makes it usable as "is this a customer at all?".
     * @param {string} lastOrderAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company last ordered. Null if it never has, which is why the virtual `days_since_last_order` rule field never matches those companies: use `last_order_at is_empty` for them.
     * @param {string} currency - Filter to rows whose `currency` is exactly this value. The single ISO 4217 currency all counted orders were in. NULL when there were none, and also when there were several — read `currency_mixed` to tell those two apart.
     * @param {boolean} currencyMixed - Filter to rows whose `currency_mixed` is exactly this value. True when this company ordered in more than one currency. The sums are still stored (dropping money is worse), but they are not comparable against a threshold, and a rule reading revenue should say so.
     * @param {string} ordersAsOf - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. The instant the rolling windows were measured from. Pinned across a chunked refresh, so a multi-call pass cannot let the windows slide underneath it.
     * @param {string} computedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last written. The projection is materialized, so this is how stale the numbers are.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the projection row first appeared.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the row last changed. Unchanged numbers are not rewritten, so this can lag `computed_at`.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { avg_order_value?: string; avg_order_value_365d?: string; computed_at?: string; created_at?: string; currency?: string; currency_mixed?: string; first_order_at?: string; id?: string; last_order_at?: string; order_count?: string; order_count_30d?: string; order_count_365d?: string; order_count_90d?: string; orders_as_of?: string; organization_id?: string; revenue_30d?: string; revenue_365d?: string; revenue_90d?: string; revenue_total?: string; updated_at?: string }; items?: Models.OrganizationMetrics[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationMetricsList(id?: string, organizationId?: string, orderCount?: number, orderCount30d?: number, orderCount90d?: number, orderCount365d?: number, revenueTotal?: number, revenue30d?: number, revenue90d?: number, revenue365d?: number, avgOrderValue?: number, avgOrderValue365d?: number, firstOrderAt?: string, lastOrderAt?: string, currency?: string, currencyMixed?: boolean, ordersAsOf?: string, computedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string): Promise<{ filter?: { avg_order_value?: string; avg_order_value_365d?: string; computed_at?: string; created_at?: string; currency?: string; currency_mixed?: string; first_order_at?: string; id?: string; last_order_at?: string; order_count?: string; order_count_30d?: string; order_count_365d?: string; order_count_90d?: string; orders_as_of?: string; organization_id?: string; revenue_30d?: string; revenue_365d?: string; revenue_90d?: string; revenue_total?: string; updated_at?: string }; items?: Models.OrganizationMetrics[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersOrganizationMetricsList(
        paramsOrFirst?: { id?: string, organizationId?: string, orderCount?: number, orderCount30d?: number, orderCount90d?: number, orderCount365d?: number, revenueTotal?: number, revenue30d?: number, revenue90d?: number, revenue365d?: number, avgOrderValue?: number, avgOrderValue365d?: number, firstOrderAt?: string, lastOrderAt?: string, currency?: string, currencyMixed?: boolean, ordersAsOf?: string, computedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string } | string,
        ...rest: [(string)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (number)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (number)?, (number)?, (string)?]    
    ): Promise<{ filter?: { avg_order_value?: string; avg_order_value_365d?: string; computed_at?: string; created_at?: string; currency?: string; currency_mixed?: string; first_order_at?: string; id?: string; last_order_at?: string; order_count?: string; order_count_30d?: string; order_count_365d?: string; order_count_90d?: string; orders_as_of?: string; organization_id?: string; revenue_30d?: string; revenue_365d?: string; revenue_90d?: string; revenue_total?: string; updated_at?: string }; items?: Models.OrganizationMetrics[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { id?: string, organizationId?: string, orderCount?: number, orderCount30d?: number, orderCount90d?: number, orderCount365d?: number, revenueTotal?: number, revenue30d?: number, revenue90d?: number, revenue365d?: number, avgOrderValue?: number, avgOrderValue365d?: number, firstOrderAt?: string, lastOrderAt?: string, currency?: string, currencyMixed?: boolean, ordersAsOf?: string, computedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, organizationId?: string, orderCount?: number, orderCount30d?: number, orderCount90d?: number, orderCount365d?: number, revenueTotal?: number, revenue30d?: number, revenue90d?: number, revenue365d?: number, avgOrderValue?: number, avgOrderValue365d?: number, firstOrderAt?: string, lastOrderAt?: string, currency?: string, currencyMixed?: boolean, ordersAsOf?: string, computedAt?: string, createdAt?: string, updatedAt?: string, limit?: number, offset?: number, order?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                organizationId: rest[0] as string,
                orderCount: rest[1] as number,
                orderCount30d: rest[2] as number,
                orderCount90d: rest[3] as number,
                orderCount365d: rest[4] as number,
                revenueTotal: rest[5] as number,
                revenue30d: rest[6] as number,
                revenue90d: rest[7] as number,
                revenue365d: rest[8] as number,
                avgOrderValue: rest[9] as number,
                avgOrderValue365d: rest[10] as number,
                firstOrderAt: rest[11] as string,
                lastOrderAt: rest[12] as string,
                currency: rest[13] as string,
                currencyMixed: rest[14] as boolean,
                ordersAsOf: rest[15] as string,
                computedAt: rest[16] as string,
                createdAt: rest[17] as string,
                updatedAt: rest[18] as string,
                limit: rest[19] as number,
                offset: rest[20] as number,
                order: rest[21] as string            
            };
        }
        
        const id = params.id;
        const organizationId = params.organizationId;
        const orderCount = params.orderCount;
        const orderCount30d = params.orderCount30d;
        const orderCount90d = params.orderCount90d;
        const orderCount365d = params.orderCount365d;
        const revenueTotal = params.revenueTotal;
        const revenue30d = params.revenue30d;
        const revenue90d = params.revenue90d;
        const revenue365d = params.revenue365d;
        const avgOrderValue = params.avgOrderValue;
        const avgOrderValue365d = params.avgOrderValue365d;
        const firstOrderAt = params.firstOrderAt;
        const lastOrderAt = params.lastOrderAt;
        const currency = params.currency;
        const currencyMixed = params.currencyMixed;
        const ordersAsOf = params.ordersAsOf;
        const computedAt = params.computedAt;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;


        const apiPath = '/v1/customers/organization_metrics';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "organization_id", organizationId);
        Client.appendQuery(uri, "order_count", orderCount);
        Client.appendQuery(uri, "order_count_30d", orderCount30d);
        Client.appendQuery(uri, "order_count_90d", orderCount90d);
        Client.appendQuery(uri, "order_count_365d", orderCount365d);
        Client.appendQuery(uri, "revenue_total", revenueTotal);
        Client.appendQuery(uri, "revenue_30d", revenue30d);
        Client.appendQuery(uri, "revenue_90d", revenue90d);
        Client.appendQuery(uri, "revenue_365d", revenue365d);
        Client.appendQuery(uri, "avg_order_value", avgOrderValue);
        Client.appendQuery(uri, "avg_order_value_365d", avgOrderValue365d);
        Client.appendQuery(uri, "first_order_at", firstOrderAt);
        Client.appendQuery(uri, "last_order_at", lastOrderAt);
        Client.appendQuery(uri, "currency", currency);
        Client.appendQuery(uri, "currency_mixed", currencyMixed);
        Client.appendQuery(uri, "orders_as_of", ordersAsOf);
        Client.appendQuery(uri, "computed_at", computedAt);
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
     * The projection is materialized, so it is only as true as its last refresh. This is that fact as one answer: the OLDEST computed_at in the table (the floor, not an average), the anchor those numbers were measured from, and how many organizations are not covered at all yet.
     *
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationMetricsFreshness>}
     */
    customersOrganizationMetricsFreshness(): Promise<Models.OrganizationMetricsFreshness> {

        const apiPath = '/v1/customers/organization_metrics/freshness';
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
     * Revenue lives in the orders app and cannot be joined (ADR-0055: no cross-app FK, grant or view), so it is PULLED: this route walks organizations in id order, asks orders.reports.customer-rollup about a batch of them at a time and materializes the answer into organization_metrics — one row per organization, all-zero for those that never ordered, so that 'never bought' rules match something. Rows are only rewritten when a value actually changed, so a routine refresh costs almost no writes. Bounded by a wall-clock budget below the gateway's upstream timeout: while 'done' is false, POST again with the returned 'cursor' AND 'as_of' (pinning as_of is what stops the rolling windows sliding during a multi-call refresh). 'organization_ids' refreshes exactly those organizations in a single call — the targeted path after a customer ordered.
     *
     * @param {string} params.asOf - Anchor for the rolling windows — pass back the value the previous call returned.
     * @param {string} params.cursor - Continue an unfinished refresh: the value the previous call returned, verbatim. It is the id of the last organization processed, so only a value this API handed out ever resolves.
     * @param {string[]} params.organizationIds - Refresh exactly these organizations in one call instead of walking all of them.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationMetricsRefreshResponse>}
     */
    customersOrganizationMetricsRefresh(params?: { asOf?: string, cursor?: string, organizationIds?: string[], idempotencyKey?: string }): Promise<Models.OrganizationMetricsRefreshResponse>;
    /**
     * Revenue lives in the orders app and cannot be joined (ADR-0055: no cross-app FK, grant or view), so it is PULLED: this route walks organizations in id order, asks orders.reports.customer-rollup about a batch of them at a time and materializes the answer into organization_metrics — one row per organization, all-zero for those that never ordered, so that 'never bought' rules match something. Rows are only rewritten when a value actually changed, so a routine refresh costs almost no writes. Bounded by a wall-clock budget below the gateway's upstream timeout: while 'done' is false, POST again with the returned 'cursor' AND 'as_of' (pinning as_of is what stops the rolling windows sliding during a multi-call refresh). 'organization_ids' refreshes exactly those organizations in a single call — the targeted path after a customer ordered.
     *
     * @param {string} asOf - Anchor for the rolling windows — pass back the value the previous call returned.
     * @param {string} cursor - Continue an unfinished refresh: the value the previous call returned, verbatim. It is the id of the last organization processed, so only a value this API handed out ever resolves.
     * @param {string[]} organizationIds - Refresh exactly these organizations in one call instead of walking all of them.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationMetricsRefreshResponse>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationMetricsRefresh(asOf?: string, cursor?: string, organizationIds?: string[], idempotencyKey?: string): Promise<Models.OrganizationMetricsRefreshResponse>;
    customersOrganizationMetricsRefresh(
        paramsOrFirst?: { asOf?: string, cursor?: string, organizationIds?: string[], idempotencyKey?: string } | string,
        ...rest: [(string)?, (string[])?, (string)?]    
    ): Promise<Models.OrganizationMetricsRefreshResponse> {
        let params: { asOf?: string, cursor?: string, organizationIds?: string[], idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { asOf?: string, cursor?: string, organizationIds?: string[], idempotencyKey?: string };
        } else {
            params = {
                asOf: paramsOrFirst as string,
                cursor: rest[0] as string,
                organizationIds: rest[1] as string[],
                idempotencyKey: rest[2] as string            
            };
        }
        
        const asOf = params.asOf;
        const cursor = params.cursor;
        const organizationIds = params.organizationIds;
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/customers/organization_metrics/refresh';
        const apiPayload: Payload = {};
        if (typeof asOf !== 'undefined') {
            apiPayload['as_of'] = asOf;
        }
        if (typeof cursor !== 'undefined') {
            apiPayload['cursor'] = cursor;
        }
        if (typeof organizationIds !== 'undefined') {
            apiPayload['organization_ids'] = organizationIds;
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
     * What an organization has BOUGHT, materialized into this app from the orders app: lifetime revenue, revenue over the last 30/90/365 days, order count, average order value, and the first and last order dates. Revenue lives in orders and may not be joined (ADR-0055: no cross-app foreign key, grant or view), so it is pulled on a schedule and stored here — one row per organization, all-zero for a company that never ordered, so that a "never bought anything" rule has something to match. One company's numbers by the metrics row id. All zeroes mean the company has never ordered, not that the projection is missing — a missing row means the refresh has not reached that company yet.
     *
     * @param {string} params.id - The organization metrics row to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationMetrics>}
     */
    customersOrganizationMetricsGet(params: { id: string }): Promise<Models.OrganizationMetrics>;
    /**
     * What an organization has BOUGHT, materialized into this app from the orders app: lifetime revenue, revenue over the last 30/90/365 days, order count, average order value, and the first and last order dates. Revenue lives in orders and may not be joined (ADR-0055: no cross-app foreign key, grant or view), so it is pulled on a schedule and stored here — one row per organization, all-zero for a company that never ordered, so that a "never bought anything" rule has something to match. One company's numbers by the metrics row id. All zeroes mean the company has never ordered, not that the projection is missing — a missing row means the refresh has not reached that company yet.
     *
     * @param {string} id - The organization metrics row to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationMetrics>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationMetricsGet(id: string): Promise<Models.OrganizationMetrics>;
    customersOrganizationMetricsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.OrganizationMetrics> {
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

        const apiPath = '/v1/customers/organization_metrics/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. The company list a sales or service desk works from, and the read a segment rule is written against. Every column of the table is a filter and the page is `limit`/`offset`/`order` — including the two that are constantly confused: `status` is ACCESS (active or blocked) and `lifecycle_stage` is the sales PIPELINE, so filtering the wrong one answers with the wrong companies rather than with an error. A SALES USER is answered only the organizations in their data scope for `revenexx.customers.organizations.read` (own customers, the team's, or all, as their roles say): any other one is absent from a list and its total, and a 404 at its address. Without `revenexx.customers.credit.read` the payment terms, credit limit and mode, balances, credit figures and blocks are left out of each organization.
     *
     * @param {string} params.id - Filter to exactly one company. `GET /customers/organizations/{id}` is the direct form; this exists because the list honours it too.
     * @param {string} params.name - Filter by the EXACT company name — this is an equality, not a search. There is no substring or fuzzy match on this API.
     * @param {string} params.vatId - Look a company up by its VAT id — the check an integration runs before founding a duplicate.
     * @param {string} params.branche - Filter by exact industry. Free text a merchant typed, matched exactly and case-sensitively — 'Maschinenbau' does not find 'maschinenbau', and there is no substring search to fall back on.
     * @param {string} params.customerNumber - Look a company up by its ERP number — the lookup an ERP integration and a service desk both start from. Exact match; the real numbers come from the merchant, so the example here resolves nowhere.
     * @param {string} params.claimedCustomerNumber - Filter to rows whose `claimed_customer_number` is exactly this value. The customer number the buyer SAID they already have when they registered and founded this company — a claim for the merchant to check, never a link. Written where the market's `registration_customer_number_target` is `claimed` (the default), and where it is `customer_number` but another company already holds the number. It is not `customer_number`: it is not unique, not a sign-in identifier and not what an ERP joins on, so a registration naming a number that exists neither learns so nor lands on that customer. Once the merchant has checked it, they set `customer_number` themselves. Null when the buyer named none, and for every company not founded by a registration.
     * @param {CustomersOrganizationsListStatus} params.status - Filter by status — access, not pipeline.
     * @param {string} params.blockReason - Filter to rows whose `block_reason` is exactly this value. Why the order block was set, in the words the merchant chose it in and the tenant's default language — set by POST …/block, cleared when the block is lifted. Null while the company may order.
     * @param {string} params.blockNote - Filter to rows whose `block_note` is exactly this value. What the merchant noted with the block: what happened, and when it may be lifted. Null when nothing was noted.
     * @param {string} params.blockedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order block was set. Null while the company may order.
     * @param {string} params.blockedBy - Filter to rows whose `blocked_by` is exactly this value. Who set the order block, as the caller named them. Null while the company may order, or when nobody was named.
     * @param {string} params.lifecycleStage - Filter by pipeline stage. One of the tenant's own stages (GET /customers/lifecycle-stages); a fresh install starts with lead, prospect, customer, churned.
     * @param {string} params.paymentTerms - Filter to rows whose `payment_terms` is exactly this value. When this company has to pay — one of the tenant's own terms (GET /customers/payment-terms, seeded with prepayment, direct_debit, net_7/14/30/60/90). Null means nothing was agreed and the order flow falls back to the market's `default_payment_terms`. This is a commercial term, not a payment method: HOW they pay is the payments app's business.
     * @param {CreditLimitMode} params.creditLimitMode - Filter to rows whose `credit_limit_mode` is exactly this value. Whether this company buys on credit, and how far: 'unset' (nobody decided — whoever checks credit applies its own fallback), 'limited' (open receivables up to `credit_limit`) or 'unlimited' (no ceiling, by decision). The mode is the decision; the amount exists only for 'limited'.
     * @param {number} params.creditLimit - Filter to rows whose `credit_limit` is exactly this value. Ceiling on open receivables in the market's currency, and one of the inputs that decide whether an order is accepted at all. Set exactly when `credit_limit_mode` is 'limited', and then above 0; null otherwise — read the mode, never the null, to know whether there is a ceiling.
     * @param {number} params.balance - Filter to rows whose `balance` is exactly this value. What this company owes right now, in the market's currency, as its accounting system last reported it — the figure a credit limit is compared against, and the reason the limit could check nothing on its own. A COPY, never a live read: this app asks no accounting system anything, so the number is exactly as old as `source_synced_at` says and the tenant's `credit_check_max_age_hours` setting says how old is too old. Null means no source has ever reported one, which is NOT a balance of zero — reading it as nothing owed is the mistake this column exists to prevent. A negative figure is a credit balance.
     * @param {number} params.balanceDue - Filter to rows whose `balance_due` is exactly this value. How much of `balance` is already OVERDUE, in the same currency and from the same report. The difference between warning a customer and blocking one: a company at its limit with nothing overdue is buying normally, and one below its limit with an unpaid invoice from March is not. Null means no source has reported it; zero means nothing is overdue, and the two are not the same answer.
     * @param {number} params.creditAvailable - Filter to rows whose `credit_available` is exactly this value. What the company may still buy on credit: `credit_limit` minus `balance`. Generated by the database, never written. Null where no limit is set.
     * @param {number} params.creditUtilisation - Filter to rows whose `credit_utilisation` is exactly this value. How much of the credit limit the open balance uses, in whole percent. Generated by the database, never written. Null where no limit is set.
     * @param {string} params.priceList - Filter to rows whose `price_list` is exactly this value. Code of the price list this company buys on — plain text pointing into the prices app. ADR-0055 forbids the cross-app foreign key, so nothing here checks it: a code that names no list simply prices nothing. `standard` is the list the prices app seeds on install.
     * @param {ShippingAdvice} params.shippingAdvice - Filter by whether a part delivery is accepted. `complete` is the set of companies whose orders may not be split, which is what a warehouse wanting to know its constrained customers asks for.
     * @param {string} params.locationCode - Filter to the companies served out of one warehouse. Exact match on the code the inventories app owns; the real codes come from the merchant, so the example here resolves nowhere.
     * @param {boolean} params.deliveryBlock - Filter to companies whose shipments are stopped.
     * @param {string} params.deliveryBlockReason - Filter to rows whose `delivery_block_reason` is exactly this value. Why the delivery block was set, in the tenant's default language. Null while shipments go out.
     * @param {string} params.deliveryBlockedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the delivery block was set. Null while shipments go out.
     * @param {string} params.deliveryBlockedBy - Filter to rows whose `delivery_blocked_by` is exactly this value. Who set the delivery block. Null while shipments go out, or when nobody was named.
     * @param {string} params.primaryContactId - Filter to rows whose `primary_contact_id` is exactly this value. The main contact: the one person of the company marked `is_primary`. Derived and never written — POST …/set-primary-contact moves it. Null while the company has none.
     * @param {string} params.parentOrganizationId - Filter to rows whose `parent_organization_id` is exactly this value. The head office of a group, when this company is one of its subsidiaries. A reference inside this app; deleting the head office sets it null.
     * @param {string} params.city - Filter to rows whose `city` is exactly this value. The city the company is listed under: its default billing address's, else any default address's, else its first address's. Derived and never written. Null without an address.
     * @param {string} params.accountManagerName - Filter to rows whose `account_manager_name` is exactly this value. The name of the company's responsible sales rep, as the sales-reps app has it. A copy, refreshed when POST …/set-account-manager names one and by POST /customers/derived/refresh; null while nobody is responsible or the copy was never made.
     * @param {number} params.revenue365d - Filter to rows whose `revenue_365d` is exactly this value. Revenue of the last 365 days, copied from the metrics projection so the company list can show it. Never written; as fresh as the projection.
     * @param {string} params.lastOrderAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the company last ordered, copied from the metrics projection. Never written; null when it never ordered.
     * @param {string} params.externalTeamId - Find the organization behind a platform team id. The reverse of the mirror, and the way an auth-side id becomes a customer record.
     * @param {string} params.externalId - Filter to rows whose `external_id` is exactly this value. The key this company has in the system that OWNS it — the ERP's own key for the customer, not the number a human quotes (that is `customer_number`). Often a GUID; it is stored verbatim, whatever shape the source uses. Unique per tenant where set, so an import upserts on it instead of matching on a name. Null for a company the shop itself created.
     * @param {string} params.sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} params.deletedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company was moved to the trash, or null while it is live. A company in the trash is left out of every list unless `trashed` asks for it, cannot sign in or be signed in for, and is deleted for good by a second DELETE or by the daily purge.
     * @param {string} params.deletedBy - Filter to rows whose `deleted_by` is exactly this value. Who moved it to the trash, as the platform named them — an email, or `system`. Null while it is live.
     * @param {string} params.deletedById - Filter to rows whose `deleted_by_id` is exactly this value. The platform subject of whoever moved it to the trash. Kept beside the name so the person can be pseudonymised later without losing who acted. Null while it is live, and for the system.
     * @param {string} params.trashBatch - Filter to rows whose `trash_batch` is exactly this value. The trash action this record went with. An organization and the contacts it took along share one; a restore brings back exactly the records that carry it.
     * @param {string} params.purgeAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the daily purge deletes it for good unless it is restored first: `deleted_at` plus the tenant's trash retention (30 days unless the tenant says otherwise). Null while it is live, and while the tenant has switched the automatic purge off.
     * @param {string} params.purgeBlockedReason - Filter to rows whose `purge_blocked_reason` is exactly this value. Why the purge could not delete it for good — an open order, a quote, a price list another app still holds. Null when nothing stopped it. Cleared by a restore.
     * @param {string} params.createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company record was created in this app. Not when the customer relationship began — an ERP import creates decade-old customers today.
     * @param {string} params.updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {Trashed} params.trashed - Whether the trash is part of the answer. `exclude` (the default) leaves records in the trash out, `only` answers the trash itself, `include` both. A call acting for a buyer is always `exclude`.
     * @param {number} params.limit - Page size (default 50, max 200).
     * @param {number} params.offset - Row offset for pagination (default 0).
     * @param {string} params.order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @param {string} params.customerGroup - Filter by customer group, a code of the tenant's customer groups (GET /customers/customer-groups).
     * @param {string} params.legalForm - Filter to rows whose `legal_form` is exactly this value. The company's legal form: a code of the tenant's legal forms (GET /customers/legal-forms, or the vocabulary `legal-forms`), or null. Seeded with nothing. A registration may pick one, and the company's own people may change it. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { account_manager_name?: string; balance?: string; balance_due?: string; block_note?: string; block_reason?: string; blocked_at?: string; blocked_by?: string; branche?: string; city?: string; claimed_customer_number?: string; created_at?: string; credit_available?: string; credit_limit?: string; credit_limit_mode?: string; credit_utilisation?: string; customer_group?: string; customer_number?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; delivery_block?: string; delivery_block_reason?: string; delivery_blocked_at?: string; delivery_blocked_by?: string; external_id?: string; external_team_id?: string; id?: string; last_order_at?: string; legal_form?: string; lifecycle_stage?: string; location_code?: string; name?: string; parent_organization_id?: string; payment_terms?: string; price_list?: string; primary_contact_id?: string; purge_at?: string; purge_blocked_reason?: string; revenue_365d?: string; shipping_advice?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; vat_id?: string }; items?: Models.Organization[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     */
    customersOrganizationsList(params?: { id?: string, name?: string, vatId?: string, branche?: string, customerNumber?: string, claimedCustomerNumber?: string, status?: CustomersOrganizationsListStatus, blockReason?: string, blockNote?: string, blockedAt?: string, blockedBy?: string, lifecycleStage?: string, paymentTerms?: string, creditLimitMode?: CreditLimitMode, creditLimit?: number, balance?: number, balanceDue?: number, creditAvailable?: number, creditUtilisation?: number, priceList?: string, shippingAdvice?: ShippingAdvice, locationCode?: string, deliveryBlock?: boolean, deliveryBlockReason?: string, deliveryBlockedAt?: string, deliveryBlockedBy?: string, primaryContactId?: string, parentOrganizationId?: string, city?: string, accountManagerName?: string, revenue365d?: number, lastOrderAt?: string, externalTeamId?: string, externalId?: string, sourceSyncedAt?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeAt?: string, purgeBlockedReason?: string, createdAt?: string, updatedAt?: string, trashed?: Trashed, limit?: number, offset?: number, order?: string, customerGroup?: string, legalForm?: string }): Promise<{ filter?: { account_manager_name?: string; balance?: string; balance_due?: string; block_note?: string; block_reason?: string; blocked_at?: string; blocked_by?: string; branche?: string; city?: string; claimed_customer_number?: string; created_at?: string; credit_available?: string; credit_limit?: string; credit_limit_mode?: string; credit_utilisation?: string; customer_group?: string; customer_number?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; delivery_block?: string; delivery_block_reason?: string; delivery_blocked_at?: string; delivery_blocked_by?: string; external_id?: string; external_team_id?: string; id?: string; last_order_at?: string; legal_form?: string; lifecycle_stage?: string; location_code?: string; name?: string; parent_organization_id?: string; payment_terms?: string; price_list?: string; primary_contact_id?: string; purge_at?: string; purge_blocked_reason?: string; revenue_365d?: string; shipping_advice?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; vat_id?: string }; items?: Models.Organization[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    /**
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. The company list a sales or service desk works from, and the read a segment rule is written against. Every column of the table is a filter and the page is `limit`/`offset`/`order` — including the two that are constantly confused: `status` is ACCESS (active or blocked) and `lifecycle_stage` is the sales PIPELINE, so filtering the wrong one answers with the wrong companies rather than with an error. A SALES USER is answered only the organizations in their data scope for `revenexx.customers.organizations.read` (own customers, the team's, or all, as their roles say): any other one is absent from a list and its total, and a 404 at its address. Without `revenexx.customers.credit.read` the payment terms, credit limit and mode, balances, credit figures and blocks are left out of each organization.
     *
     * @param {string} id - Filter to exactly one company. `GET /customers/organizations/{id}` is the direct form; this exists because the list honours it too.
     * @param {string} name - Filter by the EXACT company name — this is an equality, not a search. There is no substring or fuzzy match on this API.
     * @param {string} vatId - Look a company up by its VAT id — the check an integration runs before founding a duplicate.
     * @param {string} branche - Filter by exact industry. Free text a merchant typed, matched exactly and case-sensitively — 'Maschinenbau' does not find 'maschinenbau', and there is no substring search to fall back on.
     * @param {string} customerNumber - Look a company up by its ERP number — the lookup an ERP integration and a service desk both start from. Exact match; the real numbers come from the merchant, so the example here resolves nowhere.
     * @param {string} claimedCustomerNumber - Filter to rows whose `claimed_customer_number` is exactly this value. The customer number the buyer SAID they already have when they registered and founded this company — a claim for the merchant to check, never a link. Written where the market's `registration_customer_number_target` is `claimed` (the default), and where it is `customer_number` but another company already holds the number. It is not `customer_number`: it is not unique, not a sign-in identifier and not what an ERP joins on, so a registration naming a number that exists neither learns so nor lands on that customer. Once the merchant has checked it, they set `customer_number` themselves. Null when the buyer named none, and for every company not founded by a registration.
     * @param {CustomersOrganizationsListStatus} status - Filter by status — access, not pipeline.
     * @param {string} blockReason - Filter to rows whose `block_reason` is exactly this value. Why the order block was set, in the words the merchant chose it in and the tenant's default language — set by POST …/block, cleared when the block is lifted. Null while the company may order.
     * @param {string} blockNote - Filter to rows whose `block_note` is exactly this value. What the merchant noted with the block: what happened, and when it may be lifted. Null when nothing was noted.
     * @param {string} blockedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the order block was set. Null while the company may order.
     * @param {string} blockedBy - Filter to rows whose `blocked_by` is exactly this value. Who set the order block, as the caller named them. Null while the company may order, or when nobody was named.
     * @param {string} lifecycleStage - Filter by pipeline stage. One of the tenant's own stages (GET /customers/lifecycle-stages); a fresh install starts with lead, prospect, customer, churned.
     * @param {string} paymentTerms - Filter to rows whose `payment_terms` is exactly this value. When this company has to pay — one of the tenant's own terms (GET /customers/payment-terms, seeded with prepayment, direct_debit, net_7/14/30/60/90). Null means nothing was agreed and the order flow falls back to the market's `default_payment_terms`. This is a commercial term, not a payment method: HOW they pay is the payments app's business.
     * @param {CreditLimitMode} creditLimitMode - Filter to rows whose `credit_limit_mode` is exactly this value. Whether this company buys on credit, and how far: 'unset' (nobody decided — whoever checks credit applies its own fallback), 'limited' (open receivables up to `credit_limit`) or 'unlimited' (no ceiling, by decision). The mode is the decision; the amount exists only for 'limited'.
     * @param {number} creditLimit - Filter to rows whose `credit_limit` is exactly this value. Ceiling on open receivables in the market's currency, and one of the inputs that decide whether an order is accepted at all. Set exactly when `credit_limit_mode` is 'limited', and then above 0; null otherwise — read the mode, never the null, to know whether there is a ceiling.
     * @param {number} balance - Filter to rows whose `balance` is exactly this value. What this company owes right now, in the market's currency, as its accounting system last reported it — the figure a credit limit is compared against, and the reason the limit could check nothing on its own. A COPY, never a live read: this app asks no accounting system anything, so the number is exactly as old as `source_synced_at` says and the tenant's `credit_check_max_age_hours` setting says how old is too old. Null means no source has ever reported one, which is NOT a balance of zero — reading it as nothing owed is the mistake this column exists to prevent. A negative figure is a credit balance.
     * @param {number} balanceDue - Filter to rows whose `balance_due` is exactly this value. How much of `balance` is already OVERDUE, in the same currency and from the same report. The difference between warning a customer and blocking one: a company at its limit with nothing overdue is buying normally, and one below its limit with an unpaid invoice from March is not. Null means no source has reported it; zero means nothing is overdue, and the two are not the same answer.
     * @param {number} creditAvailable - Filter to rows whose `credit_available` is exactly this value. What the company may still buy on credit: `credit_limit` minus `balance`. Generated by the database, never written. Null where no limit is set.
     * @param {number} creditUtilisation - Filter to rows whose `credit_utilisation` is exactly this value. How much of the credit limit the open balance uses, in whole percent. Generated by the database, never written. Null where no limit is set.
     * @param {string} priceList - Filter to rows whose `price_list` is exactly this value. Code of the price list this company buys on — plain text pointing into the prices app. ADR-0055 forbids the cross-app foreign key, so nothing here checks it: a code that names no list simply prices nothing. `standard` is the list the prices app seeds on install.
     * @param {ShippingAdvice} shippingAdvice - Filter by whether a part delivery is accepted. `complete` is the set of companies whose orders may not be split, which is what a warehouse wanting to know its constrained customers asks for.
     * @param {string} locationCode - Filter to the companies served out of one warehouse. Exact match on the code the inventories app owns; the real codes come from the merchant, so the example here resolves nowhere.
     * @param {boolean} deliveryBlock - Filter to companies whose shipments are stopped.
     * @param {string} deliveryBlockReason - Filter to rows whose `delivery_block_reason` is exactly this value. Why the delivery block was set, in the tenant's default language. Null while shipments go out.
     * @param {string} deliveryBlockedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the delivery block was set. Null while shipments go out.
     * @param {string} deliveryBlockedBy - Filter to rows whose `delivery_blocked_by` is exactly this value. Who set the delivery block. Null while shipments go out, or when nobody was named.
     * @param {string} primaryContactId - Filter to rows whose `primary_contact_id` is exactly this value. The main contact: the one person of the company marked `is_primary`. Derived and never written — POST …/set-primary-contact moves it. Null while the company has none.
     * @param {string} parentOrganizationId - Filter to rows whose `parent_organization_id` is exactly this value. The head office of a group, when this company is one of its subsidiaries. A reference inside this app; deleting the head office sets it null.
     * @param {string} city - Filter to rows whose `city` is exactly this value. The city the company is listed under: its default billing address's, else any default address's, else its first address's. Derived and never written. Null without an address.
     * @param {string} accountManagerName - Filter to rows whose `account_manager_name` is exactly this value. The name of the company's responsible sales rep, as the sales-reps app has it. A copy, refreshed when POST …/set-account-manager names one and by POST /customers/derived/refresh; null while nobody is responsible or the copy was never made.
     * @param {number} revenue365d - Filter to rows whose `revenue_365d` is exactly this value. Revenue of the last 365 days, copied from the metrics projection so the company list can show it. Never written; as fresh as the projection.
     * @param {string} lastOrderAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the company last ordered, copied from the metrics projection. Never written; null when it never ordered.
     * @param {string} externalTeamId - Find the organization behind a platform team id. The reverse of the mirror, and the way an auth-side id becomes a customer record.
     * @param {string} externalId - Filter to rows whose `external_id` is exactly this value. The key this company has in the system that OWNS it — the ERP's own key for the customer, not the number a human quotes (that is `customer_number`). Often a GUID; it is stored verbatim, whatever shape the source uses. Unique per tenant where set, so an import upserts on it instead of matching on a name. Null for a company the shop itself created.
     * @param {string} sourceSyncedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this row was last confirmed against its source. What a delta run asks for changes since, and what tells an operator that a feed has gone quiet — a row edited in the Cockpit does not touch it, because it says when the SOURCE was last seen, not when the row changed. Null for a row no source owns.
     * @param {string} deletedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company was moved to the trash, or null while it is live. A company in the trash is left out of every list unless `trashed` asks for it, cannot sign in or be signed in for, and is deleted for good by a second DELETE or by the daily purge.
     * @param {string} deletedBy - Filter to rows whose `deleted_by` is exactly this value. Who moved it to the trash, as the platform named them — an email, or `system`. Null while it is live.
     * @param {string} deletedById - Filter to rows whose `deleted_by_id` is exactly this value. The platform subject of whoever moved it to the trash. Kept beside the name so the person can be pseudonymised later without losing who acted. Null while it is live, and for the system.
     * @param {string} trashBatch - Filter to rows whose `trash_batch` is exactly this value. The trash action this record went with. An organization and the contacts it took along share one; a restore brings back exactly the records that carry it.
     * @param {string} purgeAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When the daily purge deletes it for good unless it is restored first: `deleted_at` plus the tenant's trash retention (30 days unless the tenant says otherwise). Null while it is live, and while the tenant has switched the automatic purge off.
     * @param {string} purgeBlockedReason - Filter to rows whose `purge_blocked_reason` is exactly this value. Why the purge could not delete it for good — an open order, a quote, a price list another app still holds. Null when nothing stopped it. Cleared by a restore.
     * @param {string} createdAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When this company record was created in this app. Not when the customer relationship began — an ERP import creates decade-old customers today.
     * @param {string} updatedAt - Exact timestamp equality — this API has no range filter. To bound a period, sort with `order` and page. When any column of this row last changed.
     * @param {Trashed} trashed - Whether the trash is part of the answer. `exclude` (the default) leaves records in the trash out, `only` answers the trash itself, `include` both. A call acting for a buyer is always `exclude`.
     * @param {number} limit - Page size (default 50, max 200).
     * @param {number} offset - Row offset for pagination (default 0).
     * @param {string} order - Sort by one column: 'column' | 'column.asc' | 'column.desc'. A bare column sorts ascending. Anything else is refused with 400.
     * @param {string} customerGroup - Filter by customer group, a code of the tenant's customer groups (GET /customers/customer-groups).
     * @param {string} legalForm - Filter to rows whose `legal_form` is exactly this value. The company's legal form: a code of the tenant's legal forms (GET /customers/legal-forms, or the vocabulary `legal-forms`), or null. Seeded with nothing. A registration may pick one, and the company's own people may change it. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @throws {RevenexxException}
     * @returns {Promise<{ filter?: { account_manager_name?: string; balance?: string; balance_due?: string; block_note?: string; block_reason?: string; blocked_at?: string; blocked_by?: string; branche?: string; city?: string; claimed_customer_number?: string; created_at?: string; credit_available?: string; credit_limit?: string; credit_limit_mode?: string; credit_utilisation?: string; customer_group?: string; customer_number?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; delivery_block?: string; delivery_block_reason?: string; delivery_blocked_at?: string; delivery_blocked_by?: string; external_id?: string; external_team_id?: string; id?: string; last_order_at?: string; legal_form?: string; lifecycle_stage?: string; location_code?: string; name?: string; parent_organization_id?: string; payment_terms?: string; price_list?: string; primary_contact_id?: string; purge_at?: string; purge_blocked_reason?: string; revenue_365d?: string; shipping_advice?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; vat_id?: string }; items?: Models.Organization[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsList(id?: string, name?: string, vatId?: string, branche?: string, customerNumber?: string, claimedCustomerNumber?: string, status?: CustomersOrganizationsListStatus, blockReason?: string, blockNote?: string, blockedAt?: string, blockedBy?: string, lifecycleStage?: string, paymentTerms?: string, creditLimitMode?: CreditLimitMode, creditLimit?: number, balance?: number, balanceDue?: number, creditAvailable?: number, creditUtilisation?: number, priceList?: string, shippingAdvice?: ShippingAdvice, locationCode?: string, deliveryBlock?: boolean, deliveryBlockReason?: string, deliveryBlockedAt?: string, deliveryBlockedBy?: string, primaryContactId?: string, parentOrganizationId?: string, city?: string, accountManagerName?: string, revenue365d?: number, lastOrderAt?: string, externalTeamId?: string, externalId?: string, sourceSyncedAt?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeAt?: string, purgeBlockedReason?: string, createdAt?: string, updatedAt?: string, trashed?: Trashed, limit?: number, offset?: number, order?: string, customerGroup?: string, legalForm?: string): Promise<{ filter?: { account_manager_name?: string; balance?: string; balance_due?: string; block_note?: string; block_reason?: string; blocked_at?: string; blocked_by?: string; branche?: string; city?: string; claimed_customer_number?: string; created_at?: string; credit_available?: string; credit_limit?: string; credit_limit_mode?: string; credit_utilisation?: string; customer_group?: string; customer_number?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; delivery_block?: string; delivery_block_reason?: string; delivery_blocked_at?: string; delivery_blocked_by?: string; external_id?: string; external_team_id?: string; id?: string; last_order_at?: string; legal_form?: string; lifecycle_stage?: string; location_code?: string; name?: string; parent_organization_id?: string; payment_terms?: string; price_list?: string; primary_contact_id?: string; purge_at?: string; purge_blocked_reason?: string; revenue_365d?: string; shipping_advice?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; vat_id?: string }; items?: Models.Organization[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }>;
    customersOrganizationsList(
        paramsOrFirst?: { id?: string, name?: string, vatId?: string, branche?: string, customerNumber?: string, claimedCustomerNumber?: string, status?: CustomersOrganizationsListStatus, blockReason?: string, blockNote?: string, blockedAt?: string, blockedBy?: string, lifecycleStage?: string, paymentTerms?: string, creditLimitMode?: CreditLimitMode, creditLimit?: number, balance?: number, balanceDue?: number, creditAvailable?: number, creditUtilisation?: number, priceList?: string, shippingAdvice?: ShippingAdvice, locationCode?: string, deliveryBlock?: boolean, deliveryBlockReason?: string, deliveryBlockedAt?: string, deliveryBlockedBy?: string, primaryContactId?: string, parentOrganizationId?: string, city?: string, accountManagerName?: string, revenue365d?: number, lastOrderAt?: string, externalTeamId?: string, externalId?: string, sourceSyncedAt?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeAt?: string, purgeBlockedReason?: string, createdAt?: string, updatedAt?: string, trashed?: Trashed, limit?: number, offset?: number, order?: string, customerGroup?: string, legalForm?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (CustomersOrganizationsListStatus)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (CreditLimitMode)?, (number)?, (number)?, (number)?, (number)?, (number)?, (string)?, (ShippingAdvice)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (number)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (Trashed)?, (number)?, (number)?, (string)?, (string)?, (string)?]    
    ): Promise<{ filter?: { account_manager_name?: string; balance?: string; balance_due?: string; block_note?: string; block_reason?: string; blocked_at?: string; blocked_by?: string; branche?: string; city?: string; claimed_customer_number?: string; created_at?: string; credit_available?: string; credit_limit?: string; credit_limit_mode?: string; credit_utilisation?: string; customer_group?: string; customer_number?: string; deleted_at?: string; deleted_by?: string; deleted_by_id?: string; delivery_block?: string; delivery_block_reason?: string; delivery_blocked_at?: string; delivery_blocked_by?: string; external_id?: string; external_team_id?: string; id?: string; last_order_at?: string; legal_form?: string; lifecycle_stage?: string; location_code?: string; name?: string; parent_organization_id?: string; payment_terms?: string; price_list?: string; primary_contact_id?: string; purge_at?: string; purge_blocked_reason?: string; revenue_365d?: string; shipping_advice?: string; source_synced_at?: string; status?: string; trash_batch?: string; updated_at?: string; vat_id?: string }; items?: Models.Organization[]; page?: { hasMore?: boolean; limit?: number; offset?: number; returned?: number; total?: number } }> {
        let params: { id?: string, name?: string, vatId?: string, branche?: string, customerNumber?: string, claimedCustomerNumber?: string, status?: CustomersOrganizationsListStatus, blockReason?: string, blockNote?: string, blockedAt?: string, blockedBy?: string, lifecycleStage?: string, paymentTerms?: string, creditLimitMode?: CreditLimitMode, creditLimit?: number, balance?: number, balanceDue?: number, creditAvailable?: number, creditUtilisation?: number, priceList?: string, shippingAdvice?: ShippingAdvice, locationCode?: string, deliveryBlock?: boolean, deliveryBlockReason?: string, deliveryBlockedAt?: string, deliveryBlockedBy?: string, primaryContactId?: string, parentOrganizationId?: string, city?: string, accountManagerName?: string, revenue365d?: number, lastOrderAt?: string, externalTeamId?: string, externalId?: string, sourceSyncedAt?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeAt?: string, purgeBlockedReason?: string, createdAt?: string, updatedAt?: string, trashed?: Trashed, limit?: number, offset?: number, order?: string, customerGroup?: string, legalForm?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id?: string, name?: string, vatId?: string, branche?: string, customerNumber?: string, claimedCustomerNumber?: string, status?: CustomersOrganizationsListStatus, blockReason?: string, blockNote?: string, blockedAt?: string, blockedBy?: string, lifecycleStage?: string, paymentTerms?: string, creditLimitMode?: CreditLimitMode, creditLimit?: number, balance?: number, balanceDue?: number, creditAvailable?: number, creditUtilisation?: number, priceList?: string, shippingAdvice?: ShippingAdvice, locationCode?: string, deliveryBlock?: boolean, deliveryBlockReason?: string, deliveryBlockedAt?: string, deliveryBlockedBy?: string, primaryContactId?: string, parentOrganizationId?: string, city?: string, accountManagerName?: string, revenue365d?: number, lastOrderAt?: string, externalTeamId?: string, externalId?: string, sourceSyncedAt?: string, deletedAt?: string, deletedBy?: string, deletedById?: string, trashBatch?: string, purgeAt?: string, purgeBlockedReason?: string, createdAt?: string, updatedAt?: string, trashed?: Trashed, limit?: number, offset?: number, order?: string, customerGroup?: string, legalForm?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                name: rest[0] as string,
                vatId: rest[1] as string,
                branche: rest[2] as string,
                customerNumber: rest[3] as string,
                claimedCustomerNumber: rest[4] as string,
                status: rest[5] as CustomersOrganizationsListStatus,
                blockReason: rest[6] as string,
                blockNote: rest[7] as string,
                blockedAt: rest[8] as string,
                blockedBy: rest[9] as string,
                lifecycleStage: rest[10] as string,
                paymentTerms: rest[11] as string,
                creditLimitMode: rest[12] as CreditLimitMode,
                creditLimit: rest[13] as number,
                balance: rest[14] as number,
                balanceDue: rest[15] as number,
                creditAvailable: rest[16] as number,
                creditUtilisation: rest[17] as number,
                priceList: rest[18] as string,
                shippingAdvice: rest[19] as ShippingAdvice,
                locationCode: rest[20] as string,
                deliveryBlock: rest[21] as boolean,
                deliveryBlockReason: rest[22] as string,
                deliveryBlockedAt: rest[23] as string,
                deliveryBlockedBy: rest[24] as string,
                primaryContactId: rest[25] as string,
                parentOrganizationId: rest[26] as string,
                city: rest[27] as string,
                accountManagerName: rest[28] as string,
                revenue365d: rest[29] as number,
                lastOrderAt: rest[30] as string,
                externalTeamId: rest[31] as string,
                externalId: rest[32] as string,
                sourceSyncedAt: rest[33] as string,
                deletedAt: rest[34] as string,
                deletedBy: rest[35] as string,
                deletedById: rest[36] as string,
                trashBatch: rest[37] as string,
                purgeAt: rest[38] as string,
                purgeBlockedReason: rest[39] as string,
                createdAt: rest[40] as string,
                updatedAt: rest[41] as string,
                trashed: rest[42] as Trashed,
                limit: rest[43] as number,
                offset: rest[44] as number,
                order: rest[45] as string,
                customerGroup: rest[46] as string,
                legalForm: rest[47] as string            
            };
        }
        
        const id = params.id;
        const name = params.name;
        const vatId = params.vatId;
        const branche = params.branche;
        const customerNumber = params.customerNumber;
        const claimedCustomerNumber = params.claimedCustomerNumber;
        const status = params.status;
        const blockReason = params.blockReason;
        const blockNote = params.blockNote;
        const blockedAt = params.blockedAt;
        const blockedBy = params.blockedBy;
        const lifecycleStage = params.lifecycleStage;
        const paymentTerms = params.paymentTerms;
        const creditLimitMode = params.creditLimitMode;
        const creditLimit = params.creditLimit;
        const balance = params.balance;
        const balanceDue = params.balanceDue;
        const creditAvailable = params.creditAvailable;
        const creditUtilisation = params.creditUtilisation;
        const priceList = params.priceList;
        const shippingAdvice = params.shippingAdvice;
        const locationCode = params.locationCode;
        const deliveryBlock = params.deliveryBlock;
        const deliveryBlockReason = params.deliveryBlockReason;
        const deliveryBlockedAt = params.deliveryBlockedAt;
        const deliveryBlockedBy = params.deliveryBlockedBy;
        const primaryContactId = params.primaryContactId;
        const parentOrganizationId = params.parentOrganizationId;
        const city = params.city;
        const accountManagerName = params.accountManagerName;
        const revenue365d = params.revenue365d;
        const lastOrderAt = params.lastOrderAt;
        const externalTeamId = params.externalTeamId;
        const externalId = params.externalId;
        const sourceSyncedAt = params.sourceSyncedAt;
        const deletedAt = params.deletedAt;
        const deletedBy = params.deletedBy;
        const deletedById = params.deletedById;
        const trashBatch = params.trashBatch;
        const purgeAt = params.purgeAt;
        const purgeBlockedReason = params.purgeBlockedReason;
        const createdAt = params.createdAt;
        const updatedAt = params.updatedAt;
        const trashed = params.trashed;
        const limit = params.limit;
        const offset = params.offset;
        const order = params.order;
        const customerGroup = params.customerGroup;
        const legalForm = params.legalForm;


        const apiPath = '/v1/customers/organizations';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);
        Client.appendQuery(uri, "id", id);
        Client.appendQuery(uri, "name", name);
        Client.appendQuery(uri, "vat_id", vatId);
        Client.appendQuery(uri, "branche", branche);
        Client.appendQuery(uri, "customer_group", customerGroup);
        Client.appendQuery(uri, "legal_form", legalForm);
        Client.appendQuery(uri, "customer_number", customerNumber);
        Client.appendQuery(uri, "claimed_customer_number", claimedCustomerNumber);
        Client.appendQuery(uri, "status", status);
        Client.appendQuery(uri, "block_reason", blockReason);
        Client.appendQuery(uri, "block_note", blockNote);
        Client.appendQuery(uri, "blocked_at", blockedAt);
        Client.appendQuery(uri, "blocked_by", blockedBy);
        Client.appendQuery(uri, "lifecycle_stage", lifecycleStage);
        Client.appendQuery(uri, "payment_terms", paymentTerms);
        Client.appendQuery(uri, "credit_limit_mode", creditLimitMode);
        Client.appendQuery(uri, "credit_limit", creditLimit);
        Client.appendQuery(uri, "balance", balance);
        Client.appendQuery(uri, "balance_due", balanceDue);
        Client.appendQuery(uri, "credit_available", creditAvailable);
        Client.appendQuery(uri, "credit_utilisation", creditUtilisation);
        Client.appendQuery(uri, "price_list", priceList);
        Client.appendQuery(uri, "shipping_advice", shippingAdvice);
        Client.appendQuery(uri, "location_code", locationCode);
        Client.appendQuery(uri, "delivery_block", deliveryBlock);
        Client.appendQuery(uri, "delivery_block_reason", deliveryBlockReason);
        Client.appendQuery(uri, "delivery_blocked_at", deliveryBlockedAt);
        Client.appendQuery(uri, "delivery_blocked_by", deliveryBlockedBy);
        Client.appendQuery(uri, "primary_contact_id", primaryContactId);
        Client.appendQuery(uri, "parent_organization_id", parentOrganizationId);
        Client.appendQuery(uri, "city", city);
        Client.appendQuery(uri, "account_manager_name", accountManagerName);
        Client.appendQuery(uri, "revenue_365d", revenue365d);
        Client.appendQuery(uri, "last_order_at", lastOrderAt);
        Client.appendQuery(uri, "external_team_id", externalTeamId);
        Client.appendQuery(uri, "external_id", externalId);
        Client.appendQuery(uri, "source_synced_at", sourceSyncedAt);
        Client.appendQuery(uri, "deleted_at", deletedAt);
        Client.appendQuery(uri, "deleted_by", deletedBy);
        Client.appendQuery(uri, "deleted_by_id", deletedById);
        Client.appendQuery(uri, "trash_batch", trashBatch);
        Client.appendQuery(uri, "purge_at", purgeAt);
        Client.appendQuery(uri, "purge_blocked_reason", purgeBlockedReason);
        Client.appendQuery(uri, "created_at", createdAt);
        Client.appendQuery(uri, "updated_at", updatedAt);
        Client.appendQuery(uri, "trashed", trashed);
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
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. Registers a company as a customer. It is mirrored into platform auth as a team in the same call, so a failure of the identity service fails the create rather than leaving half a company behind. `payment_terms` and `lifecycle_stage` name values from this tenant's own sets, and a newly founded company inherits the tenant's `default_payment_terms` / `default_credit_limit` where the merchant set them. `name` is the only field a create cannot omit; everything else is optional or defaulted by the database. Two rows of this tenant may not share `customer_number` (while customer_number IS NOT NULL), `external_team_id` (while external_team_id IS NOT NULL) or `external_id` (while external_id IS NOT NULL). A SALES USER needs `revenexx.customers.organizations.create` and may send only `name`, `legal_form`, `customer_group`, `vat_id`, `branche` and `lifecycle_stage`. The company gets the tenant's commercial defaults as any other, and is assigned to the sales user as primary in the sales-reps app, with `account_manager_name` set; the answer adds `account_manager_code`, and leaves out the credit fields without `revenexx.customers.credit.read`. Where the assignment cannot be made nothing is created.
     *
     * @param {string} params.name - Legal or trading name of the COMPANY — never a person. Mirrored to the platform team, so a rename here is a rename in storefront auth too.
     * @param {string[] | string} params.allowedPaymentMethods - The payment methods this company may use, as the payments app's method codes (GET /payments/methods), in the order the merchant set them, each once. Null means EVERY method the shop offers — an empty list is stored as null, because 'no method at all' is not a state a company can be in. The codes are stored as given: whether one names a method the tenant offers, and what it means, is the payments app's to decide at checkout. Merchant-owned: a buyer cannot change it. Where the tenant's `erp_leading_groups` holds `payment_methods`, only an import or an integration may change it (403 `field_erp_owned` for anybody else). Duplicates are removed. A string is read as codes separated by commas (`"novalnet,invoice"`), so an import column can set it. An entry that is not a string, or is blank, is a 400 `invalid_payment_methods`; `[]` and null both mean every method and read back as null.
     * @param {number} params.balance - What this company owes right now, in the market's currency, as its accounting system last reported it — the figure a credit limit is compared against, and the reason the limit could check nothing on its own. A COPY, never a live read: this app asks no accounting system anything, so the number is exactly as old as `source_synced_at` says and the tenant's `credit_check_max_age_hours` setting says how old is too old. Null means no source has ever reported one, which is NOT a balance of zero — reading it as nothing owed is the mistake this column exists to prevent. A negative figure is a credit balance. Written by whatever imports the accounting figures. Send `source_synced_at` with it — a balance whose age nobody knows cannot be used for a credit decision at all.
     * @param {number} params.balanceDue - How much of `balance` is already OVERDUE, in the same currency and from the same report. The difference between warning a customer and blocking one: a company at its limit with nothing overdue is buying normally, and one below its limit with an unpaid invoice from March is not. Null means no source has reported it; zero means nothing is overdue, and the two are not the same answer. Written by the same import, and null rather than 0 where the source reported nothing.
     * @param {string} params.branche - Industry / line of business, in the merchant's own words. Free text: no NACE code, no WZ number, no list to pick from — whatever somebody typed on the company. Segment rules read it, and both `?branche=` and an `eq` condition match it EXACTLY and case-sensitively, so 'Maschinenbau' and 'maschinenbau' are two different industries. Indexed, so it stays cheap to filter on.
     * @param {string} params.claimedCustomerNumber - The customer number the buyer SAID they already have when they registered and founded this company — a claim for the merchant to check, never a link. Written where the market's `registration_customer_number_target` is `claimed` (the default), and where it is `customer_number` but another company already holds the number. It is not `customer_number`: it is not unique, not a sign-in identifier and not what an ERP joins on, so a registration naming a number that exists neither learns so nor lands on that customer. Once the merchant has checked it, they set `customer_number` themselves. Null when the buyer named none, and for every company not founded by a registration.
     * @param {string} params.createdAt - When this company record was created in this app. Not when the customer relationship began — an ERP import creates decade-old customers today. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {number} params.creditLimit - Ceiling on open receivables in the market's currency, and one of the inputs that decide whether an order is accepted at all. Set exactly when `credit_limit_mode` is 'limited', and then above 0; null otherwise — read the mode, never the null, to know whether there is a ceiling. Required with `credit_limit_mode` 'limited' and refused with any other mode (400 `limited_mode_requires_limit` / `limit_requires_limited_mode`).
     * @param {CreditLimitMode} params.creditLimitMode - Whether this company buys on credit, and how far: 'unset' (nobody decided — whoever checks credit applies its own fallback), 'limited' (open receivables up to `credit_limit`) or 'unlimited' (no ceiling, by decision). The mode is the decision; the amount exists only for 'limited'. A create naming neither this nor `credit_limit` inherits the market's `default_credit_limit_mode` (and, for 'limited', `default_credit_limit`). Leaving 'limited' without sending `credit_limit` clears the amount.
     * @param {string} params.customerNumber - The number this company carries in the merchant's own ERP — the key an ERP integration joins on, and what a service desk asks for on the phone. Free text with NO enforced format (a letter prefix and a running number is the common shape, but plain digits are just as valid), unique per tenant while it is set, and one of the fields duplicate detection can be pointed at. The real values come out of the merchant's ERP; nothing published here can name one that exists. A second company with the same number is a 409.
     * @param {boolean} params.deliveryBlock - True stops SHIPMENTS to this company while leaving login and ordering alone — the "they may order, we are just not sending anything until this is settled" state. Separate from `status` on purpose: blocking the login to stop a delivery locks out the people who could settle it. Default false.
     * @param {string} params.lifecycleStage - Where the company stands in the SALES PIPELINE, and a deliberately separate axis from `status`: a prospect that may log in and a customer that may not are both ordinary states, and one column cannot say that. One of the tenant's own stages (GET /customers/lifecycle-stages) — a fresh install starts with lead, prospect, customer, churned, and the merchant may add their own. Nothing moves it automatically; a stage changes when a person or an integration says so. A create without it gets the stage flagged as default; a value the tenant does not keep is a 400.
     * @param {string} params.locationCode - Code of the warehouse this company's availability is computed against — plain text naming `locations.code` in the inventories app. A CODE and not a foreign key: ADR-0055 forbids the cross-app one, and nothing here checks it, so a code that names no location simply computes availability against the default. It belongs on the customer rather than in inventories because inventories models what is IN a warehouse and not which customer buys out of which — a company served from the northern depot is a fact about the company. Null means no warehouse was agreed. Not validated against the inventories app — ADR-0055 forbids the cross-app read, so a code that names no location is stored and computes availability against the default.
     * @param {string} params.paymentTerms - When this company has to pay — one of the tenant's own terms (GET /customers/payment-terms, seeded with prepayment, direct_debit, net_7/14/30/60/90). Null means nothing was agreed and the order flow falls back to the market's `default_payment_terms`. This is a commercial term, not a payment method: HOW they pay is the payments app's business. A create without it inherits the market's `default_payment_terms`; a value the tenant does not keep is a 400.
     * @param {string} params.priceList - Code of the price list this company buys on — plain text pointing into the prices app. ADR-0055 forbids the cross-app foreign key, so nothing here checks it: a code that names no list simply prices nothing. `standard` is the list the prices app seeds on install.
     * @param {object} params.settings - Free-form per-organization settings, keyed by whatever the merchant's own integrations agree on — this app never branches on a key in here. Segment rules can address a TOP-LEVEL key as `setting:<key>`, which is the whole reason the blob survives: a flag an ERP writes here selects a segment without a schema change. Commercial terms are typed columns now (payment_terms, credit_limit); writing them back in here leaves the checkout reading the column and finding nothing. Replaced wholesale on an update — send the whole object, not a patch of it.
     * @param {ShippingAdvice} params.shippingAdvice - Whether this company accepts a PART delivery: 'partial' ships what is available and lets the rest follow, 'complete' holds the whole order until every line can go at once. It decides whether a basket may offer a part quantity in the first place, so a checkout that ignores it promises a delivery date the warehouse cannot keep. Null means nothing was agreed and the store's own default applies. Only these two values — it is an ERP's own delivery flag, and there is no third way to ship an order. Null leaves it unagreed.
     * @param {OrganizationStatus} params.status - ACCESS, not pipeline: 'blocked' stops this company's people from logging in and is where a rejected registration parks the company it founded. 'active' is the default. For how far along a company is, read `lifecycle_stage` — reading this one for that is how a won deal gets locked out. Default 'active'.
     * @param {string} params.vatId - VAT identification number (USt-IdNr. in Germany) — the closest thing a B2B buyer has to a legal identity. Validated against the EU VIES service when the tenant's `organization_vat_id_required` setting is on, and stored verbatim otherwise, including for buyers outside the EU.
     * @param {string} params.customerGroup - What kind of business the company is, as the merchant sorts its customers: a code of the tenant's customer groups (GET /customers/customer-groups, or the vocabulary `customer-groups`), or null. Seeded with nothing, so null until the merchant fills the list. A registration may pick one; after that only the merchant moves a company to another group — a buyer's edit of it is a 403 `field_merchant_owned`. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} params.legalForm - The company's legal form: a code of the tenant's legal forms (GET /customers/legal-forms, or the vocabulary `legal-forms`), or null. Seeded with nothing. A registration may pick one, and the company's own people may change it. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsCreate(params: { name: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, createdAt?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. Registers a company as a customer. It is mirrored into platform auth as a team in the same call, so a failure of the identity service fails the create rather than leaving half a company behind. `payment_terms` and `lifecycle_stage` name values from this tenant's own sets, and a newly founded company inherits the tenant's `default_payment_terms` / `default_credit_limit` where the merchant set them. `name` is the only field a create cannot omit; everything else is optional or defaulted by the database. Two rows of this tenant may not share `customer_number` (while customer_number IS NOT NULL), `external_team_id` (while external_team_id IS NOT NULL) or `external_id` (while external_id IS NOT NULL). A SALES USER needs `revenexx.customers.organizations.create` and may send only `name`, `legal_form`, `customer_group`, `vat_id`, `branche` and `lifecycle_stage`. The company gets the tenant's commercial defaults as any other, and is assigned to the sales user as primary in the sales-reps app, with `account_manager_name` set; the answer adds `account_manager_code`, and leaves out the credit fields without `revenexx.customers.credit.read`. Where the assignment cannot be made nothing is created.
     *
     * @param {string} name - Legal or trading name of the COMPANY — never a person. Mirrored to the platform team, so a rename here is a rename in storefront auth too.
     * @param {string[] | string} allowedPaymentMethods - The payment methods this company may use, as the payments app's method codes (GET /payments/methods), in the order the merchant set them, each once. Null means EVERY method the shop offers — an empty list is stored as null, because 'no method at all' is not a state a company can be in. The codes are stored as given: whether one names a method the tenant offers, and what it means, is the payments app's to decide at checkout. Merchant-owned: a buyer cannot change it. Where the tenant's `erp_leading_groups` holds `payment_methods`, only an import or an integration may change it (403 `field_erp_owned` for anybody else). Duplicates are removed. A string is read as codes separated by commas (`"novalnet,invoice"`), so an import column can set it. An entry that is not a string, or is blank, is a 400 `invalid_payment_methods`; `[]` and null both mean every method and read back as null.
     * @param {number} balance - What this company owes right now, in the market's currency, as its accounting system last reported it — the figure a credit limit is compared against, and the reason the limit could check nothing on its own. A COPY, never a live read: this app asks no accounting system anything, so the number is exactly as old as `source_synced_at` says and the tenant's `credit_check_max_age_hours` setting says how old is too old. Null means no source has ever reported one, which is NOT a balance of zero — reading it as nothing owed is the mistake this column exists to prevent. A negative figure is a credit balance. Written by whatever imports the accounting figures. Send `source_synced_at` with it — a balance whose age nobody knows cannot be used for a credit decision at all.
     * @param {number} balanceDue - How much of `balance` is already OVERDUE, in the same currency and from the same report. The difference between warning a customer and blocking one: a company at its limit with nothing overdue is buying normally, and one below its limit with an unpaid invoice from March is not. Null means no source has reported it; zero means nothing is overdue, and the two are not the same answer. Written by the same import, and null rather than 0 where the source reported nothing.
     * @param {string} branche - Industry / line of business, in the merchant's own words. Free text: no NACE code, no WZ number, no list to pick from — whatever somebody typed on the company. Segment rules read it, and both `?branche=` and an `eq` condition match it EXACTLY and case-sensitively, so 'Maschinenbau' and 'maschinenbau' are two different industries. Indexed, so it stays cheap to filter on.
     * @param {string} claimedCustomerNumber - The customer number the buyer SAID they already have when they registered and founded this company — a claim for the merchant to check, never a link. Written where the market's `registration_customer_number_target` is `claimed` (the default), and where it is `customer_number` but another company already holds the number. It is not `customer_number`: it is not unique, not a sign-in identifier and not what an ERP joins on, so a registration naming a number that exists neither learns so nor lands on that customer. Once the merchant has checked it, they set `customer_number` themselves. Null when the buyer named none, and for every company not founded by a registration.
     * @param {string} createdAt - When this company record was created in this app. Not when the customer relationship began — an ERP import creates decade-old customers today. Accepted on create only from a call naming no acting contact — an operator, an import, an ERP carrying a record over with its original date. A buyer sending it, or any update changing it, is a 400 `server_owned_field`.
     * @param {number} creditLimit - Ceiling on open receivables in the market's currency, and one of the inputs that decide whether an order is accepted at all. Set exactly when `credit_limit_mode` is 'limited', and then above 0; null otherwise — read the mode, never the null, to know whether there is a ceiling. Required with `credit_limit_mode` 'limited' and refused with any other mode (400 `limited_mode_requires_limit` / `limit_requires_limited_mode`).
     * @param {CreditLimitMode} creditLimitMode - Whether this company buys on credit, and how far: 'unset' (nobody decided — whoever checks credit applies its own fallback), 'limited' (open receivables up to `credit_limit`) or 'unlimited' (no ceiling, by decision). The mode is the decision; the amount exists only for 'limited'. A create naming neither this nor `credit_limit` inherits the market's `default_credit_limit_mode` (and, for 'limited', `default_credit_limit`). Leaving 'limited' without sending `credit_limit` clears the amount.
     * @param {string} customerNumber - The number this company carries in the merchant's own ERP — the key an ERP integration joins on, and what a service desk asks for on the phone. Free text with NO enforced format (a letter prefix and a running number is the common shape, but plain digits are just as valid), unique per tenant while it is set, and one of the fields duplicate detection can be pointed at. The real values come out of the merchant's ERP; nothing published here can name one that exists. A second company with the same number is a 409.
     * @param {boolean} deliveryBlock - True stops SHIPMENTS to this company while leaving login and ordering alone — the "they may order, we are just not sending anything until this is settled" state. Separate from `status` on purpose: blocking the login to stop a delivery locks out the people who could settle it. Default false.
     * @param {string} lifecycleStage - Where the company stands in the SALES PIPELINE, and a deliberately separate axis from `status`: a prospect that may log in and a customer that may not are both ordinary states, and one column cannot say that. One of the tenant's own stages (GET /customers/lifecycle-stages) — a fresh install starts with lead, prospect, customer, churned, and the merchant may add their own. Nothing moves it automatically; a stage changes when a person or an integration says so. A create without it gets the stage flagged as default; a value the tenant does not keep is a 400.
     * @param {string} locationCode - Code of the warehouse this company's availability is computed against — plain text naming `locations.code` in the inventories app. A CODE and not a foreign key: ADR-0055 forbids the cross-app one, and nothing here checks it, so a code that names no location simply computes availability against the default. It belongs on the customer rather than in inventories because inventories models what is IN a warehouse and not which customer buys out of which — a company served from the northern depot is a fact about the company. Null means no warehouse was agreed. Not validated against the inventories app — ADR-0055 forbids the cross-app read, so a code that names no location is stored and computes availability against the default.
     * @param {string} paymentTerms - When this company has to pay — one of the tenant's own terms (GET /customers/payment-terms, seeded with prepayment, direct_debit, net_7/14/30/60/90). Null means nothing was agreed and the order flow falls back to the market's `default_payment_terms`. This is a commercial term, not a payment method: HOW they pay is the payments app's business. A create without it inherits the market's `default_payment_terms`; a value the tenant does not keep is a 400.
     * @param {string} priceList - Code of the price list this company buys on — plain text pointing into the prices app. ADR-0055 forbids the cross-app foreign key, so nothing here checks it: a code that names no list simply prices nothing. `standard` is the list the prices app seeds on install.
     * @param {object} settings - Free-form per-organization settings, keyed by whatever the merchant's own integrations agree on — this app never branches on a key in here. Segment rules can address a TOP-LEVEL key as `setting:<key>`, which is the whole reason the blob survives: a flag an ERP writes here selects a segment without a schema change. Commercial terms are typed columns now (payment_terms, credit_limit); writing them back in here leaves the checkout reading the column and finding nothing. Replaced wholesale on an update — send the whole object, not a patch of it.
     * @param {ShippingAdvice} shippingAdvice - Whether this company accepts a PART delivery: 'partial' ships what is available and lets the rest follow, 'complete' holds the whole order until every line can go at once. It decides whether a basket may offer a part quantity in the first place, so a checkout that ignores it promises a delivery date the warehouse cannot keep. Null means nothing was agreed and the store's own default applies. Only these two values — it is an ERP's own delivery flag, and there is no third way to ship an order. Null leaves it unagreed.
     * @param {OrganizationStatus} status - ACCESS, not pipeline: 'blocked' stops this company's people from logging in and is where a rejected registration parks the company it founded. 'active' is the default. For how far along a company is, read `lifecycle_stage` — reading this one for that is how a won deal gets locked out. Default 'active'.
     * @param {string} vatId - VAT identification number (USt-IdNr. in Germany) — the closest thing a B2B buyer has to a legal identity. Validated against the EU VIES service when the tenant's `organization_vat_id_required` setting is on, and stored verbatim otherwise, including for buyers outside the EU.
     * @param {string} customerGroup - What kind of business the company is, as the merchant sorts its customers: a code of the tenant's customer groups (GET /customers/customer-groups, or the vocabulary `customer-groups`), or null. Seeded with nothing, so null until the merchant fills the list. A registration may pick one; after that only the merchant moves a company to another group — a buyer's edit of it is a 403 `field_merchant_owned`. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} legalForm - The company's legal form: a code of the tenant's legal forms (GET /customers/legal-forms, or the vocabulary `legal-forms`), or null. Seeded with nothing. A registration may pick one, and the company's own people may change it. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsCreate(name: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, createdAt?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsCreate(
        paramsOrFirst: { name: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, createdAt?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string } | string,
        ...rest: [(string[] | string)?, (number)?, (number)?, (string)?, (string)?, (string)?, (number)?, (CreditLimitMode)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (object)?, (ShippingAdvice)?, (OrganizationStatus)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { name: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, createdAt?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, createdAt?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                allowedPaymentMethods: rest[0] as string[] | string,
                balance: rest[1] as number,
                balanceDue: rest[2] as number,
                branche: rest[3] as string,
                claimedCustomerNumber: rest[4] as string,
                createdAt: rest[5] as string,
                creditLimit: rest[6] as number,
                creditLimitMode: rest[7] as CreditLimitMode,
                customerNumber: rest[8] as string,
                deliveryBlock: rest[9] as boolean,
                lifecycleStage: rest[10] as string,
                locationCode: rest[11] as string,
                paymentTerms: rest[12] as string,
                priceList: rest[13] as string,
                settings: rest[14] as object,
                shippingAdvice: rest[15] as ShippingAdvice,
                status: rest[16] as OrganizationStatus,
                vatId: rest[17] as string,
                customerGroup: rest[18] as string,
                legalForm: rest[19] as string,
                idempotencyKey: rest[20] as string            
            };
        }
        
        const name = params.name;
        const allowedPaymentMethods = params.allowedPaymentMethods;
        const balance = params.balance;
        const balanceDue = params.balanceDue;
        const branche = params.branche;
        const claimedCustomerNumber = params.claimedCustomerNumber;
        const createdAt = params.createdAt;
        const creditLimit = params.creditLimit;
        const creditLimitMode = params.creditLimitMode;
        const customerNumber = params.customerNumber;
        const deliveryBlock = params.deliveryBlock;
        const lifecycleStage = params.lifecycleStage;
        const locationCode = params.locationCode;
        const paymentTerms = params.paymentTerms;
        const priceList = params.priceList;
        const settings = params.settings;
        const shippingAdvice = params.shippingAdvice;
        const status = params.status;
        const vatId = params.vatId;
        const customerGroup = params.customerGroup;
        const legalForm = params.legalForm;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/customers/organizations';
        const apiPayload: Payload = {};
        if (typeof allowedPaymentMethods !== 'undefined') {
            apiPayload['allowed_payment_methods'] = allowedPaymentMethods;
        }
        if (typeof balance !== 'undefined') {
            apiPayload['balance'] = balance;
        }
        if (typeof balanceDue !== 'undefined') {
            apiPayload['balance_due'] = balanceDue;
        }
        if (typeof branche !== 'undefined') {
            apiPayload['branche'] = branche;
        }
        if (typeof claimedCustomerNumber !== 'undefined') {
            apiPayload['claimed_customer_number'] = claimedCustomerNumber;
        }
        if (typeof createdAt !== 'undefined') {
            apiPayload['created_at'] = createdAt;
        }
        if (typeof creditLimit !== 'undefined') {
            apiPayload['credit_limit'] = creditLimit;
        }
        if (typeof creditLimitMode !== 'undefined') {
            apiPayload['credit_limit_mode'] = creditLimitMode;
        }
        if (typeof customerGroup !== 'undefined') {
            apiPayload['customer_group'] = customerGroup;
        }
        if (typeof customerNumber !== 'undefined') {
            apiPayload['customer_number'] = customerNumber;
        }
        if (typeof deliveryBlock !== 'undefined') {
            apiPayload['delivery_block'] = deliveryBlock;
        }
        if (typeof legalForm !== 'undefined') {
            apiPayload['legal_form'] = legalForm;
        }
        if (typeof lifecycleStage !== 'undefined') {
            apiPayload['lifecycle_stage'] = lifecycleStage;
        }
        if (typeof locationCode !== 'undefined') {
            apiPayload['location_code'] = locationCode;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof paymentTerms !== 'undefined') {
            apiPayload['payment_terms'] = paymentTerms;
        }
        if (typeof priceList !== 'undefined') {
            apiPayload['price_list'] = priceList;
        }
        if (typeof settings !== 'undefined') {
            apiPayload['settings'] = settings;
        }
        if (typeof shippingAdvice !== 'undefined') {
            apiPayload['shipping_advice'] = shippingAdvice;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof vatId !== 'undefined') {
            apiPayload['vat_id'] = vatId;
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
     * Found a business customer the way a merchant thinks of it: the company, its billing address, its main contact — invited to the shop when `send_invite` is true — and its responsible sales rep, in one call. The company and the person go through the same checks their plain creates run; a failure after the company exists takes everything this call founded back out. The sales rep is best effort: an unknown code or an unreachable sales-reps app founds the customer without one. A SALES USER needs `revenexx.customers.organizations.create`, and `revenexx.customers.contacts.manage` when a main contact is sent. They may send the company fields of the plain create, the billing and delivery address, the main contact (no username) and a note: payment terms, price list, credit, the customer number, the account manager, the invitation and every other field are refused. The sales user becomes the primary rep of the company — not best effort: where that cannot be made nothing is founded. A main contact at a stage short of `customer` is owned by the sales user. The answer adds `account_manager_code`, and leaves out the credit fields without `revenexx.customers.credit.read`.
     *
     * @param {string} params.name - The company name.
     * @param {string} params.accountManager - The responsible sales rep's code.
     * @param {string} params.billingCity - Billing address: city.
     * @param {string} params.billingCountry - Billing address: ISO 3166-1 alpha-2, DE when absent.
     * @param {string} params.billingStreet - Billing address: street and number.
     * @param {string} params.billingZip - Billing address: postal code.
     * @param {string} params.branche - The industry.
     * @param {string} params.contactEmail - Main contact: email, required when a main contact is given.
     * @param {string} params.contactFirstName - Main contact: first name.
     * @param {string} params.contactJobTitle - Main contact: job title.
     * @param {string} params.contactLastName - Main contact: last name.
     * @param {string} params.contactPhone - Main contact: phone.
     * @param {string} params.contactRole - Main contact: role key; the tenant's default when absent.
     * @param {string} params.customerNumber - The number the customer quotes.
     * @param {string} params.lifecycleStage - A lifecycle stage code; the tenant's default when absent.
     * @param {string} params.paymentTerms - A payment terms code; the tenant's default when absent.
     * @param {boolean} params.sendInvite - Whether the main contact is invited to the shop now. Only `true` invites; absent is false, as in the Cockpit wizard.
     * @param {string} params.url - Where the invitation points, as `POST /customers/contacts/{contact_id}/invite` takes it: checked against the tenant's `link_origins`, the first link origin when absent. Only with `send_invite: true`.
     * @param {string} params.vatId - The VAT ID.
     * @param {string} params.billingEmail - The company's email, kept on the billing address. Needs the billing address.
     * @param {string} params.billingPhone - The company's phone, kept on the billing address. Needs the billing address.
     * @param {string} params.contactLeadSource - Main contact: where the lead came from, one of the lead sources.
     * @param {string} params.contactLifecycleStage - Main contact: the person's own stage, a code of the contact lifecycle stages (`lead` for a lead).
     * @param {string} params.contactSalutation - Main contact: salutation.
     * @param {string} params.customerGroup - A customer group code (GET /customers/customer-groups), or nothing.
     * @param {string} params.legalForm - A legal form code (GET /customers/legal-forms), or nothing.
     * @param {string} params.note - A note, filed on the new customer's timeline.
     * @param {string} params.shippingCity - Delivery address: city.
     * @param {string} params.shippingCountry - Delivery address: ISO 3166-1 alpha-2, DE when absent.
     * @param {string} params.shippingStreet - Delivery address: street and number. Street, postal code and city all three or none (`"code": "shipping_incomplete"`).
     * @param {string} params.shippingZip - Delivery address: postal code.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsOnboard(params: { name: string, accountManager?: string, billingCity?: string, billingCountry?: string, billingStreet?: string, billingZip?: string, branche?: string, contactEmail?: string, contactFirstName?: string, contactJobTitle?: string, contactLastName?: string, contactPhone?: string, contactRole?: string, customerNumber?: string, lifecycleStage?: string, paymentTerms?: string, sendInvite?: boolean, url?: string, vatId?: string, billingEmail?: string, billingPhone?: string, contactLeadSource?: string, contactLifecycleStage?: string, contactSalutation?: string, customerGroup?: string, legalForm?: string, note?: string, shippingCity?: string, shippingCountry?: string, shippingStreet?: string, shippingZip?: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * Found a business customer the way a merchant thinks of it: the company, its billing address, its main contact — invited to the shop when `send_invite` is true — and its responsible sales rep, in one call. The company and the person go through the same checks their plain creates run; a failure after the company exists takes everything this call founded back out. The sales rep is best effort: an unknown code or an unreachable sales-reps app founds the customer without one. A SALES USER needs `revenexx.customers.organizations.create`, and `revenexx.customers.contacts.manage` when a main contact is sent. They may send the company fields of the plain create, the billing and delivery address, the main contact (no username) and a note: payment terms, price list, credit, the customer number, the account manager, the invitation and every other field are refused. The sales user becomes the primary rep of the company — not best effort: where that cannot be made nothing is founded. A main contact at a stage short of `customer` is owned by the sales user. The answer adds `account_manager_code`, and leaves out the credit fields without `revenexx.customers.credit.read`.
     *
     * @param {string} name - The company name.
     * @param {string} accountManager - The responsible sales rep's code.
     * @param {string} billingCity - Billing address: city.
     * @param {string} billingCountry - Billing address: ISO 3166-1 alpha-2, DE when absent.
     * @param {string} billingStreet - Billing address: street and number.
     * @param {string} billingZip - Billing address: postal code.
     * @param {string} branche - The industry.
     * @param {string} contactEmail - Main contact: email, required when a main contact is given.
     * @param {string} contactFirstName - Main contact: first name.
     * @param {string} contactJobTitle - Main contact: job title.
     * @param {string} contactLastName - Main contact: last name.
     * @param {string} contactPhone - Main contact: phone.
     * @param {string} contactRole - Main contact: role key; the tenant's default when absent.
     * @param {string} customerNumber - The number the customer quotes.
     * @param {string} lifecycleStage - A lifecycle stage code; the tenant's default when absent.
     * @param {string} paymentTerms - A payment terms code; the tenant's default when absent.
     * @param {boolean} sendInvite - Whether the main contact is invited to the shop now. Only `true` invites; absent is false, as in the Cockpit wizard.
     * @param {string} url - Where the invitation points, as `POST /customers/contacts/{contact_id}/invite` takes it: checked against the tenant's `link_origins`, the first link origin when absent. Only with `send_invite: true`.
     * @param {string} vatId - The VAT ID.
     * @param {string} billingEmail - The company's email, kept on the billing address. Needs the billing address.
     * @param {string} billingPhone - The company's phone, kept on the billing address. Needs the billing address.
     * @param {string} contactLeadSource - Main contact: where the lead came from, one of the lead sources.
     * @param {string} contactLifecycleStage - Main contact: the person's own stage, a code of the contact lifecycle stages (`lead` for a lead).
     * @param {string} contactSalutation - Main contact: salutation.
     * @param {string} customerGroup - A customer group code (GET /customers/customer-groups), or nothing.
     * @param {string} legalForm - A legal form code (GET /customers/legal-forms), or nothing.
     * @param {string} note - A note, filed on the new customer's timeline.
     * @param {string} shippingCity - Delivery address: city.
     * @param {string} shippingCountry - Delivery address: ISO 3166-1 alpha-2, DE when absent.
     * @param {string} shippingStreet - Delivery address: street and number. Street, postal code and city all three or none (`"code": "shipping_incomplete"`).
     * @param {string} shippingZip - Delivery address: postal code.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsOnboard(name: string, accountManager?: string, billingCity?: string, billingCountry?: string, billingStreet?: string, billingZip?: string, branche?: string, contactEmail?: string, contactFirstName?: string, contactJobTitle?: string, contactLastName?: string, contactPhone?: string, contactRole?: string, customerNumber?: string, lifecycleStage?: string, paymentTerms?: string, sendInvite?: boolean, url?: string, vatId?: string, billingEmail?: string, billingPhone?: string, contactLeadSource?: string, contactLifecycleStage?: string, contactSalutation?: string, customerGroup?: string, legalForm?: string, note?: string, shippingCity?: string, shippingCountry?: string, shippingStreet?: string, shippingZip?: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsOnboard(
        paramsOrFirst: { name: string, accountManager?: string, billingCity?: string, billingCountry?: string, billingStreet?: string, billingZip?: string, branche?: string, contactEmail?: string, contactFirstName?: string, contactJobTitle?: string, contactLastName?: string, contactPhone?: string, contactRole?: string, customerNumber?: string, lifecycleStage?: string, paymentTerms?: string, sendInvite?: boolean, url?: string, vatId?: string, billingEmail?: string, billingPhone?: string, contactLeadSource?: string, contactLifecycleStage?: string, contactSalutation?: string, customerGroup?: string, legalForm?: string, note?: string, shippingCity?: string, shippingCountry?: string, shippingStreet?: string, shippingZip?: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { name: string, accountManager?: string, billingCity?: string, billingCountry?: string, billingStreet?: string, billingZip?: string, branche?: string, contactEmail?: string, contactFirstName?: string, contactJobTitle?: string, contactLastName?: string, contactPhone?: string, contactRole?: string, customerNumber?: string, lifecycleStage?: string, paymentTerms?: string, sendInvite?: boolean, url?: string, vatId?: string, billingEmail?: string, billingPhone?: string, contactLeadSource?: string, contactLifecycleStage?: string, contactSalutation?: string, customerGroup?: string, legalForm?: string, note?: string, shippingCity?: string, shippingCountry?: string, shippingStreet?: string, shippingZip?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { name: string, accountManager?: string, billingCity?: string, billingCountry?: string, billingStreet?: string, billingZip?: string, branche?: string, contactEmail?: string, contactFirstName?: string, contactJobTitle?: string, contactLastName?: string, contactPhone?: string, contactRole?: string, customerNumber?: string, lifecycleStage?: string, paymentTerms?: string, sendInvite?: boolean, url?: string, vatId?: string, billingEmail?: string, billingPhone?: string, contactLeadSource?: string, contactLifecycleStage?: string, contactSalutation?: string, customerGroup?: string, legalForm?: string, note?: string, shippingCity?: string, shippingCountry?: string, shippingStreet?: string, shippingZip?: string, idempotencyKey?: string };
        } else {
            params = {
                name: paramsOrFirst as string,
                accountManager: rest[0] as string,
                billingCity: rest[1] as string,
                billingCountry: rest[2] as string,
                billingStreet: rest[3] as string,
                billingZip: rest[4] as string,
                branche: rest[5] as string,
                contactEmail: rest[6] as string,
                contactFirstName: rest[7] as string,
                contactJobTitle: rest[8] as string,
                contactLastName: rest[9] as string,
                contactPhone: rest[10] as string,
                contactRole: rest[11] as string,
                customerNumber: rest[12] as string,
                lifecycleStage: rest[13] as string,
                paymentTerms: rest[14] as string,
                sendInvite: rest[15] as boolean,
                url: rest[16] as string,
                vatId: rest[17] as string,
                billingEmail: rest[18] as string,
                billingPhone: rest[19] as string,
                contactLeadSource: rest[20] as string,
                contactLifecycleStage: rest[21] as string,
                contactSalutation: rest[22] as string,
                customerGroup: rest[23] as string,
                legalForm: rest[24] as string,
                note: rest[25] as string,
                shippingCity: rest[26] as string,
                shippingCountry: rest[27] as string,
                shippingStreet: rest[28] as string,
                shippingZip: rest[29] as string,
                idempotencyKey: rest[30] as string            
            };
        }
        
        const name = params.name;
        const accountManager = params.accountManager;
        const billingCity = params.billingCity;
        const billingCountry = params.billingCountry;
        const billingStreet = params.billingStreet;
        const billingZip = params.billingZip;
        const branche = params.branche;
        const contactEmail = params.contactEmail;
        const contactFirstName = params.contactFirstName;
        const contactJobTitle = params.contactJobTitle;
        const contactLastName = params.contactLastName;
        const contactPhone = params.contactPhone;
        const contactRole = params.contactRole;
        const customerNumber = params.customerNumber;
        const lifecycleStage = params.lifecycleStage;
        const paymentTerms = params.paymentTerms;
        const sendInvite = params.sendInvite;
        const url = params.url;
        const vatId = params.vatId;
        const billingEmail = params.billingEmail;
        const billingPhone = params.billingPhone;
        const contactLeadSource = params.contactLeadSource;
        const contactLifecycleStage = params.contactLifecycleStage;
        const contactSalutation = params.contactSalutation;
        const customerGroup = params.customerGroup;
        const legalForm = params.legalForm;
        const note = params.note;
        const shippingCity = params.shippingCity;
        const shippingCountry = params.shippingCountry;
        const shippingStreet = params.shippingStreet;
        const shippingZip = params.shippingZip;
        const idempotencyKey = params.idempotencyKey;

        if (typeof name === 'undefined') {
            throw new RevenexxException('Missing required parameter: "name"');
        }

        const apiPath = '/v1/customers/organizations/onboard';
        const apiPayload: Payload = {};
        if (typeof accountManager !== 'undefined') {
            apiPayload['account_manager'] = accountManager;
        }
        if (typeof billingCity !== 'undefined') {
            apiPayload['billing_city'] = billingCity;
        }
        if (typeof billingCountry !== 'undefined') {
            apiPayload['billing_country'] = billingCountry;
        }
        if (typeof billingEmail !== 'undefined') {
            apiPayload['billing_email'] = billingEmail;
        }
        if (typeof billingPhone !== 'undefined') {
            apiPayload['billing_phone'] = billingPhone;
        }
        if (typeof billingStreet !== 'undefined') {
            apiPayload['billing_street'] = billingStreet;
        }
        if (typeof billingZip !== 'undefined') {
            apiPayload['billing_zip'] = billingZip;
        }
        if (typeof branche !== 'undefined') {
            apiPayload['branche'] = branche;
        }
        if (typeof contactEmail !== 'undefined') {
            apiPayload['contact_email'] = contactEmail;
        }
        if (typeof contactFirstName !== 'undefined') {
            apiPayload['contact_first_name'] = contactFirstName;
        }
        if (typeof contactJobTitle !== 'undefined') {
            apiPayload['contact_job_title'] = contactJobTitle;
        }
        if (typeof contactLastName !== 'undefined') {
            apiPayload['contact_last_name'] = contactLastName;
        }
        if (typeof contactLeadSource !== 'undefined') {
            apiPayload['contact_lead_source'] = contactLeadSource;
        }
        if (typeof contactLifecycleStage !== 'undefined') {
            apiPayload['contact_lifecycle_stage'] = contactLifecycleStage;
        }
        if (typeof contactPhone !== 'undefined') {
            apiPayload['contact_phone'] = contactPhone;
        }
        if (typeof contactRole !== 'undefined') {
            apiPayload['contact_role'] = contactRole;
        }
        if (typeof contactSalutation !== 'undefined') {
            apiPayload['contact_salutation'] = contactSalutation;
        }
        if (typeof customerGroup !== 'undefined') {
            apiPayload['customer_group'] = customerGroup;
        }
        if (typeof customerNumber !== 'undefined') {
            apiPayload['customer_number'] = customerNumber;
        }
        if (typeof legalForm !== 'undefined') {
            apiPayload['legal_form'] = legalForm;
        }
        if (typeof lifecycleStage !== 'undefined') {
            apiPayload['lifecycle_stage'] = lifecycleStage;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof paymentTerms !== 'undefined') {
            apiPayload['payment_terms'] = paymentTerms;
        }
        if (typeof sendInvite !== 'undefined') {
            apiPayload['send_invite'] = sendInvite;
        }
        if (typeof shippingCity !== 'undefined') {
            apiPayload['shipping_city'] = shippingCity;
        }
        if (typeof shippingCountry !== 'undefined') {
            apiPayload['shipping_country'] = shippingCountry;
        }
        if (typeof shippingStreet !== 'undefined') {
            apiPayload['shipping_street'] = shippingStreet;
        }
        if (typeof shippingZip !== 'undefined') {
            apiPayload['shipping_zip'] = shippingZip;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
        }
        if (typeof vatId !== 'undefined') {
            apiPayload['vat_id'] = vatId;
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
     * Deletes every organization in the trash for good, oldest first and at most fifty per call, each checked on its own exactly like a second DELETE. A organization something still blocks stays in the trash and is listed with the reason; the rest go. POST again while `more` is true. An administrator's right, never a buyer's.
     *
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationTrashEmptyResult>}
     */
    customersOrganizationsTrashEmpty(params?: { idempotencyKey?: string }): Promise<Models.OrganizationTrashEmptyResult>;
    /**
     * Deletes every organization in the trash for good, oldest first and at most fifty per call, each checked on its own exactly like a second DELETE. A organization something still blocks stays in the trash and is listed with the reason; the rest go. POST again while `more` is true. An administrator's right, never a buyer's.
     *
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationTrashEmptyResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsTrashEmpty(idempotencyKey?: string): Promise<Models.OrganizationTrashEmptyResult>;
    customersOrganizationsTrashEmpty(
        paramsOrFirst?: { idempotencyKey?: string } | string    
    ): Promise<Models.OrganizationTrashEmptyResult> {
        let params: { idempotencyKey?: string };
        
        if (!paramsOrFirst || (paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { idempotencyKey?: string };
        } else {
            params = {
                idempotencyKey: paramsOrFirst as string            
            };
        }
        
        const idempotencyKey = params.idempotencyKey;


        const apiPath = '/v1/customers/organizations/trash/empty';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. The first DELETE moves the organization to the trash: it keeps everything that points at it, leaves every list, and can no longer sign in or be signed in for. An organization takes its live contacts along as one group: their logins are switched off and their sessions ended, nothing is deleted. A second DELETE on a organization already in the trash deletes it for good, with its platform team and the logins of the contacts that went with it — refused while another app still holds an open order, quote, purchase request or approval, an enabled punchout account, a punchout account naming the person as its fallback contact, a customer price list, an active cost centre or a personal voucher. An app that does not answer blocks too. The daily purge runs the same delete once the tenant's trash retention has run out.
     *
     * @param {string} params.id - The organization to delete.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationDeleteResult>}
     */
    customersOrganizationsDelete(params: { id: string, idempotencyKey?: string }): Promise<Models.OrganizationDeleteResult>;
    /**
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. The first DELETE moves the organization to the trash: it keeps everything that points at it, leaves every list, and can no longer sign in or be signed in for. An organization takes its live contacts along as one group: their logins are switched off and their sessions ended, nothing is deleted. A second DELETE on a organization already in the trash deletes it for good, with its platform team and the logins of the contacts that went with it — refused while another app still holds an open order, quote, purchase request or approval, an enabled punchout account, a punchout account naming the person as its fallback contact, a customer price list, an active cost centre or a personal voucher. An app that does not answer blocks too. The daily purge runs the same delete once the tenant's trash retention has run out.
     *
     * @param {string} id - The organization to delete.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationDeleteResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsDelete(id: string, idempotencyKey?: string): Promise<Models.OrganizationDeleteResult>;
    customersOrganizationsDelete(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.OrganizationDeleteResult> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/organizations/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. One company by id, with its commercial terms as stored. What it has BOUGHT is not in here — that is the `organization_metrics` row for the same id, refreshed on its own schedule. A SALES USER is answered only the organizations in their data scope for `revenexx.customers.organizations.read` (own customers, the team's, or all, as their roles say): any other one is absent from a list and its total, and a 404 at its address. Without `revenexx.customers.credit.read` the payment terms, credit limit and mode, balances, credit figures and blocks are left out of each organization.
     *
     * @param {string} params.id - The organization to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsGet(params: { id: string }): Promise<Models.Organization>;
    /**
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. One company by id, with its commercial terms as stored. What it has BOUGHT is not in here — that is the `organization_metrics` row for the same id, refreshed on its own schedule. A SALES USER is answered only the organizations in their data scope for `revenexx.customers.organizations.read` (own customers, the team's, or all, as their roles say): any other one is absent from a list and its total, and a 404 at its address. Without `revenexx.customers.credit.read` the payment terms, credit limit and mode, balances, credit figures and blocks are left out of each organization.
     *
     * @param {string} id - The organization to read.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsGet(id: string): Promise<Models.Organization>;
    customersOrganizationsGet(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.Organization> {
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

        const apiPath = '/v1/customers/organizations/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. A partial update — send only what changes. `external_team_id` is mirror-managed and ignored if sent. Blocking a company here is what stops it trading; moving it through the pipeline is `lifecycle_stage`, and the two are independent. Two rows of this tenant may not share `customer_number` (while customer_number IS NOT NULL), `external_team_id` (while external_team_id IS NOT NULL) or `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} params.id - The organization to update.
     * @param {string[] | string} params.allowedPaymentMethods - The payment methods this company may use, as the payments app's method codes (GET /payments/methods), in the order the merchant set them, each once. Null means EVERY method the shop offers — an empty list is stored as null, because 'no method at all' is not a state a company can be in. The codes are stored as given: whether one names a method the tenant offers, and what it means, is the payments app's to decide at checkout. Merchant-owned: a buyer cannot change it. Where the tenant's `erp_leading_groups` holds `payment_methods`, only an import or an integration may change it (403 `field_erp_owned` for anybody else). Duplicates are removed. A string is read as codes separated by commas (`"novalnet,invoice"`), so an import column can set it. An entry that is not a string, or is blank, is a 400 `invalid_payment_methods`; `[]` and null both mean every method and read back as null.
     * @param {number} params.balance - What this company owes right now, in the market's currency, as its accounting system last reported it — the figure a credit limit is compared against, and the reason the limit could check nothing on its own. A COPY, never a live read: this app asks no accounting system anything, so the number is exactly as old as `source_synced_at` says and the tenant's `credit_check_max_age_hours` setting says how old is too old. Null means no source has ever reported one, which is NOT a balance of zero — reading it as nothing owed is the mistake this column exists to prevent. A negative figure is a credit balance. Written by whatever imports the accounting figures. Send `source_synced_at` with it — a balance whose age nobody knows cannot be used for a credit decision at all.
     * @param {number} params.balanceDue - How much of `balance` is already OVERDUE, in the same currency and from the same report. The difference between warning a customer and blocking one: a company at its limit with nothing overdue is buying normally, and one below its limit with an unpaid invoice from March is not. Null means no source has reported it; zero means nothing is overdue, and the two are not the same answer. Written by the same import, and null rather than 0 where the source reported nothing.
     * @param {string} params.branche - Industry / line of business, in the merchant's own words. Free text: no NACE code, no WZ number, no list to pick from — whatever somebody typed on the company. Segment rules read it, and both `?branche=` and an `eq` condition match it EXACTLY and case-sensitively, so 'Maschinenbau' and 'maschinenbau' are two different industries. Indexed, so it stays cheap to filter on.
     * @param {string} params.claimedCustomerNumber - The customer number the buyer SAID they already have when they registered and founded this company — a claim for the merchant to check, never a link. Written where the market's `registration_customer_number_target` is `claimed` (the default), and where it is `customer_number` but another company already holds the number. It is not `customer_number`: it is not unique, not a sign-in identifier and not what an ERP joins on, so a registration naming a number that exists neither learns so nor lands on that customer. Once the merchant has checked it, they set `customer_number` themselves. Null when the buyer named none, and for every company not founded by a registration.
     * @param {number} params.creditLimit - Ceiling on open receivables in the market's currency, and one of the inputs that decide whether an order is accepted at all. Set exactly when `credit_limit_mode` is 'limited', and then above 0; null otherwise — read the mode, never the null, to know whether there is a ceiling. Required with `credit_limit_mode` 'limited' and refused with any other mode (400 `limited_mode_requires_limit` / `limit_requires_limited_mode`).
     * @param {CreditLimitMode} params.creditLimitMode - Whether this company buys on credit, and how far: 'unset' (nobody decided — whoever checks credit applies its own fallback), 'limited' (open receivables up to `credit_limit`) or 'unlimited' (no ceiling, by decision). The mode is the decision; the amount exists only for 'limited'. A create naming neither this nor `credit_limit` inherits the market's `default_credit_limit_mode` (and, for 'limited', `default_credit_limit`). Leaving 'limited' without sending `credit_limit` clears the amount.
     * @param {string} params.customerNumber - The number this company carries in the merchant's own ERP — the key an ERP integration joins on, and what a service desk asks for on the phone. Free text with NO enforced format (a letter prefix and a running number is the common shape, but plain digits are just as valid), unique per tenant while it is set, and one of the fields duplicate detection can be pointed at. The real values come out of the merchant's ERP; nothing published here can name one that exists. A second company with the same number is a 409.
     * @param {boolean} params.deliveryBlock - True stops SHIPMENTS to this company while leaving login and ordering alone — the "they may order, we are just not sending anything until this is settled" state. Separate from `status` on purpose: blocking the login to stop a delivery locks out the people who could settle it. Default false.
     * @param {string} params.lifecycleStage - Where the company stands in the SALES PIPELINE, and a deliberately separate axis from `status`: a prospect that may log in and a customer that may not are both ordinary states, and one column cannot say that. One of the tenant's own stages (GET /customers/lifecycle-stages) — a fresh install starts with lead, prospect, customer, churned, and the merchant may add their own. Nothing moves it automatically; a stage changes when a person or an integration says so. A create without it gets the stage flagged as default; a value the tenant does not keep is a 400.
     * @param {string} params.locationCode - Code of the warehouse this company's availability is computed against — plain text naming `locations.code` in the inventories app. A CODE and not a foreign key: ADR-0055 forbids the cross-app one, and nothing here checks it, so a code that names no location simply computes availability against the default. It belongs on the customer rather than in inventories because inventories models what is IN a warehouse and not which customer buys out of which — a company served from the northern depot is a fact about the company. Null means no warehouse was agreed. Not validated against the inventories app — ADR-0055 forbids the cross-app read, so a code that names no location is stored and computes availability against the default.
     * @param {string} params.name - Legal or trading name of the COMPANY — never a person. Mirrored to the platform team, so a rename here is a rename in storefront auth too.
     * @param {string} params.paymentTerms - When this company has to pay — one of the tenant's own terms (GET /customers/payment-terms, seeded with prepayment, direct_debit, net_7/14/30/60/90). Null means nothing was agreed and the order flow falls back to the market's `default_payment_terms`. This is a commercial term, not a payment method: HOW they pay is the payments app's business. A create without it inherits the market's `default_payment_terms`; a value the tenant does not keep is a 400.
     * @param {string} params.priceList - Code of the price list this company buys on — plain text pointing into the prices app. ADR-0055 forbids the cross-app foreign key, so nothing here checks it: a code that names no list simply prices nothing. `standard` is the list the prices app seeds on install.
     * @param {object} params.settings - Free-form per-organization settings, keyed by whatever the merchant's own integrations agree on — this app never branches on a key in here. Segment rules can address a TOP-LEVEL key as `setting:<key>`, which is the whole reason the blob survives: a flag an ERP writes here selects a segment without a schema change. Commercial terms are typed columns now (payment_terms, credit_limit); writing them back in here leaves the checkout reading the column and finding nothing. Replaced wholesale on an update — send the whole object, not a patch of it.
     * @param {ShippingAdvice} params.shippingAdvice - Whether this company accepts a PART delivery: 'partial' ships what is available and lets the rest follow, 'complete' holds the whole order until every line can go at once. It decides whether a basket may offer a part quantity in the first place, so a checkout that ignores it promises a delivery date the warehouse cannot keep. Null means nothing was agreed and the store's own default applies. Only these two values — it is an ERP's own delivery flag, and there is no third way to ship an order. Null leaves it unagreed.
     * @param {OrganizationStatus} params.status - ACCESS, not pipeline: 'blocked' stops this company's people from logging in and is where a rejected registration parks the company it founded. 'active' is the default. For how far along a company is, read `lifecycle_stage` — reading this one for that is how a won deal gets locked out. Default 'active'.
     * @param {string} params.vatId - VAT identification number (USt-IdNr. in Germany) — the closest thing a B2B buyer has to a legal identity. Validated against the EU VIES service when the tenant's `organization_vat_id_required` setting is on, and stored verbatim otherwise, including for buyers outside the EU.
     * @param {string} params.customerGroup - What kind of business the company is, as the merchant sorts its customers: a code of the tenant's customer groups (GET /customers/customer-groups, or the vocabulary `customer-groups`), or null. Seeded with nothing, so null until the merchant fills the list. A registration may pick one; after that only the merchant moves a company to another group — a buyer's edit of it is a 403 `field_merchant_owned`. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} params.legalForm - The company's legal form: a code of the tenant's legal forms (GET /customers/legal-forms, or the vocabulary `legal-forms`), or null. Seeded with nothing. A registration may pick one, and the company's own people may change it. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsUpdate(params: { id: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, name?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * An organization is a buying COMPANY — the unit a contract, a credit limit, a price list and a payment term belong to, and the unit an order is placed on behalf of. It is not a household and not a person: the people are `contacts`, and a company with no contacts yet is a perfectly normal row. Every organization is mirrored into platform auth as a team, so a name written here is the name storefront authentication shows. A partial update — send only what changes. `external_team_id` is mirror-managed and ignored if sent. Blocking a company here is what stops it trading; moving it through the pipeline is `lifecycle_stage`, and the two are independent. Two rows of this tenant may not share `customer_number` (while customer_number IS NOT NULL), `external_team_id` (while external_team_id IS NOT NULL) or `external_id` (while external_id IS NOT NULL).
     *
     * @param {string} id - The organization to update.
     * @param {string[] | string} allowedPaymentMethods - The payment methods this company may use, as the payments app's method codes (GET /payments/methods), in the order the merchant set them, each once. Null means EVERY method the shop offers — an empty list is stored as null, because 'no method at all' is not a state a company can be in. The codes are stored as given: whether one names a method the tenant offers, and what it means, is the payments app's to decide at checkout. Merchant-owned: a buyer cannot change it. Where the tenant's `erp_leading_groups` holds `payment_methods`, only an import or an integration may change it (403 `field_erp_owned` for anybody else). Duplicates are removed. A string is read as codes separated by commas (`"novalnet,invoice"`), so an import column can set it. An entry that is not a string, or is blank, is a 400 `invalid_payment_methods`; `[]` and null both mean every method and read back as null.
     * @param {number} balance - What this company owes right now, in the market's currency, as its accounting system last reported it — the figure a credit limit is compared against, and the reason the limit could check nothing on its own. A COPY, never a live read: this app asks no accounting system anything, so the number is exactly as old as `source_synced_at` says and the tenant's `credit_check_max_age_hours` setting says how old is too old. Null means no source has ever reported one, which is NOT a balance of zero — reading it as nothing owed is the mistake this column exists to prevent. A negative figure is a credit balance. Written by whatever imports the accounting figures. Send `source_synced_at` with it — a balance whose age nobody knows cannot be used for a credit decision at all.
     * @param {number} balanceDue - How much of `balance` is already OVERDUE, in the same currency and from the same report. The difference between warning a customer and blocking one: a company at its limit with nothing overdue is buying normally, and one below its limit with an unpaid invoice from March is not. Null means no source has reported it; zero means nothing is overdue, and the two are not the same answer. Written by the same import, and null rather than 0 where the source reported nothing.
     * @param {string} branche - Industry / line of business, in the merchant's own words. Free text: no NACE code, no WZ number, no list to pick from — whatever somebody typed on the company. Segment rules read it, and both `?branche=` and an `eq` condition match it EXACTLY and case-sensitively, so 'Maschinenbau' and 'maschinenbau' are two different industries. Indexed, so it stays cheap to filter on.
     * @param {string} claimedCustomerNumber - The customer number the buyer SAID they already have when they registered and founded this company — a claim for the merchant to check, never a link. Written where the market's `registration_customer_number_target` is `claimed` (the default), and where it is `customer_number` but another company already holds the number. It is not `customer_number`: it is not unique, not a sign-in identifier and not what an ERP joins on, so a registration naming a number that exists neither learns so nor lands on that customer. Once the merchant has checked it, they set `customer_number` themselves. Null when the buyer named none, and for every company not founded by a registration.
     * @param {number} creditLimit - Ceiling on open receivables in the market's currency, and one of the inputs that decide whether an order is accepted at all. Set exactly when `credit_limit_mode` is 'limited', and then above 0; null otherwise — read the mode, never the null, to know whether there is a ceiling. Required with `credit_limit_mode` 'limited' and refused with any other mode (400 `limited_mode_requires_limit` / `limit_requires_limited_mode`).
     * @param {CreditLimitMode} creditLimitMode - Whether this company buys on credit, and how far: 'unset' (nobody decided — whoever checks credit applies its own fallback), 'limited' (open receivables up to `credit_limit`) or 'unlimited' (no ceiling, by decision). The mode is the decision; the amount exists only for 'limited'. A create naming neither this nor `credit_limit` inherits the market's `default_credit_limit_mode` (and, for 'limited', `default_credit_limit`). Leaving 'limited' without sending `credit_limit` clears the amount.
     * @param {string} customerNumber - The number this company carries in the merchant's own ERP — the key an ERP integration joins on, and what a service desk asks for on the phone. Free text with NO enforced format (a letter prefix and a running number is the common shape, but plain digits are just as valid), unique per tenant while it is set, and one of the fields duplicate detection can be pointed at. The real values come out of the merchant's ERP; nothing published here can name one that exists. A second company with the same number is a 409.
     * @param {boolean} deliveryBlock - True stops SHIPMENTS to this company while leaving login and ordering alone — the "they may order, we are just not sending anything until this is settled" state. Separate from `status` on purpose: blocking the login to stop a delivery locks out the people who could settle it. Default false.
     * @param {string} lifecycleStage - Where the company stands in the SALES PIPELINE, and a deliberately separate axis from `status`: a prospect that may log in and a customer that may not are both ordinary states, and one column cannot say that. One of the tenant's own stages (GET /customers/lifecycle-stages) — a fresh install starts with lead, prospect, customer, churned, and the merchant may add their own. Nothing moves it automatically; a stage changes when a person or an integration says so. A create without it gets the stage flagged as default; a value the tenant does not keep is a 400.
     * @param {string} locationCode - Code of the warehouse this company's availability is computed against — plain text naming `locations.code` in the inventories app. A CODE and not a foreign key: ADR-0055 forbids the cross-app one, and nothing here checks it, so a code that names no location simply computes availability against the default. It belongs on the customer rather than in inventories because inventories models what is IN a warehouse and not which customer buys out of which — a company served from the northern depot is a fact about the company. Null means no warehouse was agreed. Not validated against the inventories app — ADR-0055 forbids the cross-app read, so a code that names no location is stored and computes availability against the default.
     * @param {string} name - Legal or trading name of the COMPANY — never a person. Mirrored to the platform team, so a rename here is a rename in storefront auth too.
     * @param {string} paymentTerms - When this company has to pay — one of the tenant's own terms (GET /customers/payment-terms, seeded with prepayment, direct_debit, net_7/14/30/60/90). Null means nothing was agreed and the order flow falls back to the market's `default_payment_terms`. This is a commercial term, not a payment method: HOW they pay is the payments app's business. A create without it inherits the market's `default_payment_terms`; a value the tenant does not keep is a 400.
     * @param {string} priceList - Code of the price list this company buys on — plain text pointing into the prices app. ADR-0055 forbids the cross-app foreign key, so nothing here checks it: a code that names no list simply prices nothing. `standard` is the list the prices app seeds on install.
     * @param {object} settings - Free-form per-organization settings, keyed by whatever the merchant's own integrations agree on — this app never branches on a key in here. Segment rules can address a TOP-LEVEL key as `setting:<key>`, which is the whole reason the blob survives: a flag an ERP writes here selects a segment without a schema change. Commercial terms are typed columns now (payment_terms, credit_limit); writing them back in here leaves the checkout reading the column and finding nothing. Replaced wholesale on an update — send the whole object, not a patch of it.
     * @param {ShippingAdvice} shippingAdvice - Whether this company accepts a PART delivery: 'partial' ships what is available and lets the rest follow, 'complete' holds the whole order until every line can go at once. It decides whether a basket may offer a part quantity in the first place, so a checkout that ignores it promises a delivery date the warehouse cannot keep. Null means nothing was agreed and the store's own default applies. Only these two values — it is an ERP's own delivery flag, and there is no third way to ship an order. Null leaves it unagreed.
     * @param {OrganizationStatus} status - ACCESS, not pipeline: 'blocked' stops this company's people from logging in and is where a rejected registration parks the company it founded. 'active' is the default. For how far along a company is, read `lifecycle_stage` — reading this one for that is how a won deal gets locked out. Default 'active'.
     * @param {string} vatId - VAT identification number (USt-IdNr. in Germany) — the closest thing a B2B buyer has to a legal identity. Validated against the EU VIES service when the tenant's `organization_vat_id_required` setting is on, and stored verbatim otherwise, including for buyers outside the EU.
     * @param {string} customerGroup - What kind of business the company is, as the merchant sorts its customers: a code of the tenant's customer groups (GET /customers/customer-groups, or the vocabulary `customer-groups`), or null. Seeded with nothing, so null until the merchant fills the list. A registration may pick one; after that only the merchant moves a company to another group — a buyer's edit of it is a 403 `field_merchant_owned`. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} legalForm - The company's legal form: a code of the tenant's legal forms (GET /customers/legal-forms, or the vocabulary `legal-forms`), or null. Seeded with nothing. A registration may pick one, and the company's own people may change it. A code the list does not hold is a 400; a retired one is a 409 `value_inactive` unless the company already carries it.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsUpdate(id: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, name?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsUpdate(
        paramsOrFirst: { id: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, name?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string } | string,
        ...rest: [(string[] | string)?, (number)?, (number)?, (string)?, (string)?, (number)?, (CreditLimitMode)?, (string)?, (boolean)?, (string)?, (string)?, (string)?, (string)?, (string)?, (object)?, (ShippingAdvice)?, (OrganizationStatus)?, (string)?, (string)?, (string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, name?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, allowedPaymentMethods?: string[] | string, balance?: number, balanceDue?: number, branche?: string, claimedCustomerNumber?: string, creditLimit?: number, creditLimitMode?: CreditLimitMode, customerNumber?: string, deliveryBlock?: boolean, lifecycleStage?: string, locationCode?: string, name?: string, paymentTerms?: string, priceList?: string, settings?: object, shippingAdvice?: ShippingAdvice, status?: OrganizationStatus, vatId?: string, customerGroup?: string, legalForm?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                allowedPaymentMethods: rest[0] as string[] | string,
                balance: rest[1] as number,
                balanceDue: rest[2] as number,
                branche: rest[3] as string,
                claimedCustomerNumber: rest[4] as string,
                creditLimit: rest[5] as number,
                creditLimitMode: rest[6] as CreditLimitMode,
                customerNumber: rest[7] as string,
                deliveryBlock: rest[8] as boolean,
                lifecycleStage: rest[9] as string,
                locationCode: rest[10] as string,
                name: rest[11] as string,
                paymentTerms: rest[12] as string,
                priceList: rest[13] as string,
                settings: rest[14] as object,
                shippingAdvice: rest[15] as ShippingAdvice,
                status: rest[16] as OrganizationStatus,
                vatId: rest[17] as string,
                customerGroup: rest[18] as string,
                legalForm: rest[19] as string,
                idempotencyKey: rest[20] as string            
            };
        }
        
        const id = params.id;
        const allowedPaymentMethods = params.allowedPaymentMethods;
        const balance = params.balance;
        const balanceDue = params.balanceDue;
        const branche = params.branche;
        const claimedCustomerNumber = params.claimedCustomerNumber;
        const creditLimit = params.creditLimit;
        const creditLimitMode = params.creditLimitMode;
        const customerNumber = params.customerNumber;
        const deliveryBlock = params.deliveryBlock;
        const lifecycleStage = params.lifecycleStage;
        const locationCode = params.locationCode;
        const name = params.name;
        const paymentTerms = params.paymentTerms;
        const priceList = params.priceList;
        const settings = params.settings;
        const shippingAdvice = params.shippingAdvice;
        const status = params.status;
        const vatId = params.vatId;
        const customerGroup = params.customerGroup;
        const legalForm = params.legalForm;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/organizations/{id}'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof allowedPaymentMethods !== 'undefined') {
            apiPayload['allowed_payment_methods'] = allowedPaymentMethods;
        }
        if (typeof balance !== 'undefined') {
            apiPayload['balance'] = balance;
        }
        if (typeof balanceDue !== 'undefined') {
            apiPayload['balance_due'] = balanceDue;
        }
        if (typeof branche !== 'undefined') {
            apiPayload['branche'] = branche;
        }
        if (typeof claimedCustomerNumber !== 'undefined') {
            apiPayload['claimed_customer_number'] = claimedCustomerNumber;
        }
        if (typeof creditLimit !== 'undefined') {
            apiPayload['credit_limit'] = creditLimit;
        }
        if (typeof creditLimitMode !== 'undefined') {
            apiPayload['credit_limit_mode'] = creditLimitMode;
        }
        if (typeof customerGroup !== 'undefined') {
            apiPayload['customer_group'] = customerGroup;
        }
        if (typeof customerNumber !== 'undefined') {
            apiPayload['customer_number'] = customerNumber;
        }
        if (typeof deliveryBlock !== 'undefined') {
            apiPayload['delivery_block'] = deliveryBlock;
        }
        if (typeof legalForm !== 'undefined') {
            apiPayload['legal_form'] = legalForm;
        }
        if (typeof lifecycleStage !== 'undefined') {
            apiPayload['lifecycle_stage'] = lifecycleStage;
        }
        if (typeof locationCode !== 'undefined') {
            apiPayload['location_code'] = locationCode;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof paymentTerms !== 'undefined') {
            apiPayload['payment_terms'] = paymentTerms;
        }
        if (typeof priceList !== 'undefined') {
            apiPayload['price_list'] = priceList;
        }
        if (typeof settings !== 'undefined') {
            apiPayload['settings'] = settings;
        }
        if (typeof shippingAdvice !== 'undefined') {
            apiPayload['shipping_advice'] = shippingAdvice;
        }
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        if (typeof vatId !== 'undefined') {
            apiPayload['vat_id'] = vatId;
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
     * A block is a decision with a reason, not a field somebody edits. `kind: order` sets `status` to 'blocked' with the reason, the note, when and who — every contact behind the company stops buying and `organization.blocked` is published, exactly as when the status is edited. `kind: delivery` sets `delivery_block`: orders are still taken and nothing ships. Both land on the company's timeline as a system entry. Lifting a block is its own call, with a note.
     *
     * @param {string} params.id - The organization.
     * @param {CustomersOrganizationsBlockReason} params.reason - Why the company is blocked. Stored as its words in the tenant's default language.
     * @param {string} params.actor - Who set the block, as the record should name them.
     * @param {CustomersOrganizationsBlockKind} params.kind - Which block. 'order' (the default) stops ordering, 'delivery' stops shipping.
     * @param {string} params.note - What happened, in the merchant's own words. Stored on the timeline entry.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsBlock(params: { id: string, reason: CustomersOrganizationsBlockReason, actor?: string, kind?: CustomersOrganizationsBlockKind, note?: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * A block is a decision with a reason, not a field somebody edits. `kind: order` sets `status` to 'blocked' with the reason, the note, when and who — every contact behind the company stops buying and `organization.blocked` is published, exactly as when the status is edited. `kind: delivery` sets `delivery_block`: orders are still taken and nothing ships. Both land on the company's timeline as a system entry. Lifting a block is its own call, with a note.
     *
     * @param {string} id - The organization.
     * @param {CustomersOrganizationsBlockReason} reason - Why the company is blocked. Stored as its words in the tenant's default language.
     * @param {string} actor - Who set the block, as the record should name them.
     * @param {CustomersOrganizationsBlockKind} kind - Which block. 'order' (the default) stops ordering, 'delivery' stops shipping.
     * @param {string} note - What happened, in the merchant's own words. Stored on the timeline entry.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsBlock(id: string, reason: CustomersOrganizationsBlockReason, actor?: string, kind?: CustomersOrganizationsBlockKind, note?: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsBlock(
        paramsOrFirst: { id: string, reason: CustomersOrganizationsBlockReason, actor?: string, kind?: CustomersOrganizationsBlockKind, note?: string, idempotencyKey?: string } | string,
        ...rest: [(CustomersOrganizationsBlockReason)?, (string)?, (CustomersOrganizationsBlockKind)?, (string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, reason: CustomersOrganizationsBlockReason, actor?: string, kind?: CustomersOrganizationsBlockKind, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason: CustomersOrganizationsBlockReason, actor?: string, kind?: CustomersOrganizationsBlockKind, note?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as CustomersOrganizationsBlockReason,
                actor: rest[1] as string,
                kind: rest[2] as CustomersOrganizationsBlockKind,
                note: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const actor = params.actor;
        const kind = params.kind;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/customers/organizations/{id}/block'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof actor !== 'undefined') {
            apiPayload['actor'] = actor;
        }
        if (typeof kind !== 'undefined') {
            apiPayload['kind'] = kind;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * The account manager, from the sales-reps app, and the main contact, from here — what the card on the company's page shows. The sales-reps half is null when that app cannot be asked, so the card still names the main contact.
     *
     * @param {string} params.id - The organization.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationCare>}
     */
    customersOrganizationsCare(params: { id: string }): Promise<Models.OrganizationCare>;
    /**
     * The account manager, from the sales-reps app, and the main contact, from here — what the card on the company's page shows. The sales-reps half is null when that app cannot be asked, so the card still names the main contact.
     *
     * @param {string} id - The organization.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationCare>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsCare(id: string): Promise<Models.OrganizationCare>;
    customersOrganizationsCare(
        paramsOrFirst: { id: string } | string    
    ): Promise<Models.OrganizationCare> {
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

        const apiPath = '/v1/customers/organizations/{id}/care'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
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
     * The credit a company buys on is changed with a reason, so its timeline says what it was, what it is and why. The same rules as an edit apply: a limited mode needs an amount, any other mode clears it.
     *
     * @param {string} params.id - The organization.
     * @param {CustomersOrganizationsChangeCreditReason} params.reason - Why the credit changes. Stored as its words in the tenant's default language.
     * @param {number} params.creditLimit - The new limit, for the limited mode.
     * @param {CreditLimitMode} params.creditLimitMode - The new credit mode.
     * @param {string} params.note - What happened, in the merchant's own words. Stored on the timeline entry.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsChangeCredit(params: { id: string, reason: CustomersOrganizationsChangeCreditReason, creditLimit?: number, creditLimitMode?: CreditLimitMode, note?: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * The credit a company buys on is changed with a reason, so its timeline says what it was, what it is and why. The same rules as an edit apply: a limited mode needs an amount, any other mode clears it.
     *
     * @param {string} id - The organization.
     * @param {CustomersOrganizationsChangeCreditReason} reason - Why the credit changes. Stored as its words in the tenant's default language.
     * @param {number} creditLimit - The new limit, for the limited mode.
     * @param {CreditLimitMode} creditLimitMode - The new credit mode.
     * @param {string} note - What happened, in the merchant's own words. Stored on the timeline entry.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsChangeCredit(id: string, reason: CustomersOrganizationsChangeCreditReason, creditLimit?: number, creditLimitMode?: CreditLimitMode, note?: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsChangeCredit(
        paramsOrFirst: { id: string, reason: CustomersOrganizationsChangeCreditReason, creditLimit?: number, creditLimitMode?: CreditLimitMode, note?: string, idempotencyKey?: string } | string,
        ...rest: [(CustomersOrganizationsChangeCreditReason)?, (number)?, (CreditLimitMode)?, (string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, reason: CustomersOrganizationsChangeCreditReason, creditLimit?: number, creditLimitMode?: CreditLimitMode, note?: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, reason: CustomersOrganizationsChangeCreditReason, creditLimit?: number, creditLimitMode?: CreditLimitMode, note?: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                reason: rest[0] as CustomersOrganizationsChangeCreditReason,
                creditLimit: rest[1] as number,
                creditLimitMode: rest[2] as CreditLimitMode,
                note: rest[3] as string,
                idempotencyKey: rest[4] as string            
            };
        }
        
        const id = params.id;
        const reason = params.reason;
        const creditLimit = params.creditLimit;
        const creditLimitMode = params.creditLimitMode;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof reason === 'undefined') {
            throw new RevenexxException('Missing required parameter: "reason"');
        }

        const apiPath = '/v1/customers/organizations/{id}/change-credit'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof creditLimit !== 'undefined') {
            apiPayload['credit_limit'] = creditLimit;
        }
        if (typeof creditLimitMode !== 'undefined') {
            apiPayload['credit_limit_mode'] = creditLimitMode;
        }
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
        }
        if (typeof reason !== 'undefined') {
            apiPayload['reason'] = reason;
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
     * Brings an organization back from the trash together with the contacts that went with it — the ones that carry its `trash_batch`. A contact trashed on its own before stays in the trash. Their logins are switched back on unless the record itself says no (blocked, or an undecided registration). Needs the same right as the delete.
     *
     * @param {string} params.id - The organization to restore.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationRestoreResult>}
     */
    customersOrganizationsRestore(params: { id: string, idempotencyKey?: string }): Promise<Models.OrganizationRestoreResult>;
    /**
     * Brings an organization back from the trash together with the contacts that went with it — the ones that carry its `trash_batch`. A contact trashed on its own before stays in the trash. Their logins are switched back on unless the record itself says no (blocked, or an undecided registration). Needs the same right as the delete.
     *
     * @param {string} id - The organization to restore.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.OrganizationRestoreResult>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsRestore(id: string, idempotencyKey?: string): Promise<Models.OrganizationRestoreResult>;
    customersOrganizationsRestore(
        paramsOrFirst: { id: string, idempotencyKey?: string } | string,
        ...rest: [(string)?]    
    ): Promise<Models.OrganizationRestoreResult> {
        let params: { id: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                idempotencyKey: rest[0] as string            
            };
        }
        
        const id = params.id;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }

        const apiPath = '/v1/customers/organizations/{id}/restore'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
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
     * Who is responsible for a customer lives in the sales-reps app, so this call asks it: the coverage of the rep and the company is recorded when there is none, and the rep is made the responsible one there. The rep's name is copied to `account_manager_name` for the company list, and the change lands on the company's timeline.
     *
     * @param {string} params.id - The organization.
     * @param {string} params.repCode - The rep's code in the sales-reps app.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsSetAccountManager(params: { id: string, repCode: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * Who is responsible for a customer lives in the sales-reps app, so this call asks it: the coverage of the rep and the company is recorded when there is none, and the rep is made the responsible one there. The rep's name is copied to `account_manager_name` for the company list, and the change lands on the company's timeline.
     *
     * @param {string} id - The organization.
     * @param {string} repCode - The rep's code in the sales-reps app.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsSetAccountManager(id: string, repCode: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsSetAccountManager(
        paramsOrFirst: { id: string, repCode: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, repCode: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, repCode: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                repCode: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const repCode = params.repCode;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof repCode === 'undefined') {
            throw new RevenexxException('Missing required parameter: "repCode"');
        }

        const apiPath = '/v1/customers/organizations/{id}/set-account-manager'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof repCode !== 'undefined') {
            apiPayload['rep_code'] = repCode;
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
     * Mark one person of the company as its main contact — the recipient of documents and invitations — and release whoever held it, in one call. `primary_contact_id` follows. Naming the main contact again changes nothing.
     *
     * @param {string} params.id - The organization.
     * @param {string} params.contactId - The person of this company who becomes the main contact.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsSetPrimaryContact(params: { id: string, contactId: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * Mark one person of the company as its main contact — the recipient of documents and invitations — and release whoever held it, in one call. `primary_contact_id` follows. Naming the main contact again changes nothing.
     *
     * @param {string} id - The organization.
     * @param {string} contactId - The person of this company who becomes the main contact.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsSetPrimaryContact(id: string, contactId: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsSetPrimaryContact(
        paramsOrFirst: { id: string, contactId: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, contactId: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, contactId: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                contactId: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const contactId = params.contactId;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof contactId === 'undefined') {
            throw new RevenexxException('Missing required parameter: "contactId"');
        }

        const apiPath = '/v1/customers/organizations/{id}/set-primary-contact'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof contactId !== 'undefined') {
            apiPayload['contact_id'] = contactId;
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
     * Lift the delivery block of a company, with a note saying why. The reason, the note, when and who are cleared from the record and the lifting lands on the company's timeline.
     *
     * @param {string} params.id - The organization.
     * @param {string} params.note - Why the block is lifted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsUnblockDelivery(params: { id: string, note: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * Lift the delivery block of a company, with a note saying why. The reason, the note, when and who are cleared from the record and the lifting lands on the company's timeline.
     *
     * @param {string} id - The organization.
     * @param {string} note - Why the block is lifted.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsUnblockDelivery(id: string, note: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsUnblockDelivery(
        paramsOrFirst: { id: string, note: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, note: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, note: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                note: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof note === 'undefined') {
            throw new RevenexxException('Missing required parameter: "note"');
        }

        const apiPath = '/v1/customers/organizations/{id}/unblock-delivery'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
     * Lift the order block of a company, with a note saying why. The reason, the note, when and who are cleared from the record and the lifting lands on the company's timeline.
     *
     * @param {string} params.id - The organization.
     * @param {string} params.note - Why the block is lifted.
     * @param {string} params.idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     */
    customersOrganizationsUnblockOrder(params: { id: string, note: string, idempotencyKey?: string }): Promise<Models.Organization>;
    /**
     * Lift the order block of a company, with a note saying why. The reason, the note, when and who are cleared from the record and the lifting lands on the company's timeline.
     *
     * @param {string} id - The organization.
     * @param {string} note - Why the block is lifted.
     * @param {string} idempotencyKey - Makes a retried write safe. An opaque key of 1 to 255 visible ASCII characters, made by the caller for one request (an outbox item's id, say), unique per tenant, credential and acting person.

The first call with a key runs. A later call with the same key and the same request (method, route, query and body) is answered with the first call's answer, marked `Idempotent-Replayed: true`, and does not reach the app again. The same key with another request is `422 idempotency_key_reuse`; a call while the first is still running is `409 idempotency_key_in_use` with `Retry-After`.

Answers are kept 24 hours from the first call, for `2xx` and `4xx` only and up to 1 MB: after a `5xx` a retry with the same key runs again. The key is passed on to the app.
     * @throws {RevenexxException}
     * @returns {Promise<Models.Organization>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    customersOrganizationsUnblockOrder(id: string, note: string, idempotencyKey?: string): Promise<Models.Organization>;
    customersOrganizationsUnblockOrder(
        paramsOrFirst: { id: string, note: string, idempotencyKey?: string } | string,
        ...rest: [(string)?, (string)?]    
    ): Promise<Models.Organization> {
        let params: { id: string, note: string, idempotencyKey?: string };
        
        if ((paramsOrFirst && typeof paramsOrFirst === 'object' && !Array.isArray(paramsOrFirst))) {
            params = (paramsOrFirst || {}) as { id: string, note: string, idempotencyKey?: string };
        } else {
            params = {
                id: paramsOrFirst as string,
                note: rest[0] as string,
                idempotencyKey: rest[1] as string            
            };
        }
        
        const id = params.id;
        const note = params.note;
        const idempotencyKey = params.idempotencyKey;

        if (typeof id === 'undefined') {
            throw new RevenexxException('Missing required parameter: "id"');
        }
        if (typeof note === 'undefined') {
            throw new RevenexxException('Missing required parameter: "note"');
        }

        const apiPath = '/v1/customers/organizations/{id}/unblock-order'.replace('{id}', encodeURIComponent(Client.simpleValue(id)));
        const apiPayload: Payload = {};
        if (typeof note !== 'undefined') {
            apiPayload['note'] = note;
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
