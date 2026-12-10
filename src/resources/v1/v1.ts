// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as AlertsAPI from './alerts';
import {
  AlertArchiveParams,
  AlertArchiveResponse,
  AlertCreateParams,
  AlertCreateResponse,
  Alerts,
} from './alerts';
import * as AuditLogsAPI from './audit-logs';
import {
  AuditLogListParams,
  AuditLogListResponse,
  AuditLogListResponsesCursorPage,
  AuditLogs,
} from './audit-logs';
import * as BillableMetricsAPI from './billable-metrics';
import {
  BillableMetricArchiveParams,
  BillableMetricArchiveResponse,
  BillableMetricCreateParams,
  BillableMetricCreateResponse,
  BillableMetricListParams,
  BillableMetricListResponse,
  BillableMetricListResponsesCursorPage,
  BillableMetricRetrieveParams,
  BillableMetricRetrieveResponse,
  BillableMetricUpdateParams,
  BillableMetricUpdateResponse,
  BillableMetrics,
} from './billable-metrics';
import * as CreditGrantsAPI from './credit-grants';
import {
  CreditGrantCreateParams,
  CreditGrantCreateResponse,
  CreditGrantEditParams,
  CreditGrantEditResponse,
  CreditGrantListEntriesParams,
  CreditGrantListEntriesResponse,
  CreditGrantListEntriesResponsesCursorPageWithoutLimit,
  CreditGrantListParams,
  CreditGrantListResponse,
  CreditGrantListResponsesCursorPage,
  CreditGrantVoidParams,
  CreditGrantVoidResponse,
  CreditGrants,
  CreditLedgerEntry,
  RolloverAmountMaxAmount,
  RolloverAmountMaxPercentage,
} from './credit-grants';
import * as CustomFieldsAPI from './custom-fields';
import {
  CustomFieldAddKeyParams,
  CustomFieldDeleteValuesParams,
  CustomFieldListKeysParams,
  CustomFieldListKeysResponse,
  CustomFieldListKeysResponsesCursorPageWithoutLimit,
  CustomFieldRemoveKeyParams,
  CustomFieldSetValuesParams,
  CustomFields,
} from './custom-fields';
import * as DashboardsAPI from './dashboards';
import { DashboardGetEmbeddableURLParams, DashboardGetEmbeddableURLResponse, Dashboards } from './dashboards';
import * as InvoicesAPI from './invoices';
import {
  InvoiceRegenerateParams,
  InvoiceRegenerateResponse,
  InvoiceVoidParams,
  InvoiceVoidResponse,
  Invoices,
} from './invoices';
import * as PackagesAPI from './packages';
import {
  PackageArchiveParams,
  PackageArchiveResponse,
  PackageCreateParams,
  PackageCreateResponse,
  PackageListContractsOnPackageParams,
  PackageListContractsOnPackageResponse,
  PackageListContractsOnPackageResponsesCursorPage,
  PackageListParams,
  PackageListResponse,
  PackageListResponsesCursorPage,
  PackageRetrieveParams,
  PackageRetrieveResponse,
  Packages,
} from './packages';
import * as PlansAPI from './plans';
import {
  PlanDetail,
  PlanGetDetailsParams,
  PlanGetDetailsResponse,
  PlanListChargesParams,
  PlanListChargesResponse,
  PlanListChargesResponsesCursorPage,
  PlanListCustomersParams,
  PlanListCustomersResponse,
  PlanListCustomersResponsesCursorPage,
  PlanListParams,
  PlanListResponse,
  PlanListResponsesCursorPage,
  Plans,
} from './plans';
import * as PricingUnitsAPI from './pricing-units';
import {
  PricingUnitArchiveParams,
  PricingUnitArchiveResponse,
  PricingUnitCreateParams,
  PricingUnitCreateResponse,
  PricingUnitListParams,
  PricingUnitListResponse,
  PricingUnitListResponsesCursorPage,
  PricingUnits,
} from './pricing-units';
import * as ServicesAPI from './services';
import { ServiceListResponse, Services } from './services';
import * as UsageAPI from './usage';
import {
  Usage,
  UsageIngestParams,
  UsageListParams,
  UsageListResponse,
  UsageListResponsesCursorPageWithoutLimit,
  UsageListWithGroupsParams,
  UsageListWithGroupsResponse,
  UsageListWithGroupsResponsesCursorPage,
  UsageSearchParams,
  UsageSearchResponse,
} from './usage';
import * as ContractsAPI from './contracts/contracts';
import {
  ContractAddManualBalanceEntryParams,
  ContractAmendParams,
  ContractAmendResponse,
  ContractArchiveParams,
  ContractArchiveResponse,
  ContractCreateHistoricalInvoicesParams,
  ContractCreateHistoricalInvoicesResponse,
  ContractCreateParams,
  ContractCreateResponse,
  ContractGetNetBalanceParams,
  ContractGetNetBalanceResponse,
  ContractGetSubscriptionSeatsHistoryParams,
  ContractGetSubscriptionSeatsHistoryResponse,
  ContractGetSubscriptionStatusParams,
  ContractGetSubscriptionStatusResponse,
  ContractListBalancesParams,
  ContractListBalancesResponse,
  ContractListBalancesResponsesBodyCursorPage,
  ContractListParams,
  ContractListSeatBalancesParams,
  ContractListSeatBalancesResponse,
  ContractRetrieveParams,
  ContractRetrieveRateScheduleParams,
  ContractRetrieveRateScheduleResponse,
  ContractRetrieveResponse,
  ContractRetrieveSubscriptionQuantityHistoryParams,
  ContractRetrieveSubscriptionQuantityHistoryResponse,
  ContractScheduleProServicesInvoiceParams,
  ContractScheduleProServicesInvoiceResponse,
  ContractSetUsageFilterParams,
  ContractUpdateEndDateParams,
  ContractUpdateEndDateResponse,
  Contracts,
} from './contracts/contracts';
import * as CustomersAPI from './customers/customers';
import {
  Customer,
  CustomerArchiveBillingConfigurationsParams,
  CustomerArchiveBillingConfigurationsResponse,
  CustomerArchiveParams,
  CustomerArchiveResponse,
  CustomerCreateParams,
  CustomerCreateResponse,
  CustomerDetail,
  CustomerDetailsCursorPage,
  CustomerListBillableMetricsParams,
  CustomerListBillableMetricsResponse,
  CustomerListBillableMetricsResponsesCursorPage,
  CustomerListCostsParams,
  CustomerListCostsResponse,
  CustomerListCostsResponsesCursorPage,
  CustomerListParams,
  CustomerPreviewEventsParams,
  CustomerPreviewEventsResponse,
  CustomerRetrieveBillingConfigurationsParams,
  CustomerRetrieveBillingConfigurationsResponse,
  CustomerRetrieveParams,
  CustomerRetrieveResponse,
  CustomerSetBillingConfigurationsParams,
  CustomerSetBillingConfigurationsResponse,
  CustomerSetIngestAliasesParams,
  CustomerSetNameParams,
  CustomerSetNameResponse,
  CustomerUpdateConfigParams,
  Customers,
} from './customers/customers';
import * as SettingsAPI from './settings/settings';
import {
  SettingUpsertAvalaraCredentialsParams,
  SettingUpsertAvalaraCredentialsResponse,
  Settings,
} from './settings/settings';

export class V1 extends APIResource {
  alerts: AlertsAPI.Alerts = new AlertsAPI.Alerts(this._client);
  plans: PlansAPI.Plans = new PlansAPI.Plans(this._client);
  creditGrants: CreditGrantsAPI.CreditGrants = new CreditGrantsAPI.CreditGrants(this._client);
  pricingUnits: PricingUnitsAPI.PricingUnits = new PricingUnitsAPI.PricingUnits(this._client);
  customers: CustomersAPI.Customers = new CustomersAPI.Customers(this._client);
  dashboards: DashboardsAPI.Dashboards = new DashboardsAPI.Dashboards(this._client);
  usage: UsageAPI.Usage = new UsageAPI.Usage(this._client);
  auditLogs: AuditLogsAPI.AuditLogs = new AuditLogsAPI.AuditLogs(this._client);
  customFields: CustomFieldsAPI.CustomFields = new CustomFieldsAPI.CustomFields(this._client);
  billableMetrics: BillableMetricsAPI.BillableMetrics = new BillableMetricsAPI.BillableMetrics(this._client);
  services: ServicesAPI.Services = new ServicesAPI.Services(this._client);
  invoices: InvoicesAPI.Invoices = new InvoicesAPI.Invoices(this._client);
  contracts: ContractsAPI.Contracts = new ContractsAPI.Contracts(this._client);
  packages: PackagesAPI.Packages = new PackagesAPI.Packages(this._client);
  settings: SettingsAPI.Settings = new SettingsAPI.Settings(this._client);
}

V1.Alerts = Alerts;
V1.Plans = Plans;
V1.CreditGrants = CreditGrants;
V1.PricingUnits = PricingUnits;
V1.Customers = Customers;
V1.Dashboards = Dashboards;
V1.Usage = Usage;
V1.AuditLogs = AuditLogs;
V1.CustomFields = CustomFields;
V1.BillableMetrics = BillableMetrics;
V1.Services = Services;
V1.Invoices = Invoices;
V1.Contracts = Contracts;
V1.Packages = Packages;
V1.Settings = Settings;

export declare namespace V1 {
  export {
    Alerts as Alerts,
    type AlertCreateResponse as AlertCreateResponse,
    type AlertArchiveResponse as AlertArchiveResponse,
    type AlertCreateParams as AlertCreateParams,
    type AlertArchiveParams as AlertArchiveParams,
  };

  export {
    Plans as Plans,
    type PlanDetail as PlanDetail,
    type PlanListResponse as PlanListResponse,
    type PlanGetDetailsResponse as PlanGetDetailsResponse,
    type PlanListChargesResponse as PlanListChargesResponse,
    type PlanListCustomersResponse as PlanListCustomersResponse,
    type PlanListResponsesCursorPage as PlanListResponsesCursorPage,
    type PlanListChargesResponsesCursorPage as PlanListChargesResponsesCursorPage,
    type PlanListCustomersResponsesCursorPage as PlanListCustomersResponsesCursorPage,
    type PlanListParams as PlanListParams,
    type PlanGetDetailsParams as PlanGetDetailsParams,
    type PlanListChargesParams as PlanListChargesParams,
    type PlanListCustomersParams as PlanListCustomersParams,
  };

  export {
    CreditGrants as CreditGrants,
    type CreditLedgerEntry as CreditLedgerEntry,
    type RolloverAmountMaxAmount as RolloverAmountMaxAmount,
    type RolloverAmountMaxPercentage as RolloverAmountMaxPercentage,
    type CreditGrantCreateResponse as CreditGrantCreateResponse,
    type CreditGrantListResponse as CreditGrantListResponse,
    type CreditGrantEditResponse as CreditGrantEditResponse,
    type CreditGrantListEntriesResponse as CreditGrantListEntriesResponse,
    type CreditGrantVoidResponse as CreditGrantVoidResponse,
    type CreditGrantListResponsesCursorPage as CreditGrantListResponsesCursorPage,
    type CreditGrantListEntriesResponsesCursorPageWithoutLimit as CreditGrantListEntriesResponsesCursorPageWithoutLimit,
    type CreditGrantCreateParams as CreditGrantCreateParams,
    type CreditGrantListParams as CreditGrantListParams,
    type CreditGrantEditParams as CreditGrantEditParams,
    type CreditGrantListEntriesParams as CreditGrantListEntriesParams,
    type CreditGrantVoidParams as CreditGrantVoidParams,
  };

  export {
    PricingUnits as PricingUnits,
    type PricingUnitCreateResponse as PricingUnitCreateResponse,
    type PricingUnitListResponse as PricingUnitListResponse,
    type PricingUnitArchiveResponse as PricingUnitArchiveResponse,
    type PricingUnitListResponsesCursorPage as PricingUnitListResponsesCursorPage,
    type PricingUnitCreateParams as PricingUnitCreateParams,
    type PricingUnitListParams as PricingUnitListParams,
    type PricingUnitArchiveParams as PricingUnitArchiveParams,
  };

  export {
    Customers as Customers,
    type Customer as Customer,
    type CustomerDetail as CustomerDetail,
    type CustomerCreateResponse as CustomerCreateResponse,
    type CustomerRetrieveResponse as CustomerRetrieveResponse,
    type CustomerArchiveResponse as CustomerArchiveResponse,
    type CustomerArchiveBillingConfigurationsResponse as CustomerArchiveBillingConfigurationsResponse,
    type CustomerListBillableMetricsResponse as CustomerListBillableMetricsResponse,
    type CustomerListCostsResponse as CustomerListCostsResponse,
    type CustomerPreviewEventsResponse as CustomerPreviewEventsResponse,
    type CustomerRetrieveBillingConfigurationsResponse as CustomerRetrieveBillingConfigurationsResponse,
    type CustomerSetBillingConfigurationsResponse as CustomerSetBillingConfigurationsResponse,
    type CustomerSetNameResponse as CustomerSetNameResponse,
    type CustomerDetailsCursorPage as CustomerDetailsCursorPage,
    type CustomerListBillableMetricsResponsesCursorPage as CustomerListBillableMetricsResponsesCursorPage,
    type CustomerListCostsResponsesCursorPage as CustomerListCostsResponsesCursorPage,
    type CustomerCreateParams as CustomerCreateParams,
    type CustomerRetrieveParams as CustomerRetrieveParams,
    type CustomerListParams as CustomerListParams,
    type CustomerArchiveParams as CustomerArchiveParams,
    type CustomerArchiveBillingConfigurationsParams as CustomerArchiveBillingConfigurationsParams,
    type CustomerListBillableMetricsParams as CustomerListBillableMetricsParams,
    type CustomerListCostsParams as CustomerListCostsParams,
    type CustomerPreviewEventsParams as CustomerPreviewEventsParams,
    type CustomerRetrieveBillingConfigurationsParams as CustomerRetrieveBillingConfigurationsParams,
    type CustomerSetBillingConfigurationsParams as CustomerSetBillingConfigurationsParams,
    type CustomerSetIngestAliasesParams as CustomerSetIngestAliasesParams,
    type CustomerSetNameParams as CustomerSetNameParams,
    type CustomerUpdateConfigParams as CustomerUpdateConfigParams,
  };

  export {
    Dashboards as Dashboards,
    type DashboardGetEmbeddableURLResponse as DashboardGetEmbeddableURLResponse,
    type DashboardGetEmbeddableURLParams as DashboardGetEmbeddableURLParams,
  };

  export {
    Usage as Usage,
    type UsageListResponse as UsageListResponse,
    type UsageListWithGroupsResponse as UsageListWithGroupsResponse,
    type UsageSearchResponse as UsageSearchResponse,
    type UsageListResponsesCursorPageWithoutLimit as UsageListResponsesCursorPageWithoutLimit,
    type UsageListWithGroupsResponsesCursorPage as UsageListWithGroupsResponsesCursorPage,
    type UsageListParams as UsageListParams,
    type UsageIngestParams as UsageIngestParams,
    type UsageListWithGroupsParams as UsageListWithGroupsParams,
    type UsageSearchParams as UsageSearchParams,
  };

  export {
    AuditLogs as AuditLogs,
    type AuditLogListResponse as AuditLogListResponse,
    type AuditLogListResponsesCursorPage as AuditLogListResponsesCursorPage,
    type AuditLogListParams as AuditLogListParams,
  };

  export {
    CustomFields as CustomFields,
    type CustomFieldListKeysResponse as CustomFieldListKeysResponse,
    type CustomFieldListKeysResponsesCursorPageWithoutLimit as CustomFieldListKeysResponsesCursorPageWithoutLimit,
    type CustomFieldAddKeyParams as CustomFieldAddKeyParams,
    type CustomFieldDeleteValuesParams as CustomFieldDeleteValuesParams,
    type CustomFieldListKeysParams as CustomFieldListKeysParams,
    type CustomFieldRemoveKeyParams as CustomFieldRemoveKeyParams,
    type CustomFieldSetValuesParams as CustomFieldSetValuesParams,
  };

  export {
    BillableMetrics as BillableMetrics,
    type BillableMetricCreateResponse as BillableMetricCreateResponse,
    type BillableMetricRetrieveResponse as BillableMetricRetrieveResponse,
    type BillableMetricUpdateResponse as BillableMetricUpdateResponse,
    type BillableMetricListResponse as BillableMetricListResponse,
    type BillableMetricArchiveResponse as BillableMetricArchiveResponse,
    type BillableMetricListResponsesCursorPage as BillableMetricListResponsesCursorPage,
    type BillableMetricCreateParams as BillableMetricCreateParams,
    type BillableMetricRetrieveParams as BillableMetricRetrieveParams,
    type BillableMetricUpdateParams as BillableMetricUpdateParams,
    type BillableMetricListParams as BillableMetricListParams,
    type BillableMetricArchiveParams as BillableMetricArchiveParams,
  };

  export { Services as Services, type ServiceListResponse as ServiceListResponse };

  export {
    Invoices as Invoices,
    type InvoiceRegenerateResponse as InvoiceRegenerateResponse,
    type InvoiceVoidResponse as InvoiceVoidResponse,
    type InvoiceRegenerateParams as InvoiceRegenerateParams,
    type InvoiceVoidParams as InvoiceVoidParams,
  };

  export {
    Contracts as Contracts,
    type ContractCreateResponse as ContractCreateResponse,
    type ContractRetrieveResponse as ContractRetrieveResponse,
    type ContractAmendResponse as ContractAmendResponse,
    type ContractArchiveResponse as ContractArchiveResponse,
    type ContractCreateHistoricalInvoicesResponse as ContractCreateHistoricalInvoicesResponse,
    type ContractGetNetBalanceResponse as ContractGetNetBalanceResponse,
    type ContractGetSubscriptionSeatsHistoryResponse as ContractGetSubscriptionSeatsHistoryResponse,
    type ContractGetSubscriptionStatusResponse as ContractGetSubscriptionStatusResponse,
    type ContractListBalancesResponse as ContractListBalancesResponse,
    type ContractListSeatBalancesResponse as ContractListSeatBalancesResponse,
    type ContractRetrieveRateScheduleResponse as ContractRetrieveRateScheduleResponse,
    type ContractRetrieveSubscriptionQuantityHistoryResponse as ContractRetrieveSubscriptionQuantityHistoryResponse,
    type ContractScheduleProServicesInvoiceResponse as ContractScheduleProServicesInvoiceResponse,
    type ContractUpdateEndDateResponse as ContractUpdateEndDateResponse,
    type ContractListBalancesResponsesBodyCursorPage as ContractListBalancesResponsesBodyCursorPage,
    type ContractCreateParams as ContractCreateParams,
    type ContractRetrieveParams as ContractRetrieveParams,
    type ContractListParams as ContractListParams,
    type ContractAddManualBalanceEntryParams as ContractAddManualBalanceEntryParams,
    type ContractAmendParams as ContractAmendParams,
    type ContractArchiveParams as ContractArchiveParams,
    type ContractCreateHistoricalInvoicesParams as ContractCreateHistoricalInvoicesParams,
    type ContractGetNetBalanceParams as ContractGetNetBalanceParams,
    type ContractGetSubscriptionSeatsHistoryParams as ContractGetSubscriptionSeatsHistoryParams,
    type ContractGetSubscriptionStatusParams as ContractGetSubscriptionStatusParams,
    type ContractListBalancesParams as ContractListBalancesParams,
    type ContractListSeatBalancesParams as ContractListSeatBalancesParams,
    type ContractRetrieveRateScheduleParams as ContractRetrieveRateScheduleParams,
    type ContractRetrieveSubscriptionQuantityHistoryParams as ContractRetrieveSubscriptionQuantityHistoryParams,
    type ContractScheduleProServicesInvoiceParams as ContractScheduleProServicesInvoiceParams,
    type ContractSetUsageFilterParams as ContractSetUsageFilterParams,
    type ContractUpdateEndDateParams as ContractUpdateEndDateParams,
  };

  export {
    Packages as Packages,
    type PackageCreateResponse as PackageCreateResponse,
    type PackageRetrieveResponse as PackageRetrieveResponse,
    type PackageListResponse as PackageListResponse,
    type PackageArchiveResponse as PackageArchiveResponse,
    type PackageListContractsOnPackageResponse as PackageListContractsOnPackageResponse,
    type PackageListResponsesCursorPage as PackageListResponsesCursorPage,
    type PackageListContractsOnPackageResponsesCursorPage as PackageListContractsOnPackageResponsesCursorPage,
    type PackageCreateParams as PackageCreateParams,
    type PackageRetrieveParams as PackageRetrieveParams,
    type PackageListParams as PackageListParams,
    type PackageArchiveParams as PackageArchiveParams,
    type PackageListContractsOnPackageParams as PackageListContractsOnPackageParams,
  };

  export {
    Settings as Settings,
    type SettingUpsertAvalaraCredentialsResponse as SettingUpsertAvalaraCredentialsResponse,
    type SettingUpsertAvalaraCredentialsParams as SettingUpsertAvalaraCredentialsParams,
  };
}
