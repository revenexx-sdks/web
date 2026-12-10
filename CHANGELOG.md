## v0.14.0
- Breaking: per-app vocabulary types replace the shared Vocabulary and VocabularyIndex models (for example CampaignsVocabulary)
- Breaking: the request bodies of marketing-consents confirm and withdraw, quotes review and quotes number-range defaults now list only the fields those endpoints accept
- Breaking: search collection parameters take a string
- Regenerated from the latest API specification

## v0.13.0
- Breaking: argument order changed on 1 method (only calls that pass arguments by position break): CustomersContacts.customersOrganizationsEventsCreate
- Breaking: parameter origin type changed on QuotesQuotes.quotesQuotesList
- Breaking: parameter collection type changed on Search.searchGetCollection, Search.searchGetDocument, Search.searchSearchDocuments, Search.searchSearchDocumentsGet
- New methods: Products.productsClassificationChange, Products.productsClassificationForm, Products.productsClassificationSuggestions, Products.productsClassificationSummary, Products.productsClassificationValuesWrite, Products.productsHighlightOptions, Products.productsTextMappingsApply, Products.productsTextMappingsCreate, Products.productsTextMappingsDelete, Products.productsTextMappingsGet, Products.productsTextMappingsList, Products.productsTextMappingsUpdate, ProductsDataModel.productsClassFamilyRulesCreate, ProductsDataModel.productsClassFamilyRulesDelete, ProductsDataModel.productsClassFamilyRulesGet, ProductsDataModel.productsClassFamilyRulesList, ProductsDataModel.productsClassFamilyRulesUpdate, ProductsDataModel.productsFamiliesGroupSuggestions, ProductsDataModel.productsFamiliesGroupSuggestionsApply, ProductsDataModel.productsFamiliesHighlightOptions, SalesRepsSignIn.salesRepsAuthApprovalsAnswer, SalesRepsSignIn.salesRepsAuthApprovalsRead, SalesRepsSignIn.salesRepsAuthEnrol, SalesRepsSignIn.salesRepsAuthMfaApprovalConfirm, SalesRepsSignIn.salesRepsAuthMfaApprovalRequest, SalesRepsSignIn.salesRepsAuthMfaAuthenticatorConfirm, SalesRepsSignIn.salesRepsAuthMfaAuthenticatorCreate, SalesRepsSignIn.salesRepsAuthMfaAuthenticatorDelete
- Breaking: removed Collection, Origin.Buyer, Origin.Seller
- New types: AdaptedClassLabelSource, AdaptedClassOrigin, AdaptedClassWithFeaturesLabelSource, AdaptedClassWithFeaturesOrigin, ApplyState, Change, ClassificationFormClassState, ClassificationFormFieldDataType, ClassificationFormFieldOrigin, ClassificationsCustomClasses, ClassificationsCustomFeatures, ClassificationsDelivery and 130 more
- New enum values: Origin.Own, Origin.Standard
- Now accept null: Models.OrganizationActivityRequest.contact_id

## v0.12.0
- Breaking: argument order changed on 15 methods (only calls that pass arguments by position break): Io.createImport, Io.runProfile, Products.productsCreate, Products.productsList, Products.productsUpdate, ProductsDataModel.productsFamiliesCreate, ProductsDataModel.productsFamiliesList, ProductsDataModel.productsFamiliesUpdate, ProductsDataModel.productsFamilyAttributesCreate, ProductsDataModel.productsFamilyAttributesList, ProductsDataModel.productsFamilyAttributesUpdate, Punchout.punchoutAccountsCreate and 3 more
- Breaking: SalesRepsRoster.salesRepsRepsCreate, SalesRepsRoster.salesRepsRepsList, SalesRepsRoster.salesRepsRepsUpdate no longer take mayActForBuyers
- New methods: Io.deleteImportSource, PagesDelivery.pagesDeliveryVersion, Products.productsClassificationValuesResolve, Products.productsClassificationValuesSettle, Products.productsProductClassificationsCreate, Products.productsProductClassificationsDelete, Products.productsProductClassificationsGet, Products.productsProductClassificationsList, Products.productsProductClassificationsUpdate, ProductsDataModel.productsAttributeTypesList
- New option dryRun on Io.createImport, Io.runProfile
- New option highlightAttributes on Products.productsCreate, Products.productsUpdate, ProductsDataModel.productsFamiliesCreate, ProductsDataModel.productsFamiliesList, ProductsDataModel.productsFamiliesUpdate
- New options classificationPending, highlightAttributes on Products.productsList
- New options classCode, release, system on ProductsDataModel.productsAttributeSchema
- New option groupId on ProductsDataModel.productsFamilyAttributesCreate, ProductsDataModel.productsFamilyAttributesList, ProductsDataModel.productsFamilyAttributesUpdate
- New option classificationTarget on Punchout.punchoutAccountsCreate, Punchout.punchoutAccountsUpdate
- New options roles, teamCode on SalesRepsRoster.salesRepsRepsCreate, SalesRepsRoster.salesRepsRepsUpdate
- New option teamCode on SalesRepsRoster.salesRepsRepsList
- New option factor on SalesRepsSignIn.salesRepsAuthMfaChallengeRequest
- Breaking: field may_act_for_buyers removed from 6 types: Models.Rep, Models.RepCreateRequest, Models.RepFilter, Models.RepUpdateRequest, Models.RepUpdated, Models.SignedInRep
- Breaking: Models.RepResolution lost field see_all_customers
- Breaking: removed ContactPermissionsPermissions.AddressesManage, ContactPermissionsPermissions.CartsManage, ContactPermissionsPermissions.CatalogRead, ContactPermissionsPermissions.ContactsManage, ContactPermissionsPermissions.ContactsRead, ContactPermissionsPermissions.OrdersApprove, ContactPermissionsPermissions.OrdersCreate, ContactPermissionsPermissions.OrdersRead, ContactPermissionsPermissions.OrdersRequest, ContactPermissionsPermissions.OrganizationManage, PrincipalResolutionPermissions.AddressesManage, PrincipalResolutionPermissions.CartsManage, PrincipalResolutionPermissions.CatalogRead, PrincipalResolutionPermissions.ContactsManage, PrincipalResolutionPermissions.ContactsRead, PrincipalResolutionPermissions.OrdersApprove, PrincipalResolutionPermissions.OrdersCreate, PrincipalResolutionPermissions.OrdersRead, PrincipalResolutionPermissions.OrdersRequest, PrincipalResolutionPermissions.OrganizationManage
- Breaking: field session type changed on Models.RepMe
- New fields release_id, release_status on Models.AcceptResult, Models.Quote, Models.QuoteDetail
- New field source_led on Models.AttributeField, Models.AttributeGroups, Models.AttributeOptions, Models.Attributes, Models.Categories, Models.FamilyVariants, Models.Manufacturers, Models.ProductAssociations, Models.ProductCategories
- New fields highlight_attributes, source_led on Models.Families
- New field highlight_attributes on Models.FamiliesCreateRequest, Models.FamiliesFilter, Models.FamiliesUpdateRequest, Models.ProductsCreateRequest, Models.ProductsUpdateRequest
- New fields group_id, source_led on Models.FamilyAttributes
- New field group_id on Models.FamilyAttributesCreateRequest, Models.FamilyAttributesFilter, Models.FamilyAttributesUpdateRequest
- New fields classification_pending, classification_report, classifications, highlight_attributes, highlights, source_led on Models.ProductBatchRow, Models.Products
- New fields classification_pending, highlight_attributes on Models.ProductsFilter
- New field classification_target on Models.PunchoutAccount, Models.PunchoutAccountCreateRequest, Models.PunchoutAccountUpdateRequest
- New field classification on Models.PunchoutReturnPreview
- New field author_ref on Models.QuoteAttachment
- New field actor_ref on Models.QuoteEvent
- New fields roles, team_code on Models.Rep, Models.RepCreateRequest, Models.RepUpdateRequest, Models.RepUpdated
- New field team_code on Models.RepFilter
- New field factor on Models.RepMfaChallenge, Models.RepMfaChallengeRequest
- New field authenticator_setup_required on Models.RepMfaConfirmed
- New fields limits, roles, scope on Models.RepResolution
- New fields authenticator_setup_required, methods on Models.RepSignedIn
- New field scope on Models.RepWorklist
- New field carried on Models.RepWorklistItem
- New fields limits, permissions, roles, scope, team_code on Models.SignedInRep
- New types: AcceptResultReleaseStatus, CheckState, Models.AttributeSchemaClass, Models.AttributeType, Models.ClassificationValuesClass, Models.ClassificationValuesFeature, Models.ClassificationValuesItem, Models.ClassificationValuesResolveRequest, Models.ClassificationValuesResult, Models.ClassificationValuesSettleRequest, Models.DefaultProductClassificationsFilter, Models.DeliveryVersion and 18 more
- New enum values: ContactPermissionsPermissions.RevenexxCartsManage, ContactPermissionsPermissions.RevenexxCustomersAddressesManage, ContactPermissionsPermissions.RevenexxCustomersContactsManage, ContactPermissionsPermissions.RevenexxCustomersContactsRead, ContactPermissionsPermissions.RevenexxCustomersOrganizationsManage, ContactPermissionsPermissions.RevenexxOrderlistsManage, ContactPermissionsPermissions.RevenexxOrdersApprove, ContactPermissionsPermissions.RevenexxOrdersCreate, ContactPermissionsPermissions.RevenexxOrdersRead, ContactPermissionsPermissions.RevenexxOrdersRequest, ContactPermissionsPermissions.RevenexxPricesRead, PrincipalResolutionPermissions.RevenexxCartsManage and 11 more

## v0.11.0
- Node packages moved to /integrations/packages (listPackages, getPackage, …)
- New Integration Studio operations under /integrations: workflows, runs, triggers, schedules, templates, nodes, credentials, secrets, dead letters (PE-1670)

## v0.10.0
- Breaking: argument order changed on 114 methods (only calls that pass arguments by position break): AudiencesAudiences.audiencesAudiencesCreate, CampaignsAttribution.campaignsAttributionList, CampaignsCampaigns.campaignsCampaignsCreate, CampaignsCampaigns.campaignsCampaignsList, CampaignsCampaigns.campaignsCampaignsUpdate, CampaignsTasks.campaignsTasksCreate, CampaignsTasks.campaignsTasksUpdate, CampaignsTouches.campaignsTouchesList, ConsentManagerRegistry.consentManagerCookiesCreate, ConsentManagerRegistry.consentManagerCookiesUpdate, ConsentManagerRegistry.consentManagerPurposesCreate, ConsentManagerRegistry.consentManagerPurposesUpdate and 102 more
- Breaking: Customers.customersAuthMfaChallenge, Customers.customersAuthOtpConfirm no longer take userId
- Breaking: Products.productsCreate, Products.productsUpdate no longer take completeness
- Breaking: ProductsCategories.productsCategoriesCreate, ProductsCategories.productsCategoriesUpdate no longer take xpath
- Breaking: QuotesRanges.quotesRangesCreate no longer takes id, tenantId
- Breaking: QuotesRanges.quotesRangesUpdate no longer takes tenantId
- Breaking: ReviewsReviews.reviewsReviewsList no longer takes authorFirstName, authorLastName, body, merchantReply, moderatedBy, rejectionReason, repliedBy, title
- Breaking: Customers.customersAuthMfaChallenge now requires sessionSecret
- Breaking: Customers.customersAuthOtpConfirm now requires email
- Breaking: parameter channel type changed on AudiencesRules.audiencesRulesCreate, AudiencesRules.audiencesRulesUpdate, MarketingConsentsEvidence.marketingConsentsConsentEventsList, MarketingConsentsEvidence.marketingConsentsImportsCreate, MarketingConsentsEvidence.marketingConsentsImportsList, MarketingConsentsSubscriptions.marketingConsentsEligibilityCheck, MarketingConsentsSubscriptions.marketingConsentsPreferencesLinks, MarketingConsentsSubscriptions.marketingConsentsSubscriptionsList, MarketingConsentsSubscriptions.marketingConsentsSubscriptionsRequest
- Breaking: parameter model type changed on CampaignsCampaigns.campaignsCampaignsPerformance
- Breaking: parameter scope type changed on Messaging.suppressionIndex, Messaging.suppressionStore
- New methods: AdsSpend.adsSpendCampaign, AdsSpend.adsSpendCampaigns, AdsSpend.adsSpendSummary, AudiencesAudiences.audiencesAudiencesReach, AudiencesAudiences.audiencesAudiencesSummary, AudiencesAudiences.audiencesAudiencesUsage, AudiencesMembers.audiencesMembersReach, CampaignsCampaigns.campaignsCampaignsCollect, CampaignsCampaigns.campaignsCampaignsResults, CampaignsCampaigns.campaignsCampaignsSummary, CampaignsCampaigns.campaignsCampaignsWorkspace, CampaignsTasks.campaignsTasksAssignees, ConsentManagerPolicy.consentManagerBannerUpdateById, CustomersFollowUps.customersContactEventsUpdate, DocumentsRegister.documentsDocumentsEmptyTrash, DocumentsRegister.documentsDocumentsPurge, DocumentsRegister.documentsDocumentsRestore, Forms.formsAfterSubmit, Forms.formsBlocks, Forms.formsChecklist, Forms.formsFigures, Forms.formsPreviewGrant, Forms.formsPreviewGrantsList, Forms.formsPreviewGrantsRevoke, Forms.formsShare, Forms.formsSummary, InventoriesStock.inventoriesStockMigrateProducts, JourneysJourneys.journeysJourneysStory, JourneysJourneys.journeysJourneysSummary, JourneysTemplates.journeysTemplatesDefaults, JourneysTemplates.journeysTemplatesEnsure, LoyaltyPrograms.loyaltyProgramsChecklist, LoyaltyPrograms.loyaltyProgramsNearNextTier, LoyaltyPrograms.loyaltyProgramsPreview, LoyaltyPrograms.loyaltyProgramsStart, LoyaltyPrograms.loyaltyProgramsSummary, MailingsHealth.mailingsHealthSummary, MailingsMailings.mailingsMailingsAbSplit, MailingsMailings.mailingsMailingsAbTest, MailingsMailings.mailingsMailingsInbox, MailingsVariants.mailingsVariantsCreate, MailingsVariants.mailingsVariantsDelete, MailingsVariants.mailingsVariantsUpdate, MailingsVariants.mailingsVariantsWin, MarketingConsentsSubscriptions.marketingConsentsContactsLinkRun, MarketingConsentsSubscriptions.marketingConsentsSetupOverview, MarketingConsentsSubscriptions.marketingConsentsSetupSummary, MarketingConsentsSubscriptions.marketingConsentsSubscriptionsCreateContact, MarketingConsentsSubscriptions.marketingConsentsSubscriptionsLinkContact, MarketingConsentsTypes.marketingConsentsConsentTextsSuggestion, MarketingConsentsTypes.marketingConsentsSetupConsentTexts, Markets.marketsActivate, Orderlists.orderlistsBackfillOwnerNames, Orderlists.orderlistsItemCreate, Orderlists.orderlistsItemDelete, Orderlists.orderlistsItemUpdate, Orderlists.orderlistsPreferencesGet, Orderlists.orderlistsPreferencesUpdate, Orderlists.orderlistsPromotionDigestRun, Orders.ordersImport, Orders.ordersMigrationsLineCount, Orders.ordersMigrationsReturnPositions, Orders.ordersSavings, Pages.pagesPagesBundles, Pages.pagesPagesPublishSourceTranslations, Pages.pagesPagesPurge, Pages.pagesPagesTrashEmpty, Pages.pagesTemplatesPatch, PaymentsMethods.paymentsMethodsCleanup, Prices.pricesEntriesMigrateProducts, Prices.pricesEntryCreate, Prices.pricesEntryDelete, Prices.pricesEntryUpdate, Procurement.procurementPurchaseRequestsDelete, Procurement.procurementPurchaseRequestsImport, Products.productsReleaseMigration, Products.productsSetupMark, Products.productsSetupUnmark, Products.productsThumbnailsRefresh, ProductsAssets.productsAssetsUsage, ProductsCategories.productsCategoriesProducts, ProductsDataModel.productsFamiliesCompleteness, ProductsManufacturers.productsManufacturersMerge, ProductsManufacturers.productsManufacturersResolve, PromotionsEvaluation.promotionsEvaluationProducts, PromotionsPromotions.promotionsPromotionsSummary, PromotionsRedemptions.promotionsRedemptionsRevenue, QuotesPricing.quotesPricingSyncFollowUps, ReviewsModeration.reviewsModerationPublishPending, ReviewsModeration.reviewsModerationSummary, ReviewsReviews.reviewsReviewsBackfillProducts, Settings.settingsListStorefronts, Settings.settingsListTeam, TagManagerTags.tagManagerThemeEventsList, TagManagerTags.tagManagerVocabulariesGet
- New options isLastTouch, variantId on CampaignsAttribution.campaignsAttributionList
- New options campaignId, scope on CampaignsCalendar.campaignsCalendarRead
- New options attributionModel, audienceIds, compareCampaignId on CampaignsCampaigns.campaignsCampaignsCreate, CampaignsCampaigns.campaignsCampaignsUpdate
- New options attributionModel, audienceId, compareCampaignId, deletedBy, deletedById, firstAudienceId, purgeBlockedReason, startMissed, trashBatch on CampaignsCampaigns.campaignsCampaignsList
- New option assigneeUserId on CampaignsTasks.campaignsTasksCreate, CampaignsTasks.campaignsTasksList, CampaignsTasks.campaignsTasksUpdate
- New option variantId on CampaignsTouches.campaignsTouchesList, MailingsMailings.mailingsMailingsPreview, MailingsMailings.mailingsMailingsTest, MailingsRecipients.mailingsRecipientsList
- New options createdAt, id, updatedAt on ConsentManagerRegistry.consentManagerCookiesCreate, ConsentManagerRegistry.consentManagerPurposesCreate
- New options createdAt, idBody, updatedAt on ConsentManagerRegistry.consentManagerCookiesUpdate, ConsentManagerRegistry.consentManagerPurposesUpdate
- New options catalogKey, catalogVersion, createdAt, id, updatedAt on ConsentManagerRegistry.consentManagerVendorsCreate
- New options catalogKey, catalogVersion, createdAt, idBody, updatedAt on ConsentManagerRegistry.consentManagerVendorsUpdate
- New options actingRep, impersonationId on Customers.customersAuthHandoff
- New options billingAddress, customerNumber, jobTitle, phone, salutation on Customers.customersAuthRegister
- New option sessionId on Customers.customersPrincipalResolve
- New option salutation on CustomersContacts.customersContactsCreate, CustomersContacts.customersContactsList, CustomersContacts.customersContactsUpdate
- New options assignee, dueAt on CustomersContacts.customersContactsEventsCreate, CustomersContacts.customersOrganizationsEventsCreate
- New options allowedPaymentMethods, claimedCustomerNumber on CustomersOrganizations.customersOrganizationsCreate, CustomersOrganizations.customersOrganizationsUpdate
- New option claimedCustomerNumber on CustomersOrganizations.customersOrganizationsList
- New option url on CustomersOrganizations.customersOrganizationsOnboard
- New options deletedAt, deletedBy, deletedById, purgeAt, purgeBlockedReason, trashBatch, trashed on DocumentsRegister.documentsDocumentsList
- New options attribution, previewToken on Forms.formsSubmissionsCreate
- New option isPreview on Forms.formsSubmissionsList, Forms.formsSubmissionsPrune
- New option externalRef on InventoriesStock.inventoriesAdjust, InventoriesStock.inventoriesMovementsList, InventoriesStock.inventoriesReceive, InventoriesStock.inventoriesRestock
- New options audienceCode, audienceId, createdFrom, createdTo, runningFrom, runningTo on JourneysJourneys.journeysJourneysList
- New option campaignRef on JourneysTemplates.journeysTemplatesCopy
- New option availability on JourneysTemplates.journeysTemplatesList
- New option paidAmount on LoyaltyBonus.loyaltyBonusPay
- New options abTestShare, abWaitHours, abWinnerRule on MailingsMailings.mailingsMailingsCreate, MailingsMailings.mailingsMailingsUpdate
- New options abStatus, scheduledFrom, scheduledTo, sentFrom, sentTo on MailingsMailings.mailingsMailingsList
- New option attribution on MarketingConsentsSubscriptions.marketingConsentsSubscriptionsRequest
- New option cancelledByOther on Orders.ordersCancel, Orders.ordersItemsCancel
- New option checkOpen on Orders.ordersComplete
- Breaking: field tenant_id removed from 61 types: Models.AcceptResult, Models.Address, Models.AddressTypeRow, Models.Assignment, Models.AssignmentRole, Models.AvailabilityState, Models.BannerDraft, Models.Cart, Models.CartConversion, Models.CartItem, Models.Channel, Models.ChannelTypeRow and 49 more
- Breaking: field createdAt removed from 2 types: Models.AuthMagicLinkResponse, Models.AuthOtpResponse
- Breaking: field id removed from 3 types: Models.AuthMagicLinkResponse, Models.AuthOtpResponse, Models.AuthRecoveryResponse
- Breaking: field userId removed from 3 types: Models.AuthMagicLinkResponse, Models.AuthOtpResponse, Models.AuthRecoveryResponse
- Breaking: field user_id removed from 2 types: Models.AuthMfaChallengeRequest, Models.AuthOtpConfirmRequest
- Breaking: field market_id removed from 2 types: Models.Cart, Models.CartConversion
- Breaking: field path removed from 2 types: Models.CategoriesCreateRequest, Models.CategoriesUpdateRequest
- Breaking: field public removed from 3 types: Models.OrderList, Models.OrderListSummary, Models.OrderListWithItems
- Breaking: field completeness removed from 2 types: Models.ProductsCreateRequest, Models.ProductsUpdateRequest
- Breaking: Models.ConsentSummary lost fields actions, from, market, purposes, records, to, truncated
- Breaking: Models.NumberRangeCreate lost field id
- Breaking: Models.Vocabulary lost field inactive
- Breaking: removed Channel.Sms, Channel.Whatsapp, Models.DefaultAuthMagicLinkResponse, Models.DefaultAuthOtpResponse, Models.DefaultAuthRecoveryResponse, Models.ReviewStarBars, Scope.Marketing, VocabularyDefaultTone, VocabularySource
- Breaking: Models.AuthMfaChallengeRequest has new required field session_secret
- Breaking: Models.AuthOtpConfirmRequest has new required field email
- Breaking: return type changed on Customers.customersAuthMagicLink, Customers.customersAuthOtp, Customers.customersAuthRecovery, Pages.pagesTemplatesGet, Pages.pagesTemplatesUpdate, PagesEditor.pagesEditorTemplatesCreate, ReviewsAggregates.reviewsAggregatesReviewStars, SalesRepsRoster.salesRepsRepsUpdate
- Breaking: field click_rate_percent type changed on Models.Mailing
- Breaking: field open_rate_percent type changed on Models.Mailing
- Breaking: field state type changed on Models.ReviewForm
- Breaking: field request_state type changed on Models.ReviewSubmitResult
- Breaking: field default_tone type changed on Models.Vocabulary
- Breaking: field source type changed on Models.Vocabulary
- and 837 more changes

## v0.9.0
- Breaking: Apps.appsCreateDeployment, Cubes.cubesCreateDeployment, Sites.sitesCreateDeployment take a new releaseMode argument where onProgress was
- Breaking: Models.Deployment has new required fields buildDigest, gateResultsJson, releaseMode
- Breaking: Models.Function, Models.Site have new required fields vcsPreviewsEnabled, vcsTriggerMode
- Breaking: Models.MfaChallenge has new required field code
- Breaking: parameter params type changed on Apps.appsCreate, Apps.appsCreateDeployment, Apps.appsUpdate, Cubes.cubesCreateDeployment, Sites.sitesCreate, Sites.sitesCreateDeployment, Sites.sitesUpdate
- New methods: Apps.appsAcceptRelease, Apps.appsAcceptThemeRelease, Apps.appsListReleases, Apps.appsListThemeReleases, Apps.appsPublishTheme, Apps.appsRebuildRelease, Apps.appsUnpublishTheme, Cubes.cubesAcceptRelease, Cubes.cubesListReleases, Cubes.cubesRebuildRelease
- New options vcsPreviewsEnabled, vcsTriggerMode on Apps.appsCreate, Apps.appsUpdate, Sites.sitesCreate, Sites.sitesUpdate
- New types: Integrations, Models.Installation, Models.Integration, Models.IntegrationList, ReleaseMode
- New enum values: Scopes.CubesRead, Scopes.CubesWrite, Scopes.IntegrationsRead, Scopes.IntegrationsWrite
- and 1 more addition

## v0.8.0
- New: DELETE /v1/cubes/{cubeId}, GET /v1/cubes, GET /v1/cubes/{cubeId}, GET /v1/cubes/{cubeId}/deployments and 5 more. Regenerated from the latest API specification.

## v0.7.0
- Regenerated from the latest API specification

## v0.6.2
- CI checks on every pull request, publish behind the checks, Dependabot security updates and a committed branch ruleset

## v0.6.1
- CI checks on every pull request, publish behind the checks, Dependabot security updates and a committed branch ruleset

## v0.6.0
- Breaking: costCentersCostCentersCreate now requires organizationId, and it moved ahead of the optional parameters (positional callers must update); Search and model signatures changed; the Collection enum was removed. Regenerated from the latest API specification.

## v0.5.0
- Required + nullable parameters are now required and typed T | null (fixes the 0.4.0 build); includes ordersApprove / ordersReject.

## v0.4.0
- Regenerated from the latest API specification

## v0.3.0
-  Parameter types and positions changed across many services and some enums were removed (Collection, ContactUpdateRequestRegistrationStatus), following the current API spec; err.message now carries an app's refusal reason.

## v0.2.0
- Regenerated from the latest API specification (adds cost-centers, procurement, promotions, quotes and punchout; response models replace the previous error-typed returns)

## v0.1.0
- Regenerated from the latest API specification

## v0.1.0
- Regenerated from the latest API specification

## v0.0.15
- Regenerated from the latest API specification

## v0.0.14
- Regenerated from the latest API specification

## v0.0.13
- Regenerated from the latest API specification

## v0.0.12
- Regenerated from the latest API specification

## v0.0.11
- Regenerated from the latest API specification

## v0.0.10
- Regenerated from the latest API specification

## v0.0.9
- Regenerated from the latest API specification

## v0.0.8
- Regenerated from the latest API specification

## v0.0.7
- Regenerated from the latest API specification

## v0.0.6
- Regenerated from the latest API specification

## v0.0.5
- Regenerated from the latest API specification

## v0.0.4
- Regenerated from the latest API specification

## v0.0.3
- Regenerated from the latest API specification

## v0.0.2
- Regenerated from the latest API specification

## v0.0.1
- Initial release
