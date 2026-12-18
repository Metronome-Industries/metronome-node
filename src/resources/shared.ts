// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import * as Shared from './shared';
import { BodyCursorPage, BodyCursorPageCursorField } from '../core/pagination';

export interface BalanceFilter {
  /**
   * The balance type to filter by.
   */
  balance_types?: Array<'PREPAID_COMMIT' | 'POSTPAID_COMMIT' | 'CREDIT'>;

  /**
   * Custom fields to compute balance across. Must match all custom fields
   */
  custom_fields?: { [key: string]: string };

  /**
   * Specific IDs to compute balance across.
   */
  ids?: Array<string>;
}

export interface BaseThresholdCommit {
  /**
   * The commit product that will be used to generate the line item for commit
   * payment.
   */
  product_id: string;

  description?: string;

  /**
   * Specify the name of the line item for the threshold charge. If left blank, it
   * will default to the commit product name.
   */
  name?: string;

  /**
   * The priority of the commit, used to determine drawdown order. Lower priority
   * commits are consumed first. Defaults to 100 if not specified.
   */
  priority?: number;
}

export interface BaseUsageFilter {
  group_key: string;

  group_values: Array<string>;

  starting_at?: string;
}

export interface Commit {
  id: string;

  /**
   * Timestamp of when the commit was created.
   *
   * - Recurring commits: latter of commit service period date and parent commit
   *   start date
   * - Rollover commits: when the new contract started
   */
  created_at: string;

  product: Commit.Product;

  type: 'PREPAID' | 'POSTPAID';

  /**
   * The schedule that the customer will gain access to the credits purposed with
   * this commit.
   */
  access_schedule?: ScheduleDuration;

  /**
   * (DEPRECATED) Use access_schedule + invoice_schedule instead.
   */
  amount?: number;

  applicable_contract_ids?: Array<string>;

  applicable_product_ids?: Array<string>;

  applicable_product_tags?: Array<string>;

  /**
   * RFC 3339 timestamp indicating when the commit was archived. If not provided, the
   * commit is not archived.
   */
  archived_at?: string;

  /**
   * The current balance of the credit or commit. This balance reflects the amount of
   * credit or commit that the customer has access to use at this moment - thus,
   * expired and upcoming credit or commit segments contribute 0 to the balance. The
   * balance will match the sum of all ledger entries with the exception of the case
   * where the sum of negative manual ledger entries exceeds the positive amount
   * remaining on the credit or commit - in that case, the balance will be 0. All
   * manual ledger entries associated with active credit or commit segments are
   * included in the balance, including future-dated manual ledger entries.
   */
  balance?: number;

  contract?: Commit.Contract;

  /**
   * The ratio of the amount paid for the commit to the amount of credit granted.
   */
  cost_basis?: number;

  /**
   * The actor who created this commit. Omitted for system-generated commits such as
   * recurring commits, rollover commits, and threshold commits.
   */
  created_by?: string;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  description?: string;

  /**
   * Optional configuration for commit hierarchy access control
   */
  hierarchy_configuration?: CommitHierarchyConfiguration;

  /**
   * The contract that this commit will be billed on.
   */
  invoice_contract?: Commit.InvoiceContract;

  /**
   * The schedule that the customer will be invoiced for this commit.
   */
  invoice_schedule?: SchedulePointInTime;

  /**
   * A list of ordered events that impact the balance of a commit. For example, an
   * invoice deduction or a rollover.
   */
  ledger?: Array<
    | Commit.PrepaidCommitSegmentStartLedgerEntry
    | Commit.PrepaidCommitAutomatedInvoiceDeductionLedgerEntry
    | Commit.PrepaidCommitRolloverLedgerEntry
    | Commit.PrepaidCommitExpirationLedgerEntry
    | Commit.PrepaidCommitCanceledLedgerEntry
    | Commit.PrepaidCommitCreditedLedgerEntry
    | Commit.PrepaidCommitSeatBasedAdjustmentLedgerEntry
    | Commit.PostpaidCommitInitialBalanceLedgerEntry
    | Commit.PostpaidCommitAutomatedInvoiceDeductionLedgerEntry
    | Commit.PostpaidCommitRolloverLedgerEntry
    | Commit.PostpaidCommitTrueupLedgerEntry
    | Commit.PrepaidCommitManualLedgerEntry
    | Commit.PostpaidCommitManualLedgerEntry
    | Commit.PostpaidCommitExpirationLedgerEntry
  >;

  name?: string;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;

  /**
   * If multiple credits or commits are applicable, the one with the lower priority
   * will apply first.
   */
  priority?: number;

  rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

  /**
   * The ID of the recurring commit that this commit was generated from, if
   * applicable.
   */
  recurring_commit_id?: string;

  rolled_over_from?: Commit.RolledOverFrom;

  rollover_fraction?: number;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  salesforce_opportunity_id?: string;

  /**
   * List of filters that determine what kind of customer usage draws down a commit
   * or credit. A customer's usage needs to meet the condition of at least one of the
   * specifiers to contribute to a commit's or credit's drawdown.
   */
  specifiers?: Array<CommitSpecifier>;

  /**
   * Optional attributes controlling how this commit interacts with spend trackers.
   */
  spend_tracker_attributes?: Commit.SpendTrackerAttributes;

  /**
   * The subscription configuration for this commit, if it was generated from a
   * recurring commit with a subscription attached.
   */
  subscription_config?: Commit.SubscriptionConfig;

  /**
   * Prevents the creation of duplicates. If a request to create a commit or credit
   * is made with a uniqueness key that was previously used to create a commit or
   * credit, a new record will not be created and the request will fail with a 409
   * error.
   */
  uniqueness_key?: string;
}

export namespace Commit {
  export interface Product {
    id: string;

    name: string;
  }

  export interface Contract {
    id: string;
  }

  /**
   * The contract that this commit will be billed on.
   */
  export interface InvoiceContract {
    id: string;
  }

  export interface PrepaidCommitSegmentStartLedgerEntry {
    amount: number;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_SEGMENT_START';
  }

  export interface PrepaidCommitAutomatedInvoiceDeductionLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION';

    contract_id?: string;
  }

  export interface PrepaidCommitRolloverLedgerEntry {
    amount: number;

    new_contract_id: string;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_ROLLOVER';
  }

  export interface PrepaidCommitExpirationLedgerEntry {
    amount: number;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_EXPIRATION';
  }

  export interface PrepaidCommitCanceledLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_CANCELED';

    contract_id?: string;
  }

  export interface PrepaidCommitCreditedLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_CREDITED';

    contract_id?: string;
  }

  export interface PrepaidCommitSeatBasedAdjustmentLedgerEntry {
    amount: number;

    segment_id: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_SEAT_BASED_ADJUSTMENT';
  }

  export interface PostpaidCommitInitialBalanceLedgerEntry {
    amount: number;

    timestamp: string;

    type: 'POSTPAID_COMMIT_INITIAL_BALANCE';
  }

  export interface PostpaidCommitAutomatedInvoiceDeductionLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'POSTPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION';

    contract_id?: string;
  }

  export interface PostpaidCommitRolloverLedgerEntry {
    amount: number;

    new_contract_id: string;

    segment_id: string;

    timestamp: string;

    type: 'POSTPAID_COMMIT_ROLLOVER';
  }

  export interface PostpaidCommitTrueupLedgerEntry {
    amount: number;

    invoice_id: string;

    timestamp: string;

    type: 'POSTPAID_COMMIT_TRUEUP';

    contract_id?: string;
  }

  export interface PrepaidCommitManualLedgerEntry {
    amount: number;

    reason: string;

    timestamp: string;

    type: 'PREPAID_COMMIT_MANUAL';
  }

  export interface PostpaidCommitManualLedgerEntry {
    amount: number;

    reason: string;

    timestamp: string;

    type: 'POSTPAID_COMMIT_MANUAL';
  }

  export interface PostpaidCommitExpirationLedgerEntry {
    amount: number;

    timestamp: string;

    type: 'POSTPAID_COMMIT_EXPIRATION';
  }

  export interface RolledOverFrom {
    commit_id: string;

    contract_id: string;
  }

  /**
   * Optional attributes controlling how this commit interacts with spend trackers.
   */
  export interface SpendTrackerAttributes {
    /**
     * If true, this commit is included in spend trackers with discounted set to
     * DISCOUNTED_ONLY
     */
    counts_as_discounted: boolean;
  }

  /**
   * The subscription configuration for this commit, if it was generated from a
   * recurring commit with a subscription attached.
   */
  export interface SubscriptionConfig {
    /**
     * Controls when a customer can access this commit when the attached subscription
     * is payment-gated. `BILLING_PERIOD_PAID` releases the commit after payment for
     * its billing period. `INITIAL_BILLING_PERIOD_PAID_ONLY` releases the commit after
     * the first payment.
     */
    access_policy?: 'BILLING_PERIOD_PAID' | 'INITIAL_BILLING_PERIOD_PAID_ONLY';

    allocation?: 'INDIVIDUAL' | 'POOLED';

    apply_seat_increase_config?: SubscriptionConfig.ApplySeatIncreaseConfig;

    subscription_id?: string;
  }

  export namespace SubscriptionConfig {
    export interface ApplySeatIncreaseConfig {
      /**
       * Indicates whether a mid-period seat increase should be prorated.
       */
      is_prorated: boolean;
    }
  }
}

export interface CommitHierarchyConfiguration {
  child_access:
    | CommitHierarchyConfiguration.CommitHierarchyChildAccessAll
    | CommitHierarchyConfiguration.CommitHierarchyChildAccessNone
    | CommitHierarchyConfiguration.CommitHierarchyChildAccessContractIDs;
}

export namespace CommitHierarchyConfiguration {
  export interface CommitHierarchyChildAccessAll {
    type: 'ALL';
  }

  export interface CommitHierarchyChildAccessNone {
    type: 'NONE';
  }

  export interface CommitHierarchyChildAccessContractIDs {
    contract_ids: Array<string>;

    type: 'CONTRACT_IDS';
  }
}

/**
 * A distinct rate on the rate card. You can choose to use this rate rather than
 * list rate when consuming a credit or commit.
 */
export interface CommitRate {
  rate_type: 'FLAT' | 'PERCENTAGE' | 'SUBSCRIPTION' | 'TIERED' | 'TIERED_PERCENTAGE' | 'CUSTOM';

  /**
   * Commit rate price. For FLAT rate_type, this must be >=0. For PERCENTAGE
   * rate_type, this is a decimal fraction, e.g. use 0.1 for 10%; this must be >=0
   * and <=1.
   */
  price?: number;

  /**
   * Only set for TIERED rate_type.
   */
  tiers?: Array<Tier>;
}

export interface CommitSpecifier {
  presentation_group_values?: { [key: string]: string };

  pricing_group_values?: { [key: string]: string };

  /**
   * If provided, the specifier will only apply to the product with the specified ID.
   */
  product_id?: string;

  /**
   * If provided, the specifier will only apply to products with all the specified
   * tags.
   */
  product_tags?: Array<string>;
}

export interface CommitSpecifierInput {
  /**
   * If provided, the specifier will apply to product usage with these set of
   * presentation group values.
   */
  presentation_group_values?: { [key: string]: string };

  /**
   * If provided, the specifier will apply to product usage with these set of pricing
   * group values.
   */
  pricing_group_values?: { [key: string]: string };

  /**
   * If provided, the specifier will only apply to the product with the specified ID.
   */
  product_id?: string;

  /**
   * If provided, the specifier will only apply to products with all the specified
   * tags.
   */
  product_tags?: Array<string>;
}

export interface Contract {
  id: string;

  amendments: Array<Contract.Amendment>;

  current: ContractWithoutAmendments;

  customer_id: string;

  initial: ContractWithoutAmendments;

  /**
   * RFC 3339 timestamp indicating when the contract was archived. If not returned,
   * the contract is not archived.
   */
  archived_at?: string;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  customer_billing_provider_configuration?: Contract.CustomerBillingProviderConfiguration;

  /**
   * ID of the package this contract was created from, if applicable.
   */
  package_id?: string;

  prepaid_balance_threshold_configuration?: PrepaidBalanceThresholdConfiguration;

  /**
   * Determines which scheduled and commit charges to consolidate onto the Contract's
   * usage invoice. The charge's `timestamp` must match the usage invoice's
   * `ending_before` date for consolidation to occur. This field cannot be modified
   * after a Contract has been created. If this field is omitted, charges will appear
   * on a separate invoice from usage charges.
   *
   * For recurring fixed fees, such as a monthly platform fee, use a
   * [subscription](/guides/pricing-packaging/subscription/provision-your-customer)
   * with `billing_cycle_config.invoice_placement` set to `ON_USAGE_INVOICE` instead
   * of recurring scheduled charges with this field set to `ALL`. Metronome
   * recalculates a subscription's usage invoice line items from the current contract
   * each time it invoices, so the charges stay on the correct usage invoice after
   * contract edits such as end date changes or transitions. Use this field for
   * one-time scheduled charges and commit purchases, which subscriptions can't
   * represent.
   */
  scheduled_charges_on_usage_invoices?: 'ALL';

  spend_threshold_configuration?: SpendThresholdConfiguration;

  /**
   * Spend trackers attached to this contract.
   */
  spend_trackers?: Array<Contract.SpendTracker>;

  /**
   * List of subscriptions on the contract.
   */
  subscriptions?: Array<Subscription>;

  /**
   * Prevents the creation of duplicates. If a request to create a record is made
   * with a previously used uniqueness key, a new record will not be created and the
   * request will fail with a 409 error.
   */
  uniqueness_key?: string;
}

export namespace Contract {
  export interface Amendment {
    id: string;

    commits: Array<Shared.Commit>;

    created_at: string;

    created_by: string;

    overrides: Array<Shared.Override>;

    scheduled_charges: Array<Shared.ScheduledCharge>;

    starting_at: string;

    credits?: Array<Shared.Credit>;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    discounts?: Array<Shared.Discount>;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    professional_services?: Array<Shared.ProService>;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    reseller_royalties?: Array<Amendment.ResellerRoyalty>;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    salesforce_opportunity_id?: string;
  }

  export namespace Amendment {
    export interface ResellerRoyalty {
      reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

      aws_account_number?: string;

      aws_offer_id?: string;

      aws_payer_reference_id?: string;

      ending_before?: string | null;

      fraction?: number;

      gcp_account_id?: string;

      gcp_offer_id?: string;

      netsuite_reseller_id?: string;

      reseller_contract_value?: number;

      starting_at?: string;
    }
  }

  export interface CustomerBillingProviderConfiguration {
    /**
     * ID of this configuration; can be provided as the
     * billing_provider_configuration_id when creating a contract.
     */
    id: string;

    archived_at: string | null;

    /**
     * The billing provider set for this configuration.
     */
    billing_provider:
      | 'aws_marketplace'
      | 'stripe'
      | 'netsuite'
      | 'custom'
      | 'azure_marketplace'
      | 'quickbooks_online'
      | 'workday'
      | 'gcp_marketplace'
      | 'metronome';

    /**
     * Configuration for the billing provider. The structure of this object is specific
     * to the billing provider.
     */
    configuration: { [key: string]: unknown };

    customer_id: string;

    /**
     * The method to use for delivering invoices to this customer.
     */
    delivery_method: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';

    /**
     * Configuration for the delivery method. The structure of this object is specific
     * to the delivery method.
     */
    delivery_method_configuration: { [key: string]: unknown };

    /**
     * ID of the delivery method to use for this customer.
     */
    delivery_method_id: string;

    /**
     * Rules that stop matching invoices from being sent to the billing provider.
     * Supported for Stripe, NetSuite, AWS Marketplace, Azure, and GCP billing provider
     * configurations. When omitted, every invoice is sent to the billing provider.
     * Stripe invoices can be force-sent after a rule suppresses them.
     */
    unbillable_invoices_configuration?: Array<CustomerBillingProviderConfiguration.UnbillableInvoicesConfiguration>;
  }

  export namespace CustomerBillingProviderConfiguration {
    /**
     * An individual rule that, when evaluated to true, indicates that any invoices for
     * this billing provider will not be sent to its associated destination for the
     * associated contract. Rules only apply to the specified `invoice_type` (or all
     * invoices if omitted) and `fiat_credit_type_id` (or all invoices if omitted).
     * Rule precedence is evaluated from more specific to less specific. This method
     * will fail with a 400 if multiple rules with the same specificity are included.
     */
    export interface UnbillableInvoicesConfiguration {
      /**
       * The type of invoice this rule applies to.
       */
      invoice_type: 'USAGE' | 'SCHEDULED';

      /**
       * Restricts the rule to invoices in this fiat currency. Omit for a catch-all rule
       * that applies to every currency of the `invoice_type`. Required when `max_amount`
       * is set.
       */
      fiat_credit_type_id?: string;

      /**
       * A positive decimal, in the units of `fiat_credit_type_id`. Only invoices whose
       * total is at or below this amount are suppressed; a higher total is still sent to
       * the billing provider. When omitted, every matching invoice is suppressed
       * regardless of amount.
       */
      max_amount?: number;
    }
  }

  export interface SpendTracker {
    /**
     * Human-readable identifier, unique per contract.
     */
    alias: string;

    applicable_spend_specifiers: Array<SpendTracker.ApplicableSpendSpecifier>;

    credit_type_id: string;

    reset_frequency: 'BILLING_PERIOD';

    accumulated_spend?: SpendTracker.AccumulatedSpend;
  }

  export namespace SpendTracker {
    export interface ApplicableSpendSpecifier {
      sources: Array<'THRESHOLD_RECHARGE' | 'MANUAL'>;

      spend_type: 'COMMIT_PURCHASE';

      discounted?: 'ANY' | 'DISCOUNTED_ONLY' | 'UNDISCOUNTED_ONLY';
    }

    export interface AccumulatedSpend {
      amount: number;

      period_ending_before: string;

      period_starting_at: string;
    }
  }
}

export interface ContractV2 {
  id: string;

  commits: Array<ContractV2.Commit>;

  created_at: string;

  created_by: string;

  customer_id: string;

  overrides: Array<ContractV2.Override>;

  scheduled_charges: Array<ScheduledCharge>;

  starting_at: string;

  transitions: Array<ContractV2.Transition>;

  usage_filter: Array<ContractV2.UsageFilter>;

  usage_statement_schedule: ContractV2.UsageStatementSchedule;

  archived_at?: string;

  /**
   * The schedule of billing provider configuration changes on the contract, ordered
   * by effective_at ascending.
   */
  billing_provider_configuration_schedule?: Array<ContractV2.BillingProviderConfigurationSchedule>;

  credits?: Array<ContractV2.Credit>;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  customer_billing_provider_configuration?: ContractV2.CustomerBillingProviderConfiguration;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  discounts?: Array<Discount>;

  ending_before?: string;

  /**
   * Indicates whether there are more items than the limit for this endpoint. Use the
   * respective list endpoints to get the full lists.
   */
  has_more?: ContractV2.HasMore;

  /**
   * Either a **parent** configuration with a list of children or a **child**
   * configuration with a single parent.
   */
  hierarchy_configuration?:
    | ContractV2.ParentHierarchyConfiguration
    | ContractV2.ChildHierarchyConfigurationV2;

  /**
   * Defaults to LOWEST_MULTIPLIER, which applies the greatest discount to list
   * prices automatically. EXPLICIT prioritization requires specifying priorities for
   * each multiplier; the one with the lowest priority value will be prioritized
   * first.
   */
  multiplier_override_prioritization?: 'LOWEST_MULTIPLIER' | 'EXPLICIT';

  name?: string;

  net_payment_terms_days?: number;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;

  prepaid_balance_threshold_configuration?: PrepaidBalanceThresholdConfigurationV2;

  /**
   * Priority of the contract.
   */
  priority?: number;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  professional_services?: Array<ProService>;

  rate_card_id?: string;

  recurring_commits?: Array<ContractV2.RecurringCommit>;

  recurring_credits?: Array<ContractV2.RecurringCredit>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  reseller_royalties?: Array<ContractV2.ResellerRoyalty>;

  /**
   * The schedule of revenue system configuration changes on the contract, ordered by
   * effective_at ascending.
   */
  revenue_system_configuration_schedule?: Array<ContractV2.RevenueSystemConfigurationSchedule>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  salesforce_opportunity_id?: string;

  /**
   * Determines which scheduled and commit charges to consolidate onto the Contract's
   * usage invoice. The charge's `timestamp` must match the usage invoice's
   * `ending_before` date for consolidation to occur. This field cannot be modified
   * after a Contract has been created. If this field is omitted, charges will appear
   * on a separate invoice from usage charges.
   *
   * For recurring fixed fees, such as a monthly platform fee, use a
   * [subscription](/guides/pricing-packaging/subscription/provision-your-customer)
   * with `billing_cycle_config.invoice_placement` set to `ON_USAGE_INVOICE` instead
   * of recurring scheduled charges with this field set to `ALL`. Metronome
   * recalculates a subscription's usage invoice line items from the current contract
   * each time it invoices, so the charges stay on the correct usage invoice after
   * contract edits such as end date changes or transitions. Use this field for
   * one-time scheduled charges and commit purchases, which subscriptions can't
   * represent.
   */
  scheduled_charges_on_usage_invoices?: 'ALL';

  spend_threshold_configuration?: SpendThresholdConfigurationV2;

  /**
   * Spend trackers attached to this contract.
   */
  spend_trackers?: Array<ContractV2.SpendTracker>;

  /**
   * List of subscriptions on the contract.
   */
  subscriptions?: Array<ContractV2.Subscription>;

  total_contract_value?: number;

  /**
   * Optional uniqueness key to prevent duplicate contract creations.
   */
  uniqueness_key?: string;
}

export namespace ContractV2 {
  export interface Commit {
    id: string;

    /**
     * Timestamp of when the commit was created.
     *
     * - Recurring commits: latter of commit service period date and parent commit
     *   start date
     * - Rollover commits: when the new contract started
     */
    created_at: string;

    product: Commit.Product;

    type: 'PREPAID' | 'POSTPAID';

    /**
     * The schedule that the customer will gain access to the credits purposed with
     * this commit.
     */
    access_schedule?: Shared.ScheduleDuration;

    applicable_contract_ids?: Array<string>;

    applicable_product_ids?: Array<string>;

    applicable_product_tags?: Array<string>;

    archived_at?: string;

    /**
     * The current balance of the credit or commit. This balance reflects the amount of
     * credit or commit that the customer has access to use at this moment - thus,
     * expired and upcoming credit or commit segments contribute 0 to the balance. The
     * balance will match the sum of all ledger entries with the exception of the case
     * where the sum of negative manual ledger entries exceeds the positive amount
     * remaining on the credit or commit - in that case, the balance will be 0. All
     * manual ledger entries associated with active credit or commit segments are
     * included in the balance, including future-dated manual ledger entries.
     */
    balance?: number;

    contract?: Commit.Contract;

    /**
     * The ratio of the amount paid for the commit to the amount of credit granted.
     */
    cost_basis?: number;

    /**
     * The actor who created this commit. Omitted for system-generated commits such as
     * recurring commits, rollover commits, and threshold commits.
     */
    created_by?: string;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    description?: string;

    /**
     * Optional configuration for commit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * The contract that this commit will be billed on.
     */
    invoice_contract?: Commit.InvoiceContract;

    /**
     * The schedule that the customer will be invoiced for this commit.
     */
    invoice_schedule?: Shared.SchedulePointInTime;

    /**
     * A list of ordered events that impact the balance of a commit. For example, an
     * invoice deduction or a rollover.
     */
    ledger?: Array<
      | Commit.PrepaidCommitSegmentStartLedgerEntry
      | Commit.PrepaidCommitAutomatedInvoiceDeductionLedgerEntry
      | Commit.PrepaidCommitRolloverLedgerEntry
      | Commit.PrepaidCommitExpirationLedgerEntry
      | Commit.PrepaidCommitCanceledLedgerEntry
      | Commit.PrepaidCommitCreditedLedgerEntry
      | Commit.PrepaidCommitSeatBasedAdjustmentLedgerEntry
      | Commit.PostpaidCommitInitialBalanceLedgerEntry
      | Commit.PostpaidCommitAutomatedInvoiceDeductionLedgerEntry
      | Commit.PostpaidCommitRolloverLedgerEntry
      | Commit.PostpaidCommitTrueupLedgerEntry
      | Commit.PrepaidCommitManualLedgerEntry
      | Commit.PostpaidCommitManualLedgerEntry
      | Commit.PostpaidCommitExpirationLedgerEntry
    >;

    name?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

    /**
     * If multiple credits or commits are applicable, the one with the lower priority
     * will apply first.
     */
    priority?: number;

    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * The ID of the recurring commit that created this commit
     */
    recurring_commit_id?: string;

    rolled_over_from?: Commit.RolledOverFrom;

    rollover_fraction?: number;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    salesforce_opportunity_id?: string;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown.
     */
    specifiers?: Array<Shared.CommitSpecifier>;

    /**
     * Optional attributes controlling how this commit interacts with spend trackers.
     */
    spend_tracker_attributes?: Commit.SpendTrackerAttributes;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: Shared.RecurringCommitSubscriptionConfig;
  }

  export namespace Commit {
    export interface Product {
      id: string;

      name: string;
    }

    export interface Contract {
      id: string;
    }

    /**
     * The contract that this commit will be billed on.
     */
    export interface InvoiceContract {
      id: string;
    }

    export interface PrepaidCommitSegmentStartLedgerEntry {
      amount: number;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_SEGMENT_START';
    }

    export interface PrepaidCommitAutomatedInvoiceDeductionLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION';

      contract_id?: string;
    }

    export interface PrepaidCommitRolloverLedgerEntry {
      amount: number;

      new_contract_id: string;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_ROLLOVER';
    }

    export interface PrepaidCommitExpirationLedgerEntry {
      amount: number;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_EXPIRATION';
    }

    export interface PrepaidCommitCanceledLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_CANCELED';

      contract_id?: string;
    }

    export interface PrepaidCommitCreditedLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_CREDITED';

      contract_id?: string;
    }

    export interface PrepaidCommitSeatBasedAdjustmentLedgerEntry {
      amount: number;

      segment_id: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_SEAT_BASED_ADJUSTMENT';
    }

    export interface PostpaidCommitInitialBalanceLedgerEntry {
      amount: number;

      timestamp: string;

      type: 'POSTPAID_COMMIT_INITIAL_BALANCE';
    }

    export interface PostpaidCommitAutomatedInvoiceDeductionLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'POSTPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION';

      contract_id?: string;
    }

    export interface PostpaidCommitRolloverLedgerEntry {
      amount: number;

      new_contract_id: string;

      segment_id: string;

      timestamp: string;

      type: 'POSTPAID_COMMIT_ROLLOVER';
    }

    export interface PostpaidCommitTrueupLedgerEntry {
      amount: number;

      invoice_id: string;

      timestamp: string;

      type: 'POSTPAID_COMMIT_TRUEUP';

      contract_id?: string;
    }

    export interface PrepaidCommitManualLedgerEntry {
      amount: number;

      reason: string;

      timestamp: string;

      type: 'PREPAID_COMMIT_MANUAL';
    }

    export interface PostpaidCommitManualLedgerEntry {
      amount: number;

      reason: string;

      timestamp: string;

      type: 'POSTPAID_COMMIT_MANUAL';
    }

    export interface PostpaidCommitExpirationLedgerEntry {
      amount: number;

      timestamp: string;

      type: 'POSTPAID_COMMIT_EXPIRATION';
    }

    export interface RolledOverFrom {
      commit_id: string;

      contract_id: string;
    }

    /**
     * Optional attributes controlling how this commit interacts with spend trackers.
     */
    export interface SpendTrackerAttributes {
      /**
       * If true, this commit is included in spend trackers with discounted set to
       * DISCOUNTED_ONLY
       */
      counts_as_discounted: boolean;
    }
  }

  export interface Override {
    id: string;

    created_at: string;

    starting_at: string;

    applicable_product_tags?: Array<string>;

    ending_before?: string;

    entitled?: boolean;

    is_commit_specific?: boolean;

    multiplier?: number;

    override_specifiers?: Array<Override.OverrideSpecifier>;

    override_tiers?: Array<Shared.OverrideTier>;

    overwrite_rate?: Override.OverwriteRate;

    priority?: number;

    product?: Override.Product;

    target?: 'COMMIT_RATE' | 'LIST_RATE';

    type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';
  }

  export namespace Override {
    export interface OverrideSpecifier {
      any_commit_or_credit_ids?: Array<string>;

      billing_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

      commit_ids?: Array<string>;

      presentation_group_values?: { [key: string]: string | null };

      pricing_group_values?: { [key: string]: string };

      product_id?: string;

      product_tags?: Array<string>;

      recurring_commit_ids?: Array<string>;
    }

    export interface OverwriteRate {
      rate_type: 'FLAT' | 'PERCENTAGE' | 'SUBSCRIPTION' | 'TIERED' | 'TIERED_PERCENTAGE' | 'CUSTOM';

      credit_type?: Shared.CreditTypeData;

      /**
       * Only set for CUSTOM rate_type. This field is interpreted by custom rate
       * processors.
       */
      custom_rate?: { [key: string]: unknown };

      /**
       * Default proration configuration. Only valid for SUBSCRIPTION rate_type. Must be
       * set to true.
       */
      is_prorated?: boolean;

      /**
       * Default price. For FLAT rate_type, this must be >=0. For PERCENTAGE rate_type,
       * this is a decimal fraction, e.g. use 0.1 for 10%; this must be >=0 and <=1.
       */
      price?: number;

      /**
       * Default quantity. For SUBSCRIPTION rate_type, this must be >=0.
       */
      quantity?: number;

      /**
       * Only set for TIERED rate_type.
       */
      tiers?: Array<Shared.Tier>;
    }

    export interface Product {
      id: string;

      name: string;
    }
  }

  export interface Transition {
    from_contract_id: string;

    to_contract_id: string;

    type: 'RENEWAL';
  }

  export interface UsageFilter {
    group_key: string;

    group_values: Array<string>;

    /**
     * This will match contract starting_at value if usage filter is active from the
     * beginning of the contract.
     */
    starting_at: string;

    /**
     * This will match contract ending_before value if usage filter is active until the
     * end of the contract. It will be undefined if the contract is open-ended.
     */
    ending_before?: string;
  }

  export interface UsageStatementSchedule {
    /**
     * Contract usage statements follow a selected cadence based on this date.
     */
    billing_anchor_date: string;

    frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';
  }

  export interface BillingProviderConfigurationSchedule {
    billing_provider_configuration: BillingProviderConfigurationSchedule.BillingProviderConfiguration | null;

    /**
     * The date this billing provider configuration became or becomes active.
     */
    effective_at: string;

    /**
     * The date this billing provider configuration is superseded by the next entry.
     * Null for the last entry in the schedule.
     */
    effective_until?: string;
  }

  export namespace BillingProviderConfigurationSchedule {
    export interface BillingProviderConfiguration {
      /**
       * ID of this configuration; can be provided as the
       * billing_provider_configuration_id when creating a contract.
       */
      id: string;

      archived_at: string | null;

      /**
       * The billing provider set for this configuration.
       */
      billing_provider:
        | 'aws_marketplace'
        | 'stripe'
        | 'netsuite'
        | 'custom'
        | 'azure_marketplace'
        | 'quickbooks_online'
        | 'workday'
        | 'gcp_marketplace'
        | 'metronome';

      /**
       * Configuration for the billing provider. The structure of this object is specific
       * to the billing provider.
       */
      configuration: { [key: string]: unknown };

      customer_id: string;

      /**
       * The method to use for delivering invoices to this customer.
       */
      delivery_method: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';

      /**
       * Configuration for the delivery method. The structure of this object is specific
       * to the delivery method.
       */
      delivery_method_configuration: { [key: string]: unknown };

      /**
       * ID of the delivery method to use for this customer.
       */
      delivery_method_id: string;

      /**
       * Rules that stop matching invoices from being sent to the billing provider.
       * Supported for Stripe, NetSuite, AWS Marketplace, Azure, and GCP billing provider
       * configurations. When omitted, every invoice is sent to the billing provider.
       * Stripe invoices can be force-sent after a rule suppresses them.
       */
      unbillable_invoices_configuration?: Array<BillingProviderConfiguration.UnbillableInvoicesConfiguration>;
    }

    export namespace BillingProviderConfiguration {
      /**
       * An individual rule that, when evaluated to true, indicates that any invoices for
       * this billing provider will not be sent to its associated destination for the
       * associated contract. Rules only apply to the specified `invoice_type` (or all
       * invoices if omitted) and `fiat_credit_type_id` (or all invoices if omitted).
       * Rule precedence is evaluated from more specific to less specific. This method
       * will fail with a 400 if multiple rules with the same specificity are included.
       */
      export interface UnbillableInvoicesConfiguration {
        /**
         * The type of invoice this rule applies to.
         */
        invoice_type: 'USAGE' | 'SCHEDULED';

        /**
         * Restricts the rule to invoices in this fiat currency. Omit for a catch-all rule
         * that applies to every currency of the `invoice_type`. Required when `max_amount`
         * is set.
         */
        fiat_credit_type_id?: string;

        /**
         * A positive decimal, in the units of `fiat_credit_type_id`. Only invoices whose
         * total is at or below this amount are suppressed; a higher total is still sent to
         * the billing provider. When omitted, every matching invoice is suppressed
         * regardless of amount.
         */
        max_amount?: number;
      }
    }
  }

  export interface Credit {
    id: string;

    product: Credit.Product;

    type: 'CREDIT';

    /**
     * The schedule that the customer will gain access to the credits.
     */
    access_schedule?: Shared.ScheduleDuration;

    applicable_contract_ids?: Array<string>;

    applicable_product_ids?: Array<string>;

    applicable_product_tags?: Array<string>;

    archived_at?: string;

    /**
     * The current balance of the credit or commit. This balance reflects the amount of
     * credit or commit that the customer has access to use at this moment - thus,
     * expired and upcoming credit or commit segments contribute 0 to the balance. The
     * balance will match the sum of all ledger entries with the exception of the case
     * where the sum of negative manual ledger entries exceeds the positive amount
     * remaining on the credit or commit - in that case, the balance will be 0. All
     * manual ledger entries associated with active credit or commit segments are
     * included in the balance, including future-dated manual ledger entries.
     */
    balance?: number;

    contract?: Credit.Contract;

    /**
     * Timestamp of when the credit was created.
     *
     * - Recurring credits: latter of credit service period date and parent credit
     *   start date
     */
    created_at?: string;

    /**
     * The actor who created this credit. Omitted for system-generated credits such as
     * recurring credits.
     */
    created_by?: string;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    description?: string;

    /**
     * Optional configuration for credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * A list of ordered events that impact the balance of a credit. For example, an
     * invoice deduction or an expiration.
     */
    ledger?: Array<
      | Credit.CreditSegmentStartLedgerEntry
      | Credit.CreditAutomatedInvoiceDeductionLedgerEntry
      | Credit.CreditExpirationLedgerEntry
      | Credit.CreditCanceledLedgerEntry
      | Credit.CreditCreditedLedgerEntry
      | Credit.CreditManualLedgerEntry
      | Credit.CreditSeatBasedAdjustmentLedgerEntry
      | Credit.CreditRolloverLedgerEntry
    >;

    name?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

    /**
     * If multiple credits or commits are applicable, the one with the lower priority
     * will apply first.
     */
    priority?: number;

    /**
     * The ID of the recurring credit that created this credit
     */
    recurring_credit_id?: string;

    rolled_over_from?: Credit.RolledOverFrom;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    salesforce_opportunity_id?: string;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown.
     */
    specifiers?: Array<Shared.CommitSpecifier>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: Shared.RecurringCommitSubscriptionConfig;
  }

  export namespace Credit {
    export interface Product {
      id: string;

      name: string;
    }

    export interface Contract {
      id: string;
    }

    export interface CreditSegmentStartLedgerEntry {
      amount: number;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_SEGMENT_START';
    }

    export interface CreditAutomatedInvoiceDeductionLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_AUTOMATED_INVOICE_DEDUCTION';

      contract_id?: string;
    }

    export interface CreditExpirationLedgerEntry {
      amount: number;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_EXPIRATION';
    }

    export interface CreditCanceledLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_CANCELED';

      contract_id?: string;
    }

    export interface CreditCreditedLedgerEntry {
      amount: number;

      invoice_id: string;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_CREDITED';

      contract_id?: string;
    }

    export interface CreditManualLedgerEntry {
      amount: number;

      reason: string;

      timestamp: string;

      type: 'CREDIT_MANUAL';
    }

    export interface CreditSeatBasedAdjustmentLedgerEntry {
      amount: number;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_SEAT_BASED_ADJUSTMENT';
    }

    export interface CreditRolloverLedgerEntry {
      amount: number;

      new_contract_id: string;

      segment_id: string;

      timestamp: string;

      type: 'CREDIT_ROLLOVER';
    }

    export interface RolledOverFrom {
      contract_id: string;

      credit_id: string;
    }
  }

  export interface CustomerBillingProviderConfiguration {
    /**
     * ID of this configuration; can be provided as the
     * billing_provider_configuration_id when creating a contract.
     */
    id: string;

    archived_at: string | null;

    /**
     * The billing provider set for this configuration.
     */
    billing_provider:
      | 'aws_marketplace'
      | 'stripe'
      | 'netsuite'
      | 'custom'
      | 'azure_marketplace'
      | 'quickbooks_online'
      | 'workday'
      | 'gcp_marketplace'
      | 'metronome';

    /**
     * Configuration for the billing provider. The structure of this object is specific
     * to the billing provider.
     */
    configuration: { [key: string]: unknown };

    customer_id: string;

    /**
     * The method to use for delivering invoices to this customer.
     */
    delivery_method: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';

    /**
     * Configuration for the delivery method. The structure of this object is specific
     * to the delivery method.
     */
    delivery_method_configuration: { [key: string]: unknown };

    /**
     * ID of the delivery method to use for this customer.
     */
    delivery_method_id: string;

    /**
     * Rules that stop matching invoices from being sent to the billing provider.
     * Supported for Stripe, NetSuite, AWS Marketplace, Azure, and GCP billing provider
     * configurations. When omitted, every invoice is sent to the billing provider.
     * Stripe invoices can be force-sent after a rule suppresses them.
     */
    unbillable_invoices_configuration?: Array<CustomerBillingProviderConfiguration.UnbillableInvoicesConfiguration>;
  }

  export namespace CustomerBillingProviderConfiguration {
    /**
     * An individual rule that, when evaluated to true, indicates that any invoices for
     * this billing provider will not be sent to its associated destination for the
     * associated contract. Rules only apply to the specified `invoice_type` (or all
     * invoices if omitted) and `fiat_credit_type_id` (or all invoices if omitted).
     * Rule precedence is evaluated from more specific to less specific. This method
     * will fail with a 400 if multiple rules with the same specificity are included.
     */
    export interface UnbillableInvoicesConfiguration {
      /**
       * The type of invoice this rule applies to.
       */
      invoice_type: 'USAGE' | 'SCHEDULED';

      /**
       * Restricts the rule to invoices in this fiat currency. Omit for a catch-all rule
       * that applies to every currency of the `invoice_type`. Required when `max_amount`
       * is set.
       */
      fiat_credit_type_id?: string;

      /**
       * A positive decimal, in the units of `fiat_credit_type_id`. Only invoices whose
       * total is at or below this amount are suppressed; a higher total is still sent to
       * the billing provider. When omitted, every matching invoice is suppressed
       * regardless of amount.
       */
      max_amount?: number;
    }
  }

  /**
   * Indicates whether there are more items than the limit for this endpoint. Use the
   * respective list endpoints to get the full lists.
   */
  export interface HasMore {
    /**
     * Whether there are more commits on this contract than the limit for this
     * endpoint. Use the /contracts/customerCommits/list endpoint to get the full list
     * of commits.
     */
    commits: boolean;

    /**
     * Whether there are more credits on this contract than the limit for this
     * endpoint. Use the /contracts/customerCredits/list endpoint to get the full list
     * of credits.
     */
    credits: boolean;
  }

  export interface ParentHierarchyConfiguration {
    /**
     * List of contracts that belong to this parent.
     */
    children: Array<ParentHierarchyConfiguration.Child>;

    parent_behavior?: ParentHierarchyConfiguration.ParentBehavior;
  }

  export namespace ParentHierarchyConfiguration {
    export interface Child {
      contract_id: string;

      customer_id: string;
    }

    export interface ParentBehavior {
      /**
       * Indicates the desired behavior of consolidated invoices generated by the parent
       * in a customer hierarchy
       *
       * **CONCATENATE**: Statements on the invoices of child customers will be appended
       * to the consolidated invoice
       *
       * **NONE**: Do not generate consolidated invoices
       */
      invoice_consolidation_type?: 'CONCATENATE' | 'NONE';
    }
  }

  export interface ChildHierarchyConfigurationV2 {
    /**
     * The single parent contract/customer for this child.
     */
    parent: ChildHierarchyConfigurationV2.Parent;

    /**
     * Indicates which customer should pay for the child's invoice charges **SELF**:
     * The child pays for its own invoice charges **PARENT**: The parent pays for the
     * child's invoice charges
     */
    payer?: 'SELF' | 'PARENT';

    /**
     * Indicates the behavior of the child's invoice statements on the parent's
     * invoices.
     *
     * **CONSOLIDATE**: Child's invoice statements will be added to parent's
     * consolidated invoices
     *
     * **SEPARATE**: Child's invoice statements will appear not appear on parent's
     * consolidated invoices
     */
    usage_statement_behavior?: 'CONSOLIDATE' | 'SEPARATE';
  }

  export namespace ChildHierarchyConfigurationV2 {
    /**
     * The single parent contract/customer for this child.
     */
    export interface Parent {
      contract_id: string;

      customer_id: string;
    }
  }

  export interface RecurringCommit {
    id: string;

    /**
     * The amount of commit to grant.
     */
    access_amount: RecurringCommit.AccessAmount;

    /**
     * The date this recurring commit's billing periods are anchored to.
     */
    anchor_date: string;

    /**
     * The amount of time the created commits will be valid for
     */
    commit_duration: RecurringCommit.CommitDuration;

    /**
     * Will be passed down to the individual commits
     */
    priority: number;

    product: RecurringCommit.Product;

    /**
     * Whether the created commits will use the commit rate or list rate
     */
    rate_type: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Determines the start time for the first commit
     */
    starting_at: string;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_ids?: Array<string>;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_tags?: Array<string>;

    contract?: RecurringCommit.Contract;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Will be passed down to the individual commits
     */
    description?: string;

    /**
     * Determines when the contract will stop creating recurring commits. Optional
     */
    ending_before?: string;

    /**
     * Optional configuration for recurring credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * The amount the customer should be billed for the commit. Not required.
     */
    invoice_amount?: RecurringCommit.InvoiceAmount;

    /**
     * Displayed on invoices. Will be passed through to the individual commits
     */
    name?: string;

    /**
     * Will be passed down to the individual commits
     */
    netsuite_sales_order_id?: string;

    /**
     * Determines whether the first and last commit will be prorated. If not provided,
     * the default is FIRST_AND_LAST (i.e. prorate both the first and last commits).
     */
    proration?: 'NONE' | 'FIRST' | 'LAST' | 'FIRST_AND_LAST';

    /**
     * Rounding configuration for prorated recurring commit amounts.
     */
    proration_rounding?: RecurringCommit.ProrationRounding | null;

    /**
     * The frequency at which the recurring commits will be created. If not provided: -
     * The commits will be created on the usage invoice frequency. If provided: - The
     * period defined in the duration will correspond to this frequency. - Commits will
     * be created aligned with the recurring commit's starting_at rather than the usage
     * invoice dates. - Daily recurring commits have a limit of one per contract, and
     * are unable to be created with seat-based subscriptions
     */
    recurrence_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY' | 'DAILY';

    /**
     * Will be passed down to the individual commits. This controls how much of an
     * individual unexpired commit will roll over upon contract transition. Must be
     * between 0 and 1.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown.
     */
    specifiers?: Array<Shared.CommitSpecifier>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: Shared.RecurringCommitSubscriptionConfig;
  }

  export namespace RecurringCommit {
    /**
     * The amount of commit to grant.
     */
    export interface AccessAmount {
      /**
       * This ID identifies the credit type for the access amount. Quantity-based
       * recurring commits and credits return the null credit type UUID.
       */
      credit_type_id: string;

      unit_price: number;

      /**
       * Indicates how the balance of child commits is drawn down. `SPEND` deducts the
       * dollar cost of usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      quantity?: number;
    }

    /**
     * The amount of time the created commits will be valid for
     */
    export interface CommitDuration {
      value: number;

      unit?: 'PERIODS';
    }

    export interface Product {
      id: string;

      name: string;
    }

    export interface Contract {
      id: string;
    }

    /**
     * The amount the customer should be billed for the commit. Not required.
     */
    export interface InvoiceAmount {
      credit_type_id: string;

      quantity: number;

      unit_price: number;
    }

    /**
     * Rounding configuration for prorated recurring commit amounts.
     */
    export interface ProrationRounding {
      access?: ProrationRounding.Access;

      invoice?: ProrationRounding.Invoice;
    }

    export namespace ProrationRounding {
      export interface Access {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }

      export interface Invoice {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }
    }
  }

  export interface RecurringCredit {
    id: string;

    /**
     * The amount of commit to grant.
     */
    access_amount: RecurringCredit.AccessAmount;

    /**
     * The date this recurring commit's billing periods are anchored to.
     */
    anchor_date: string;

    /**
     * The amount of time the created commits will be valid for
     */
    commit_duration: RecurringCredit.CommitDuration;

    /**
     * Will be passed down to the individual commits
     */
    priority: number;

    product: RecurringCredit.Product;

    /**
     * Whether the created commits will use the commit rate or list rate
     */
    rate_type: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Determines the start time for the first commit
     */
    starting_at: string;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_ids?: Array<string>;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_tags?: Array<string>;

    contract?: RecurringCredit.Contract;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Will be passed down to the individual commits
     */
    description?: string;

    /**
     * Determines when the contract will stop creating recurring commits. Optional
     */
    ending_before?: string;

    /**
     * Optional configuration for recurring credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * Displayed on invoices. Will be passed through to the individual commits
     */
    name?: string;

    /**
     * Will be passed down to the individual commits
     */
    netsuite_sales_order_id?: string;

    /**
     * Determines whether the first and last commit will be prorated. If not provided,
     * the default is FIRST_AND_LAST (i.e. prorate both the first and last commits).
     */
    proration?: 'NONE' | 'FIRST' | 'LAST' | 'FIRST_AND_LAST';

    /**
     * Rounding configuration for prorated recurring credit amounts.
     */
    proration_rounding?: RecurringCredit.ProrationRounding | null;

    /**
     * The frequency at which the recurring commits will be created. If not provided: -
     * The commits will be created on the usage invoice frequency. If provided: - The
     * period defined in the duration will correspond to this frequency. - Commits will
     * be created aligned with the recurring commit's starting_at rather than the usage
     * invoice dates. - Daily recurring commits have a limit of one per contract, and
     * are unable to be created with seat-based subscriptions
     */
    recurrence_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY' | 'DAILY';

    /**
     * Will be passed down to the individual commits. This controls how much of an
     * individual unexpired commit will roll over upon contract transition. Must be
     * between 0 and 1.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown.
     */
    specifiers?: Array<Shared.CommitSpecifier>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: Shared.RecurringCommitSubscriptionConfig;
  }

  export namespace RecurringCredit {
    /**
     * The amount of commit to grant.
     */
    export interface AccessAmount {
      /**
       * This ID identifies the credit type for the access amount. Quantity-based
       * recurring commits and credits return the null credit type UUID.
       */
      credit_type_id: string;

      unit_price: number;

      /**
       * Indicates how the balance of child commits is drawn down. `SPEND` deducts the
       * dollar cost of usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      quantity?: number;
    }

    /**
     * The amount of time the created commits will be valid for
     */
    export interface CommitDuration {
      value: number;

      unit?: 'PERIODS';
    }

    export interface Product {
      id: string;

      name: string;
    }

    export interface Contract {
      id: string;
    }

    /**
     * Rounding configuration for prorated recurring credit amounts.
     */
    export interface ProrationRounding {
      access?: ProrationRounding.Access;
    }

    export namespace ProrationRounding {
      export interface Access {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }
    }
  }

  export interface ResellerRoyalty {
    reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

    segments: Array<ResellerRoyalty.Segment>;
  }

  export namespace ResellerRoyalty {
    export interface Segment {
      fraction: number;

      netsuite_reseller_id: string;

      reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

      starting_at: string;

      applicable_product_ids?: Array<string>;

      applicable_product_tags?: Array<string>;

      aws_account_number?: string;

      aws_offer_id?: string;

      aws_payer_reference_id?: string;

      ending_before?: string;

      gcp_account_id?: string;

      gcp_offer_id?: string;

      reseller_contract_value?: number;
    }
  }

  export interface RevenueSystemConfigurationSchedule {
    /**
     * The date this revenue system configuration became or becomes active.
     */
    effective_at: string;

    revenue_system_configuration: RevenueSystemConfigurationSchedule.RevenueSystemConfiguration | null;

    /**
     * The date this revenue system configuration is superseded by the next entry. Null
     * for the last entry in the schedule.
     */
    effective_until?: string;
  }

  export namespace RevenueSystemConfigurationSchedule {
    export interface RevenueSystemConfiguration {
      /**
       * ID of the revenue system configuration.
       */
      id: string;

      /**
       * Configuration for the revenue system. The structure of this object is specific
       * to the provider.
       */
      configuration: { [key: string]: unknown };

      customer_id: string;

      /**
       * ID of the delivery method used for this customer configuration.
       */
      delivery_method_id: string;

      /**
       * The revenue system provider (e.g. netsuite).
       */
      provider: 'netsuite';

      archived_at?: string | null;

      /**
       * The method to use for delivering data to the revenue system.
       */
      delivery_method?: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';

      /**
       * Configuration for the delivery method. The structure of this object is specific
       * to the delivery method.
       */
      delivery_method_configuration?: { [key: string]: unknown };
    }
  }

  export interface SpendTracker {
    /**
     * Human-readable identifier, unique per contract.
     */
    alias: string;

    applicable_spend_specifiers: Array<SpendTracker.ApplicableSpendSpecifier>;

    credit_type_id: string;

    reset_frequency: 'BILLING_PERIOD';

    accumulated_spend?: SpendTracker.AccumulatedSpend;
  }

  export namespace SpendTracker {
    export interface ApplicableSpendSpecifier {
      sources: Array<'THRESHOLD_RECHARGE' | 'MANUAL'>;

      spend_type: 'COMMIT_PURCHASE';

      discounted?: 'ANY' | 'DISCOUNTED_ONLY' | 'UNDISCOUNTED_ONLY';
    }

    export interface AccumulatedSpend {
      amount: number;

      period_ending_before: string;

      period_starting_at: string;
    }
  }

  export interface Subscription {
    /**
     * Previous, current, and next billing periods for the subscription.
     */
    billing_periods: Subscription.BillingPeriods;

    collection_schedule: 'ADVANCE' | 'ARREARS';

    created_at: string;

    proration: Subscription.Proration;

    /**
     * Determines how the subscription's quantity is controlled. Defaults to
     * QUANTITY_ONLY. **QUANTITY_ONLY**: The subscription quantity is specified
     * directly on the subscription. `initial_quantity` must be provided with this
     * option. Compatible with recurring commits/credits that use POOLED allocation.
     * **SEAT_BASED**: Use when you want to pass specific seat identifiers (e.g. add
     * user_123) to increment and decrement a subscription quantity, rather than
     * directly providing the quantity. You must use a **SEAT_BASED** subscription to
     * use a linked recurring credit with an allocation per seat. `seat_config` must be
     * provided with this option.
     */
    quantity_management_mode: 'SEAT_BASED' | 'QUANTITY_ONLY';

    /**
     * List of quantity schedule items for the subscription. Only includes the current
     * quantity and future quantity changes.
     */
    quantity_schedule: Array<Subscription.QuantitySchedule>;

    starting_at: string;

    subscription_rate: Subscription.SubscriptionRate;

    id?: string;

    billing_cycle_config?: Subscription.BillingCycleConfig;

    /**
     * If provided, the subscription's price will be in terms of this custom pricing
     * unit instead of the fiat currency.
     */
    custom_credit_type_id?: string;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    description?: string;

    ending_before?: string;

    fiat_credit_type_id?: string;

    name?: string;

    paid_quantity?: number;

    payment_gate_config?: Subscription.PaymentGateConfig;

    /**
     * Custom fields from the subscription product referenced by
     * `subscription_rate.product`. These are distinct from the subscription instance's
     * `custom_fields`.
     */
    product_custom_fields?: { [key: string]: string };

    seat_config?: Subscription.SeatConfig;

    status?: 'NOT_STARTED' | 'INCOMPLETE' | 'ACTIVE' | 'UNPAID' | 'ENDED';
  }

  export namespace Subscription {
    /**
     * Previous, current, and next billing periods for the subscription.
     */
    export interface BillingPeriods {
      current?: BillingPeriods.Current;

      next?: BillingPeriods.Next;

      previous?: BillingPeriods.Previous;
    }

    export namespace BillingPeriods {
      export interface Current {
        ending_before: string;

        starting_at: string;
      }

      export interface Next {
        ending_before: string;

        starting_at: string;
      }

      export interface Previous {
        ending_before: string;

        starting_at: string;
      }
    }

    export interface Proration {
      invoice_behavior: 'BILL_IMMEDIATELY' | 'BILL_ON_NEXT_COLLECTION_DATE';

      is_prorated: boolean;

      rounding?: Proration.Rounding;
    }

    export namespace Proration {
      export interface Rounding {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }
    }

    export interface QuantitySchedule {
      quantity: number;

      starting_at: string;

      ending_before?: string;
    }

    export interface SubscriptionRate {
      billing_frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

      product: SubscriptionRate.Product;
    }

    export namespace SubscriptionRate {
      export interface Product {
        id: string;

        name: string;
      }
    }

    export interface BillingCycleConfig {
      /**
       * The date this subscription's billing cycle is anchored to.
       */
      anchor_date: string;

      /**
       * Controls whether this subscription consolidates onto usage invoices or gets its
       * own scheduled invoice.
       */
      invoice_placement: 'ON_SCHEDULED_INVOICE' | 'ON_USAGE_INVOICE';
    }

    export interface PaymentGateConfig {
      /**
       * Successful Stripe payment gates access to the subscription.
       */
      payment_gate_type: 'STRIPE';

      /**
       * Determines whether Stripe calculates tax for the payment-gated subscription.
       */
      tax_type?: 'NONE' | 'STRIPE';
    }

    export interface SeatConfig {
      /**
       * The property name, sent on usage events, that identifies the seat ID associated
       * with the usage event. For example, the property name might be seat_id or
       * user_id. The property must be set as a group key on billable metrics and a
       * presentation/pricing group key on contract products. This allows linked
       * recurring credits with an allocation per seat to be consumed by only one seat's
       * usage.
       */
      seat_group_key: string;
    }
  }
}

export interface ContractWithoutAmendments {
  commits: Array<Commit>;

  created_at: string;

  created_by: string;

  overrides: Array<Override>;

  scheduled_charges: Array<ScheduledCharge>;

  starting_at: string;

  transitions: Array<ContractWithoutAmendments.Transition>;

  usage_statement_schedule: ContractWithoutAmendments.UsageStatementSchedule;

  credits?: Array<Credit>;

  /**
   * This field's availability is dependent on your client's
   */
  discounts?: Array<Discount>;

  ending_before?: string;

  /**
   * Either a **parent** configuration with a list of children or a **child**
   * configuration with a single parent.
   */
  hierarchy_configuration?: HierarchyConfiguration;

  name?: string;

  net_payment_terms_days?: number;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;

  prepaid_balance_threshold_configuration?: PrepaidBalanceThresholdConfiguration;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  professional_services?: Array<ProService>;

  rate_card_id?: string;

  recurring_commits?: Array<ContractWithoutAmendments.RecurringCommit>;

  recurring_credits?: Array<ContractWithoutAmendments.RecurringCredit>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  reseller_royalties?: Array<ContractWithoutAmendments.ResellerRoyalty>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  salesforce_opportunity_id?: string;

  /**
   * Determines which scheduled and commit charges to consolidate onto the Contract's
   * usage invoice. The charge's `timestamp` must match the usage invoice's
   * `ending_before` date for consolidation to occur. This field cannot be modified
   * after a Contract has been created. If this field is omitted, charges will appear
   * on a separate invoice from usage charges.
   *
   * For recurring fixed fees, such as a monthly platform fee, use a
   * [subscription](/guides/pricing-packaging/subscription/provision-your-customer)
   * with `billing_cycle_config.invoice_placement` set to `ON_USAGE_INVOICE` instead
   * of recurring scheduled charges with this field set to `ALL`. Metronome
   * recalculates a subscription's usage invoice line items from the current contract
   * each time it invoices, so the charges stay on the correct usage invoice after
   * contract edits such as end date changes or transitions. Use this field for
   * one-time scheduled charges and commit purchases, which subscriptions can't
   * represent.
   */
  scheduled_charges_on_usage_invoices?: 'ALL';

  spend_threshold_configuration?: SpendThresholdConfiguration;

  /**
   * Spend trackers attached to this contract.
   */
  spend_trackers?: Array<ContractWithoutAmendments.SpendTracker>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  total_contract_value?: number;

  usage_filter?: ContractWithoutAmendments.UsageFilter;
}

export namespace ContractWithoutAmendments {
  export interface Transition {
    from_contract_id: string;

    to_contract_id: string;

    type: 'RENEWAL';
  }

  export interface UsageStatementSchedule {
    /**
     * Contract usage statements follow a selected cadence based on this date.
     */
    billing_anchor_date: string;

    frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';
  }

  export interface RecurringCommit {
    id: string;

    /**
     * The amount of commit to grant.
     */
    access_amount: RecurringCommit.AccessAmount;

    /**
     * The date this recurring commit's billing periods are anchored to.
     */
    anchor_date: string;

    /**
     * The amount of time the created commits will be valid for
     */
    commit_duration: RecurringCommit.CommitDuration;

    /**
     * Will be passed down to the individual commits
     */
    priority: number;

    product: RecurringCommit.Product;

    /**
     * Whether the created commits will use the commit rate or list rate
     */
    rate_type: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Determines the start time for the first commit
     */
    starting_at: string;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_ids?: Array<string>;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_tags?: Array<string>;

    contract?: RecurringCommit.Contract;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Will be passed down to the individual commits
     */
    description?: string;

    /**
     * Determines when the contract will stop creating recurring commits. Optional
     */
    ending_before?: string;

    /**
     * Optional configuration for recurring commit/credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * The amount the customer should be billed for the commit. Not required.
     */
    invoice_amount?: RecurringCommit.InvoiceAmount;

    /**
     * Displayed on invoices. Will be passed through to the individual commits
     */
    name?: string;

    /**
     * Will be passed down to the individual commits
     */
    netsuite_sales_order_id?: string;

    /**
     * Determines whether the first and last commit will be prorated. If not provided,
     * the default is FIRST_AND_LAST (i.e. prorate both the first and last commits).
     */
    proration?: 'NONE' | 'FIRST' | 'LAST' | 'FIRST_AND_LAST';

    /**
     * Rounding configuration for prorated recurring commit amounts.
     */
    proration_rounding?: RecurringCommit.ProrationRounding | null;

    /**
     * The frequency at which the recurring commits will be created. If not provided: -
     * The commits will be created on the usage invoice frequency. If provided: - The
     * period defined in the duration will correspond to this frequency. - Commits will
     * be created aligned with the recurring commit's starting_at rather than the usage
     * invoice dates. - Daily recurring commits have a limit of one per contract, and
     * are unable to be created with seat-based subscriptions
     */
    recurrence_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY' | 'DAILY';

    /**
     * Will be passed down to the individual commits. This controls how much of an
     * individual unexpired commit will roll over upon contract transition. Must be
     * between 0 and 1.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown.
     */
    specifiers?: Array<Shared.CommitSpecifier>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: Shared.RecurringCommitSubscriptionConfig;
  }

  export namespace RecurringCommit {
    /**
     * The amount of commit to grant.
     */
    export interface AccessAmount {
      /**
       * This ID identifies the credit type for the access amount. Quantity-based
       * recurring commits and credits return the null credit type UUID.
       */
      credit_type_id: string;

      unit_price: number;

      /**
       * Indicates how the balance of child commits is drawn down. `SPEND` deducts the
       * dollar cost of usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      quantity?: number;
    }

    /**
     * The amount of time the created commits will be valid for
     */
    export interface CommitDuration {
      value: number;

      unit?: 'PERIODS';
    }

    export interface Product {
      id: string;

      name: string;
    }

    export interface Contract {
      id: string;
    }

    /**
     * The amount the customer should be billed for the commit. Not required.
     */
    export interface InvoiceAmount {
      credit_type_id: string;

      quantity: number;

      unit_price: number;
    }

    /**
     * Rounding configuration for prorated recurring commit amounts.
     */
    export interface ProrationRounding {
      access?: ProrationRounding.Access;

      invoice?: ProrationRounding.Invoice;
    }

    export namespace ProrationRounding {
      export interface Access {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit. For USD, this means rounding to the nearest
         * dollar).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }

      export interface Invoice {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit. For USD, this means rounding to the nearest
         * dollar).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }
    }
  }

  export interface RecurringCredit {
    id: string;

    /**
     * The amount of commit to grant.
     */
    access_amount: RecurringCredit.AccessAmount;

    /**
     * The date this recurring commit's billing periods are anchored to.
     */
    anchor_date: string;

    /**
     * The amount of time the created commits will be valid for
     */
    commit_duration: RecurringCredit.CommitDuration;

    /**
     * Will be passed down to the individual commits
     */
    priority: number;

    product: RecurringCredit.Product;

    /**
     * Whether the created commits will use the commit rate or list rate
     */
    rate_type: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Determines the start time for the first commit
     */
    starting_at: string;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_ids?: Array<string>;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_tags?: Array<string>;

    contract?: RecurringCredit.Contract;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Will be passed down to the individual commits
     */
    description?: string;

    /**
     * Determines when the contract will stop creating recurring commits. Optional
     */
    ending_before?: string;

    /**
     * Optional configuration for recurring commit/credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * Displayed on invoices. Will be passed through to the individual commits
     */
    name?: string;

    /**
     * Will be passed down to the individual commits
     */
    netsuite_sales_order_id?: string;

    /**
     * Determines whether the first and last commit will be prorated. If not provided,
     * the default is FIRST_AND_LAST (i.e. prorate both the first and last commits).
     */
    proration?: 'NONE' | 'FIRST' | 'LAST' | 'FIRST_AND_LAST';

    /**
     * Rounding configuration for prorated recurring credit amounts.
     */
    proration_rounding?: RecurringCredit.ProrationRounding | null;

    /**
     * The frequency at which the recurring commits will be created. If not provided: -
     * The commits will be created on the usage invoice frequency. If provided: - The
     * period defined in the duration will correspond to this frequency. - Commits will
     * be created aligned with the recurring commit's starting_at rather than the usage
     * invoice dates. - Daily recurring commits have a limit of one per contract, and
     * are unable to be created with seat-based subscriptions
     */
    recurrence_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY' | 'DAILY';

    /**
     * Will be passed down to the individual commits. This controls how much of an
     * individual unexpired commit will roll over upon contract transition. Must be
     * between 0 and 1.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown.
     */
    specifiers?: Array<Shared.CommitSpecifier>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: Shared.RecurringCommitSubscriptionConfig;
  }

  export namespace RecurringCredit {
    /**
     * The amount of commit to grant.
     */
    export interface AccessAmount {
      /**
       * This ID identifies the credit type for the access amount. Quantity-based
       * recurring commits and credits return the null credit type UUID.
       */
      credit_type_id: string;

      unit_price: number;

      /**
       * Indicates how the balance of child commits is drawn down. `SPEND` deducts the
       * dollar cost of usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      quantity?: number;
    }

    /**
     * The amount of time the created commits will be valid for
     */
    export interface CommitDuration {
      value: number;

      unit?: 'PERIODS';
    }

    export interface Product {
      id: string;

      name: string;
    }

    export interface Contract {
      id: string;
    }

    /**
     * Rounding configuration for prorated recurring credit amounts.
     */
    export interface ProrationRounding {
      access?: ProrationRounding.Access;
    }

    export namespace ProrationRounding {
      export interface Access {
        /**
         * Number of decimal places to round to. Applied directly to the stored monetary
         * representation. Negative values round to powers of 10 (e.g., -2 rounds to
         * nearest 100 in the stored unit. For USD, this means rounding to the nearest
         * dollar).
         */
        decimal_places: number;

        rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
      }
    }
  }

  export interface ResellerRoyalty {
    fraction: number;

    netsuite_reseller_id: string;

    reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

    starting_at: string;

    applicable_product_ids?: Array<string>;

    applicable_product_tags?: Array<string>;

    aws_account_number?: string;

    aws_offer_id?: string;

    aws_payer_reference_id?: string;

    ending_before?: string;

    gcp_account_id?: string;

    gcp_offer_id?: string;

    reseller_contract_value?: number;
  }

  export interface SpendTracker {
    /**
     * Human-readable identifier, unique per contract.
     */
    alias: string;

    applicable_spend_specifiers: Array<SpendTracker.ApplicableSpendSpecifier>;

    credit_type_id: string;

    reset_frequency: 'BILLING_PERIOD';

    accumulated_spend?: SpendTracker.AccumulatedSpend;
  }

  export namespace SpendTracker {
    export interface ApplicableSpendSpecifier {
      sources: Array<'THRESHOLD_RECHARGE' | 'MANUAL'>;

      spend_type: 'COMMIT_PURCHASE';

      discounted?: 'ANY' | 'DISCOUNTED_ONLY' | 'UNDISCOUNTED_ONLY';
    }

    export interface AccumulatedSpend {
      amount: number;

      period_ending_before: string;

      period_starting_at: string;
    }
  }

  export interface UsageFilter {
    current: Shared.BaseUsageFilter | null;

    initial: Shared.BaseUsageFilter;

    updates: Array<UsageFilter.Update>;
  }

  export namespace UsageFilter {
    export interface Update {
      group_key: string;

      group_values: Array<string>;

      starting_at: string;
    }
  }
}

export interface Credit {
  id: string;

  product: Credit.Product;

  type: 'CREDIT';

  /**
   * The schedule that the customer will gain access to the credits.
   */
  access_schedule?: ScheduleDuration;

  applicable_contract_ids?: Array<string>;

  applicable_product_ids?: Array<string>;

  applicable_product_tags?: Array<string>;

  /**
   * The current balance of the credit or commit. This balance reflects the amount of
   * credit or commit that the customer has access to use at this moment - thus,
   * expired and upcoming credit or commit segments contribute 0 to the balance. The
   * balance will match the sum of all ledger entries with the exception of the case
   * where the sum of negative manual ledger entries exceeds the positive amount
   * remaining on the credit or commit - in that case, the balance will be 0. All
   * manual ledger entries associated with active credit or commit segments are
   * included in the balance, including future-dated manual ledger entries.
   */
  balance?: number;

  contract?: Credit.Contract;

  /**
   * Timestamp of when the credit was created.
   *
   * - Recurring credit: latter of credit service period date and parent credit start
   *   date
   * - Rollover credit: when the new contract started
   */
  created_at?: string;

  /**
   * The actor who created this credit. Omitted for system-generated credits such as
   * recurring credits.
   */
  created_by?: string;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  description?: string;

  /**
   * Optional configuration for credit hierarchy access control
   */
  hierarchy_configuration?: CommitHierarchyConfiguration;

  /**
   * A list of ordered events that impact the balance of a credit. For example, an
   * invoice deduction or an expiration.
   */
  ledger?: Array<
    | Credit.CreditSegmentStartLedgerEntry
    | Credit.CreditAutomatedInvoiceDeductionLedgerEntry
    | Credit.CreditExpirationLedgerEntry
    | Credit.CreditCanceledLedgerEntry
    | Credit.CreditCreditedLedgerEntry
    | Credit.CreditManualLedgerEntry
    | Credit.CreditSeatBasedAdjustmentLedgerEntry
    | Credit.CreditRolloverLedgerEntry
  >;

  name?: string;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;

  /**
   * If multiple credits or commits are applicable, the one with the lower priority
   * will apply first.
   */
  priority?: number;

  rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

  /**
   * The ID of the recurring credit that this credit was generated from, if
   * applicable.
   */
  recurring_credit_id?: string;

  rolled_over_from?: Credit.RolledOverFrom;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  salesforce_opportunity_id?: string;

  /**
   * List of filters that determine what kind of customer usage draws down a commit
   * or credit. A customer's usage needs to meet the condition of at least one of the
   * specifiers to contribute to a commit's or credit's drawdown.
   */
  specifiers?: Array<CommitSpecifier>;

  /**
   * The subscription configuration for this credit, if it was generated from a
   * recurring credit with a subscription attached.
   */
  subscription_config?: Credit.SubscriptionConfig;

  /**
   * Prevents the creation of duplicates. If a request to create a commit or credit
   * is made with a uniqueness key that was previously used to create a commit or
   * credit, a new record will not be created and the request will fail with a 409
   * error.
   */
  uniqueness_key?: string;
}

export namespace Credit {
  export interface Product {
    id: string;

    name: string;
  }

  export interface Contract {
    id: string;
  }

  export interface CreditSegmentStartLedgerEntry {
    amount: number;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_SEGMENT_START';
  }

  export interface CreditAutomatedInvoiceDeductionLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_AUTOMATED_INVOICE_DEDUCTION';

    contract_id?: string;
  }

  export interface CreditExpirationLedgerEntry {
    amount: number;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_EXPIRATION';
  }

  export interface CreditCanceledLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_CANCELED';

    contract_id?: string;
  }

  export interface CreditCreditedLedgerEntry {
    amount: number;

    invoice_id: string;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_CREDITED';

    contract_id?: string;
  }

  export interface CreditManualLedgerEntry {
    amount: number;

    reason: string;

    timestamp: string;

    type: 'CREDIT_MANUAL';
  }

  export interface CreditSeatBasedAdjustmentLedgerEntry {
    amount: number;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_SEAT_BASED_ADJUSTMENT';
  }

  export interface CreditRolloverLedgerEntry {
    amount: number;

    new_contract_id: string;

    segment_id: string;

    timestamp: string;

    type: 'CREDIT_ROLLOVER';
  }

  export interface RolledOverFrom {
    contract_id: string;

    credit_id: string;
  }

  /**
   * The subscription configuration for this credit, if it was generated from a
   * recurring credit with a subscription attached.
   */
  export interface SubscriptionConfig {
    /**
     * Controls when a customer can access this credit when the attached subscription
     * is payment-gated. `BILLING_PERIOD_PAID` releases the credit after payment for
     * its billing period. `INITIAL_BILLING_PERIOD_PAID_ONLY` releases the credit after
     * the first payment.
     */
    access_policy?: 'BILLING_PERIOD_PAID' | 'INITIAL_BILLING_PERIOD_PAID_ONLY';

    allocation?: 'INDIVIDUAL' | 'POOLED';

    apply_seat_increase_config?: SubscriptionConfig.ApplySeatIncreaseConfig;

    subscription_id?: string;
  }

  export namespace SubscriptionConfig {
    export interface ApplySeatIncreaseConfig {
      /**
       * Indicates whether a mid-period seat increase should be prorated.
       */
      is_prorated: boolean;
    }
  }
}

export interface CreditTypeData {
  id: string;

  name: string;
}

export interface Discount {
  id: string;

  product: Discount.Product;

  schedule: SchedulePointInTime;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  name?: string;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;
}

export namespace Discount {
  export interface Product {
    id: string;

    name: string;
  }
}

/**
 * An optional filtering rule to match the 'event_type' property of an event.
 */
export interface EventTypeFilter {
  /**
   * A list of event types that are explicitly included in the billable metric. If
   * specified, only events of these types will match the billable metric. Must be
   * non-empty if present.
   */
  in_values?: Array<string>;

  /**
   * A list of event types that are explicitly excluded from the billable metric. If
   * specified, events of these types will not match the billable metric. Must be
   * non-empty if present.
   */
  not_in_values?: Array<string>;
}

/**
 * Either a **parent** configuration with a list of children or a **child**
 * configuration with a single parent.
 */
export type HierarchyConfiguration =
  | HierarchyConfiguration.ParentHierarchyConfiguration
  | HierarchyConfiguration.ChildHierarchyConfiguration;

export namespace HierarchyConfiguration {
  export interface ParentHierarchyConfiguration {
    /**
     * List of contracts that belong to this parent.
     */
    children: Array<ParentHierarchyConfiguration.Child>;

    parent_behavior?: ParentHierarchyConfiguration.ParentBehavior;
  }

  export namespace ParentHierarchyConfiguration {
    export interface Child {
      contract_id: string;

      customer_id: string;
    }

    export interface ParentBehavior {
      /**
       * Indicates the desired behavior of consolidated invoices generated by the parent
       * in a customer hierarchy
       *
       * **CONCATENATE**: Statements on the invoices of child customers will be appended
       * to the consolidated invoice
       *
       * **NONE**: Do not generate consolidated invoices
       */
      invoice_consolidation_type?: 'CONCATENATE' | 'NONE';
    }
  }

  export interface ChildHierarchyConfiguration {
    /**
     * The single parent contract/customer for this child.
     */
    parent: ChildHierarchyConfiguration.Parent;

    /**
     * Indicates which customer should pay for the child's invoice charges
     *
     * **SELF**: The child pays for its own invoice charges
     *
     * **PARENT**: The parent pays for the child's invoice charges
     */
    payer?: 'SELF' | 'PARENT';

    /**
     * Indicates the behavior of the child's invoice statements on the parent's
     * invoices.
     *
     * **CONSOLIDATE**: Child's invoice statements will be added to parent's
     * consolidated invoices
     *
     * **SEPARATE**: Child's invoice statements will appear not appear on parent's
     * consolidated invoices
     */
    usage_statement_behavior?: 'CONSOLIDATE' | 'SEPARATE';
  }

  export namespace ChildHierarchyConfiguration {
    /**
     * The single parent contract/customer for this child.
     */
    export interface Parent {
      contract_id: string;

      customer_id: string;
    }
  }
}

export interface ID {
  id: string;
}

export interface Override {
  id: string;

  created_at: string;

  starting_at: string;

  applicable_product_tags?: Array<string>;

  credit_type?: CreditTypeData;

  ending_before?: string;

  entitled?: boolean;

  is_commit_specific?: boolean;

  /**
   * Default proration configuration. Only valid for SUBSCRIPTION rate_type. Must be
   * set to true.
   */
  is_prorated?: boolean;

  multiplier?: number;

  override_specifiers?: Array<Override.OverrideSpecifier>;

  override_tiers?: Array<OverrideTier>;

  overwrite_rate?: OverwriteRate;

  /**
   * Default price. For FLAT rate_type, this must be >=0. For PERCENTAGE rate_type,
   * this is a decimal fraction, e.g. use 0.1 for 10%; this must be >=0 and <=1.
   */
  price?: number;

  priority?: number;

  product?: Override.Product;

  /**
   * Default quantity. For SUBSCRIPTION rate_type, this must be >=0.
   */
  quantity?: number;

  rate_type?: 'FLAT' | 'PERCENTAGE' | 'SUBSCRIPTION' | 'TIERED' | 'TIERED_PERCENTAGE' | 'CUSTOM';

  target?: 'COMMIT_RATE' | 'LIST_RATE';

  /**
   * Only set for TIERED rate_type.
   */
  tiers?: Array<Tier>;

  type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';

  /**
   * Only set for CUSTOM rate_type. This field is interpreted by custom rate
   * processors.
   */
  value?: { [key: string]: unknown };
}

export namespace Override {
  export interface OverrideSpecifier {
    any_commit_or_credit_ids?: Array<string>;

    billing_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

    commit_ids?: Array<string>;

    presentation_group_values?: { [key: string]: string | null };

    pricing_group_values?: { [key: string]: string };

    product_id?: string;

    product_tags?: Array<string>;

    recurring_commit_ids?: Array<string>;
  }

  export interface Product {
    id: string;

    name: string;
  }
}

export interface OverrideTier {
  multiplier: number;

  size?: number;
}

export interface OverwriteRate {
  rate_type: 'FLAT' | 'PERCENTAGE' | 'SUBSCRIPTION' | 'TIERED' | 'TIERED_PERCENTAGE' | 'CUSTOM';

  credit_type?: CreditTypeData;

  /**
   * Only set for CUSTOM rate_type. This field is interpreted by custom rate
   * processors.
   */
  custom_rate?: { [key: string]: unknown };

  /**
   * Default proration configuration. Only valid for SUBSCRIPTION rate_type. Must be
   * set to true.
   */
  is_prorated?: boolean;

  /**
   * Default price. For FLAT rate_type, this must be >=0. For PERCENTAGE rate_type,
   * this is a decimal fraction, e.g. use 0.1 for 10%; this must be >=0 and <=1.
   */
  price?: number;

  /**
   * Default quantity. For SUBSCRIPTION rate_type, this must be >=0.
   */
  quantity?: number;

  /**
   * Only set for TIERED rate_type.
   */
  tiers?: Array<Tier>;
}

export interface PaymentGateConfig {
  /**
   * Gate access to the commit balance based on successful collection of payment.
   * Select STRIPE for Metronome to facilitate payment via Stripe. Select EXTERNAL to
   * facilitate payment using your own payment integration. Select NONE if you do not
   * wish to payment gate the commit balance. With NONE, Metronome still finalizes
   * the commit's invoice and sends it to the contract's billing provider.
   */
  payment_gate_type: 'NONE' | 'STRIPE' | 'EXTERNAL';

  /**
   * Only applicable if using PRECALCULATED as your tax type.
   */
  precalculated_tax_config?: PaymentGateConfig.PrecalculatedTaxConfig;

  /**
   * Only applicable if using STRIPE as your payment gate type.
   */
  stripe_config?: PaymentGateConfig.StripeConfig;

  /**
   * Stripe tax is only supported for Stripe payment gateway. Select NONE if you do
   * not wish Metronome to calculate tax on your behalf. Leaving this field blank
   * will default to NONE.
   */
  tax_type?: 'NONE' | 'STRIPE' | 'ANROK' | 'PRECALCULATED';
}

export namespace PaymentGateConfig {
  /**
   * Only applicable if using PRECALCULATED as your tax type.
   */
  export interface PrecalculatedTaxConfig {
    /**
     * Amount of tax to be applied. This should be in the same currency and
     * denomination as the commit's invoice schedule
     */
    tax_amount: number;

    /**
     * Name of the tax to be applied. This may be used in an invoice line item
     * description.
     */
    tax_name?: string;
  }

  /**
   * Only applicable if using STRIPE as your payment gate type.
   */
  export interface StripeConfig {
    /**
     * If left blank, will default to INVOICE
     */
    payment_type: 'INVOICE' | 'PAYMENT_INTENT';

    /**
     * Metadata to be added to the Stripe invoice. Only applicable if using INVOICE as
     * your payment type.
     */
    invoice_metadata?: { [key: string]: string };
  }
}

export interface PaymentGateConfigV2 {
  /**
   * Gate access to the commit balance based on successful collection of payment.
   * Select STRIPE for Metronome to facilitate payment via Stripe. Select EXTERNAL to
   * facilitate payment using your own payment integration. Select NONE if you do not
   * wish to payment gate the commit balance. With NONE, Metronome still finalizes
   * the commit's invoice and sends it to the contract's billing provider.
   */
  payment_gate_type: 'NONE' | 'STRIPE' | 'EXTERNAL';

  /**
   * Only applicable if using PRECALCULATED as your tax type.
   */
  precalculated_tax_config?: PaymentGateConfigV2.PrecalculatedTaxConfig;

  /**
   * Only applicable if using STRIPE as your payment gateway type.
   */
  stripe_config?: PaymentGateConfigV2.StripeConfig;

  /**
   * Stripe tax is only supported for Stripe payment gateway. Select NONE if you do
   * not wish Metronome to calculate tax on your behalf. Leaving this field blank
   * will default to NONE.
   */
  tax_type?: 'NONE' | 'STRIPE' | 'ANROK' | 'PRECALCULATED';
}

export namespace PaymentGateConfigV2 {
  /**
   * Only applicable if using PRECALCULATED as your tax type.
   */
  export interface PrecalculatedTaxConfig {
    /**
     * Amount of tax to be applied. This should be in the same currency and
     * denomination as the commit's invoice schedule
     */
    tax_amount: number;

    /**
     * Name of the tax to be applied. This may be used in an invoice line item
     * description.
     */
    tax_name?: string;
  }

  /**
   * Only applicable if using STRIPE as your payment gateway type.
   */
  export interface StripeConfig {
    /**
     * If left blank, will default to INVOICE
     */
    payment_type: 'INVOICE' | 'PAYMENT_INTENT';

    /**
     * Metadata to be added to the Stripe invoice. Only applicable if using INVOICE as
     * your payment type.
     */
    invoice_metadata?: { [key: string]: string };
  }
}

export interface PrepaidBalanceThresholdConfiguration {
  commit: PrepaidBalanceThresholdConfiguration.Commit;

  /**
   * When set to false, the contract will not be evaluated against the
   * threshold_amount. Toggling to true will result an immediate evaluation,
   * regardless of prior state.
   */
  is_enabled: boolean;

  payment_gate_config: PaymentGateConfig;

  /**
   * Specify the amount the balance should be recharged to.
   */
  recharge_to_amount: number;

  /**
   * Specify the threshold amount for the contract. Each time the contract's prepaid
   * balance lowers to this amount, a threshold charge will be initiated.
   */
  threshold_amount: number;

  /**
   * If provided, the threshold, recharge-to amount, and the resulting threshold
   * commit amount will be in terms of this credit type instead of the fiat currency.
   */
  custom_credit_type_id?: string;

  discount_configuration?: PrepaidBalanceThresholdConfiguration.DiscountConfiguration;

  /**
   * Determines which balances are excluded from remaining balance calculation for
   * threshold billing.
   */
  threshold_balance_specifiers?: Array<PrepaidBalanceThresholdConfiguration.ThresholdBalanceSpecifier>;
}

export namespace PrepaidBalanceThresholdConfiguration {
  export interface Commit extends Shared.BaseThresholdCommit {
    /**
     * Which products the threshold commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Which tags the threshold commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_tags?: Array<string>;

    /**
     * The length of time the created commit will be valid, starting from the end of
     * the invoice's service period. If not provided, defaults to one year.
     */
    duration?: Commit.Duration;

    /**
     * Whether the created commits will be charged at commit rate or list rate.
     */
    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Fraction of the created commit's unused balance that will roll over. Must be
     * between 0 and 1.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown. This field cannot
     * be used together with `applicable_product_ids` or `applicable_product_tags`.
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;
  }

  export namespace Commit {
    /**
     * The length of time the created commit will be valid, starting from the end of
     * the invoice's service period. If not provided, defaults to one year.
     */
    export interface Duration {
      unit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';

      value: number;
    }
  }

  export interface DiscountConfiguration {
    /**
     * The fraction of the original amount that the customer pays after applying the
     * discount. For example, 0.85 means the customer pays 85% of the original amount
     * (a 15% discount).
     */
    payment_fraction: number;

    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    cap?: DiscountConfiguration.Cap;
  }

  export namespace DiscountConfiguration {
    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    export interface Cap {
      /**
       * Accumulated spend ceiling above which the discount stops applying.
       */
      amount: number;

      /**
       * Alias of the spend tracker this cap is measured against.
       */
      spend_tracker_alias: string;
    }
  }

  export interface ThresholdBalanceSpecifier {
    /**
     * If any of the exclude specifier is met, the balance is not considered when
     * evaluating threshold billing
     */
    exclude: Array<ThresholdBalanceSpecifier.Exclude>;
  }

  export namespace ThresholdBalanceSpecifier {
    export interface Exclude {
      /**
       * If provided, balances with all the custom fields will not be considered when
       * evaluating threshold billing
       */
      custom_field_filters: Array<Exclude.CustomFieldFilter>;
    }

    export namespace Exclude {
      export interface CustomFieldFilter {
        entity: 'Commit' | 'ContractCredit' | 'ContractCreditOrCommit';

        key: string;

        value: string;
      }
    }
  }
}

export interface PrepaidBalanceThresholdConfigurationV2 {
  commit: PrepaidBalanceThresholdConfigurationV2.Commit;

  /**
   * When set to false, the contract will not be evaluated against the
   * threshold_amount. Toggling to true will result an immediate evaluation,
   * regardless of prior state.
   */
  is_enabled: boolean;

  payment_gate_config: PaymentGateConfigV2;

  /**
   * Specify the amount the balance should be recharged to.
   */
  recharge_to_amount: number;

  /**
   * Specify the threshold amount for the contract. Each time the contract's balance
   * lowers to this amount, a threshold charge will be initiated.
   */
  threshold_amount: number;

  /**
   * If provided, the threshold, recharge-to amount, and the resulting threshold
   * commit amount will be in terms of this credit type instead of the fiat currency.
   */
  custom_credit_type_id?: string;

  discount_configuration?: PrepaidBalanceThresholdConfigurationV2.DiscountConfiguration;

  /**
   * Determines which balances are excluded from remaining balance calculation for
   * threshold billing.
   */
  threshold_balance_specifiers?: Array<PrepaidBalanceThresholdConfigurationV2.ThresholdBalanceSpecifier>;
}

export namespace PrepaidBalanceThresholdConfigurationV2 {
  export interface Commit extends Shared.BaseThresholdCommit {
    /**
     * Which products the threshold commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Which tags the threshold commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_tags?: Array<string>;

    /**
     * The length of time the created commit will be valid, starting from the end of
     * the invoice's service period. If not provided, defaults to one year.
     */
    duration?: Commit.Duration;

    /**
     * Whether the created commits will be charged at commit rate or list rate.
     */
    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Fraction of the created commit's unused balance that will roll over. Must be
     * between 0 and 1.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown. This field cannot
     * be used together with `applicable_product_ids` or `applicable_product_tags`.
     * Instead, to target usage by product or product tag, pass those values in the
     * body of `specifiers`.
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;
  }

  export namespace Commit {
    /**
     * The length of time the created commit will be valid, starting from the end of
     * the invoice's service period. If not provided, defaults to one year.
     */
    export interface Duration {
      unit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';

      value: number;
    }
  }

  export interface DiscountConfiguration {
    /**
     * The fraction of the original amount that the customer pays after applying the
     * discount. For example, 0.85 means the customer pays 85% of the original amount
     * (a 15% discount).
     */
    payment_fraction: number;

    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    cap?: DiscountConfiguration.Cap;
  }

  export namespace DiscountConfiguration {
    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    export interface Cap {
      /**
       * Accumulated spend ceiling above which the discount stops applying.
       */
      amount: number;

      /**
       * Alias of the spend tracker this cap is measured against.
       */
      spend_tracker_alias: string;
    }
  }

  export interface ThresholdBalanceSpecifier {
    exclude: Array<ThresholdBalanceSpecifier.Exclude>;
  }

  export namespace ThresholdBalanceSpecifier {
    export interface Exclude {
      custom_field_filters: Array<Exclude.CustomFieldFilter>;
    }

    export namespace Exclude {
      export interface CustomFieldFilter {
        entity: 'Commit' | 'ContractCredit' | 'ContractCreditOrCommit';

        key: string;

        value: string;
      }
    }
  }
}

export interface PropertyFilter {
  /**
   * The name of the event property.
   */
  name: string;

  /**
   * Determines whether the property must exist in the event. If true, only events
   * with this property will pass the filter. If false, only events without this
   * property will pass the filter. If null or omitted, the existence of the property
   * is optional.
   */
  exists?: boolean;

  /**
   * Specifies the allowed values for the property to match an event. An event will
   * pass the filter only if its property value is included in this list. If
   * undefined, all property values will pass the filter. Must be non-empty if
   * present.
   */
  in_values?: Array<string>;

  /**
   * Specifies the values that prevent an event from matching the filter. An event
   * will not pass the filter if its property value is included in this list. If null
   * or empty, all property values will pass the filter. Must be non-empty if
   * present.
   */
  not_in_values?: Array<string>;
}

export interface ProService {
  id: string;

  /**
   * Maximum amount for the term.
   */
  max_amount: number;

  product_id: string;

  /**
   * Quantity for the charge. Will be multiplied by unit_price to determine the
   * amount.
   */
  quantity: number;

  /**
   * Unit price for the charge. Will be multiplied by quantity to determine the
   * amount and must be specified.
   */
  unit_price: number;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  description?: string;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;
}

export interface Rate {
  rate_type: 'FLAT' | 'PERCENTAGE' | 'SUBSCRIPTION' | 'CUSTOM' | 'TIERED' | 'TIERED_PERCENTAGE';

  credit_type?: CreditTypeData;

  /**
   * Only set for CUSTOM rate_type. This field is interpreted by custom rate
   * processors.
   */
  custom_rate?: { [key: string]: unknown };

  /**
   * Default proration configuration. Only valid for SUBSCRIPTION rate_type. Must be
   * set to true.
   */
  is_prorated?: boolean;

  /**
   * Default price. For FLAT rate_type, this must be >=0. For PERCENTAGE rate_type,
   * this is a decimal fraction, e.g. use 0.1 for 10%; this must be >=0 and <=1.
   */
  price?: number;

  /**
   * if pricing groups are used, this will contain the values used to calculate the
   * price
   */
  pricing_group_values?: { [key: string]: string };

  /**
   * Default quantity. For SUBSCRIPTION rate_type, this must be >=0.
   */
  quantity?: number;

  /**
   * Only set for TIERED rate_type.
   */
  tiers?: Array<Tier>;
}

export interface RecurringCommitSubscriptionConfig {
  allocation: 'INDIVIDUAL' | 'POOLED';

  apply_seat_increase_config: RecurringCommitSubscriptionConfig.ApplySeatIncreaseConfig;

  subscription_id: string;

  /**
   * Controls when a customer can access recurring commit or credit child balances
   * when the attached subscription is payment-gated. `BILLING_PERIOD_PAID` releases
   * each balance after payment for its billing period.
   * `INITIAL_BILLING_PERIOD_PAID_ONLY` releases all balances after the first
   * payment.
   */
  access_policy?: 'BILLING_PERIOD_PAID' | 'INITIAL_BILLING_PERIOD_PAID_ONLY';
}

export namespace RecurringCommitSubscriptionConfig {
  export interface ApplySeatIncreaseConfig {
    /**
     * Indicates whether a mid-period seat increase should be prorated.
     */
    is_prorated: boolean;
  }
}

export interface ScheduledCharge {
  id: string;

  product: ScheduledCharge.Product;

  schedule: SchedulePointInTime;

  archived_at?: string;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  /**
   * displayed on invoices
   */
  name?: string;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;
}

export namespace ScheduledCharge {
  export interface Product {
    id: string;

    name: string;
  }
}

export interface ScheduleDuration {
  schedule_items: Array<ScheduleDuration.ScheduleItem>;

  /**
   * Indicates how the balance is drawn down. `SPEND` deducts the dollar cost of
   * usage. `QUANTITY` deducts the number of units used.
   */
  access_type?: 'SPEND' | 'QUANTITY';

  credit_type?: CreditTypeData;
}

export namespace ScheduleDuration {
  export interface ScheduleItem {
    id: string;

    amount: number;

    ending_before: string;

    starting_at: string;
  }
}

export interface SchedulePointInTime {
  credit_type?: CreditTypeData;

  /**
   * This field is only applicable to commit invoice schedules. If true, this
   * schedule will not generate an invoice.
   */
  do_not_invoice?: boolean;

  /**
   * Conversion rate from unused quantity units to the invoice currency for a
   * quantity-based postpaid commit.
   */
  quantity_to_fiat_conversion_rate?: number;

  schedule_items?: Array<SchedulePointInTime.ScheduleItem>;
}

export namespace SchedulePointInTime {
  export interface ScheduleItem {
    id: string;

    amount: number;

    quantity: number;

    timestamp: string;

    unit_price: number;

    invoice_id?: string | null;
  }
}

export interface SpendThresholdConfiguration {
  commit: BaseThresholdCommit;

  /**
   * When set to false, the contract will not be evaluated against the
   * threshold_amount. Toggling to true will result an immediate evaluation,
   * regardless of prior state.
   */
  is_enabled: boolean;

  payment_gate_config: PaymentGateConfig;

  /**
   * Specify the threshold amount for the contract. Each time the contract's usage
   * hits this amount, a threshold charge will be initiated.
   */
  threshold_amount: number;

  discount_configuration?: SpendThresholdConfiguration.DiscountConfiguration;
}

export namespace SpendThresholdConfiguration {
  export interface DiscountConfiguration {
    /**
     * The fraction of the original amount that the customer pays after applying the
     * discount. For example, 0.85 means the customer pays 85% of the original amount
     * (a 15% discount).
     */
    payment_fraction: number;

    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    cap?: DiscountConfiguration.Cap;
  }

  export namespace DiscountConfiguration {
    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    export interface Cap {
      /**
       * Accumulated spend ceiling above which the discount stops applying.
       */
      amount: number;

      /**
       * Alias of the spend tracker this cap is measured against.
       */
      spend_tracker_alias: string;
    }
  }
}

export interface SpendThresholdConfigurationV2 {
  commit: BaseThresholdCommit;

  /**
   * When set to false, the contract will not be evaluated against the
   * threshold_amount. Toggling to true will result an immediate evaluation,
   * regardless of prior state.
   */
  is_enabled: boolean;

  payment_gate_config: PaymentGateConfigV2;

  /**
   * Specify the threshold amount for the contract. Each time the contract's usage
   * hits this amount, a threshold charge will be initiated.
   */
  threshold_amount: number;

  discount_configuration?: SpendThresholdConfigurationV2.DiscountConfiguration;
}

export namespace SpendThresholdConfigurationV2 {
  export interface DiscountConfiguration {
    /**
     * The fraction of the original amount that the customer pays after applying the
     * discount. For example, 0.85 means the customer pays 85% of the original amount
     * (a 15% discount).
     */
    payment_fraction: number;

    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    cap?: DiscountConfiguration.Cap;
  }

  export namespace DiscountConfiguration {
    /**
     * If provided, the discount stops applying once the spend tracker has accumulated
     * this much spend in the billing period.
     */
    export interface Cap {
      /**
       * Accumulated spend ceiling above which the discount stops applying.
       */
      amount: number;

      /**
       * Alias of the spend tracker this cap is measured against.
       */
      spend_tracker_alias: string;
    }
  }
}

export interface Subscription {
  /**
   * Previous, current, and next billing periods for the subscription.
   */
  billing_periods: Subscription.BillingPeriods;

  collection_schedule: 'ADVANCE' | 'ARREARS';

  created_at: string;

  proration: Subscription.Proration;

  /**
   * Determines how the subscription's quantity is controlled. Defaults to
   * QUANTITY_ONLY. **QUANTITY_ONLY**: The subscription quantity is specified
   * directly on the subscription. `initial_quantity` must be provided with this
   * option. Compatible with recurring commits/credits that use POOLED allocation.
   * **SEAT_BASED**: Use when you want to pass specific seat identifiers (e.g. add
   * user_123) to increment and decrement a subscription quantity, rather than
   * directly providing the quantity. You must use a **SEAT_BASED** subscription to
   * use a linked recurring credit with an allocation per seat. `seat_config` must be
   * provided with this option.
   */
  quantity_management_mode: 'SEAT_BASED' | 'QUANTITY_ONLY';

  /**
   * List of quantity schedule items for the subscription. Only includes the current
   * quantity and future quantity changes.
   */
  quantity_schedule: Array<Subscription.QuantitySchedule>;

  starting_at: string;

  subscription_rate: Subscription.SubscriptionRate;

  id?: string;

  billing_cycle_config?: Subscription.BillingCycleConfig;

  /**
   * If provided, the subscription's price will be in terms of this custom pricing
   * unit instead of the fiat currency.
   */
  custom_credit_type_id?: string;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  description?: string;

  ending_before?: string;

  fiat_credit_type_id?: string;

  name?: string;

  paid_quantity?: number;

  payment_gate_config?: Subscription.PaymentGateConfig;

  /**
   * Custom fields from the subscription product referenced by
   * `subscription_rate.product`. These are distinct from the subscription instance's
   * `custom_fields`.
   */
  product_custom_fields?: { [key: string]: string };

  seat_config?: Subscription.SeatConfig;

  status?: 'NOT_STARTED' | 'INCOMPLETE' | 'ACTIVE' | 'UNPAID' | 'ENDED';
}

export namespace Subscription {
  /**
   * Previous, current, and next billing periods for the subscription.
   */
  export interface BillingPeriods {
    current?: BillingPeriods.Current;

    next?: BillingPeriods.Next;

    previous?: BillingPeriods.Previous;
  }

  export namespace BillingPeriods {
    export interface Current {
      ending_before: string;

      starting_at: string;
    }

    export interface Next {
      ending_before: string;

      starting_at: string;
    }

    export interface Previous {
      ending_before: string;

      starting_at: string;
    }
  }

  export interface Proration {
    invoice_behavior: 'BILL_IMMEDIATELY' | 'BILL_ON_NEXT_COLLECTION_DATE';

    is_prorated: boolean;

    rounding?: Proration.Rounding;
  }

  export namespace Proration {
    export interface Rounding {
      /**
       * Number of decimal places to round to. Applied directly to the stored monetary
       * representation. Negative values round to powers of 10 (e.g., -2 rounds to
       * nearest 100 in the stored unit. For USD, this means rounding to the nearest
       * dollar).
       */
      decimal_places: number;

      rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
    }
  }

  export interface QuantitySchedule {
    quantity: number;

    starting_at: string;

    ending_before?: string;
  }

  export interface SubscriptionRate {
    billing_frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

    product: SubscriptionRate.Product;
  }

  export namespace SubscriptionRate {
    export interface Product {
      id: string;

      name: string;
    }
  }

  export interface BillingCycleConfig {
    /**
     * The date this subscription's billing cycle is anchored to.
     */
    anchor_date: string;

    /**
     * Controls whether this subscription consolidates onto usage invoices or gets its
     * own scheduled invoice.
     */
    invoice_placement: 'ON_SCHEDULED_INVOICE' | 'ON_USAGE_INVOICE';
  }

  export interface PaymentGateConfig {
    /**
     * Successful Stripe payment gates access to the subscription.
     */
    payment_gate_type: 'STRIPE';

    /**
     * Determines whether Stripe calculates tax for the payment-gated subscription.
     */
    tax_type?: 'NONE' | 'STRIPE';
  }

  export interface SeatConfig {
    /**
     * The property name, sent on usage events, that identifies the seat ID associated
     * with the usage event. For example, the property name might be seat_id or
     * user_id. The property must be set as a group key on billable metrics and a
     * presentation/pricing group key on contract products. This allows linked
     * recurring credits with an allocation per seat to be consumed by only one seat's
     * usage.
     */
    seat_group_key: string;
  }
}

export interface Tier {
  price: number;

  size?: number;
}

export interface UpdateBaseThresholdCommit {
  description?: string;

  /**
   * Specify the name of the line item for the threshold charge. If left blank, it
   * will default to the commit product name.
   */
  name?: string;

  /**
   * The priority of the commit, used to determine drawdown order. Lower priority
   * commits are consumed first. Defaults to 100 if not specified. On updates, set to
   * null to clear a previously configured priority.
   */
  priority?: number | null;

  /**
   * The commit product that will be used to generate the line item for commit
   * payment.
   */
  product_id?: string;
}

export type ContractV2sBodyCursorPageCursorField = BodyCursorPageCursorField<ContractV2>;

export type CommitsBodyCursorPage = BodyCursorPage<Commit>;

export type CreditsBodyCursorPage = BodyCursorPage<Credit>;

export type ContractsBodyCursorPageCursorField = BodyCursorPageCursorField<Contract>;
