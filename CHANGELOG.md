## v0.20.0

No breaking changes. 2 response fields can now be null. 1 new class, 12 new methods, 87 new optional
fields, 36 new types, 21 new enums, 20 new enum cases, 13 compatible type changes.

### Can now be null
These response fields could already be missing and can now also be `null`. Code that only checks for
`undefined` needs a check for `null` too, for example `value ?? fallback`.

- **Models.DirectOrder**: `cart_id`.
- **Models.EligibilityResponse**: `subscription_type`.

## v0.19.1

No breaking changes. 2 new methods, 4 new types.

## v0.19.0

Breaking release: 4 breaking changes (All services, Procurement).

### Breaking
**All services**
- `Enum names`: 195 enums renamed, their cases are the same (SDK change: an enum is named after the
  schema, App or method it belongs to). Migrate: use the new name from the list below; the cases are
  the same.
- `method(a, b)`: positional arguments removed from 1944 methods (SDK change: the deprecated
  positional form is gone before 1.0). Migrate: pass one object: `list({ limit: 10 })` instead of
  `list(10)`.
**Procurement**
- `procurementApprovalRulesCreate`: `condition` type: `Condition` → `ApprovalRuleCreateRequestCo…`
  (SDK change: the enum was exported as `ConditionEnum`, because the query builder has a `Condition`
  too). Migrate: use `ApprovalRuleCreateRequestCondition`.
- `procurementApprovalRulesUpdate`: `condition` type: `Condition` → `ApprovalRuleUpdateRequestCo…`
  (SDK change: the enum was exported as `ConditionEnum`, because the query builder has a `Condition`
  too). Migrate: use `ApprovalRuleUpdateRequestCondition`.

**Renamed enums**
- `AbWinnerRule` → `MailingPatchAbWinnerRule` (`mailingsUpdate`), `MailingWriteAbWinnerRule`
  (`mailingsCreate`)
- `Acting` → `HelpMyGetActing`
- `Action` → `ConsentManagerRecordsListAction` (`consentManagerRecordsList`),
  `ConsentRecordCreateRequestAction` (`consentManagerRecordsCreate`)
- `Adapter` → `SitesCreateAdapter` (`sitesCreate`), `SitesUpdateAdapter` (`sitesUpdate`)
- `Advance` → `HelpStepChangeAdvance` (`helpToursStepsUpdate`), `HelpStepWriteAdvance`
  (`helpToursStepsCreate`)
- `Allocation` → `PromotionBundlePatchAllocation` (`promotionsBundlesUpdate`),
  `PromotionBundleWriteAllocation` (`promotionsBundlesCreate`)
- `ApplyMode` → `CreateProfileApplyMode` (`createProfile`), `UpdateProfileApplyMode`
  (`updateProfile`)
- `ApplyState` → `ProductsTextMappingsListApplyState`
- `ApproverType` → `ApprovalRuleCreateRequestApproverType` (`procurementApprovalRulesCreate`),
  `ApprovalRuleUpdateRequestApproverType` (`procurementApprovalRulesUpdate`)
- `AppsGetDeploymentDownloadType` → `SitesGetDeploymentDownloadType` (`sitesGetDeploymentDownload`)
- `AssetApp` → `CampaignAttachRequestAssetApp` (`campaignsAttach`), `CampaignDetachRequestAssetApp`
  (`campaignsDetach`)
- `AssetStoreVisibility` → `AssetUpdateVisibility` (`assetUpdate`), `StoreAssetRequestVisibility`
  (`assetStore`)
- `AttributionModel` → `CampaignPatchAttributionModel` (`campaignsUpdate`),
  `CampaignWriteAttributionModel` (`campaignsCreate`)
- `AudiencesRulesCreateChannel` → `AudienceRulePatchChannel` (`audiencesRulesUpdate`),
  `AudienceRuleWriteChannel` (`audiencesRulesCreate`), `ConsentImportRequestChannel`
  (`marketingConsentsImportsCreate`), `EligibilityRequestChannel`
  (`marketingConsentsEligibilityCheck`), `MarketingConsentsChannel`
  (`marketingConsentsConsentEventsList`, `marketingConsentsImportsList`,
  `marketingConsentsSubscriptionsList`), `PreferenceLinksRequestChannel`
  (`marketingConsentsPreferencesLinks`), `SubscriptionRequestChannel`
  (`marketingConsentsSubscriptionsRequest`)
- `AudiencesRulesCreateKind` → `AudienceRulePatchKind` (`audiencesRulesUpdate`),
  `AudienceRuleWriteKind` (`audiencesRulesCreate`), `ConditionValidateRequestKind`
  (`promotionsConditionsValidate`), `PromotionConditionPatchKind` (`promotionsConditionsUpdate`),
  `PromotionConditionWriteKind` (`promotionsConditionsCreate`)
- `BlobDefinitionVersion` → `IntegrationsCreateWorkflowBlobDefinitionVersion`
  (`integrationsCreateWorkflow`), `IntegrationsUpdateWorkflowBlobDefinitionVersion`
  (`integrationsUpdateWorkflow`)
- `BudgetBasis` → `PurchaseRequestUpdateRequestBudgetBasis`
- `BudgetType` → `CostCenterCreateRequestBudgetType` (`costCentersCreate`),
  `CostCenterUpdateRequestBudgetType` (`costCentersUpdate`)
- `BuildRuntime` → `SitesCreateBuildRuntime` (`sitesCreate`), `SitesUpdateBuildRuntime`
  (`sitesUpdate`)
- `CampaignsCreateStatus` → `CampaignPatchStatus` (`campaignsUpdate`), `CampaignWriteStatus`
  (`campaignsCreate`)
- `CampaignsPerformanceModel` → `CampaignsModel`
- `Change` → `ClassificationsReleasesCompareChange`
- `ChannelEnum` → `AudienceReachRequestChannel`
- `ChannelsEnum` → `SubscriptionTypeCreateRequestChannels`
  (`marketingConsentsSubscriptionTypesCreate`), `SubscriptionTypeUpdateRequestChannels`
  (`marketingConsentsSubscriptionTypesUpdate`)
- `CheckIn` → `RecordingPolicyUpdateCheckIn`
- `CheckState` → `ProductsProductClassificationsListCheckState`
- `ClassificationsHiddenListKind` → `ClassificationsHiddenCreateKind`
  (`classificationsHiddenCreate`), `ClassificationsLabelOverridesCreateKind`
  (`classificationsLabelOverridesCreate`), `ClassificationsLabelOverridesListKind`
  (`classificationsLabelOverridesList`), `ClassificationsMappingsCreateKind`
  (`classificationsMappingsCreate`), `ClassificationsMappingsListKind`
  (`classificationsMappingsList`)
- `ClassificationsSystemsOptionsKind` → `ClassificationsUsedValuesListKind`
  (`classificationsUsedValuesList`)
- `Code` → `AvatarsGetBrowserCode`
- `CodeAlphabet` → `LinksHostSettingsCodeAlphabet`
- `ConditionMatch` → `PromotionPatchConditionMatch` (`promotionsUpdate`),
  `PromotionWriteConditionMatch` (`promotionsCreate`)
- `Conditions` → `EvaluateRequestConditions`
- `ConsentManagerCookiesListKind` → `CookieCreateRequestKind` (`consentManagerCookiesCreate`),
  `CookieUpdateRequestKind` (`consentManagerCookiesUpdate`)
- `CostCentersRestrictionsCreateType` → `CostCenterRestrictionCreateRequestType`
  (`costCentersRestrictionsCreate`), `CostCenterRestrictionUpdateRequestType`
  (`costCentersRestrictionsUpdate`)
- `Country` → `CustomersAddressFormatGetCountry`
- `CreateProfileDirection` → `UpdateProfileDirection` (`updateProfile`)
- `CreateProfileFormat` → `UpdateProfileFormat` (`updateProfile`)
- `CreditLimitMode` → `OrganizationChangeCreditRequestCreditLimitMode`
  (`customersOrganizationsChangeCredit`)
- `CubesCreateVcsDeploymentType` → `IntegrationsCreatePackageVcsDeploymentType`
  (`integrationsCreatePackageVcsDeployment`), `SitesCreateTemplateDeploymentType`
  (`sitesCreateTemplateDeployment`), `SitesCreateVcsDeploymentType` (`sitesCreateVcsDeployment`)
- `CustomersContactsCreateRegistrationStatus` → `ContactCreateRequestRegistrationStatus`
- `CustomersOrganizationsBlockKind` → `OrganizationBlockRequestKind`
- `CustomersOrganizationsBlockReason` → `OrganizationBlockRequestReason`
- `CustomersOrganizationsChangeCreditReason` → `OrganizationChangeCreditRequestReason`
- `DataType` → `ClassificationsCustomFeaturesCreateDataType`
  (`classificationsCustomFeaturesCreate`), `ClassificationsCustomFeaturesListDataType`
  (`classificationsCustomFeaturesList`), `ClassificationsCustomFeaturesUpdateDataType`
  (`classificationsCustomFeaturesUpdate`)
- `Deleted` → `PagesDeleted`
- `DeliveryPointType` → `AddressCreateRequestDeliveryPointType` (`customersAddressesCreate`),
  `AddressUpdateRequestDeliveryPointType` (`customersAddressesUpdate`),
  `CustomersAddressesListDeliveryPointType` (`customersAddressesList`)
- `Destination` → `FeedRefPatchDestination` (`adsFeedsUpdate`), `FeedRefWriteDestination`
  (`adsFeedsCreate`)
- `Device` → `MailingPreviewRequestDevice`
- `Direction` → `IntegrationsDirection`
- `Discarded` → `CostCentersBudgetsListDiscarded`
- `DocumentsDocumentsListSource` → `ProductsAssetsListSource`
- `DoneWhen` → `HelpItemChangeDoneWhen` (`helpChecklistsItemsUpdate`), `HelpItemWriteDoneWhen`
  (`helpChecklistsItemsCreate`)
- `Effect` → `ApprovalRuleCreateRequestEffect` (`procurementApprovalRulesCreate`),
  `ApprovalRuleUpdateRequestEffect` (`procurementApprovalRulesUpdate`)
- `Entity` → `CompanyListRevisionsEntity`
- `EntityType` → `ProductsAttributeSchemaEntityType`
- `Event` → `ConversionRulePatchEvent` (`adsRulesUpdate`), `ConversionRuleWriteEvent`
  (`adsRulesCreate`)
- `ExecutionMode` → `IntegrationsCreateWorkflowExecutionMode` (`integrationsCreateWorkflow`),
  `IntegrationsUpdateWorkflowExecutionMode` (`integrationsUpdateWorkflow`)
- `Factor` → `AuthMfaChallengeRequestFactor`
- `Fields` → `IntegrationsListNodesFields`
- `Format` → `CreateExportFormat` (`createExport`), `CreateImportFormat` (`createImport`)
- `FormsSubmissionsPruneStatus` → `FormSubmissionPruneRequestStatus`
- `Framework` → `SitesCreateFramework` (`sitesCreate`), `SitesUpdateFramework` (`sitesUpdate`)
- `GoalMetric` → `CampaignPatchGoalMetric` (`campaignsUpdate`), `CampaignWriteGoalMetric`
  (`campaignsCreate`)
- `GoogleSignals` → `PurposeCreateRequestGoogleSignals` (`consentManagerPurposesCreate`),
  `PurposeUpdateRequestGoogleSignals` (`consentManagerPurposesUpdate`)
- `HelpAnchorsListSurface` → `AnchorReportSurface` (`helpAnchorsReport`), `HelpAnchorChangeSurface`
  (`helpAnchorsUpdate`), `HelpAnchorWriteSurface` (`helpAnchorsCreate`), `HelpArticleChangeSurface`
  (`helpArticlesUpdate`), `HelpArticleWriteSurface` (`helpArticlesCreate`),
  `HelpChecklistChangeSurface` (`helpChecklistsUpdate`), `HelpChecklistWriteSurface`
  (`helpChecklistsCreate`), `HelpProgressSurface` (`helpMyProgress`), `HelpSurface`
  (`helpAnchorsExpected`, `helpAnchorsList`, `helpArticlesList`, `helpChecklistsList`,
  `helpMyArticle`, `helpMyGet`, `helpMySearch`, `helpMyTour`, `helpToursList`),
  `HelpTourChangeSurface` (`helpToursUpdate`), `HelpTourWriteSurface` (`helpToursCreate`)
- `HelpArticlesListAudience` → `HelpArticleChangeAudience` (`helpArticlesUpdate`),
  `HelpArticleWriteAudience` (`helpArticlesCreate`), `HelpAudience` (`helpArticlesList`,
  `helpToursList`), `HelpTourChangeAudience` (`helpToursUpdate`), `HelpTourWriteAudience`
  (`helpToursCreate`)
- `HelpArticlesListStatus` → `HelpStatus`
- `HelpMyProgressKind` → `HelpProgressKind`
- `HelpMyProgressState` → `HelpProgressState`
- `Holder` → `LoyaltyProgramPatchHolder` (`loyaltyProgramsUpdate`), `LoyaltyProgramWriteHolder`
  (`loyaltyProgramsCreate`)
- `Include` → `IntegrationsListTemplatesInclude`
- `IncludePayloads` → `IntegrationsListRunStepsIncludePayloads`
- `IntegrationsCreateTriggerType` → `IntegrationsUpdateTriggerType` (`integrationsUpdateTrigger`)
- `IntegrationsListDeadLettersStatus` → `IntegrationsGetDeadLettersSummaryStatus`
  (`integrationsGetDeadLettersSummary`)
- `IntegrationsListTenantRunsStatus` → `IntegrationsStatus`
- `Kind` → `AudiencePatchKind` (`audiencesUpdate`), `AudienceWriteKind` (`audiencesCreate`)
- `Lang` → `PriceCheckRequestLang` (`pricesCheck`)
- `Layout` → `BannerDraftUpdateByIdRequestLayout` (`consentManagerBannerUpdateById`),
  `BannerDraftUpdateRequestLayout` (`consentManagerBannerUpdate`)
- `LegalBasis` → `ConsentManagerPurposesListLegalBasis` (`consentManagerPurposesList`),
  `PurposeCreateRequestLegalBasis` (`consentManagerPurposesCreate`),
  `PurposeUpdateRequestLegalBasis` (`consentManagerPurposesUpdate`)
- `LegalBasisOverride` → `ConsentManagerVendorsListLegalBasisOverride`
  (`consentManagerVendorsList`), `VendorCreateRequestLegalBasisOverride`
  (`consentManagerVendorsCreate`), `VendorUpdateRequestLegalBasisOverride`
  (`consentManagerVendorsUpdate`)
- `License` → `ProductsAssetsListLicense`
- `LinksLinkStoreKind` → `LinkInputKind`
- `LinksLinkStoreStatus` → `LinkInputStatus`
- `Load` → `TagManagerMarketingTagInputLoad`
- `LocaleEnum` → `MarketingConsentsConsentTextsSuggestionLocale`
- `Locales` → `SetupConsentTextsRequestLocales`
- `LoyaltyMembershipsCreateStatus` → `LoyaltyMembershipPatchStatus` (`loyaltyMembershipsUpdate`),
  `LoyaltyMembershipWriteStatus` (`loyaltyMembershipsCreate`)
- `LoyaltyProgramsCreateKind` → `LoyaltyProgramPatchKind` (`loyaltyProgramsUpdate`),
  `LoyaltyProgramWriteKind` (`loyaltyProgramsCreate`)
- `MarketingConsentsConsentEventsListLegalBasis` → `MarketingConsentsLegalBasis`
- `MarketingConsentsImportsListLegalBasis` → `ConsentImportRequestLegalBasis`
  (`marketingConsentsImportsCreate`)
- `MarketingConsentsSubscriptionsRequestSource` → `SubscriptionRequestSource`
- `MarketsLocalesCreateStatus` → `MarketLocaleCreateRequestStatus`
- `Match` → `LinkInputMatch`
- `MatchMode` → `AudienceRulePatchMatchMode` (`audiencesRulesUpdate`), `AudienceRuleWriteMatchMode`
  (`audiencesRulesCreate`), `ConditionValidateRequestMatchMode` (`promotionsConditionsValidate`),
  `PromotionConditionPatchMatchMode` (`promotionsConditionsUpdate`),
  `PromotionConditionWriteMatchMode` (`promotionsConditionsCreate`)
- `MemberType` → `CustomersSegmentsListMemberType`
- `MessageClass` → `TemplateStoreMessageClass` (`templateStore`), `TemplateUpdateMessageClass`
  (`templateUpdate`), `TemplateUpdatePatchMessageClass` (`templateUpdatePatch`)
- `Method` → `AppsCreateExecutionMethod`
- `Mode` → `CreateImportMode`
- `Model` → `AdsSpendRoasModel`
- `Name` → `CartsVocabulariesGetName`
- `OnSwitchOff` → `RecordingPolicyUpdateOnSwitchOff`
- `Order` → `LoyaltyProgramsNearNextTierOrder`
- `Origin` → `QuotesListOrigin`
- `Output` → `AvatarsGetScreenshotOutput`
- `PagesSeedMode` → `SeedRequestMode`
- `Parts` → `PriceListCopyRequestParts`
- `Period` → `LoyaltyProgramPatchPeriod` (`loyaltyProgramsUpdate`), `LoyaltyProgramWritePeriod`
  (`loyaltyProgramsCreate`)
- `Permissions` → `AvatarsGetScreenshotPermissions`
- `Placement` → `HelpStepChangePlacement` (`helpToursStepsUpdate`), `HelpStepWritePlacement`
  (`helpToursStepsCreate`)
- `Platform` → `AdAccountPatchPlatform` (`adsAccountsUpdate`), `AdAccountWritePlatform`
  (`adsAccountsCreate`)
- `PriceReason` → `AddItemRequestPriceReason` (`quotesPricingAddItem`),
  `PriceItemRequestPriceReason` (`quotesPricingItem`)
- `PricingType` → `ShippingMethodsListPricingType`
- `Priority` → `AnnouncementChangePriority` (`newsAnnouncementsUpdate`), `AnnouncementWritePriority`
  (`newsAnnouncementsCreate`), `MessageWritePriority` (`newsMessagesSend`)
- `ProcurementPurchaseRequestItemsCreateType` → `PurchaseRequestItemCreateRequestType`
  (`procurementPurchaseRequestItemsCreate`), `PurchaseRequestItemUpdateRequestType`
  (`procurementPurchaseRequestItemsUpdate`)
- `ProductsChannelsAssignMode` → `ProductChannelsAssignRequestMode`
- `ProductsCopyParts` → `ProductCopyRequestParts`
- `ProductsListKind` → `ProductsKind`
- `ProductsListTrashed` → `ProductsTrashed`
- `PromotionsBatchesCreateStatus` → `VoucherBatchPatchStatus` (`promotionsBatchesUpdate`),
  `VoucherBatchWriteStatus` (`promotionsBatchesCreate`), `VoucherPatchStatus`
  (`promotionsVouchersUpdate`), `VoucherWriteStatus` (`promotionsVouchersCreate`)
- `PromotionsCopyParts` → `PromotionCopyRequestParts`
- `PromotionsCreateStatus` → `PromotionPatchStatus` (`promotionsUpdate`), `PromotionWriteStatus`
  (`promotionsCreate`)
- `PromotionsEffectsCreateKind` → `PromotionEffectPatchKind` (`promotionsEffectsUpdate`),
  `PromotionEffectWriteKind` (`promotionsEffectsCreate`)
- `PromotionsGroupsCreateMode` → `StackingGroupPatchMode` (`promotionsGroupsUpdate`),
  `StackingGroupWriteMode` (`promotionsGroupsCreate`)
- `PromotionsRedemptionsReleaseReason` → `PromotionReleaseRequestReason`
- `Protocol` → `PunchoutFieldMappingImportRequestProtocol`
- `Purpose` → `AnnouncementChangePurpose` (`newsAnnouncementsUpdate`), `AnnouncementWritePurpose`
  (`newsAnnouncementsCreate`), `MessageWritePurpose` (`newsMessagesSend`),
  `NewsAnnouncementsListPurpose` (`newsAnnouncementsList`)
- `Queue` → `PipelineOpportunitiesListQueue`
- `QuotesCopyParts` → `CopyQuoteRequestParts`
- `QuotesTrailAttachDirection` → `AttachRequestDirection`
- `Range` → `AppsRange`
- `Reach` → `PromotionPatchReach` (`promotionsUpdate`), `PromotionWriteReach` (`promotionsCreate`)
- `ReachedBy` → `StageCreateReachedBy` (`pipelineStagesCreate`), `StageUpdateReachedBy`
  (`pipelineStagesUpdate`)
- `Reason` → `ContactRevokeAccessRequestReason`
- `RecurrenceKind` → `PromotionPatchRecurrenceKind` (`promotionsUpdate`),
  `PromotionWriteRecurrenceKind` (`promotionsCreate`)
- `RedirectStatus` → `LinkInputRedirectStatus`
- `Relation` → `ClassificationsMappingsCreateRelation` (`classificationsMappingsCreate`),
  `ClassificationsMappingsListRelation` (`classificationsMappingsList`),
  `ClassificationsMappingsUpdateRelation` (`classificationsMappingsUpdate`)
- `ReleaseMode` → `AppsCreateDeploymentReleaseMode` (`appsCreateDeployment`),
  `CubesCreateDeploymentReleaseMode` (`cubesCreateDeployment`),
  `IntegrationsCreatePackageDeploymentReleaseMode` (`integrationsCreatePackageDeployment`),
  `SitesCreateDeploymentReleaseMode` (`sitesCreateDeployment`)
- `ReportState` → `VisitsListReportState`
- `ResourceType` → `AuditIndexResourceType`
- `ReturnBehaviour` → `PromotionPatchReturnBehaviour` (`promotionsUpdate`),
  `PromotionWriteReturnBehaviour` (`promotionsCreate`)
- `ReviewsCreateSource` → `ReviewWriteSource`
- `ReviewsCreateState` → `ReviewWriteState`
- `RuleMatch` → `AudiencePatchRuleMatch` (`audiencesUpdate`), `AudiencePreviewRequestRuleMatch`
  (`audiencesPreview`), `AudienceWriteRuleMatch` (`audiencesCreate`),
  `SegmentRulePreviewRequestRuleMatch` (`customersSegmentsRulesPreview`)
- `Runtime` → `AppsCreateRuntime` (`appsCreate`), `AppsUpdateRuntime` (`appsUpdate`)
- `Runtimes` → `AppsListTemplatesRuntimes`
- `SalesRepsRolesListScope` → `SalesRoleCreateRequestScope` (`salesRepsRolesCreate`),
  `SalesRoleUpdateRequestScope` (`salesRepsRolesUpdate`)
- `Scope` → `CampaignsCalendarReadScope`
- `Scopes` → `AppsCreateScopes` (`appsCreate`), `AppsUpdateScopes` (`appsUpdate`)
- `SearchEventsType` → `EventRequestType`
- `ShopAccess` → `CustomersContactsListShopAccess`
- `Site` → `MenuUpdateRequestSite` (`pagesMenusUpdate`), `PageUpdateRequestSite` (`pagesUpdate`)
- `Slot` → `CompanySlot`
- `Sort` → `IntegrationsSort`
- `Source` → `CustomersSegmentMembersListSource`
- `Starter` → `MailingPatchStarter` (`mailingsUpdate`), `MailingWriteStarter` (`mailingsCreate`)
- `State` → `MarketingConsentsImportsListState`
- `Status` → `AccountStatusStatus`
- `SuppressionIndexReason` → `SuppressionStoreReason` (`suppressionStore`)
- `SuppressionIndexScope` → `SuppressionStoreScope` (`suppressionStore`)
- `Surface` → `ConsentManagerRecordsListSurface` (`consentManagerRecordsList`),
  `ConsentRecordCreateRequestSurface` (`consentManagerRecordsCreate`)
- `TagManagerTagsCreateKind` → `TagManagerMarketingTagInputKind`
- `TagManagerTriggersCreateKind` → `TagManagerTriggerInputKind`
- `TagManagerVariablesCreateKind` → `TagManagerVariableInputKind`
- `Target` → `SegmentRulePreviewRequestTarget`
- `TargetScope` → `PromotionEffectPatchTargetScope` (`promotionsEffectsUpdate`),
  `PromotionEffectWriteTargetScope` (`promotionsEffectsCreate`)
- `Theme` → `AvatarsGetScreenshotTheme`
- `ThresholdKind` → `LoyaltyTierPatchThresholdKind` (`loyaltyTiersUpdate`),
  `LoyaltyTierWriteThresholdKind` (`loyaltyTiersCreate`)
- `Timezone` → `AvatarsGetScreenshotTimezone`
- `TimezoneMode` → `MailingPatchTimezoneMode` (`mailingsUpdate`),
  `MailingScheduleRequestTimezoneMode` (`mailingsSchedule`), `MailingWriteTimezoneMode`
  (`mailingsCreate`)
- `Tone` → `AddressTypeRowCreateRequestTone` (`customersAddressTypesCreate`),
  `AddressTypeRowUpdateRequestTone` (`customersAddressTypesUpdate`),
  `AssignmentRoleCreateRequestTone` (`salesRepsAssignmentRolesCreate`),
  `AssignmentRoleUpdateRequestTone` (`salesRepsAssignmentRolesUpdate`),
  `ContactEventKindCreateRequestTone` (`customersContactEventKindsCreate`),
  `ContactEventKindUpdateRequestTone` (`customersContactEventKindsUpdate`),
  `ContactLifecycleStageCreateRequestTone` (`customersContactLifecycleStagesCreate`),
  `ContactLifecycleStageUpdateRequestTone` (`customersContactLifecycleStagesUpdate`),
  `ContactPointKindCreateRequestTone` (`customersContactPointKindsCreate`),
  `ContactPointKindUpdateRequestTone` (`customersContactPointKindsUpdate`),
  `CustomerGroupCreateRequestTone` (`customersCustomerGroupsCreate`),
  `CustomerGroupUpdateRequestTone` (`customersCustomerGroupsUpdate`), `LegalFormCreateRequestTone`
  (`customersLegalFormsCreate`), `LegalFormUpdateRequestTone` (`customersLegalFormsUpdate`),
  `LifecycleStageCreateRequestTone` (`customersLifecycleStagesCreate`),
  `LifecycleStageUpdateRequestTone` (`customersLifecycleStagesUpdate`),
  `PaymentTermCreateRequestTone` (`customersPaymentTermsCreate`), `PaymentTermUpdateRequestTone`
  (`customersPaymentTermsUpdate`), `RoleUpdateRequestTone` (`customersRolesUpdate`),
  `ShippingServiceLevelCreateRequestTone` (`shippingServiceLevelsCreate`),
  `ShippingServiceLevelUpdateRequestTone` (`shippingServiceLevelsUpdate`),
  `ShippingWeightUnitCreateRequestTone` (`shippingWeightUnitsCreate`),
  `ShippingWeightUnitUpdateRequestTone` (`shippingWeightUnitsUpdate`)
- `TriggerKind` → `JourneyPatchTriggerKind` (`journeysUpdate`), `JourneyWriteTriggerKind`
  (`journeysCreate`)
- `TriggerType` → `IntegrationsTriggerType`
- `TurnoverSource` → `BonusAgreementPatchTurnoverSource`
- `Type` → `AppsCreateTemplateDeploymentType`
- `UnitChoice` → `PromotionEffectPatchUnitChoice` (`promotionsEffectsUpdate`),
  `PromotionEffectWriteUnitChoice` (`promotionsEffectsCreate`)
- `UnknownPath` → `LinksHostSettingsUnknownPath`
- `Unmatched` → `PurchaseRequestImportRequestUnmatched`
- `UploadStoreVisibility` → `CreateUploadRequestVisibility`
- `UseCases` → `AppsListTemplatesUseCases`
- `ValidationStatus` → `AddressCreateRequestValidationStatus` (`customersAddressesCreate`),
  `AddressUpdateRequestValidationStatus` (`customersAddressesUpdate`),
  `CustomersAddressesListValidationStatus` (`customersAddressesList`)
- `ValueBasis` → `PipelineCreateValueBasis` (`pipelinePipelinesCreate`), `PipelineUpdateValueBasis`
  (`pipelinePipelinesUpdate`)
- `ValueSource` → `ConversionRulePatchValueSource` (`adsRulesUpdate`),
  `ConversionRuleWriteValueSource` (`adsRulesCreate`)
- `ValueType` → `PromotionEffectPatchValueType` (`promotionsEffectsUpdate`),
  `PromotionEffectWriteValueType` (`promotionsEffectsCreate`)
- `Variant` → `PaymentsLogosGetVariant`
- `VcsTriggerMode` → `AppsCreateVcsTriggerMode` (`appsCreate`), `AppsUpdateVcsTriggerMode`
  (`appsUpdate`), `CubesCreateVcsTriggerMode` (`cubesCreate`), `CubesUpdateVcsTriggerMode`
  (`cubesUpdate`), `IntegrationsCreatePackageVcsTriggerMode` (`integrationsCreatePackage`),
  `IntegrationsUpdatePackageVcsTriggerMode` (`integrationsUpdatePackage`),
  `SitesCreateVcsTriggerMode` (`sitesCreate`), `SitesUpdateVcsTriggerMode` (`sitesUpdate`)
- `Visibility` → `AttachRequestVisibility` (`quotesTrailAttach`), `DocumentsListVisibility`
  (`documentsList`), `NoteRequestVisibility` (`quotesTrailNote`)
- `VisitsActivitiesListKind` → `ActivityCreateKind` (`visitsActivitiesCreate`)
- `VisitsAppointmentsListKind` → `AppointmentCreateKind` (`visitsAppointmentsCreate`),
  `AppointmentUpdateKind` (`visitsAppointmentsUpdate`)
- `VisitsAppointmentsUpdateState` → `AppointmentUpdateState`
- `VisitsTasksCreateLinkKind` → `TaskCreateLinkKind` (`visitsTasksCreate`), `TaskUpdateLinkKind`
  (`visitsTasksUpdate`)
- `VisitsVocabularyValuesListVocabulary` → `VocabularyValueCreateVocabulary`
  (`visitsVocabularyValuesCreate`), `VocabularyValueUpdateVocabulary`
  (`visitsVocabularyValuesUpdate`)
- `Vocabulary` → `PipelineVocabularyValuesListVocabulary` (`pipelineVocabularyValuesList`),
  `ValueCreateVocabulary` (`pipelineVocabularyValuesCreate`)
- `WhatsappCategory` → `TemplateStoreWhatsappCategory` (`templateStore`),
  `TemplateUpdatePatchWhatsappCategory` (`templateUpdatePatch`), `TemplateUpdateWhatsappCategory`
  (`templateUpdate`)
- `When` → `PromotionEndRequestWhen`
- `WonRule` → `PipelineCreateWonRule` (`pipelinePipelinesCreate`), `PipelineUpdateWonRule`
  (`pipelinePipelinesUpdate`)

## v0.18.0

Breaking release: 70 breaking changes in 20 areas. 8 new classes, 39 new methods, 27 new optional
fields, 3 new types, 12 new enums, 180 new enum cases, 8 compatible type changes.

### Breaking
**AudiencesAudiences**
- `AudiencesAudiences`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Audiences`.
**AudiencesMembers**
- `audiencesAudiencesImport`: method removed (SDK change: the name no longer repeats its App).
  Migrate: drop the repeated `Audiences`: `audiencesAudiencesCreate` is now `audiencesCreate`, and
  so on.
**BuildRuntime**
- `BuildRuntime`: removed cases `Bun10`, `Bun11`, `Bun12`, `Bun13`, `Dart218`, `Dart219`, `Dart30`,
  `Dart31`, `Dart310`, `Dart33`, `Dart35`, `Dart38`, `Dart39`, `Deno146`, `Deno20`, `Deno25`,
  `Deno26`, `Dotnet80`, `Flutter324`, `Flutter327`, `Flutter329`, `Flutter332`, `Flutter335`,
  `Flutter338`, `Go123`, `Go124`, `Go125`, `Go126`, `Java110`, `Java170`, `Java210`, `Java80`,
  `Kotlin18`, `Kotlin19`, `Kotlin20`, `Kotlin23`, `Node180`, `Node200`, `Php81`, `Php82`, `Php83`,
  `Php84`, `Python310`, `Python311`, `Python312`, `Python313`, `Python314`, `Python39`,
  `Pythonml311`, `Pythonml312`, `Pythonml313`, `Ruby31`, `Ruby32`, `Ruby33`, `Ruby34`, `Ruby40`,
  `Swift510`, `Swift58`, `Swift59`, `Swift62` (SDK change: versions keep their dot). Migrate: use
  the member with the dot as `_`: `Dart3_10` for `Dart310`, `Node18_0` for `Node180`, and so on.
**CampaignsCampaigns**
- `CampaignsCampaigns`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Campaigns`.
**CostCenters**
- `costCentersCostCentersArchive`, `costCentersCostCentersConsume`, `costCentersCostCentersCreate`,
  `costCentersCostCentersDelete`, `costCentersCostCentersGet`, `costCentersCostCentersList`,
  `costCentersCostCentersUpdate`: method removed (SDK change: the name no longer repeats its App).
  Migrate: drop the repeated `CostCenters`: `costCentersCostCentersCreate` is now
  `costCentersCreate`, and so on.
**DocumentsRegister**
- `documentsDocumentsCreate`, `documentsDocumentsDelete`, `documentsDocumentsEmptyTrash`,
  `documentsDocumentsGet`, `documentsDocumentsLink`, `documentsDocumentsList`,
  `documentsDocumentsPurge`, `documentsDocumentsRestore` and 1 more: method removed (SDK change: the
  name no longer repeats its App). Migrate: drop the repeated `Documents`:
  `documentsDocumentsCreate` is now `documentsCreate`, and so on.
**JourneysJourneys**
- `JourneysJourneys`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Journeys`.
**MailingsMailings**
- `MailingsMailings`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Mailings`.
**Pages**
- `pagesPagesBundles`, `pagesPagesDelete`, `pagesPagesPublishSourceTranslations`, `pagesPagesPurge`,
  `pagesPagesRevisions`, `pagesPagesTrashEmpty`: method removed (SDK change: the name no longer
  repeats its App). Migrate: drop the repeated `Pages`: `pagesPagesCreate` is now `pagesCreate`, and
  so on.
- `pagesPagesCreate`: method removed (SDK change: the name no longer repeats its App, and the page
  it returns is `PagesPage` (the former `Page`)). Migrate: call `pagesCreate` instead of
  `pagesPagesCreate`; type its result as `PagesPage` where you used `Page`.
- `pagesPagesDuplicate`: method removed (SDK change: the name no longer repeats its App, and the
  page it returns is `PagesPage` (the former `Page`)). Migrate: call `pagesDuplicate` instead of
  `pagesPagesDuplicate`; type its result as `PagesPage` where you used `Page`.
- `pagesPagesGet`: method removed (SDK change: the name no longer repeats its App, and the page it
  returns is `PagesPage` (the former `Page`)). Migrate: call `pagesGet` instead of `pagesPagesGet`;
  type its result as `PagesPage` where you used `Page`.
- `pagesPagesList`: method removed (SDK change: the name no longer repeats its App, and the page it
  returns is `PagesPage` (the former `Page`)). Migrate: call `pagesList` instead of
  `pagesPagesList`; type its result as `PagesPage` where you used `Page`.
- `pagesPagesRestore`: method removed (SDK change: the name no longer repeats its App, and the page
  it returns is `PagesPage` (the former `Page`)). Migrate: call `pagesRestore` instead of
  `pagesPagesRestore`; type its result as `PagesPage` where you used `Page`.
- `pagesPagesUpdate`: method removed (SDK change: the name no longer repeats its App, and the page
  it returns is `PagesPage` (the former `Page`)). Migrate: call `pagesUpdate` instead of
  `pagesPagesUpdate`; type its result as `PagesPage` where you used `Page`.
**PipelineVocabularyValues**
- `Models.VocabularyValue2`: type removed; used by `pipelineVocabularyValuesCreate`,
  `pipelineVocabularyValuesUpdate` (SDK change: the spec's own schema takes its name back). Migrate:
  use `VocabularyValue`.
**PromotionsPromotions**
- `PromotionsPromotions`: class removed (SDK change: the name no longer repeats its App). Migrate:
  use `Promotions`.
**QuotesQuotes**
- `QuotesQuotes`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Quotes`.
**ReviewsReviews**
- `ReviewsReviews`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Reviews`.
**Runtime**
- `Runtime`: removed cases `Bun10`, `Bun11`, `Bun12`, `Bun13`, `Dart218`, `Dart219`, `Dart30`,
  `Dart31`, `Dart310`, `Dart33`, `Dart35`, `Dart38`, `Dart39`, `Deno146`, `Deno20`, `Deno25`,
  `Deno26`, `Dotnet80`, `Flutter324`, `Flutter327`, `Flutter329`, `Flutter332`, `Flutter335`,
  `Flutter338`, `Go123`, `Go124`, `Go125`, `Go126`, `Java110`, `Java170`, `Java210`, `Java80`,
  `Kotlin18`, `Kotlin19`, `Kotlin20`, `Kotlin23`, `Node180`, `Node200`, `Php81`, `Php82`, `Php83`,
  `Php84`, `Python310`, `Python311`, `Python312`, `Python313`, `Python314`, `Python39`,
  `Pythonml311`, `Pythonml312`, `Pythonml313`, `Ruby31`, `Ruby32`, `Ruby33`, `Ruby34`, `Ruby40`,
  `Swift510`, `Swift58`, `Swift59`, `Swift62` (SDK change: versions keep their dot). Migrate: use
  the member with the dot as `_`: `Dart3_10` for `Dart310`, `Node18_0` for `Node180`, and so on.
**Runtimes**
- `Runtimes`: removed cases `Bun10`, `Bun11`, `Bun12`, `Bun13`, `Dart218`, `Dart219`, `Dart30`,
  `Dart31`, `Dart310`, `Dart33`, `Dart35`, `Dart38`, `Dart39`, `Deno146`, `Deno20`, `Deno25`,
  `Deno26`, `Dotnet80`, `Flutter324`, `Flutter327`, `Flutter329`, `Flutter332`, `Flutter335`,
  `Flutter338`, `Go123`, `Go124`, `Go125`, `Go126`, `Java110`, `Java170`, `Java210`, `Java80`,
  `Kotlin18`, `Kotlin19`, `Kotlin20`, `Kotlin23`, `Node180`, `Node200`, `Php81`, `Php82`, `Php83`,
  `Php84`, `Python310`, `Python311`, `Python312`, `Python313`, `Python314`, `Python39`,
  `Pythonml311`, `Pythonml312`, `Pythonml313`, `Ruby31`, `Ruby32`, `Ruby33`, `Ruby34`, `Ruby40`,
  `Swift510`, `Swift58`, `Swift59`, `Swift62` (SDK change: versions keep their dot). Migrate: use
  the member with the dot as `_`: `Dart3_10` for `Dart310`, `Node18_0` for `Node180`, and so on.
**SalesRepsRoster**
- `salesRepsRepsCreate`, `salesRepsRepsDelete`, `salesRepsRepsGet`, `salesRepsRepsList`,
  `salesRepsRepsPhotoDelete`, `salesRepsRepsPhotoSet`, `salesRepsRepsRecount`,
  `salesRepsRepsUpdate`: method removed (SDK change: the name no longer repeats its App). Migrate:
  drop the repeated `Reps`: `salesRepsRepsCreate` is now `salesRepsCreate`, and so on.
**SalesRepsSignIn**
- `salesRepsRepsIdentity`, `salesRepsRepsInvite`: method removed (SDK change: the name no longer
  repeats its App). Migrate: drop the repeated `Reps`: `salesRepsRepsCreate` is now
  `salesRepsCreate`, and so on.
**VisitsVisits**
- `VisitsVisits`: class removed (SDK change: the name no longer repeats its App). Migrate: use
  `Visits`.
**Models**
- `Models.Page`: removed `analyze_ignored`, `bundle`, `created_at`, `created_by`, `deleted_at`,
  `host_options`, `id`, `meta`, `published_revision_id`, `purge_at`, `purge_blocked_reason`,
  `route`, `search_text`, `site`, `slug`, `source_language`, `status`, `title`, `updated_at`,
  `updated_by` (SDK change: the spec's own schema takes its name back). Migrate: `Page` is now the
  list envelope (the former `Page2`); the pages App's page is `PagesPage`.
- `Models.Page2`: type removed (SDK change: the spec's own schema takes its name back). Migrate: use
  `Page`.
- `Models.PipelineVocabulary`: `values`: `[]: VocabularyValue2 → VocabularyValue` (SDK change: the
  spec's own schema takes its name back). Migrate: use `VocabularyValue` where you used
  `VocabularyValue2`.
- `Models.Vocabularies`: removed `vocabularies` (SDK change: the spec's own schema takes its name
  back). Migrate: `Vocabularies` is now the former `Vocabularies2`; the quotes App's vocabularies
  are `QuotesVocabularies`.
- `Models.Vocabularies2`: type removed (SDK change: the spec's own schema takes its name back).
  Migrate: use `Vocabularies`.
- `Models.VocabularyValue`: removed `description`, `final`, `key`, `title`, `tone` (SDK change: the
  spec's own schema takes its name back). Migrate: `VocabularyValue` is now the former
  `VocabularyValue2`; the products App's vocabulary value is `ProductsVocabularyValue`.
- `Models.VocabularyValues`: `items`: `[]: VocabularyValue2 → VocabularyValue` (SDK change: the
  spec's own schema takes its name back). Migrate: use `VocabularyValue` where you used
  `VocabularyValue2`.
**Enums**
- `CampaignsCampaignsCreateStatus`: enum removed (SDK change: the name no longer repeats its App).
  Migrate: use `CampaignsCreateStatus`.
- `CampaignsCampaignsPerformanceModel`: enum removed (SDK change: the name no longer repeats its
  App). Migrate: use `CampaignsPerformanceModel`.
- `PromotionsPromotionsCopyParts`: enum removed (SDK change: the name no longer repeats its App).
  Migrate: use `PromotionsCopyParts`.
- `PromotionsPromotionsCreateStatus`: enum removed (SDK change: the name no longer repeats its App).
  Migrate: use `PromotionsCreateStatus`.
- `QuotesQuotesCopyParts`: enum removed (SDK change: the name no longer repeats its App). Migrate:
  use `QuotesCopyParts`.
- `QuotesQuotesVocabularyName`: enum removed (SDK change: the name no longer repeats its App).
  Migrate: use `QuotesVocabularyName`.
- `ReviewsReviewsCreateSource`: enum removed (SDK change: the name no longer repeats its App).
  Migrate: use `ReviewsCreateSource`.
- `ReviewsReviewsCreateState`: enum removed (SDK change: the name no longer repeats its App).
  Migrate: use `ReviewsCreateState`.
- `VisitsVisitsCheckInKind`: enum removed (SDK change: the name no longer repeats its App). Migrate:
  use `VisitsCheckInKind`.
- `VisitsVisitsListOrder`: enum removed (SDK change: the name no longer repeats its App). Migrate:
  use `VisitsListOrder`.
- `VisitsVisitsListState`: enum removed (SDK change: the name no longer repeats its App). Migrate:
  use `VisitsListState`.
- `VocabularyValue2Vocabulary`: enum removed (SDK change: the spec's own schema takes its name
  back). Migrate: use `VocabularyValueVocabulary`.

## v0.17.1

No breaking changes. 7 new classes, 45 new types, 48 new enums.

## v0.17.0

Breaking release: 1 breaking change (Storage). 10 new methods, 4 new types, 7 new enums, 2 new enum
cases, 4 compatible type changes.

### Breaking
**Storage**
- `assetDownload`: return type: `object` → `ArrayBuffer`. Migrate: adjust the code that reads the
  result.

## v0.16.0

Adds 36 service classes for APIs that were already live when 0.15.0 shipped but missing from it
(classifications, documents, news, pipeline, signals, visits).

Breaking release: 1 breaking change (Enums). 36 new classes, 11 new methods, 27 new optional fields,
218 new types, 142 new enums, 7 compatible type changes.

### Breaking
**Enums**
- `Collection`: enum removed. Migrate: pass the string value instead.

## v0.15.0
- Breaking: argument order changed on 21 methods (only calls that pass arguments by position break): Customers.customersAuthRegister, CustomersOrganizations.customersOrganizationsCreate, CustomersOrganizations.customersOrganizationsList, CustomersOrganizations.customersOrganizationsOnboard, CustomersOrganizations.customersOrganizationsUpdate, InventoriesLocations.inventoriesLocationsCreate, InventoriesLocations.inventoriesLocationsList, InventoriesLocations.inventoriesLocationsUpdate, Markets.marketsCreate, Markets.marketsList, Markets.marketsUpdate, Orders.ordersCancel and 9 more
- Breaking: parameter format type changed on Io.createProfile, Io.updateProfile
- Breaking: parameter type type changed on Io.listBulkJobs
- Breaking: parameter origin type changed on QuotesQuotes.quotesQuotesList
- Breaking: parameter collection type changed on Search.searchGetCollection, Search.searchGetDocument, Search.searchSearchDocuments, Search.searchSearchDocumentsGet
- Breaking: Models.AssignmentRoleDefaultsResponse lost field assignmentroles
- Breaking: Models.Vocabularies lost field vocabularies
- Breaking: Models.VocabularyValue lost fields description, final, key, title, tone
- Breaking: parameter rows type changed on AdsSpend.adsSpendImport, AudiencesMembers.audiencesAudiencesImport, CampaignsSpend.campaignsSpendImport, LoyaltyBonus.loyaltyBonusImport, MarketingConsentsEvidence.marketingConsentsImportsCreate, Procurement.procurementPurchaseRequestsImport, Products.productsHighlightsAssign
- Breaking: parameter rules type changed on AudiencesAudiences.audiencesAudiencesPreview
- Breaking: parameter touches type changed on CampaignsTouches.campaignsTouchesIngest
- Breaking: parameter discountLines type changed on Carts.cartsUpdate
- Breaking: parameter status type changed on CartsIo.cartsExportAll, Io.listBulkJobs
- Breaking: parameter options type changed on CartsIo.cartsIoProfilesCreate, CartsIo.cartsIoProfilesUpdate, PaymentsProviders.paymentsProvidersCreate, PaymentsProviders.paymentsProvidersUpdate
- Breaking: parameter texts type changed on ConsentManagerPolicy.consentManagerBannerUpdate, ConsentManagerPolicy.consentManagerBannerUpdateById
- Breaking: parameter decisions type changed on ConsentManagerRecords.consentManagerRecordsCreate
- Breaking: parameter description type changed on ConsentManagerRegistry.consentManagerCookiesCreate, ConsentManagerRegistry.consentManagerCookiesUpdate, ConsentManagerRegistry.consentManagerPurposesCreate, ConsentManagerRegistry.consentManagerPurposesUpdate, ConsentManagerRegistry.consentManagerVendorsCreate, ConsentManagerRegistry.consentManagerVendorsUpdate
- Breaking: parameter duration type changed on ConsentManagerRegistry.consentManagerCookiesCreate, ConsentManagerRegistry.consentManagerCookiesUpdate
- Breaking: parameter name type changed on ConsentManagerRegistry.consentManagerPurposesCreate, ConsentManagerRegistry.consentManagerPurposesUpdate
- Breaking: parameter retentionNote type changed on ConsentManagerRegistry.consentManagerVendorsCreate, ConsentManagerRegistry.consentManagerVendorsUpdate
- Breaking: parameter allocations type changed on CostCenters.costCentersCommit, CostCenters.costCentersConfirm, CostCenters.costCentersRelease, CostCenters.costCentersReserve, CostCenters.costCentersReserveAdjust, CostCenters.costCentersWithdraw
- Breaking: parameter lines type changed on CostCenters.costCentersUsable
- Breaking: parameter billingAddress type changed on Customers.customersAuthRegister, Orders.ordersPlace, Orders.ordersUpdate
- Breaking: parameter descriptions type changed on CustomersRoles.customersRolesCreate, CustomersRoles.customersRolesUpdate, CustomersValueLists.customersAddressTypesCreate, CustomersValueLists.customersAddressTypesUpdate, CustomersValueLists.customersContactEventKindsCreate, CustomersValueLists.customersContactEventKindsUpdate, CustomersValueLists.customersContactLifecycleStagesCreate, CustomersValueLists.customersContactLifecycleStagesUpdate, CustomersValueLists.customersContactPointKindsCreate, CustomersValueLists.customersContactPointKindsUpdate, CustomersValueLists.customersLifecycleStagesCreate, CustomersValueLists.customersLifecycleStagesUpdate and 10 more
- Breaking: parameter labels type changed on CustomersRoles.customersRolesCreate, CustomersRoles.customersRolesUpdate, CustomersSegments.customersSegmentsCreate, CustomersSegments.customersSegmentsUpdate, CustomersValueLists.customersAddressTypesCreate, CustomersValueLists.customersAddressTypesUpdate, CustomersValueLists.customersContactEventKindsCreate, CustomersValueLists.customersContactEventKindsUpdate, CustomersValueLists.customersContactLifecycleStagesCreate, CustomersValueLists.customersContactLifecycleStagesUpdate, CustomersValueLists.customersContactPointKindsCreate, CustomersValueLists.customersContactPointKindsUpdate and 18 more
- Breaking: parameter settings type changed on Forms.formsCreate, Forms.formsUpdate, Pages.pagesSeed
- Breaking: parameter attribution type changed on Forms.formsSubmissionsCreate
- Breaking: parameter triggers type changed on Integrations.integrationsCreateWorkflow, Integrations.integrationsUpdateWorkflow
- Breaking: parameter mapping type changed on Io.createProfile, Io.updateProfile
- Breaking: parameter steps type changed on JourneysJourneys.journeysJourneysCreate, JourneysJourneys.journeysJourneysSaveGraph
- Breaking: parameter recipients type changed on MarketingConsentsSubscriptions.marketingConsentsEligibilityCheck, MarketingConsentsSubscriptions.marketingConsentsPreferencesLinks
- Breaking: parameter choices type changed on MarketingConsentsSubscriptions.marketingConsentsPreferencesUpdate
- Breaking: parameter similarGoodsNote type changed on MarketingConsentsTypes.marketingConsentsSubscriptionTypesCreate, MarketingConsentsTypes.marketingConsentsSubscriptionTypesUpdate
- Breaking: parameter keys type changed on Messaging.pushSubscriptionStore
- Breaking: parameter attachments type changed on Messaging.sendSend
- Breaking: field descriptions type changed on Models.AddressTypeRowCreateRequest, Models.AddressTypeRowUpdateRequest, Models.ContactEventKindCreateRequest, Models.ContactEventKindUpdateRequest, Models.ContactLifecycleStageCreateRequest, Models.ContactLifecycleStageUpdateRequest, Models.ContactPointKindCreateRequest, Models.ContactPointKindUpdateRequest, Models.LifecycleStageCreateRequest, Models.LifecycleStageUpdateRequest, Models.OrderListKindCreateRequest, Models.OrderListKindUpdateRequest and 10 more
- Breaking: field labels type changed on Models.AddressTypeRowCreateRequest, Models.AddressTypeRowUpdateRequest, Models.ContactEventKindCreateRequest, Models.ContactEventKindUpdateRequest, Models.ContactLifecycleStageCreateRequest, Models.ContactLifecycleStageUpdateRequest, Models.ContactPointKindCreateRequest, Models.ContactPointKindUpdateRequest, Models.LifecycleStageCreateRequest, Models.LifecycleStageUpdateRequest, Models.OrderListKindCreateRequest, Models.OrderListKindUpdateRequest and 18 more
- Breaking: field label type changed on Models.AttributeType, Models.CartIoField, Models.ProductGridColumn, Models.ProductGridFilter
- Breaking: field rows type changed on Models.AudienceImportRequest, Models.ConsentImportRequest, Models.HighlightsAssignRequest, Models.PurchaseRequestImportRequest
- Breaking: field rules type changed on Models.AudiencePreviewRequest
- Breaking: field billing_address type changed on Models.AuthRegisterRequest, Models.OrderPlaceRequest, Models.OrderUpdateRequest
- Breaking: field value type changed on Models.BadgeRuleCondition, Models.CategoryRuleCondition, Models.SiteSetting
- Breaking: field texts type changed on Models.BannerDraftUpdateByIdRequest, Models.BannerDraftUpdateRequest
- Breaking: field description type changed on Models.CampaignsVocabulary, Models.CartVocabulary, Models.CartVocabularyRef, Models.CartVocabularyValue, Models.ChannelTypeRow, Models.ChannelVocabulary, Models.ChannelVocabularyRef, Models.ChannelVocabularyValue, Models.CookieCreateRequest, Models.CookieUpdateRequest, Models.CostCentersVocabulary, Models.CostCentersVocabularySummary and 43 more
- Breaking: field title type changed on Models.CampaignsVocabulary, Models.CartVocabulary, Models.CartVocabularyRef, Models.CartVocabularyValue, Models.ChannelTypeRow, Models.ChannelVocabulary, Models.ChannelVocabularyRef, Models.ChannelVocabularyValue, Models.CostCentersVocabulary, Models.CostCentersVocabularySummary, Models.CostCentersVocabularyValue, Models.CustomersVocabulary and 37 more
- Breaking: field price type changed on Models.CartItemSnapshot
- Breaking: field unit_price type changed on Models.CartItemSnapshot
- Breaking: field discount_lines type changed on Models.CartUpdateRequest
- Breaking: field channel type changed on Models.ChannelContext, Models.ChannelVisibility
- Breaking: field allocations type changed on Models.CommitRequest, Models.ConfirmRequest, Models.ReleaseRequest, Models.ReserveAdjustRequest, Models.ReserveRequest, Models.WithdrawRequest
- Breaking: field decisions type changed on Models.ConsentRecordCreateRequest
- Breaking: field duration type changed on Models.CookieCreateRequest, Models.CookieUpdateRequest
- Breaking: field parts type changed on Models.CopyQuoteRequest, Models.PriceListCopyRequest, Models.ProductCopyRequest, Models.PromotionCopyRequest
- Breaking: field recipients type changed on Models.EligibilityRequest, Models.PreferenceLinksRequest
- Breaking: field conditions type changed on Models.EvaluateRequest
- Breaking: field settings type changed on Models.FormCreateRequest, Models.FormUpdateRequest, Models.SeedRequest
- Breaking: field children type changed on Models.FormKitNode
- Breaking: field validation type changed on Models.FormKitNode
- Breaking: field attribution type changed on Models.FormSubmissionCreateRequest
- Breaking: field prefer type changed on Models.HighlightsAssignRequest
- Breaking: field options type changed on Models.IoProfileCreateRequest, Models.IoProfileUpdateRequest, Models.PaymentProviderCreateRequest, Models.PaymentProviderUpdateRequest
- Breaking: field kind type changed on Models.Link
- Breaking: field _actor type changed on Models.MenuUpdateRequest, Models.MenuUpsertRequest, Models.MutationRequest, Models.PageCommentCreateRequest, Models.PageCommentTaskRequest, Models.PageCommentUpdateRequest, Models.PageCreateRequest, Models.PageDuplicateRequest, Models.PageHistoryRequest, Models.PageLibraryItemUpdateRequest, Models.PageMutationStatusRequest, Models.PagePopupCreateRequest and 15 more
- Breaking: field statuses type changed on Models.OrderCustomerRollupRequest
- Breaking: field position_texts type changed on Models.OrderListItemInput
- Breaking: field buyer type changed on Models.OrderPlaceRequest, Models.OrderUpdateRequest
- Breaking: field payment type changed on Models.OrderPlaceRequest
- Breaking: field shipping type changed on Models.OrderPlaceRequest
- Breaking: field shipping_address type changed on Models.OrderPlaceRequest, Models.OrderUpdateRequest
- Breaking: field items type changed on Models.PageTranslateRequest
- Breaking: field customer type changed on Models.PaymentCreateRequest
- Breaking: field instrument type changed on Models.PaymentCreateRequest
- Breaking: field request type changed on Models.PaymentWebhookIngestRequest
- Breaking: field choices type changed on Models.PreferenceUpdateRequest
- Breaking: field is_surcharge type changed on Models.PricedCartLine
- Breaking: field surcharge_total type changed on Models.PricedCartLine
- Breaking: field problems type changed on Models.PunchoutTransferCreateRequest, Models.PunchoutTransferUpdateRequest
- Breaking: field google_signals type changed on Models.PurposeCreateRequest, Models.PurposeUpdateRequest
- Breaking: field name type changed on Models.PurposeCreateRequest, Models.PurposeUpdateRequest
- Breaking: field filters type changed on Models.QueryRequest
- Breaking: field rating type changed on Models.ReviewWrite
- Breaking: field limits type changed on Models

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
