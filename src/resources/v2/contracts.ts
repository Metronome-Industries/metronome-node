// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { ContractV2sBodyCursorPageCursorField } from '../shared';
import { APIPromise } from '../../core/api-promise';
import {
  BodyCursorPageCursorField,
  type BodyCursorPageCursorFieldParams,
  PagePromise,
} from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';

export class Contracts extends APIResource {
  /**
   * Gets the details for a specific contract, including contract term, rate card
   * information, credits and commits, and more.
   *
   * ### Use this endpoint to:
   *
   * - Check the duration of a customer's current contract
   * - Get details on contract terms, including access schedule amounts for
   *   commitments and credits
   * - Understand the state of a contract at a past time. As you can evolve the terms
   *   of a contract over time through editing, use the `as_of_date` parameter to
   *   view the full contract configuration as of that point in time.
   *
   * ### Usage guidelines:
   *
   * - Optionally, use the `include_balance` and `include_ledger` fields to include
   *   balances and ledgers in the credit and commit responses. Using these fields
   *   will cause the query to be slower.
   *
   * @example
   * ```ts
   * const contract = await client.v2.contracts.retrieve({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   * });
   * ```
   */
  retrieve(body: ContractRetrieveParams, options?: RequestOptions): APIPromise<ContractRetrieveResponse> {
    return this._client.post('/v2/contracts/get', { body, ...options });
  }

  /**
   * For a given customer, lists a page of their contracts in chronological order.
   *
   * ### Use this endpoint to:
   *
   * - Check if a customer is provisioned with any contract, and at which tier
   * - Check the duration and terms of a customer's current contract
   * - Power a page in your end customer experience that shows the customer's history
   *   of tiers (e.g. this customer started out on the Pro Plan, then downgraded to
   *   the Starter plan).
   *
   * ### Usage guidelines:
   *
   * Use the `starting_at`, `covering_date`, and `include_archived` parameters to
   * filter the list of returned contracts. For example, to list only currently
   * active contracts, pass `covering_date` equal to the current time.
   *
   * Results are limited to 20 contracts per page. When the response includes a
   * non-null `cursor`, pass it back as the `cursor` parameter to fetch the next
   * page.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const contractV2 of client.v2.contracts.list({
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(
    body: ContractListParams,
    options?: RequestOptions,
  ): PagePromise<ContractV2sBodyCursorPageCursorField, Shared.ContractV2> {
    return this._client.getAPIList('/v2/contracts/list', BodyCursorPageCursorField<Shared.ContractV2>, {
      body,
      method: 'post',
      ...options,
    });
  }

  /**
   * The ability to edit a contract helps you react quickly to the needs of your
   * customers and your business.
   *
   * ### Use this endpoint to:
   *
   * - Encode mid-term commitment and discount changes
   * - Fix configuration mistakes and easily roll back packaging changes
   *
   * ### Key response fields:
   *
   * - The `id` of the edit
   * - Complete edit details. For example, if you edited the contract to add new
   *   overrides and credits, you will receive the IDs of those overrides and credits
   *   in the response.
   *
   * ### Usage guidelines:
   *
   * - When you edit a contract, any draft invoices update immediately to reflect
   *   that edit. Finalized invoices remain unchanged - you must void and regenerate
   *   them in the UI or API to reflect the edit.
   * - Contract editing must be enabled to use this endpoint. Contact us via the
   *   [Metronome support portal](https://app.metronome.com/support) to learn more.
   *
   * @example
   * ```ts
   * const response = await client.v2.contracts.edit({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   add_overrides: [
   *     {
   *       type: 'MULTIPLIER',
   *       starting_at: '2024-11-02T00:00:00Z',
   *       product_id: 'd4fc086c-d8e5-4091-a235-fbba5da4ec14',
   *       multiplier: 2,
   *       priority: 100,
   *     },
   *   ],
   *   add_scheduled_charges: [
   *     {
   *       product_id: '2e30f074-d04c-412e-a134-851ebfa5ceb2',
   *       schedule: {
   *         schedule_items: [
   *           {
   *             timestamp: '2020-02-15T00:00:00.000Z',
   *             unit_price: 1000000,
   *             quantity: 1,
   *           },
   *         ],
   *       },
   *     },
   *   ],
   * });
   * ```
   */
  edit(body: ContractEditParams, options?: RequestOptions): APIPromise<ContractEditResponse> {
    return this._client.post('/v2/contracts/edit', { body, ...options });
  }

  /**
   * Edit specific details for a contract-level or customer-level commit. Use this
   * endpoint to modify individual commit access schedules, invoice schedules,
   * applicable products, invoicing contracts, or other fields.
   *
   * ### Usage guidelines:
   *
   * - As with all edits in Metronome, draft invoices will reflect the edit
   *   immediately, while finalized invoices are untouched unless voided and
   *   regenerated.
   * - If a commit's invoice schedule item is associated with a finalized invoice,
   *   you cannot remove or update the invoice schedule item.
   * - If a commit's invoice schedule item is associated with a voided invoice, you
   *   cannot remove the invoice schedule item.
   * - You cannot remove an commit access schedule segment that was applied to a
   *   finalized invoice. You can void the invoice beforehand and then remove the
   *   access schedule segment.
   *
   * @example
   * ```ts
   * const response = await client.v2.contracts.editCommit({
   *   commit_id: '5e7e82cf-ccb7-428c-a96f-a8e4f67af822',
   *   customer_id: '4c91c473-fc12-445a-9c38-40421d47023f',
   *   access_schedule: {
   *     update_schedule_items: [
   *       {
   *         id: 'd5edbd32-c744-48cb-9475-a9bca0e6fa39',
   *         ending_before: '2025-03-12T00:00:00Z',
   *       },
   *     ],
   *   },
   * });
   * ```
   */
  editCommit(
    body: ContractEditCommitParams,
    options?: RequestOptions,
  ): APIPromise<ContractEditCommitResponse> {
    return this._client.post('/v2/contracts/commits/edit', { body, ...options });
  }

  /**
   * Edit details for a contract-level or customer-level credit.
   *
   * ### Use this endpoint to:
   *
   * - Extend the duration or the amount of an existing free credit like a trial
   * - Modify individual credit access schedules, applicable products, priority, or
   *   other fields.
   *
   * ### Usage guidelines:
   *
   * - As with all edits in Metronome, draft invoices will reflect the edit
   *   immediately, while finalized invoices are untouched unless voided and
   *   regenerated.
   * - You cannot remove an access schedule segment that was applied to a finalized
   *   invoice. You can void the invoice beforehand and then remove the access
   *   schedule segment.
   *
   * @example
   * ```ts
   * const response = await client.v2.contracts.editCredit({
   *   credit_id: '5e7e82cf-ccb7-428c-a96f-a8e4f67af822',
   *   customer_id: '4c91c473-fc12-445a-9c38-40421d47023f',
   *   access_schedule: {
   *     update_schedule_items: [
   *       {
   *         id: 'd5edbd32-c744-48cb-9475-a9bca0e6fa39',
   *         ending_before: '2025-03-12T00:00:00Z',
   *       },
   *     ],
   *   },
   * });
   * ```
   */
  editCredit(
    body: ContractEditCreditParams,
    options?: RequestOptions,
  ): APIPromise<ContractEditCreditResponse> {
    return this._client.post('/v2/contracts/credits/edit', { body, ...options });
  }

  /**
   * List all the edits made to a contract over time. In Metronome, you can edit a
   * contract at any point after it's created to fix mistakes or reflect changes in
   * terms. Metronome stores a full history of all edits that were ever made to a
   * contract, whether through the UI, `editContract` endpoint, or other endpoints
   * like `updateContractEndDate`.
   *
   * ### Use this endpoint to:
   *
   * - Understand what changes were made to a contract, when, and by who
   *
   * ### Key response fields:
   *
   * - An array of every edit ever made to the contract
   * - Details on each individual edit - for example showing that in one edit, a user
   *   added two discounts and incremented a subscription quantity.
   *
   * @example
   * ```ts
   * const response = await client.v2.contracts.getEditHistory({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   * });
   * ```
   */
  getEditHistory(
    body: ContractGetEditHistoryParams,
    options?: RequestOptions,
  ): APIPromise<ContractGetEditHistoryResponse> {
    return this._client.post('/v2/contracts/getEditHistory', { body, ...options });
  }
}

export interface ContractRetrieveResponse {
  data: Shared.ContractV2;
}

export interface ContractEditResponse {
  data: ContractEditResponse.Data;
}

export namespace ContractEditResponse {
  export interface Data {
    id: string;

    edit?: Data.Edit;
  }

  export namespace Data {
    export interface Edit {
      id: string;

      add_commits?: Array<Edit.AddCommit>;

      add_credits?: Array<Edit.AddCredit>;

      add_discounts?: Array<Shared.Discount>;

      add_overrides?: Array<Edit.AddOverride>;

      add_prepaid_balance_threshold_configuration?: Shared.PrepaidBalanceThresholdConfigurationV2;

      add_pro_services?: Array<Shared.ProService>;

      add_recurring_commits?: Array<Edit.AddRecurringCommit>;

      add_recurring_credits?: Array<Edit.AddRecurringCredit>;

      add_reseller_royalties?: Array<Edit.AddResellerRoyalty>;

      add_scheduled_charges?: Array<Edit.AddScheduledCharge>;

      add_spend_threshold_configuration?: Shared.SpendThresholdConfigurationV2;

      add_subscriptions?: Array<Edit.AddSubscription>;

      add_usage_filters?: Array<Edit.AddUsageFilter>;

      archive_commits?: Array<Edit.ArchiveCommit>;

      archive_credits?: Array<Edit.ArchiveCredit>;

      archive_scheduled_charges?: Array<Edit.ArchiveScheduledCharge>;

      remove_overrides?: Array<Edit.RemoveOverride>;

      timestamp?: string;

      /**
       * Prevents the creation of duplicates. If a request to create a record is made
       * with a previously used uniqueness key, a new record will not be created and the
       * request will fail with a 409 error.
       */
      uniqueness_key?: string;

      update_commits?: Array<Edit.UpdateCommit>;

      update_contract_end_date?: string;

      /**
       * Value to update the contract name to. If not provided, the contract name will
       * remain unchanged.
       */
      update_contract_name?: string | null;

      update_credits?: Array<Edit.UpdateCredit>;

      update_discounts?: Array<Edit.UpdateDiscount>;

      update_prepaid_balance_threshold_configuration?: Edit.UpdatePrepaidBalanceThresholdConfiguration;

      update_recurring_commits?: Array<Edit.UpdateRecurringCommit>;

      update_recurring_credits?: Array<Edit.UpdateRecurringCredit>;

      update_refund_invoices?: Array<Edit.UpdateRefundInvoice>;

      update_scheduled_charges?: Array<Edit.UpdateScheduledCharge>;

      update_spend_threshold_configuration?: Edit.UpdateSpendThresholdConfiguration;

      /**
       * Optional list of subscriptions to update.
       */
      update_subscriptions?: Array<Edit.UpdateSubscription>;
    }

    export namespace Edit {
      export interface AddCommit {
        id: string;

        product: AddCommit.Product;

        type: 'PREPAID' | 'POSTPAID';

        /**
         * The schedule that the customer will gain access to the credits purposed with
         * this commit.
         */
        access_schedule?: Shared.ScheduleDuration;

        applicable_product_ids?: Array<string>;

        applicable_product_tags?: Array<string>;

        description?: string;

        /**
         * Optional configuration for commit hierarchy access control
         */
        hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

        /**
         * The schedule that the customer will be invoiced for this commit.
         */
        invoice_schedule?: AddCommit.InvoiceSchedule;

        name?: string;

        /**
         * This field's availability is dependent on your client's configuration.
         */
        netsuite_sales_order_id?: string;

        /**
         * Present only on payment-gated commits.
         */
        payment_gate_config?: AddCommit.PaymentGateConfig;

        /**
         * If multiple credits or commits are applicable, the one with the lower priority
         * will apply first.
         */
        priority?: number;

        rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

        rollover_fraction?: number;

        /**
         * This field's availability is dependent on your client's configuration.
         */
        salesforce_opportunity_id?: string;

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

      export namespace AddCommit {
        export interface Product {
          id: string;

          name: string;
        }

        /**
         * The schedule that the customer will be invoiced for this commit.
         */
        export interface InvoiceSchedule {
          credit_type?: Shared.CreditTypeData;

          /**
           * If true, this schedule will not generate an invoice.
           */
          do_not_invoice?: boolean;

          /**
           * Fiat minor units (for example, USD cents) charged per unused native unit of a
           * quantity-based postpaid commit.
           */
          quantity_to_fiat_conversion_rate?: number;

          schedule_items?: Array<InvoiceSchedule.ScheduleItem>;
        }

        export namespace InvoiceSchedule {
          export interface ScheduleItem {
            id: string;

            timestamp: string;

            amount?: number;

            invoice_id?: string | null;

            quantity?: number;

            unit_price?: number;
          }
        }

        /**
         * Present only on payment-gated commits.
         */
        export interface PaymentGateConfig {
          /**
           * Gate access to the commit balance based on successful collection of payment.
           * Select STRIPE for Metronome to facilitate payment via Stripe. Select EXTERNAL to
           * facilitate payment using your own payment integration. Select NONE if you do not
           * wish to payment gate the commit balance.
           */
          payment_gate_type: 'NONE' | 'STRIPE' | 'EXTERNAL';

          /**
           * Only applicable if using PRECALCULATED as your tax type.
           */
          precalculated_tax_config?: PaymentGateConfig.PrecalculatedTaxConfig;

          /**
           * Only applicable if using STRIPE as your payment gateway type.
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

            /**
             * If true, the payment will be made assuming the customer is present (i.e. on
             * session).
             *
             * If false, the payment will be made assuming the customer is not present (i.e.
             * off session). For cardholders from a country with an e-mandate requirement (e.g.
             * India), the payment may be declined.
             *
             * If left blank, will default to false.
             */
            on_session_payment?: boolean;
          }
        }
      }

      export interface AddCredit {
        id: string;

        product: AddCredit.Product;

        type: 'CREDIT';

        /**
         * The schedule that the customer will gain access to the credits.
         */
        access_schedule?: Shared.ScheduleDuration;

        applicable_product_ids?: Array<string>;

        applicable_product_tags?: Array<string>;

        description?: string;

        /**
         * Optional configuration for recurring credit hierarchy access control
         */
        hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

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

        rollover_fraction?: number;

        /**
         * This field's availability is dependent on your client's configuration.
         */
        salesforce_opportunity_id?: string;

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

      export namespace AddCredit {
        export interface Product {
          id: string;

          name: string;
        }
      }

      export interface AddOverride {
        id: string;

        created_at: string;

        starting_at: string;

        applicable_product_tags?: Array<string>;

        ending_before?: string;

        entitled?: boolean;

        is_commit_specific?: boolean;

        multiplier?: number;

        override_specifiers?: Array<AddOverride.OverrideSpecifier>;

        override_tiers?: Array<Shared.OverrideTier>;

        overwrite_rate?: AddOverride.OverwriteRate;

        priority?: number;

        product?: AddOverride.Product;

        target?: 'COMMIT_RATE' | 'LIST_RATE';

        type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';
      }

      export namespace AddOverride {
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

      /**
       * A recurring commit added in a contract edit. Leaves out custom_fields, which
       * reflect current values rather than the values at the time of the edit.
       */
      export interface AddRecurringCommit {
        id: string;

        /**
         * The amount of commit to grant.
         */
        access_amount: AddRecurringCommit.AccessAmount;

        /**
         * The date this recurring commit's billing periods are anchored to.
         */
        anchor_date: string;

        /**
         * The amount of time the created commits will be valid for
         */
        commit_duration: AddRecurringCommit.CommitDuration;

        /**
         * Will be passed down to the individual commits
         */
        priority: number;

        product: AddRecurringCommit.Product;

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

        contract?: AddRecurringCommit.Contract;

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
        invoice_amount?: AddRecurringCommit.InvoiceAmount;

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
        proration_rounding?: AddRecurringCommit.ProrationRounding | null;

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

      export namespace AddRecurringCommit {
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

      /**
       * A recurring credit added in a contract edit. Leaves out custom_fields, which
       * reflect current values rather than the values at the time of the edit.
       */
      export interface AddRecurringCredit {
        id: string;

        /**
         * The amount of commit to grant.
         */
        access_amount: AddRecurringCredit.AccessAmount;

        /**
         * The date this recurring commit's billing periods are anchored to.
         */
        anchor_date: string;

        /**
         * The amount of time the created commits will be valid for
         */
        commit_duration: AddRecurringCredit.CommitDuration;

        /**
         * Will be passed down to the individual commits
         */
        priority: number;

        product: AddRecurringCredit.Product;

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

        contract?: AddRecurringCredit.Contract;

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
        proration_rounding?: AddRecurringCredit.ProrationRounding | null;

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

      export namespace AddRecurringCredit {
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

      export interface AddResellerRoyalty {
        reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

        applicable_product_ids?: Array<string>;

        applicable_product_tags?: Array<string>;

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

      export interface AddScheduledCharge {
        id: string;

        product: AddScheduledCharge.Product;

        schedule: Shared.SchedulePointInTime;

        /**
         * displayed on invoices
         */
        name?: string;

        /**
         * This field's availability is dependent on your client's configuration.
         */
        netsuite_sales_order_id?: string;
      }

      export namespace AddScheduledCharge {
        export interface Product {
          id: string;

          name: string;
        }
      }

      /**
       * A subscription added in a contract edit. Leaves out the subscription's
       * custom_fields, which reflect current values rather than the values at the time
       * of the edit.
       */
      export interface AddSubscription {
        /**
         * Previous, current, and next billing periods for the subscription.
         */
        billing_periods: AddSubscription.BillingPeriods;

        collection_schedule: 'ADVANCE' | 'ARREARS';

        created_at: string;

        proration: AddSubscription.Proration;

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
        quantity_schedule: Array<AddSubscription.QuantitySchedule>;

        starting_at: string;

        subscription_rate: AddSubscription.SubscriptionRate;

        id?: string;

        billing_cycle_config?: AddSubscription.BillingCycleConfig;

        /**
         * If provided, the subscription's price will be in terms of this custom pricing
         * unit instead of the fiat currency.
         */
        custom_credit_type_id?: string;

        description?: string;

        ending_before?: string;

        fiat_credit_type_id?: string;

        name?: string;

        paid_quantity?: number;

        payment_gate_config?: AddSubscription.PaymentGateConfig;

        /**
         * Custom fields from the subscription product referenced by
         * `subscription_rate.product`. These are distinct from the subscription instance's
         * `custom_fields`.
         */
        product_custom_fields?: { [key: string]: string };

        seat_config?: AddSubscription.SeatConfig;

        status?: 'NOT_STARTED' | 'INCOMPLETE' | 'ACTIVE' | 'UNPAID' | 'ENDED';
      }

      export namespace AddSubscription {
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

      export interface AddUsageFilter {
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

      export interface ArchiveCommit {
        id: string;
      }

      export interface ArchiveCredit {
        id: string;
      }

      export interface ArchiveScheduledCharge {
        id: string;
      }

      export interface RemoveOverride {
        id: string;
      }

      export interface UpdateCommit {
        id: string;

        access_schedule?: UpdateCommit.AccessSchedule;

        /**
         * Which products the commit applies to. If applicable_product_ids,
         * applicable_product_tags or specifiers are not provided, the commit applies to
         * all products.
         */
        applicable_product_ids?: Array<string> | null;

        /**
         * Which tags the commit applies to. If applicable_product_ids,
         * applicable_product_tags or specifiers are not provided, the commit applies to
         * all products.
         */
        applicable_product_tags?: Array<string> | null;

        description?: string;

        /**
         * Optional configuration for commit hierarchy access control
         */
        hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

        invoice_schedule?: UpdateCommit.InvoiceSchedule;

        name?: string;

        netsuite_sales_order_id?: string | null;

        /**
         * If multiple commits are applicable, the one with the lower priority will apply
         * first.
         */
        priority?: number | null;

        product_id?: string;

        /**
         * If set, the commit's rate type was updated to the specified value.
         */
        rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

        rollover_fraction?: number | null;

        /**
         * List of filters that determine what kind of customer usage draws down a commit
         * or credit. A customer's usage needs to meet the condition of at least one of the
         * specifiers to contribute to a commit's or credit's drawdown. This field cannot
         * be used together with `applicable_product_ids` or `applicable_product_tags`.
         * Instead, to target usage by product or product tag, pass those values in the
         * body of `specifiers`.
         */
        specifiers?: Array<Shared.CommitSpecifierInput> | null;
      }

      export namespace UpdateCommit {
        export interface AccessSchedule {
          add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

          remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

          update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
        }

        export namespace AccessSchedule {
          export interface AddScheduleItem {
            amount: number;

            /**
             * RFC 3339 timestamp (exclusive)
             */
            ending_before: string;

            /**
             * RFC 3339 timestamp (inclusive)
             */
            starting_at: string;
          }

          export interface RemoveScheduleItem {
            id: string;
          }

          export interface UpdateScheduleItem {
            id: string;

            amount?: number;

            /**
             * RFC 3339 timestamp (exclusive)
             */
            ending_before?: string;

            /**
             * RFC 3339 timestamp (inclusive)
             */
            starting_at?: string;
          }
        }

        export interface InvoiceSchedule {
          add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

          /**
           * Updated fiat minor units (for example, USD cents) charged per unused native unit
           * of a quantity-based postpaid commit.
           */
          quantity_to_fiat_conversion_rate?: number;

          remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

          update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
        }

        export namespace InvoiceSchedule {
          export interface AddScheduleItem {
            timestamp: string;

            amount?: number;

            quantity?: number;

            unit_price?: number;
          }

          export interface RemoveScheduleItem {
            id: string;
          }

          export interface UpdateScheduleItem {
            id: string;

            amount?: number;

            quantity?: number;

            timestamp?: string;

            unit_price?: number;
          }
        }
      }

      export interface UpdateCredit {
        id: string;

        access_schedule?: UpdateCredit.AccessSchedule;

        /**
         * Which products the credit applies to. If applicable_product_ids,
         * applicable_product_tags or specifiers are not provided, the credit applies to
         * all products.
         */
        applicable_product_ids?: Array<string> | null;

        /**
         * Which tags the credit applies to. If applicable_product_ids,
         * applicable_product_tags or specifiers are not provided, the credit applies to
         * all products.
         */
        applicable_product_tags?: Array<string> | null;

        description?: string;

        /**
         * Optional configuration for credit hierarchy access control
         */
        hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

        name?: string;

        netsuite_sales_order_id?: string | null;

        /**
         * If multiple credits are applicable, the one with the lower priority will apply
         * first.
         */
        priority?: number | null;

        product_id?: string;

        /**
         * If set, the credit's rate type was updated to the specified value.
         */
        rate_type?: 'LIST_RATE' | 'COMMIT_RATE';

        rollover_fraction?: number | null;

        /**
         * List of filters that determine what kind of customer usage draws down a commit
         * or credit. A customer's usage needs to meet the condition of at least one of the
         * specifiers to contribute to a commit's or credit's drawdown. This field cannot
         * be used together with `applicable_product_ids` or `applicable_product_tags`.
         * Instead, to target usage by product or product tag, pass those values in the
         * body of `specifiers`.
         */
        specifiers?: Array<Shared.CommitSpecifierInput> | null;
      }

      export namespace UpdateCredit {
        export interface AccessSchedule {
          add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

          remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

          update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
        }

        export namespace AccessSchedule {
          export interface AddScheduleItem {
            amount: number;

            /**
             * RFC 3339 timestamp (exclusive)
             */
            ending_before: string;

            /**
             * RFC 3339 timestamp (inclusive)
             */
            starting_at: string;
          }

          export interface RemoveScheduleItem {
            id: string;
          }

          export interface UpdateScheduleItem {
            id: string;

            amount?: number;

            /**
             * RFC 3339 timestamp (exclusive)
             */
            ending_before?: string;

            /**
             * RFC 3339 timestamp (inclusive)
             */
            starting_at?: string;
          }
        }
      }

      export interface UpdateDiscount {
        id: string;

        /**
         * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
         */
        custom_fields?: { [key: string]: string };

        name?: string;

        netsuite_sales_order_id?: string;

        /**
         * Must provide either schedule_items or recurring_schedule.
         */
        schedule?: UpdateDiscount.Schedule;
      }

      export namespace UpdateDiscount {
        /**
         * Must provide either schedule_items or recurring_schedule.
         */
        export interface Schedule {
          /**
           * Defaults to USD (cents) if not passed.
           */
          credit_type_id?: string;

          /**
           * This field is only applicable to commit invoice schedules. If true, this
           * schedule will not generate an invoice.
           */
          do_not_invoice?: boolean;

          /**
           * Positive conversion rate from unused quantity units to the invoice currency.
           * Required when adding quantity postpaid commits. Specify invoice amount or both
           * unit_price and quantity; the invoice total must equal access quantity times this
           * rate.
           */
          quantity_to_fiat_conversion_rate?: number;

          /**
           * Enter the unit price and quantity for the charge or instead only send the
           * amount. If amount is sent, the unit price is assumed to be the amount and
           * quantity is inferred to be 1.
           */
          recurring_schedule?: Schedule.RecurringSchedule;

          /**
           * Either provide amount or provide both unit_price and quantity.
           */
          schedule_items?: Array<Schedule.ScheduleItem>;
        }

        export namespace Schedule {
          /**
           * Enter the unit price and quantity for the charge or instead only send the
           * amount. If amount is sent, the unit price is assumed to be the amount and
           * quantity is inferred to be 1.
           */
          export interface RecurringSchedule {
            amount_distribution: 'DIVIDED' | 'DIVIDED_ROUNDED' | 'EACH';

            /**
             * RFC 3339 timestamp (exclusive).
             */
            ending_before: string;

            frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

            /**
             * RFC 3339 timestamp (inclusive).
             */
            starting_at: string;

            /**
             * Amount for the charge. Can be provided instead of unit_price and quantity. If
             * amount is sent, the unit_price is assumed to be the amount and quantity is
             * inferred to be 1.
             */
            amount?: number;

            /**
             * Quantity for the charge. Will be multiplied by unit_price to determine the
             * amount and must be specified with unit_price. If specified amount cannot be
             * provided.
             */
            quantity?: number;

            /**
             * Unit price for the charge. Will be multiplied by quantity to determine the
             * amount and must be specified with quantity. If specified amount cannot be
             * provided.
             */
            unit_price?: number;
          }

          export interface ScheduleItem {
            /**
             * timestamp of the scheduled event
             */
            timestamp: string;

            /**
             * Amount for the charge. Can be provided instead of unit_price and quantity. If
             * amount is sent, the unit_price is assumed to be the amount and quantity is
             * inferred to be 1.
             */
            amount?: number;

            /**
             * Quantity for the charge. Will be multiplied by unit_price to determine the
             * amount and must be specified with unit_price. If specified amount cannot be
             * provided.
             */
            quantity?: number;

            /**
             * Unit price for the charge. Will be multiplied by quantity to determine the
             * amount and must be specified with quantity. If specified amount cannot be
             * provided.
             */
            unit_price?: number;
          }
        }
      }

      export interface UpdatePrepaidBalanceThresholdConfiguration {
        commit?: UpdatePrepaidBalanceThresholdConfiguration.Commit;

        /**
         * If provided, the threshold, recharge-to amount, and the resulting threshold
         * commit amount will be in terms of this credit type instead of the fiat currency.
         */
        custom_credit_type_id?: string | null;

        discount_configuration?: UpdatePrepaidBalanceThresholdConfiguration.DiscountConfiguration | null;

        /**
         * When set to false, the contract will not be evaluated against the
         * threshold_amount. Toggling to true will result an immediate evaluation,
         * regardless of prior state.
         */
        is_enabled?: boolean;

        payment_gate_config?: Shared.PaymentGateConfigV2;

        /**
         * Specify the amount the balance should be recharged to.
         */
        recharge_to_amount?: number;

        /**
         * Specify the threshold amount for the contract. Each time the contract's balance
         * lowers to this amount, a threshold charge will be initiated.
         */
        threshold_amount?: number;

        /**
         * Determines which balances are excluded from remaining balance calculation for
         * threshold billing.
         */
        threshold_balance_specifiers?: Array<UpdatePrepaidBalanceThresholdConfiguration.ThresholdBalanceSpecifier> | null;
      }

      export namespace UpdatePrepaidBalanceThresholdConfiguration {
        export interface Commit extends Shared.UpdateBaseThresholdCommit {
          /**
           * Which products the threshold commit applies to. If both applicable_product_ids
           * and applicable_product_tags are not provided, the commit applies to all
           * products.
           */
          applicable_product_ids?: Array<string> | null;

          /**
           * Which tags the threshold commit applies to. If both applicable_product_ids and
           * applicable_product_tags are not provided, the commit applies to all products.
           */
          applicable_product_tags?: Array<string> | null;

          /**
           * The length of time the created commit will be valid, starting from the end of
           * the invoice's service period. Set to null to clear a previously configured
           * duration.
           */
          duration?: Commit.Duration | null;

          /**
           * Whether the created commits will be charged at commit rate or list rate. Set to
           * null to clear a previously configured rate type.
           */
          rate_type?: 'COMMIT_RATE' | 'LIST_RATE' | null;

          /**
           * Fraction of the created commit's unused balance that will roll over. Must be
           * between 0 and 1. Set to null to clear a previously configured rollover fraction.
           */
          rollover_fraction?: number | null;

          /**
           * List of filters that determine what kind of customer usage draws down a commit
           * or credit. A customer's usage needs to meet the condition of at least one of the
           * specifiers to contribute to a commit's or credit's drawdown. This field cannot
           * be used together with `applicable_product_ids` or `applicable_product_tags`.
           * Instead, to target usage by product or product tag, pass those values in the
           * body of `specifiers`.
           */
          specifiers?: Array<Shared.CommitSpecifierInput> | null;
        }

        export namespace Commit {
          /**
           * The length of time the created commit will be valid, starting from the end of
           * the invoice's service period. Set to null to clear a previously configured
           * duration.
           */
          export interface Duration {
            unit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';

            value: number;
          }
        }

        export interface DiscountConfiguration {
          /**
           * Update the discount cap. Set to null to remove an existing cap.
           */
          cap?: DiscountConfiguration.Cap | null;

          /**
           * The fraction of the original amount that the customer pays after applying the
           * discount. Set to null to remove the discount fraction. For example, 0.85 means
           * the customer pays 85% of the original amount (a 15% discount).
           */
          payment_fraction?: number | null;
        }

        export namespace DiscountConfiguration {
          /**
           * Update the discount cap. Set to null to remove an existing cap.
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

      export interface UpdateRecurringCommit {
        id: string;

        access_amount?: UpdateRecurringCommit.AccessAmount;

        ending_before?: string;

        invoice_amount?: UpdateRecurringCommit.InvoiceAmount;

        /**
         * Rounding configuration for prorated recurring commit amounts.
         */
        proration_rounding?: UpdateRecurringCommit.ProrationRounding | null;

        rate_type?: 'LIST_RATE' | 'COMMIT_RATE';
      }

      export namespace UpdateRecurringCommit {
        export interface AccessAmount {
          quantity?: number;

          unit_price?: number;
        }

        export interface InvoiceAmount {
          quantity?: number;

          unit_price?: number;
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

      export interface UpdateRecurringCredit {
        id: string;

        access_amount?: UpdateRecurringCredit.AccessAmount;

        ending_before?: string;

        /**
         * Rounding configuration for prorated recurring credit amounts.
         */
        proration_rounding?: UpdateRecurringCredit.ProrationRounding | null;

        rate_type?: 'LIST_RATE' | 'COMMIT_RATE';
      }

      export namespace UpdateRecurringCredit {
        export interface AccessAmount {
          quantity?: number;

          unit_price?: number;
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

      export interface UpdateRefundInvoice {
        date: string;

        invoice_id: string;
      }

      export interface UpdateScheduledCharge {
        id: string;

        invoice_schedule?: UpdateScheduledCharge.InvoiceSchedule;

        name?: string;

        netsuite_sales_order_id?: string | null;
      }

      export namespace UpdateScheduledCharge {
        export interface InvoiceSchedule {
          add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

          /**
           * Updated fiat minor units (for example, USD cents) charged per unused native unit
           * of a quantity-based postpaid commit.
           */
          quantity_to_fiat_conversion_rate?: number;

          remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

          update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
        }

        export namespace InvoiceSchedule {
          export interface AddScheduleItem {
            timestamp: string;

            amount?: number;

            quantity?: number;

            unit_price?: number;
          }

          export interface RemoveScheduleItem {
            id: string;
          }

          export interface UpdateScheduleItem {
            id: string;

            amount?: number;

            quantity?: number;

            timestamp?: string;

            unit_price?: number;
          }
        }
      }

      export interface UpdateSpendThresholdConfiguration {
        commit?: Shared.UpdateBaseThresholdCommit;

        discount_configuration?: UpdateSpendThresholdConfiguration.DiscountConfiguration | null;

        /**
         * When set to false, the contract will not be evaluated against the
         * threshold_amount. Toggling to true will result an immediate evaluation,
         * regardless of prior state.
         */
        is_enabled?: boolean;

        payment_gate_config?: Shared.PaymentGateConfigV2;

        /**
         * Specify the threshold amount for the contract. Each time the contract's usage
         * hits this amount, a threshold charge will be initiated.
         */
        threshold_amount?: number;
      }

      export namespace UpdateSpendThresholdConfiguration {
        export interface DiscountConfiguration {
          /**
           * Update the discount cap. Set to null to remove an existing cap.
           */
          cap?: DiscountConfiguration.Cap | null;

          /**
           * The fraction of the original amount that the customer pays after applying the
           * discount. Set to null to remove the discount fraction. For example, 0.85 means
           * the customer pays 85% of the original amount (a 15% discount).
           */
          payment_fraction?: number | null;
        }

        export namespace DiscountConfiguration {
          /**
           * Update the discount cap. Set to null to remove an existing cap.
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

      export interface UpdateSubscription {
        id: string;

        ending_before?: string;

        name?: string;

        quantity_updates?: Array<UpdateSubscription.QuantityUpdate>;

        /**
         * Manage subscription seats for subscriptions in SEAT_BASED mode.
         */
        seat_updates?: UpdateSubscription.SeatUpdates;
      }

      export namespace UpdateSubscription {
        export interface QuantityUpdate {
          starting_at: string;

          quantity?: number;

          quantity_delta?: number;
        }

        /**
         * Manage subscription seats for subscriptions in SEAT_BASED mode.
         */
        export interface SeatUpdates {
          /**
           * Adds seat IDs to the subscription. If there are unassigned seats, the new seat
           * IDs will fill these unassigned seats and not increase the total subscription
           * quantity. Otherwise, if there are more new seat IDs than unassigned seats, the
           * total subscription quantity will increase.
           */
          add_seat_ids?: Array<SeatUpdates.AddSeatID>;

          /**
           * Adds unassigned seats to the subscription. This will increase the total
           * subscription quantity.
           */
          add_unassigned_seats?: Array<SeatUpdates.AddUnassignedSeat>;

          /**
           * Removes seat IDs from the subscription, if possible. If a seat ID is removed,
           * the total subscription quantity will decrease. Otherwise, if the seat ID is not
           * found on the subscription, this is a no-op.
           */
          remove_seat_ids?: Array<SeatUpdates.RemoveSeatID>;

          /**
           * Removes unassigned seats from the subscription. This will decrease the total
           * subscription quantity if there are are unassigned seats.
           */
          remove_unassigned_seats?: Array<SeatUpdates.RemoveUnassignedSeat>;
        }

        export namespace SeatUpdates {
          export interface AddSeatID {
            seat_ids: Array<string>;

            /**
             * Assigned seats will be added/removed starting at this date.
             */
            starting_at: string;
          }

          export interface AddUnassignedSeat {
            /**
             * The number of unassigned seats on the subscription will increase/decrease by
             * this delta. Must be greater than 0.
             */
            quantity: number;

            /**
             * Unassigned seats will be updated starting at this date.
             */
            starting_at: string;
          }

          export interface RemoveSeatID {
            seat_ids: Array<string>;

            /**
             * Assigned seats will be added/removed starting at this date.
             */
            starting_at: string;
          }

          export interface RemoveUnassignedSeat {
            /**
             * The number of unassigned seats on the subscription will increase/decrease by
             * this delta. Must be greater than 0.
             */
            quantity: number;

            /**
             * Unassigned seats will be updated starting at this date.
             */
            starting_at: string;
          }
        }
      }
    }
  }
}

export interface ContractEditCommitResponse {
  data: Shared.ID;
}

export interface ContractEditCreditResponse {
  data: Shared.ID;
}

export interface ContractGetEditHistoryResponse {
  data: Array<ContractGetEditHistoryResponse.Data>;
}

export namespace ContractGetEditHistoryResponse {
  export interface Data {
    id: string;

    add_commits?: Array<Data.AddCommit>;

    add_credits?: Array<Data.AddCredit>;

    add_discounts?: Array<Shared.Discount>;

    add_overrides?: Array<Data.AddOverride>;

    add_prepaid_balance_threshold_configuration?: Shared.PrepaidBalanceThresholdConfigurationV2;

    add_pro_services?: Array<Shared.ProService>;

    add_recurring_commits?: Array<Data.AddRecurringCommit>;

    add_recurring_credits?: Array<Data.AddRecurringCredit>;

    add_reseller_royalties?: Array<Data.AddResellerRoyalty>;

    add_scheduled_charges?: Array<Data.AddScheduledCharge>;

    add_spend_threshold_configuration?: Shared.SpendThresholdConfigurationV2;

    add_subscriptions?: Array<Data.AddSubscription>;

    add_usage_filters?: Array<Data.AddUsageFilter>;

    archive_commits?: Array<Data.ArchiveCommit>;

    archive_credits?: Array<Data.ArchiveCredit>;

    archive_scheduled_charges?: Array<Data.ArchiveScheduledCharge>;

    remove_overrides?: Array<Data.RemoveOverride>;

    timestamp?: string;

    /**
     * Prevents the creation of duplicates. If a request to create a record is made
     * with a previously used uniqueness key, a new record will not be created and the
     * request will fail with a 409 error.
     */
    uniqueness_key?: string;

    update_commits?: Array<Data.UpdateCommit>;

    update_contract_end_date?: string;

    /**
     * Value to update the contract name to. If not provided, the contract name will
     * remain unchanged.
     */
    update_contract_name?: string | null;

    update_credits?: Array<Data.UpdateCredit>;

    update_discounts?: Array<Data.UpdateDiscount>;

    update_prepaid_balance_threshold_configuration?: Data.UpdatePrepaidBalanceThresholdConfiguration;

    update_recurring_commits?: Array<Data.UpdateRecurringCommit>;

    update_recurring_credits?: Array<Data.UpdateRecurringCredit>;

    update_refund_invoices?: Array<Data.UpdateRefundInvoice>;

    update_scheduled_charges?: Array<Data.UpdateScheduledCharge>;

    update_spend_threshold_configuration?: Data.UpdateSpendThresholdConfiguration;

    /**
     * Optional list of subscriptions to update.
     */
    update_subscriptions?: Array<Data.UpdateSubscription>;
  }

  export namespace Data {
    export interface AddCommit {
      id: string;

      product: AddCommit.Product;

      type: 'PREPAID' | 'POSTPAID';

      /**
       * The schedule that the customer will gain access to the credits purposed with
       * this commit.
       */
      access_schedule?: Shared.ScheduleDuration;

      applicable_product_ids?: Array<string>;

      applicable_product_tags?: Array<string>;

      description?: string;

      /**
       * Optional configuration for commit hierarchy access control
       */
      hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

      /**
       * The schedule that the customer will be invoiced for this commit.
       */
      invoice_schedule?: AddCommit.InvoiceSchedule;

      name?: string;

      /**
       * This field's availability is dependent on your client's configuration.
       */
      netsuite_sales_order_id?: string;

      /**
       * Present only on payment-gated commits.
       */
      payment_gate_config?: AddCommit.PaymentGateConfig;

      /**
       * If multiple credits or commits are applicable, the one with the lower priority
       * will apply first.
       */
      priority?: number;

      rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

      rollover_fraction?: number;

      /**
       * This field's availability is dependent on your client's configuration.
       */
      salesforce_opportunity_id?: string;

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

    export namespace AddCommit {
      export interface Product {
        id: string;

        name: string;
      }

      /**
       * The schedule that the customer will be invoiced for this commit.
       */
      export interface InvoiceSchedule {
        credit_type?: Shared.CreditTypeData;

        /**
         * If true, this schedule will not generate an invoice.
         */
        do_not_invoice?: boolean;

        /**
         * Fiat minor units (for example, USD cents) charged per unused native unit of a
         * quantity-based postpaid commit.
         */
        quantity_to_fiat_conversion_rate?: number;

        schedule_items?: Array<InvoiceSchedule.ScheduleItem>;
      }

      export namespace InvoiceSchedule {
        export interface ScheduleItem {
          id: string;

          timestamp: string;

          amount?: number;

          invoice_id?: string | null;

          quantity?: number;

          unit_price?: number;
        }
      }

      /**
       * Present only on payment-gated commits.
       */
      export interface PaymentGateConfig {
        /**
         * Gate access to the commit balance based on successful collection of payment.
         * Select STRIPE for Metronome to facilitate payment via Stripe. Select EXTERNAL to
         * facilitate payment using your own payment integration. Select NONE if you do not
         * wish to payment gate the commit balance.
         */
        payment_gate_type: 'NONE' | 'STRIPE' | 'EXTERNAL';

        /**
         * Only applicable if using PRECALCULATED as your tax type.
         */
        precalculated_tax_config?: PaymentGateConfig.PrecalculatedTaxConfig;

        /**
         * Only applicable if using STRIPE as your payment gateway type.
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

          /**
           * If true, the payment will be made assuming the customer is present (i.e. on
           * session).
           *
           * If false, the payment will be made assuming the customer is not present (i.e.
           * off session). For cardholders from a country with an e-mandate requirement (e.g.
           * India), the payment may be declined.
           *
           * If left blank, will default to false.
           */
          on_session_payment?: boolean;
        }
      }
    }

    export interface AddCredit {
      id: string;

      product: AddCredit.Product;

      type: 'CREDIT';

      /**
       * The schedule that the customer will gain access to the credits.
       */
      access_schedule?: Shared.ScheduleDuration;

      applicable_product_ids?: Array<string>;

      applicable_product_tags?: Array<string>;

      description?: string;

      /**
       * Optional configuration for recurring credit hierarchy access control
       */
      hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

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

      rollover_fraction?: number;

      /**
       * This field's availability is dependent on your client's configuration.
       */
      salesforce_opportunity_id?: string;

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

    export namespace AddCredit {
      export interface Product {
        id: string;

        name: string;
      }
    }

    export interface AddOverride {
      id: string;

      created_at: string;

      starting_at: string;

      applicable_product_tags?: Array<string>;

      ending_before?: string;

      entitled?: boolean;

      is_commit_specific?: boolean;

      multiplier?: number;

      override_specifiers?: Array<AddOverride.OverrideSpecifier>;

      override_tiers?: Array<Shared.OverrideTier>;

      overwrite_rate?: AddOverride.OverwriteRate;

      priority?: number;

      product?: AddOverride.Product;

      target?: 'COMMIT_RATE' | 'LIST_RATE';

      type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';
    }

    export namespace AddOverride {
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

    /**
     * A recurring commit added in a contract edit. Leaves out custom_fields, which
     * reflect current values rather than the values at the time of the edit.
     */
    export interface AddRecurringCommit {
      id: string;

      /**
       * The amount of commit to grant.
       */
      access_amount: AddRecurringCommit.AccessAmount;

      /**
       * The date this recurring commit's billing periods are anchored to.
       */
      anchor_date: string;

      /**
       * The amount of time the created commits will be valid for
       */
      commit_duration: AddRecurringCommit.CommitDuration;

      /**
       * Will be passed down to the individual commits
       */
      priority: number;

      product: AddRecurringCommit.Product;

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

      contract?: AddRecurringCommit.Contract;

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
      invoice_amount?: AddRecurringCommit.InvoiceAmount;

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
      proration_rounding?: AddRecurringCommit.ProrationRounding | null;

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

    export namespace AddRecurringCommit {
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

    /**
     * A recurring credit added in a contract edit. Leaves out custom_fields, which
     * reflect current values rather than the values at the time of the edit.
     */
    export interface AddRecurringCredit {
      id: string;

      /**
       * The amount of commit to grant.
       */
      access_amount: AddRecurringCredit.AccessAmount;

      /**
       * The date this recurring commit's billing periods are anchored to.
       */
      anchor_date: string;

      /**
       * The amount of time the created commits will be valid for
       */
      commit_duration: AddRecurringCredit.CommitDuration;

      /**
       * Will be passed down to the individual commits
       */
      priority: number;

      product: AddRecurringCredit.Product;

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

      contract?: AddRecurringCredit.Contract;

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
      proration_rounding?: AddRecurringCredit.ProrationRounding | null;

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

    export namespace AddRecurringCredit {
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

    export interface AddResellerRoyalty {
      reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

      applicable_product_ids?: Array<string>;

      applicable_product_tags?: Array<string>;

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

    export interface AddScheduledCharge {
      id: string;

      product: AddScheduledCharge.Product;

      schedule: Shared.SchedulePointInTime;

      /**
       * displayed on invoices
       */
      name?: string;

      /**
       * This field's availability is dependent on your client's configuration.
       */
      netsuite_sales_order_id?: string;
    }

    export namespace AddScheduledCharge {
      export interface Product {
        id: string;

        name: string;
      }
    }

    /**
     * A subscription added in a contract edit. Leaves out the subscription's
     * custom_fields, which reflect current values rather than the values at the time
     * of the edit.
     */
    export interface AddSubscription {
      /**
       * Previous, current, and next billing periods for the subscription.
       */
      billing_periods: AddSubscription.BillingPeriods;

      collection_schedule: 'ADVANCE' | 'ARREARS';

      created_at: string;

      proration: AddSubscription.Proration;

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
      quantity_schedule: Array<AddSubscription.QuantitySchedule>;

      starting_at: string;

      subscription_rate: AddSubscription.SubscriptionRate;

      id?: string;

      billing_cycle_config?: AddSubscription.BillingCycleConfig;

      /**
       * If provided, the subscription's price will be in terms of this custom pricing
       * unit instead of the fiat currency.
       */
      custom_credit_type_id?: string;

      description?: string;

      ending_before?: string;

      fiat_credit_type_id?: string;

      name?: string;

      paid_quantity?: number;

      payment_gate_config?: AddSubscription.PaymentGateConfig;

      /**
       * Custom fields from the subscription product referenced by
       * `subscription_rate.product`. These are distinct from the subscription instance's
       * `custom_fields`.
       */
      product_custom_fields?: { [key: string]: string };

      seat_config?: AddSubscription.SeatConfig;

      status?: 'NOT_STARTED' | 'INCOMPLETE' | 'ACTIVE' | 'UNPAID' | 'ENDED';
    }

    export namespace AddSubscription {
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

    export interface AddUsageFilter {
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

    export interface ArchiveCommit {
      id: string;
    }

    export interface ArchiveCredit {
      id: string;
    }

    export interface ArchiveScheduledCharge {
      id: string;
    }

    export interface RemoveOverride {
      id: string;
    }

    export interface UpdateCommit {
      id: string;

      access_schedule?: UpdateCommit.AccessSchedule;

      /**
       * Which products the commit applies to. If applicable_product_ids,
       * applicable_product_tags or specifiers are not provided, the commit applies to
       * all products.
       */
      applicable_product_ids?: Array<string> | null;

      /**
       * Which tags the commit applies to. If applicable_product_ids,
       * applicable_product_tags or specifiers are not provided, the commit applies to
       * all products.
       */
      applicable_product_tags?: Array<string> | null;

      description?: string;

      /**
       * Optional configuration for commit hierarchy access control
       */
      hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

      invoice_schedule?: UpdateCommit.InvoiceSchedule;

      name?: string;

      netsuite_sales_order_id?: string | null;

      /**
       * If multiple commits are applicable, the one with the lower priority will apply
       * first.
       */
      priority?: number | null;

      product_id?: string;

      /**
       * If set, the commit's rate type was updated to the specified value.
       */
      rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

      rollover_fraction?: number | null;

      /**
       * List of filters that determine what kind of customer usage draws down a commit
       * or credit. A customer's usage needs to meet the condition of at least one of the
       * specifiers to contribute to a commit's or credit's drawdown. This field cannot
       * be used together with `applicable_product_ids` or `applicable_product_tags`.
       * Instead, to target usage by product or product tag, pass those values in the
       * body of `specifiers`.
       */
      specifiers?: Array<Shared.CommitSpecifierInput> | null;
    }

    export namespace UpdateCommit {
      export interface AccessSchedule {
        add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

        remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

        update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
      }

      export namespace AccessSchedule {
        export interface AddScheduleItem {
          amount: number;

          /**
           * RFC 3339 timestamp (exclusive)
           */
          ending_before: string;

          /**
           * RFC 3339 timestamp (inclusive)
           */
          starting_at: string;
        }

        export interface RemoveScheduleItem {
          id: string;
        }

        export interface UpdateScheduleItem {
          id: string;

          amount?: number;

          /**
           * RFC 3339 timestamp (exclusive)
           */
          ending_before?: string;

          /**
           * RFC 3339 timestamp (inclusive)
           */
          starting_at?: string;
        }
      }

      export interface InvoiceSchedule {
        add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

        /**
         * Updated fiat minor units (for example, USD cents) charged per unused native unit
         * of a quantity-based postpaid commit.
         */
        quantity_to_fiat_conversion_rate?: number;

        remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

        update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
      }

      export namespace InvoiceSchedule {
        export interface AddScheduleItem {
          timestamp: string;

          amount?: number;

          quantity?: number;

          unit_price?: number;
        }

        export interface RemoveScheduleItem {
          id: string;
        }

        export interface UpdateScheduleItem {
          id: string;

          amount?: number;

          quantity?: number;

          timestamp?: string;

          unit_price?: number;
        }
      }
    }

    export interface UpdateCredit {
      id: string;

      access_schedule?: UpdateCredit.AccessSchedule;

      /**
       * Which products the credit applies to. If applicable_product_ids,
       * applicable_product_tags or specifiers are not provided, the credit applies to
       * all products.
       */
      applicable_product_ids?: Array<string> | null;

      /**
       * Which tags the credit applies to. If applicable_product_ids,
       * applicable_product_tags or specifiers are not provided, the credit applies to
       * all products.
       */
      applicable_product_tags?: Array<string> | null;

      description?: string;

      /**
       * Optional configuration for credit hierarchy access control
       */
      hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

      name?: string;

      netsuite_sales_order_id?: string | null;

      /**
       * If multiple credits are applicable, the one with the lower priority will apply
       * first.
       */
      priority?: number | null;

      product_id?: string;

      /**
       * If set, the credit's rate type was updated to the specified value.
       */
      rate_type?: 'LIST_RATE' | 'COMMIT_RATE';

      rollover_fraction?: number | null;

      /**
       * List of filters that determine what kind of customer usage draws down a commit
       * or credit. A customer's usage needs to meet the condition of at least one of the
       * specifiers to contribute to a commit's or credit's drawdown. This field cannot
       * be used together with `applicable_product_ids` or `applicable_product_tags`.
       * Instead, to target usage by product or product tag, pass those values in the
       * body of `specifiers`.
       */
      specifiers?: Array<Shared.CommitSpecifierInput> | null;
    }

    export namespace UpdateCredit {
      export interface AccessSchedule {
        add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

        remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

        update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
      }

      export namespace AccessSchedule {
        export interface AddScheduleItem {
          amount: number;

          /**
           * RFC 3339 timestamp (exclusive)
           */
          ending_before: string;

          /**
           * RFC 3339 timestamp (inclusive)
           */
          starting_at: string;
        }

        export interface RemoveScheduleItem {
          id: string;
        }

        export interface UpdateScheduleItem {
          id: string;

          amount?: number;

          /**
           * RFC 3339 timestamp (exclusive)
           */
          ending_before?: string;

          /**
           * RFC 3339 timestamp (inclusive)
           */
          starting_at?: string;
        }
      }
    }

    export interface UpdateDiscount {
      id: string;

      /**
       * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
       */
      custom_fields?: { [key: string]: string };

      name?: string;

      netsuite_sales_order_id?: string;

      /**
       * Must provide either schedule_items or recurring_schedule.
       */
      schedule?: UpdateDiscount.Schedule;
    }

    export namespace UpdateDiscount {
      /**
       * Must provide either schedule_items or recurring_schedule.
       */
      export interface Schedule {
        /**
         * Defaults to USD (cents) if not passed.
         */
        credit_type_id?: string;

        /**
         * This field is only applicable to commit invoice schedules. If true, this
         * schedule will not generate an invoice.
         */
        do_not_invoice?: boolean;

        /**
         * Positive conversion rate from unused quantity units to the invoice currency.
         * Required when adding quantity postpaid commits. Specify invoice amount or both
         * unit_price and quantity; the invoice total must equal access quantity times this
         * rate.
         */
        quantity_to_fiat_conversion_rate?: number;

        /**
         * Enter the unit price and quantity for the charge or instead only send the
         * amount. If amount is sent, the unit price is assumed to be the amount and
         * quantity is inferred to be 1.
         */
        recurring_schedule?: Schedule.RecurringSchedule;

        /**
         * Either provide amount or provide both unit_price and quantity.
         */
        schedule_items?: Array<Schedule.ScheduleItem>;
      }

      export namespace Schedule {
        /**
         * Enter the unit price and quantity for the charge or instead only send the
         * amount. If amount is sent, the unit price is assumed to be the amount and
         * quantity is inferred to be 1.
         */
        export interface RecurringSchedule {
          amount_distribution: 'DIVIDED' | 'DIVIDED_ROUNDED' | 'EACH';

          /**
           * RFC 3339 timestamp (exclusive).
           */
          ending_before: string;

          frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

          /**
           * RFC 3339 timestamp (inclusive).
           */
          starting_at: string;

          /**
           * Amount for the charge. Can be provided instead of unit_price and quantity. If
           * amount is sent, the unit_price is assumed to be the amount and quantity is
           * inferred to be 1.
           */
          amount?: number;

          /**
           * Quantity for the charge. Will be multiplied by unit_price to determine the
           * amount and must be specified with unit_price. If specified amount cannot be
           * provided.
           */
          quantity?: number;

          /**
           * Unit price for the charge. Will be multiplied by quantity to determine the
           * amount and must be specified with quantity. If specified amount cannot be
           * provided.
           */
          unit_price?: number;
        }

        export interface ScheduleItem {
          /**
           * timestamp of the scheduled event
           */
          timestamp: string;

          /**
           * Amount for the charge. Can be provided instead of unit_price and quantity. If
           * amount is sent, the unit_price is assumed to be the amount and quantity is
           * inferred to be 1.
           */
          amount?: number;

          /**
           * Quantity for the charge. Will be multiplied by unit_price to determine the
           * amount and must be specified with unit_price. If specified amount cannot be
           * provided.
           */
          quantity?: number;

          /**
           * Unit price for the charge. Will be multiplied by quantity to determine the
           * amount and must be specified with quantity. If specified amount cannot be
           * provided.
           */
          unit_price?: number;
        }
      }
    }

    export interface UpdatePrepaidBalanceThresholdConfiguration {
      commit?: UpdatePrepaidBalanceThresholdConfiguration.Commit;

      /**
       * If provided, the threshold, recharge-to amount, and the resulting threshold
       * commit amount will be in terms of this credit type instead of the fiat currency.
       */
      custom_credit_type_id?: string | null;

      discount_configuration?: UpdatePrepaidBalanceThresholdConfiguration.DiscountConfiguration | null;

      /**
       * When set to false, the contract will not be evaluated against the
       * threshold_amount. Toggling to true will result an immediate evaluation,
       * regardless of prior state.
       */
      is_enabled?: boolean;

      payment_gate_config?: Shared.PaymentGateConfigV2;

      /**
       * Specify the amount the balance should be recharged to.
       */
      recharge_to_amount?: number;

      /**
       * Specify the threshold amount for the contract. Each time the contract's balance
       * lowers to this amount, a threshold charge will be initiated.
       */
      threshold_amount?: number;

      /**
       * Determines which balances are excluded from remaining balance calculation for
       * threshold billing.
       */
      threshold_balance_specifiers?: Array<UpdatePrepaidBalanceThresholdConfiguration.ThresholdBalanceSpecifier> | null;
    }

    export namespace UpdatePrepaidBalanceThresholdConfiguration {
      export interface Commit extends Shared.UpdateBaseThresholdCommit {
        /**
         * Which products the threshold commit applies to. If both applicable_product_ids
         * and applicable_product_tags are not provided, the commit applies to all
         * products.
         */
        applicable_product_ids?: Array<string> | null;

        /**
         * Which tags the threshold commit applies to. If both applicable_product_ids and
         * applicable_product_tags are not provided, the commit applies to all products.
         */
        applicable_product_tags?: Array<string> | null;

        /**
         * The length of time the created commit will be valid, starting from the end of
         * the invoice's service period. Set to null to clear a previously configured
         * duration.
         */
        duration?: Commit.Duration | null;

        /**
         * Whether the created commits will be charged at commit rate or list rate. Set to
         * null to clear a previously configured rate type.
         */
        rate_type?: 'COMMIT_RATE' | 'LIST_RATE' | null;

        /**
         * Fraction of the created commit's unused balance that will roll over. Must be
         * between 0 and 1. Set to null to clear a previously configured rollover fraction.
         */
        rollover_fraction?: number | null;

        /**
         * List of filters that determine what kind of customer usage draws down a commit
         * or credit. A customer's usage needs to meet the condition of at least one of the
         * specifiers to contribute to a commit's or credit's drawdown. This field cannot
         * be used together with `applicable_product_ids` or `applicable_product_tags`.
         * Instead, to target usage by product or product tag, pass those values in the
         * body of `specifiers`.
         */
        specifiers?: Array<Shared.CommitSpecifierInput> | null;
      }

      export namespace Commit {
        /**
         * The length of time the created commit will be valid, starting from the end of
         * the invoice's service period. Set to null to clear a previously configured
         * duration.
         */
        export interface Duration {
          unit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';

          value: number;
        }
      }

      export interface DiscountConfiguration {
        /**
         * Update the discount cap. Set to null to remove an existing cap.
         */
        cap?: DiscountConfiguration.Cap | null;

        /**
         * The fraction of the original amount that the customer pays after applying the
         * discount. Set to null to remove the discount fraction. For example, 0.85 means
         * the customer pays 85% of the original amount (a 15% discount).
         */
        payment_fraction?: number | null;
      }

      export namespace DiscountConfiguration {
        /**
         * Update the discount cap. Set to null to remove an existing cap.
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

    export interface UpdateRecurringCommit {
      id: string;

      access_amount?: UpdateRecurringCommit.AccessAmount;

      ending_before?: string;

      invoice_amount?: UpdateRecurringCommit.InvoiceAmount;

      /**
       * Rounding configuration for prorated recurring commit amounts.
       */
      proration_rounding?: UpdateRecurringCommit.ProrationRounding | null;

      rate_type?: 'LIST_RATE' | 'COMMIT_RATE';
    }

    export namespace UpdateRecurringCommit {
      export interface AccessAmount {
        quantity?: number;

        unit_price?: number;
      }

      export interface InvoiceAmount {
        quantity?: number;

        unit_price?: number;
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

    export interface UpdateRecurringCredit {
      id: string;

      access_amount?: UpdateRecurringCredit.AccessAmount;

      ending_before?: string;

      /**
       * Rounding configuration for prorated recurring credit amounts.
       */
      proration_rounding?: UpdateRecurringCredit.ProrationRounding | null;

      rate_type?: 'LIST_RATE' | 'COMMIT_RATE';
    }

    export namespace UpdateRecurringCredit {
      export interface AccessAmount {
        quantity?: number;

        unit_price?: number;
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

    export interface UpdateRefundInvoice {
      date: string;

      invoice_id: string;
    }

    export interface UpdateScheduledCharge {
      id: string;

      invoice_schedule?: UpdateScheduledCharge.InvoiceSchedule;

      name?: string;

      netsuite_sales_order_id?: string | null;
    }

    export namespace UpdateScheduledCharge {
      export interface InvoiceSchedule {
        add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

        /**
         * Updated fiat minor units (for example, USD cents) charged per unused native unit
         * of a quantity-based postpaid commit.
         */
        quantity_to_fiat_conversion_rate?: number;

        remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

        update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
      }

      export namespace InvoiceSchedule {
        export interface AddScheduleItem {
          timestamp: string;

          amount?: number;

          quantity?: number;

          unit_price?: number;
        }

        export interface RemoveScheduleItem {
          id: string;
        }

        export interface UpdateScheduleItem {
          id: string;

          amount?: number;

          quantity?: number;

          timestamp?: string;

          unit_price?: number;
        }
      }
    }

    export interface UpdateSpendThresholdConfiguration {
      commit?: Shared.UpdateBaseThresholdCommit;

      discount_configuration?: UpdateSpendThresholdConfiguration.DiscountConfiguration | null;

      /**
       * When set to false, the contract will not be evaluated against the
       * threshold_amount. Toggling to true will result an immediate evaluation,
       * regardless of prior state.
       */
      is_enabled?: boolean;

      payment_gate_config?: Shared.PaymentGateConfigV2;

      /**
       * Specify the threshold amount for the contract. Each time the contract's usage
       * hits this amount, a threshold charge will be initiated.
       */
      threshold_amount?: number;
    }

    export namespace UpdateSpendThresholdConfiguration {
      export interface DiscountConfiguration {
        /**
         * Update the discount cap. Set to null to remove an existing cap.
         */
        cap?: DiscountConfiguration.Cap | null;

        /**
         * The fraction of the original amount that the customer pays after applying the
         * discount. Set to null to remove the discount fraction. For example, 0.85 means
         * the customer pays 85% of the original amount (a 15% discount).
         */
        payment_fraction?: number | null;
      }

      export namespace DiscountConfiguration {
        /**
         * Update the discount cap. Set to null to remove an existing cap.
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

    export interface UpdateSubscription {
      id: string;

      ending_before?: string;

      name?: string;

      quantity_updates?: Array<UpdateSubscription.QuantityUpdate>;

      /**
       * Manage subscription seats for subscriptions in SEAT_BASED mode.
       */
      seat_updates?: UpdateSubscription.SeatUpdates;
    }

    export namespace UpdateSubscription {
      export interface QuantityUpdate {
        starting_at: string;

        quantity?: number;

        quantity_delta?: number;
      }

      /**
       * Manage subscription seats for subscriptions in SEAT_BASED mode.
       */
      export interface SeatUpdates {
        /**
         * Adds seat IDs to the subscription. If there are unassigned seats, the new seat
         * IDs will fill these unassigned seats and not increase the total subscription
         * quantity. Otherwise, if there are more new seat IDs than unassigned seats, the
         * total subscription quantity will increase.
         */
        add_seat_ids?: Array<SeatUpdates.AddSeatID>;

        /**
         * Adds unassigned seats to the subscription. This will increase the total
         * subscription quantity.
         */
        add_unassigned_seats?: Array<SeatUpdates.AddUnassignedSeat>;

        /**
         * Removes seat IDs from the subscription, if possible. If a seat ID is removed,
         * the total subscription quantity will decrease. Otherwise, if the seat ID is not
         * found on the subscription, this is a no-op.
         */
        remove_seat_ids?: Array<SeatUpdates.RemoveSeatID>;

        /**
         * Removes unassigned seats from the subscription. This will decrease the total
         * subscription quantity if there are are unassigned seats.
         */
        remove_unassigned_seats?: Array<SeatUpdates.RemoveUnassignedSeat>;
      }

      export namespace SeatUpdates {
        export interface AddSeatID {
          seat_ids: Array<string>;

          /**
           * Assigned seats will be added/removed starting at this date.
           */
          starting_at: string;
        }

        export interface AddUnassignedSeat {
          /**
           * The number of unassigned seats on the subscription will increase/decrease by
           * this delta. Must be greater than 0.
           */
          quantity: number;

          /**
           * Unassigned seats will be updated starting at this date.
           */
          starting_at: string;
        }

        export interface RemoveSeatID {
          seat_ids: Array<string>;

          /**
           * Assigned seats will be added/removed starting at this date.
           */
          starting_at: string;
        }

        export interface RemoveUnassignedSeat {
          /**
           * The number of unassigned seats on the subscription will increase/decrease by
           * this delta. Must be greater than 0.
           */
          quantity: number;

          /**
           * Unassigned seats will be updated starting at this date.
           */
          starting_at: string;
        }
      }
    }
  }
}

export interface ContractRetrieveParams {
  contract_id: string;

  customer_id: string;

  /**
   * Optional RFC 3339 timestamp. Return the contract as of this date. Cannot be used
   * with include_ledgers parameter.
   */
  as_of_date?: string;

  /**
   * Include the balance of credits and commits in the response. Setting this flag
   * may cause the query to be slower.
   */
  include_balance?: boolean;

  /**
   * Include commit/credit ledgers in the response. Setting this flag may cause the
   * query to be slower. Cannot be used with as_of_date parameter.
   */
  include_ledgers?: boolean;
}

export interface ContractListParams extends BodyCursorPageCursorFieldParams {
  customer_id: string;

  /**
   * Optional RFC 3339 timestamp. Only include contracts active on the provided date.
   * This cannot be provided if starting_at filter is provided.
   */
  covering_date?: string;

  /**
   * Include archived contracts in the response.
   */
  include_archived?: boolean;

  /**
   * Include the balance of credits and commits in the response. Setting this flag
   * may cause the response to be slower.
   */
  include_balance?: boolean;

  /**
   * Include commit/credit ledgers in the response. Setting this flag may cause the
   * response to be slower.
   */
  include_ledgers?: boolean;

  /**
   * Optional RFC 3339 timestamp. Only include contracts that started on or after
   * this date. This cannot be provided if covering_date filter is provided.
   */
  starting_at?: string;
}

export interface ContractEditParams {
  /**
   * ID of the contract being edited
   */
  contract_id: string;

  /**
   * ID of the customer whose contract is being edited
   */
  customer_id: string;

  /**
   * Update the billing provider configuration on the contract.
   */
  add_billing_provider_configuration_update?: ContractEditParams.AddBillingProviderConfigurationUpdate;

  add_commits?: Array<ContractEditParams.AddCommit>;

  add_credits?: Array<ContractEditParams.AddCredit>;

  add_discounts?: Array<ContractEditParams.AddDiscount>;

  add_overrides?: Array<ContractEditParams.AddOverride>;

  add_prepaid_balance_threshold_configuration?: Shared.PrepaidBalanceThresholdConfigurationV2;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  add_professional_services?: Array<ContractEditParams.AddProfessionalService>;

  add_recurring_commits?: Array<ContractEditParams.AddRecurringCommit>;

  add_recurring_credits?: Array<ContractEditParams.AddRecurringCredit>;

  add_reseller_royalties?: Array<ContractEditParams.AddResellerRoyalty>;

  /**
   * Update the revenue system configuration on the contract. Currently only supports
   * adding a revenue system configuration to a contract that does not already have
   * one.
   */
  add_revenue_system_configuration_update?: ContractEditParams.AddRevenueSystemConfigurationUpdate;

  add_scheduled_charges?: Array<ContractEditParams.AddScheduledCharge>;

  add_spend_threshold_configuration?: Shared.SpendThresholdConfigurationV2;

  /**
   * Spend trackers to add to this contract. Aliases must be unique within a
   * contract.
   */
  add_spend_trackers?: Array<ContractEditParams.AddSpendTracker>;

  /**
   * Optional list of
   * [subscriptions](https://docs.metronome.com/manage-product-access/create-subscription/)
   * to add to the contract.
   */
  add_subscriptions?: Array<ContractEditParams.AddSubscription>;

  /**
   * If true, allows setting the contract end date earlier than the end_timestamp of
   * existing finalized invoices. Finalized invoices will be unchanged; if you want
   * to incorporate the new end date, you can void and regenerate finalized usage
   * invoices. Defaults to true.
   */
  allow_contract_ending_before_finalized_invoice?: boolean;

  /**
   * If true, `update_contract_end_date` may fall off an hour boundary (e.g. 1:30
   * instead of 1:00). Defaults to false, which requires it to be on an hour
   * boundary.
   */
  allow_subhour_alignment?: boolean;

  /**
   * IDs of commits to archive
   */
  archive_commits?: Array<ContractEditParams.ArchiveCommit>;

  /**
   * IDs of credits to archive
   */
  archive_credits?: Array<ContractEditParams.ArchiveCredit>;

  /**
   * IDs of scheduled charges to archive
   */
  archive_scheduled_charges?: Array<ContractEditParams.ArchiveScheduledCharge>;

  /**
   * Aliases of spend trackers to archive.
   */
  archive_spend_trackers?: Array<string>;

  /**
   * IDs of overrides to remove
   */
  remove_overrides?: Array<ContractEditParams.RemoveOverride>;

  /**
   * Optional uniqueness key to prevent duplicate contract edits.
   */
  uniqueness_key?: string;

  update_commits?: Array<ContractEditParams.UpdateCommit>;

  /**
   * RFC 3339 timestamp indicating when the contract will end (exclusive).
   */
  update_contract_end_date?: string | null;

  /**
   * Value to update the contract name to. If not provided, the contract name will
   * remain unchanged.
   */
  update_contract_name?: string | null;

  update_credits?: Array<ContractEditParams.UpdateCredit>;

  /**
   * Number of days after issuance of invoice after which the invoice is due (e.g.
   * Net 30).
   */
  update_net_payment_terms_days?: number | null;

  update_prepaid_balance_threshold_configuration?: ContractEditParams.UpdatePrepaidBalanceThresholdConfiguration;

  /**
   * Edits to these recurring commits will only affect commits whose access schedules
   * has not started. Expired commits, and commits with an active access schedule
   * will remain unchanged.
   */
  update_recurring_commits?: Array<ContractEditParams.UpdateRecurringCommit>;

  /**
   * Edits to these recurring credits will only affect credits whose access schedules
   * has not started. Expired credits, and credits with an active access schedule
   * will remain unchanged.
   */
  update_recurring_credits?: Array<ContractEditParams.UpdateRecurringCredit>;

  update_scheduled_charges?: Array<ContractEditParams.UpdateScheduledCharge>;

  update_spend_threshold_configuration?: ContractEditParams.UpdateSpendThresholdConfiguration;

  /**
   * Optional list of subscriptions to update.
   */
  update_subscriptions?: Array<ContractEditParams.UpdateSubscription>;
}

export namespace ContractEditParams {
  /**
   * Update the billing provider configuration on the contract.
   */
  export interface AddBillingProviderConfigurationUpdate {
    billing_provider_configuration: AddBillingProviderConfigurationUpdate.BillingProviderConfiguration;

    /**
     * Indicates when the billing provider will be active on the contract. Any charges
     * accrued during the schedule will be billed to the indicated billing provider.
     */
    schedule: AddBillingProviderConfigurationUpdate.Schedule;
  }

  export namespace AddBillingProviderConfigurationUpdate {
    export interface BillingProviderConfiguration {
      billing_provider?:
        | 'aws_marketplace'
        | 'stripe'
        | 'netsuite'
        | 'custom'
        | 'azure_marketplace'
        | 'quickbooks_online'
        | 'workday'
        | 'gcp_marketplace'
        | 'metronome';

      billing_provider_configuration_id?: string | null;

      delivery_method?: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';
    }

    /**
     * Indicates when the billing provider will be active on the contract. Any charges
     * accrued during the schedule will be billed to the indicated billing provider.
     */
    export interface Schedule {
      /**
       * When the billing provider update will take effect.
       */
      effective_at: 'START_OF_CURRENT_PERIOD' | 'START_OF_NEXT_PERIOD' | 'TODAY';
    }
  }

  export interface AddCommit {
    product_id: string;

    type: 'PREPAID' | 'POSTPAID';

    /**
     * Required: Schedule for distributing the commit to the customer. For "POSTPAID"
     * commits only one schedule item is allowed. Spend access must match the invoice
     * total; quantity access specifies the committed quantity units.
     */
    access_schedule?: AddCommit.AccessSchedule;

    /**
     * (DEPRECATED) Use access_schedule and invoice_schedule instead.
     */
    amount?: number;

    /**
     * Which products the commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Which tags the commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_tags?: Array<string>;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Used only in UI/API. It is not exposed to end customers.
     */
    description?: string;

    /**
     * Optional configuration for commit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * Required for "POSTPAID" commits: one true-up invoice date at or after access
     * ends. Spend totals must match access; quantity commits require
     * quantity_to_fiat_conversion_rate and an explicit fiat invoice total equal to
     * access quantity times the conversion rate. Optional for "PREPAID" commits: if
     * not provided, this will be a "complimentary" commit with no invoice.
     */
    invoice_schedule?: AddCommit.InvoiceSchedule;

    /**
     * displayed on invoices
     */
    name?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

    /**
     * optionally payment gate this commit
     */
    payment_gate_config?: AddCommit.PaymentGateConfig;

    /**
     * If multiple commits are applicable, the one with the lower priority will apply
     * first. Defaults to 100 if not specified. To consume credits and commits in
     * earliest-expiration-first order, see
     * [Controlling the order credits are consumed](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/prioritization-rules#controlling-the-order-credits-are-consumed).
     */
    priority?: number;

    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Fraction of unused segments that will be rolled over. Must be between 0 and 1.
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

    /**
     * Optional attributes for spend tracker integration. Immutable after creation.
     */
    spend_tracker_attributes?: AddCommit.SpendTrackerAttributes;

    /**
     * A temporary ID for the commit that can be used to reference the commit for
     * commit specific overrides.
     */
    temporary_id?: string;
  }

  export namespace AddCommit {
    /**
     * Required: Schedule for distributing the commit to the customer. For "POSTPAID"
     * commits only one schedule item is allowed. Spend access must match the invoice
     * total; quantity access specifies the committed quantity units.
     */
    export interface AccessSchedule {
      schedule_items: Array<AccessSchedule.ScheduleItem>;

      /**
       * Determines how the balance is drawn down. `SPEND` deducts the dollar cost of
       * usage. `QUANTITY` deducts the number of units used. Defaults to `SPEND` if
       * omitted.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      credit_type_id?: string;
    }

    export namespace AccessSchedule {
      export interface ScheduleItem {
        amount: number;

        /**
         * RFC 3339 timestamp (exclusive)
         */
        ending_before: string;

        /**
         * RFC 3339 timestamp (inclusive)
         */
        starting_at: string;
      }
    }

    /**
     * Required for "POSTPAID" commits: one true-up invoice date at or after access
     * ends. Spend totals must match access; quantity commits require
     * quantity_to_fiat_conversion_rate and an explicit fiat invoice total equal to
     * access quantity times the conversion rate. Optional for "PREPAID" commits: if
     * not provided, this will be a "complimentary" commit with no invoice.
     */
    export interface InvoiceSchedule {
      /**
       * Defaults to USD (cents) if not passed.
       */
      credit_type_id?: string;

      /**
       * This field is only applicable to commit invoice schedules. If true, this
       * schedule will not generate an invoice.
       */
      do_not_invoice?: boolean;

      /**
       * Positive conversion rate from unused quantity units to the invoice currency.
       * Required when adding quantity postpaid commits. Specify invoice amount or both
       * unit_price and quantity; the invoice total must equal access quantity times this
       * rate.
       */
      quantity_to_fiat_conversion_rate?: number;

      /**
       * Enter the unit price and quantity for the charge or instead only send the
       * amount. If amount is sent, the unit price is assumed to be the amount and
       * quantity is inferred to be 1.
       */
      recurring_schedule?: InvoiceSchedule.RecurringSchedule;

      /**
       * Either provide amount or provide both unit_price and quantity.
       */
      schedule_items?: Array<InvoiceSchedule.ScheduleItem>;
    }

    export namespace InvoiceSchedule {
      /**
       * Enter the unit price and quantity for the charge or instead only send the
       * amount. If amount is sent, the unit price is assumed to be the amount and
       * quantity is inferred to be 1.
       */
      export interface RecurringSchedule {
        amount_distribution: 'DIVIDED' | 'DIVIDED_ROUNDED' | 'EACH';

        /**
         * RFC 3339 timestamp (exclusive).
         */
        ending_before: string;

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

        /**
         * RFC 3339 timestamp (inclusive).
         */
        starting_at: string;

        /**
         * Amount for the charge. Can be provided instead of unit_price and quantity. If
         * amount is sent, the unit_price is assumed to be the amount and quantity is
         * inferred to be 1.
         */
        amount?: number;

        /**
         * Quantity for the charge. Will be multiplied by unit_price to determine the
         * amount and must be specified with unit_price. If specified amount cannot be
         * provided.
         */
        quantity?: number;

        /**
         * Unit price for the charge. Will be multiplied by quantity to determine the
         * amount and must be specified with quantity. If specified amount cannot be
         * provided.
         */
        unit_price?: number;
      }

      export interface ScheduleItem {
        /**
         * timestamp of the scheduled event
         */
        timestamp: string;

        /**
         * Amount for the charge. Can be provided instead of unit_price and quantity. If
         * amount is sent, the unit_price is assumed to be the amount and quantity is
         * inferred to be 1.
         */
        amount?: number;

        /**
         * Quantity for the charge. Will be multiplied by unit_price to determine the
         * amount and must be specified with unit_price. If specified amount cannot be
         * provided.
         */
        quantity?: number;

        /**
         * Unit price for the charge. Will be multiplied by quantity to determine the
         * amount and must be specified with quantity. If specified amount cannot be
         * provided.
         */
        unit_price?: number;
      }
    }

    /**
     * optionally payment gate this commit
     */
    export interface PaymentGateConfig {
      /**
       * Gate access to the commit balance based on successful collection of payment.
       * Select STRIPE for Metronome to facilitate payment via Stripe. Select EXTERNAL to
       * facilitate payment using your own payment integration. Select NONE if you do not
       * wish to payment gate the commit balance.
       */
      payment_gate_type: 'NONE' | 'STRIPE' | 'EXTERNAL';

      /**
       * Only applicable if using PRECALCULATED as your tax type.
       */
      precalculated_tax_config?: PaymentGateConfig.PrecalculatedTaxConfig;

      /**
       * Only applicable if using STRIPE as your payment gateway type.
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

        /**
         * If true, the payment will be made assuming the customer is present (i.e. on
         * session).
         *
         * If false, the payment will be made assuming the customer is not present (i.e.
         * off session). For cardholders from a country with an e-mandate requirement (e.g.
         * India), the payment may be declined.
         *
         * If left blank, will default to false.
         */
        on_session_payment?: boolean;
      }
    }

    /**
     * Optional attributes for spend tracker integration. Immutable after creation.
     */
    export interface SpendTrackerAttributes {
      /**
       * If true, this commit will be included in spend trackers with discounted set to
       * DISCOUNTED_ONLY
       */
      counts_as_discounted: boolean;
    }
  }

  export interface AddCredit {
    /**
     * Schedule for distributing the credit to the customer.
     */
    access_schedule: AddCredit.AccessSchedule;

    product_id: string;

    /**
     * Which products the credit applies to. If both applicable_product_ids and
     * applicable_product_tags are not provided, the credit applies to all products.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Which tags the credit applies to. If both applicable_product_ids and
     * applicable_product_tags are not provided, the credit applies to all products.
     */
    applicable_product_tags?: Array<string>;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Used only in UI/API. It is not exposed to end customers.
     */
    description?: string;

    /**
     * Optional configuration for credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * displayed on invoices
     */
    name?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

    /**
     * If multiple credits are applicable, the one with the lower priority will apply
     * first. Defaults to 100 if not specified. To consume credits and commits in
     * earliest-expiration-first order, see
     * [Controlling the order credits are consumed](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/prioritization-rules#controlling-the-order-credits-are-consumed).
     */
    priority?: number;

    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Fraction of unused segments that will be rolled over. Must be between 0 and 1.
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

  export namespace AddCredit {
    /**
     * Schedule for distributing the credit to the customer.
     */
    export interface AccessSchedule {
      schedule_items: Array<AccessSchedule.ScheduleItem>;

      /**
       * Determines how the balance is drawn down. `SPEND` deducts the dollar cost of
       * usage. `QUANTITY` deducts the number of units used. Defaults to `SPEND` if
       * omitted.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      credit_type_id?: string;
    }

    export namespace AccessSchedule {
      export interface ScheduleItem {
        amount: number;

        /**
         * RFC 3339 timestamp (exclusive)
         */
        ending_before: string;

        /**
         * RFC 3339 timestamp (inclusive)
         */
        starting_at: string;
      }
    }
  }

  export interface AddDiscount {
    product_id: string;

    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    schedule: AddDiscount.Schedule;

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

  export namespace AddDiscount {
    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    export interface Schedule {
      /**
       * Defaults to USD (cents) if not passed.
       */
      credit_type_id?: string;

      /**
       * This field is only applicable to commit invoice schedules. If true, this
       * schedule will not generate an invoice.
       */
      do_not_invoice?: boolean;

      /**
       * Positive conversion rate from unused quantity units to the invoice currency.
       * Required when adding quantity postpaid commits. Specify invoice amount or both
       * unit_price and quantity; the invoice total must equal access quantity times this
       * rate.
       */
      quantity_to_fiat_conversion_rate?: number;

      /**
       * Enter the unit price and quantity for the charge or instead only send the
       * amount. If amount is sent, the unit price is assumed to be the amount and
       * quantity is inferred to be 1.
       */
      recurring_schedule?: Schedule.RecurringSchedule;

      /**
       * Either provide amount or provide both unit_price and quantity.
       */
      schedule_items?: Array<Schedule.ScheduleItem>;
    }

    export namespace Schedule {
      /**
       * Enter the unit price and quantity for the charge or instead only send the
       * amount. If amount is sent, the unit price is assumed to be the amount and
       * quantity is inferred to be 1.
       */
      export interface RecurringSchedule {
        amount_distribution: 'DIVIDED' | 'DIVIDED_ROUNDED' | 'EACH';

        /**
         * RFC 3339 timestamp (exclusive).
         */
        ending_before: string;

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

        /**
         * RFC 3339 timestamp (inclusive).
         */
        starting_at: string;

        /**
         * Amount for the charge. Can be provided instead of unit_price and quantity. If
         * amount is sent, the unit_price is assumed to be the amount and quantity is
         * inferred to be 1.
         */
        amount?: number;

        /**
         * Quantity for the charge. Will be multiplied by unit_price to determine the
         * amount and must be specified with unit_price. If specified amount cannot be
         * provided.
         */
        quantity?: number;

        /**
         * Unit price for the charge. Will be multiplied by quantity to determine the
         * amount and must be specified with quantity. If specified amount cannot be
         * provided.
         */
        unit_price?: number;
      }

      export interface ScheduleItem {
        /**
         * timestamp of the scheduled event
         */
        timestamp: string;

        /**
         * Amount for the charge. Can be provided instead of unit_price and quantity. If
         * amount is sent, the unit_price is assumed to be the amount and quantity is
         * inferred to be 1.
         */
        amount?: number;

        /**
         * Quantity for the charge. Will be multiplied by unit_price to determine the
         * amount and must be specified with unit_price. If specified amount cannot be
         * provided.
         */
        quantity?: number;

        /**
         * Unit price for the charge. Will be multiplied by quantity to determine the
         * amount and must be specified with quantity. If specified amount cannot be
         * provided.
         */
        unit_price?: number;
      }
    }
  }

  export interface AddOverride {
    /**
     * RFC 3339 timestamp indicating when the override will start applying (inclusive)
     */
    starting_at: string;

    /**
     * tags identifying products whose rates are being overridden
     */
    applicable_product_tags?: Array<string>;

    /**
     * RFC 3339 timestamp indicating when the override will stop applying (exclusive)
     */
    ending_before?: string;

    entitled?: boolean;

    /**
     * Indicates whether the override should only apply to commits. Defaults to
     * `false`. If `true`, you can specify relevant commits in `override_specifiers` by
     * passing `commit_ids`.
     */
    is_commit_specific?: boolean;

    /**
     * Required for MULTIPLIER type. Must be >=0.
     */
    multiplier?: number;

    /**
     * Cannot be used in conjunction with product_id or applicable_product_tags. If
     * provided, the override will apply to all products with the specified specifiers.
     */
    override_specifiers?: Array<AddOverride.OverrideSpecifier>;

    /**
     * Required for OVERWRITE type.
     */
    overwrite_rate?: AddOverride.OverwriteRate;

    /**
     * Required for EXPLICIT multiplier prioritization scheme and all TIERED overrides.
     * Under EXPLICIT prioritization, overwrites are prioritized first, and then tiered
     * and multiplier overrides are prioritized by their priority value (lowest first).
     * Must be > 0.
     */
    priority?: number;

    /**
     * ID of the product whose rate is being overridden
     */
    product_id?: string;

    /**
     * Indicates whether the override applies to commit rates or list rates. Can only
     * be used for overrides that have `is_commit_specific` set to `true`. Defaults to
     * `"LIST_RATE"`.
     */
    target?: 'COMMIT_RATE' | 'LIST_RATE';

    /**
     * Required for TIERED type. Must have at least one tier.
     */
    tiers?: Array<AddOverride.Tier>;

    /**
     * Overwrites are prioritized over multipliers and tiered overrides.
     */
    type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';
  }

  export namespace AddOverride {
    export interface OverrideSpecifier {
      /**
       * Can only be used for commit specific overrides. Must be used in conjunction with
       * one of `product_id`, `product_tags`, `pricing_group_values`, or
       * `presentation_group_values`. Must be used instead of both `commit_ids` and
       * `recurring_commit_ids` If provided, the override will apply to any specified
       * commit, credit, recurring commit or recurring credit IDs.
       */
      any_commit_or_credit_ids?: Array<string>;

      billing_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

      /**
       * If provided, the override will only apply to the specified commits. Can only be
       * used for commit specific overrides. If not provided, the override will apply to
       * all commits.
       */
      commit_ids?: Array<string>;

      /**
       * A map of group names to values. The override will only apply to line items with
       * the specified presentation group values. Can only be used for multiplier
       * overrides.
       */
      presentation_group_values?: { [key: string]: string };

      /**
       * A map of pricing group names to values. The override will only apply to products
       * with the specified pricing group values.
       */
      pricing_group_values?: { [key: string]: string };

      /**
       * If provided, the override will only apply to the product with the specified ID.
       */
      product_id?: string;

      /**
       * If provided, the override will only apply to products with all the specified
       * tags.
       */
      product_tags?: Array<string>;

      /**
       * Can only be used for commit specific overrides. Must be used in conjunction with
       * one of product_id, product_tags, pricing_group_values, or
       * presentation_group_values. If provided, the override will only apply to commits
       * created by the specified recurring commit ids.
       */
      recurring_commit_ids?: Array<string>;
    }

    /**
     * Required for OVERWRITE type.
     */
    export interface OverwriteRate {
      rate_type: 'FLAT' | 'PERCENTAGE' | 'SUBSCRIPTION' | 'TIERED' | 'TIERED_PERCENTAGE' | 'CUSTOM';

      credit_type_id?: string;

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

    export interface Tier {
      multiplier: number;

      size?: number;
    }
  }

  export interface AddProfessionalService {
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

  export interface AddRecurringCommit {
    /**
     * The amount of commit to grant.
     */
    access_amount: AddRecurringCommit.AccessAmount;

    /**
     * Defines the length of the access schedule for each created commit/credit. The
     * value represents the number of units. Unit defaults to "PERIODS", where the
     * length of a period is determined by the recurrence_frequency.
     */
    commit_duration: AddRecurringCommit.CommitDuration;

    /**
     * Will be passed down to the individual commits
     */
    priority: number;

    product_id: string;

    /**
     * determines the start time for the first commit
     */
    starting_at: string;

    /**
     * The date this recurring commit's or credit's periods are anchored to. Must be on
     * or before `starting_at`. If omitted, periods are anchored to `starting_at` when
     * `recurrence_frequency` is set, and to the contract's usage statement billing
     * anchor otherwise.
     */
    anchor_date?: string;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_ids?: Array<string>;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_tags?: Array<string>;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Will be passed down to the individual commits
     */
    description?: string;

    /**
     * Determines when the contract will stop creating recurring commits. optional
     */
    ending_before?: string;

    /**
     * Optional configuration for recurring credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * The amount the customer should be billed for the commit. Not required.
     */
    invoice_amount?: AddRecurringCommit.InvoiceAmount;

    /**
     * displayed on invoices. will be passed through to the individual commits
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
     * Optional rounding configuration for prorated recurring commit amounts.
     */
    proration_rounding?: AddRecurringCommit.ProrationRounding;

    /**
     * Whether the created commits will use the commit rate or list rate
     */
    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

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
     * specifiers to contribute to a commit's or credit's drawdown. This field cannot
     * be used together with `applicable_product_ids` or `applicable_product_tags`.
     * Instead, to target usage by product or product tag, pass those values in the
     * body of `specifiers`.
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: AddRecurringCommit.SubscriptionConfig;

    /**
     * A temporary ID that can be used to reference the recurring commit for commit
     * specific overrides.
     */
    temporary_id?: string;
  }

  export namespace AddRecurringCommit {
    /**
     * The amount of commit to grant.
     */
    export interface AccessAmount {
      unit_price: number;

      /**
       * Indicates how the balance of child commits is drawn down. `SPEND` deducts the
       * dollar cost of usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      /**
       * Defaults to USD (cents) if not passed
       */
      credit_type_id?: string;

      /**
       * This field is required unless a subscription is attached via
       * `subscription_config`.
       */
      quantity?: number;
    }

    /**
     * Defines the length of the access schedule for each created commit/credit. The
     * value represents the number of units. Unit defaults to "PERIODS", where the
     * length of a period is determined by the recurrence_frequency.
     */
    export interface CommitDuration {
      value: number;

      unit?: 'PERIODS';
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
     * Optional rounding configuration for prorated recurring commit amounts.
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

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    export interface SubscriptionConfig {
      apply_seat_increase_config: SubscriptionConfig.ApplySeatIncreaseConfig;

      /**
       * ID of the subscription to configure on the recurring commit/credit.
       */
      subscription_id: string;

      /**
       * Controls when a customer can access recurring commit or credit child balances
       * when the attached subscription is payment-gated. `BILLING_PERIOD_PAID` releases
       * each balance after payment for its billing period.
       * `INITIAL_BILLING_PERIOD_PAID_ONLY` releases all balances after the first
       * payment.
       */
      access_policy?: 'BILLING_PERIOD_PAID' | 'INITIAL_BILLING_PERIOD_PAID_ONLY';

      /**
       * If set to POOLED, allocation added per seat is pooled across the account. If set
       * to INDIVIDUAL, each seat in the subscription will have its own allocation.
       */
      allocation?: 'POOLED' | 'INDIVIDUAL';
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

  export interface AddRecurringCredit {
    /**
     * The amount of commit to grant.
     */
    access_amount: AddRecurringCredit.AccessAmount;

    /**
     * Defines the length of the access schedule for each created commit/credit. The
     * value represents the number of units. Unit defaults to "PERIODS", where the
     * length of a period is determined by the recurrence_frequency.
     */
    commit_duration: AddRecurringCredit.CommitDuration;

    /**
     * Will be passed down to the individual commits
     */
    priority: number;

    product_id: string;

    /**
     * determines the start time for the first commit
     */
    starting_at: string;

    /**
     * The date this recurring commit's or credit's periods are anchored to. Must be on
     * or before `starting_at`. If omitted, periods are anchored to `starting_at` when
     * `recurrence_frequency` is set, and to the contract's usage statement billing
     * anchor otherwise.
     */
    anchor_date?: string;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_ids?: Array<string>;

    /**
     * Will be passed down to the individual commits
     */
    applicable_product_tags?: Array<string>;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    /**
     * Will be passed down to the individual commits
     */
    description?: string;

    /**
     * Determines when the contract will stop creating recurring commits. optional
     */
    ending_before?: string;

    /**
     * Optional configuration for recurring credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * displayed on invoices. will be passed through to the individual commits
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
     * Optional rounding configuration for prorated recurring credit amounts.
     */
    proration_rounding?: AddRecurringCredit.ProrationRounding;

    /**
     * Whether the created commits will use the commit rate or list rate
     */
    rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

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
     * specifiers to contribute to a commit's or credit's drawdown. This field cannot
     * be used together with `applicable_product_ids` or `applicable_product_tags`.
     * Instead, to target usage by product or product tag, pass those values in the
     * body of `specifiers`.
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: AddRecurringCredit.SubscriptionConfig;

    /**
     * A temporary ID that can be used to reference the recurring commit for commit
     * specific overrides.
     */
    temporary_id?: string;
  }

  export namespace AddRecurringCredit {
    /**
     * The amount of commit to grant.
     */
    export interface AccessAmount {
      unit_price: number;

      /**
       * Indicates how the balance of child commits is drawn down. `SPEND` deducts the
       * dollar cost of usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      /**
       * Defaults to USD (cents) if not passed
       */
      credit_type_id?: string;

      /**
       * This field is required unless a subscription is attached via
       * `subscription_config`.
       */
      quantity?: number;
    }

    /**
     * Defines the length of the access schedule for each created commit/credit. The
     * value represents the number of units. Unit defaults to "PERIODS", where the
     * length of a period is determined by the recurrence_frequency.
     */
    export interface CommitDuration {
      value: number;

      unit?: 'PERIODS';
    }

    /**
     * Optional rounding configuration for prorated recurring credit amounts.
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

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    export interface SubscriptionConfig {
      apply_seat_increase_config: SubscriptionConfig.ApplySeatIncreaseConfig;

      /**
       * ID of the subscription to configure on the recurring commit/credit.
       */
      subscription_id: string;

      /**
       * Controls when a customer can access recurring commit or credit child balances
       * when the attached subscription is payment-gated. `BILLING_PERIOD_PAID` releases
       * each balance after payment for its billing period.
       * `INITIAL_BILLING_PERIOD_PAID_ONLY` releases all balances after the first
       * payment.
       */
      access_policy?: 'BILLING_PERIOD_PAID' | 'INITIAL_BILLING_PERIOD_PAID_ONLY';

      /**
       * If set to POOLED, allocation added per seat is pooled across the account. If set
       * to INDIVIDUAL, each seat in the subscription will have its own allocation.
       */
      allocation?: 'POOLED' | 'INDIVIDUAL';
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

  export interface AddResellerRoyalty {
    reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

    /**
     * Must provide at least one of applicable_product_ids or applicable_product_tags.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Must provide at least one of applicable_product_ids or applicable_product_tags.
     */
    applicable_product_tags?: Array<string>;

    aws_options?: AddResellerRoyalty.AwsOptions;

    /**
     * Use null to indicate that the existing end timestamp should be removed.
     */
    ending_before?: string | null;

    fraction?: number;

    gcp_options?: AddResellerRoyalty.GcpOptions;

    netsuite_reseller_id?: string;

    reseller_contract_value?: number;

    starting_at?: string;
  }

  export namespace AddResellerRoyalty {
    export interface AwsOptions {
      aws_account_number?: string;

      aws_offer_id?: string;

      aws_payer_reference_id?: string;
    }

    export interface GcpOptions {
      gcp_account_id?: string;

      gcp_offer_id?: string;
    }
  }

  /**
   * Update the revenue system configuration on the contract. Currently only supports
   * adding a revenue system configuration to a contract that does not already have
   * one.
   */
  export interface AddRevenueSystemConfigurationUpdate {
    revenue_system_configuration: AddRevenueSystemConfigurationUpdate.RevenueSystemConfiguration;

    schedule: AddRevenueSystemConfigurationUpdate.Schedule;
  }

  export namespace AddRevenueSystemConfigurationUpdate {
    export interface RevenueSystemConfiguration {
      delivery_method?: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';

      /**
       * The revenue system provider type.
       */
      provider?: 'netsuite';

      revenue_system_configuration_id?: string | null;
    }

    export interface Schedule {
      /**
       * When the revenue system configuration update will take effect.
       */
      effective_at: 'START_OF_CURRENT_PERIOD' | 'START_OF_NEXT_PERIOD';
    }
  }

  export interface AddScheduledCharge {
    product_id: string;

    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    schedule: AddScheduledCharge.Schedule;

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

  export namespace AddScheduledCharge {
    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    export interface Schedule {
      /**
       * Defaults to USD (cents) if not passed.
       */
      credit_type_id?: string;

      /**
       * This field is only applicable to commit invoice schedules. If true, this
       * schedule will not generate an invoice.
       */
      do_not_invoice?: boolean;

      /**
       * Positive conversion rate from unused quantity units to the invoice currency.
       * Required when adding quantity postpaid commits. Specify invoice amount or both
       * unit_price and quantity; the invoice total must equal access quantity times this
       * rate.
       */
      quantity_to_fiat_conversion_rate?: number;

      /**
       * Enter the unit price and quantity for the charge or instead only send the
       * amount. If amount is sent, the unit price is assumed to be the amount and
       * quantity is inferred to be 1.
       */
      recurring_schedule?: Schedule.RecurringSchedule;

      /**
       * Either provide amount or provide both unit_price and quantity.
       */
      schedule_items?: Array<Schedule.ScheduleItem>;
    }

    export namespace Schedule {
      /**
       * Enter the unit price and quantity for the charge or instead only send the
       * amount. If amount is sent, the unit price is assumed to be the amount and
       * quantity is inferred to be 1.
       */
      export interface RecurringSchedule {
        amount_distribution: 'DIVIDED' | 'DIVIDED_ROUNDED' | 'EACH';

        /**
         * RFC 3339 timestamp (exclusive).
         */
        ending_before: string;

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

        /**
         * RFC 3339 timestamp (inclusive).
         */
        starting_at: string;

        /**
         * Amount for the charge. Can be provided instead of unit_price and quantity. If
         * amount is sent, the unit_price is assumed to be the amount and quantity is
         * inferred to be 1.
         */
        amount?: number;

        /**
         * Quantity for the charge. Will be multiplied by unit_price to determine the
         * amount and must be specified with unit_price. If specified amount cannot be
         * provided.
         */
        quantity?: number;

        /**
         * Unit price for the charge. Will be multiplied by quantity to determine the
         * amount and must be specified with quantity. If specified amount cannot be
         * provided.
         */
        unit_price?: number;
      }

      export interface ScheduleItem {
        /**
         * timestamp of the scheduled event
         */
        timestamp: string;

        /**
         * Amount for the charge. Can be provided instead of unit_price and quantity. If
         * amount is sent, the unit_price is assumed to be the amount and quantity is
         * inferred to be 1.
         */
        amount?: number;

        /**
         * Quantity for the charge. Will be multiplied by unit_price to determine the
         * amount and must be specified with unit_price. If specified amount cannot be
         * provided.
         */
        quantity?: number;

        /**
         * Unit price for the charge. Will be multiplied by quantity to determine the
         * amount and must be specified with quantity. If specified amount cannot be
         * provided.
         */
        unit_price?: number;
      }
    }
  }

  export interface AddSpendTracker {
    /**
     * Human-readable identifier, unique per contract.
     */
    alias: string;

    applicable_spend_specifiers: Array<AddSpendTracker.ApplicableSpendSpecifier>;

    credit_type_id: string;

    reset_frequency: 'BILLING_PERIOD';
  }

  export namespace AddSpendTracker {
    export interface ApplicableSpendSpecifier {
      sources: Array<'THRESHOLD_RECHARGE' | 'MANUAL'>;

      spend_type: 'COMMIT_PURCHASE';

      /**
       * Filter by whether the spend was discounted. Defaults to ANY if omitted.
       */
      discounted?: 'ANY' | 'DISCOUNTED_ONLY' | 'UNDISCOUNTED_ONLY';
    }
  }

  export interface AddSubscription {
    collection_schedule: 'ADVANCE' | 'ARREARS';

    proration: AddSubscription.Proration;

    subscription_rate: AddSubscription.SubscriptionRate;

    billing_cycle_config?: AddSubscription.BillingCycleConfig;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };

    description?: string;

    /**
     * Exclusive end time for the subscription. If not provided, subscription inherits
     * contract end date.
     */
    ending_before?: string;

    /**
     * The initial quantity for the subscription. It must be non-negative value.
     * Required if quantity_management_mode is QUANTITY_ONLY.
     */
    initial_quantity?: number;

    name?: string;

    payment_gate_config?: AddSubscription.PaymentGateConfig;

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
    quantity_management_mode?: 'SEAT_BASED' | 'QUANTITY_ONLY';

    seat_config?: AddSubscription.SeatConfig;

    /**
     * Inclusive start time for the subscription. If not provided, defaults to contract
     * start date
     */
    starting_at?: string;

    /**
     * A temporary ID used to reference the subscription in recurring commit/credit
     * subscription configs created within the same payload.
     */
    temporary_id?: string;
  }

  export namespace AddSubscription {
    export interface Proration {
      /**
       * Indicates how mid-period quantity adjustments are invoiced.
       * **BILL_IMMEDIATELY**: Only available when collection schedule is `ADVANCE`. The
       * quantity increase will be billed immediately on the scheduled date.
       * **BILL_ON_NEXT_COLLECTION_DATE**: The quantity increase will be billed for
       * in-arrears at the end of the period.
       */
      invoice_behavior?: 'BILL_IMMEDIATELY' | 'BILL_ON_NEXT_COLLECTION_DATE';

      /**
       * Indicates if the partial period will be prorated or charged a full amount.
       */
      is_prorated?: boolean;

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

    export interface SubscriptionRate {
      /**
       * Frequency to bill subscription with. Together with product_id, must match
       * existing rate on the rate card.
       */
      billing_frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

      /**
       * Must be subscription type product
       */
      product_id: string;
    }

    export interface BillingCycleConfig {
      /**
       * The date to anchor the billing cycle to. If omitted, defaults to the contract's
       * usage invoice billing cycle anchor date.
       */
      anchor_date?: string;

      /**
       * Controls whether this subscription consolidates onto usage invoices or gets its
       * own scheduled invoice. Defaults to ON_USAGE_INVOICE if omitted.
       */
      invoice_placement?: 'ON_SCHEDULED_INVOICE' | 'ON_USAGE_INVOICE';
    }

    export interface PaymentGateConfig {
      /**
       * Gate access to the subscription based on successful collection of payment.
       * Select STRIPE for Metronome to facilitate payment via Stripe.
       */
      payment_gate_type: 'STRIPE';

      /**
       * Stripe tax is only supported for Stripe payment gateway. Select NONE if you do
       * not wish Metronome to calculate tax on your behalf. Leaving this field blank
       * will default to NONE.
       */
      tax_type?: 'NONE' | 'STRIPE';
    }

    export interface SeatConfig {
      /**
       * The initial assigned seats on this subscription.
       */
      initial_seat_ids: Array<string>;

      /**
       * The property name, sent on usage events, that identifies the seat ID associated
       * with the usage event. For example, the property name might be seat_id or
       * user_id. The property must be set as a group key on billable metrics and a
       * presentation/pricing group key on contract products. This allows linked
       * recurring credits with an allocation per seat to be consumed by only one seat's
       * usage.
       */
      seat_group_key: string;

      /**
       * The initial amount of unassigned seats on this subscription.
       */
      initial_unassigned_seats?: number;
    }
  }

  export interface ArchiveCommit {
    id: string;
  }

  export interface ArchiveCredit {
    id: string;
  }

  export interface ArchiveScheduledCharge {
    id: string;
  }

  export interface RemoveOverride {
    id: string;
  }

  export interface UpdateCommit {
    commit_id: string;

    access_schedule?: UpdateCommit.AccessSchedule;

    /**
     * Which products the commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_ids?: Array<string> | null;

    /**
     * Which tags the commit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the commit applies to
     * all products.
     */
    applicable_product_tags?: Array<string> | null;

    description?: string;

    /**
     * Optional configuration for commit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    invoice_schedule?: UpdateCommit.InvoiceSchedule;

    name?: string;

    netsuite_sales_order_id?: string | null;

    priority?: number | null;

    product_id?: string;

    /**
     * If provided, updates the commit to use the specified rate type for current and
     * future invoices. Previously finalized invoices will need to be voided and
     * regenerated to reflect the rate type change.
     */
    rate_type?: 'LIST_RATE' | 'COMMIT_RATE';

    rollover_fraction?: number | null;
  }

  export namespace UpdateCommit {
    export interface AccessSchedule {
      add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

      remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

      update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
    }

    export namespace AccessSchedule {
      export interface AddScheduleItem {
        amount: number;

        ending_before: string;

        starting_at: string;
      }

      export interface RemoveScheduleItem {
        id: string;
      }

      export interface UpdateScheduleItem {
        id: string;

        amount?: number;

        ending_before?: string;

        starting_at?: string;
      }
    }

    export interface InvoiceSchedule {
      add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

      /**
       * Updated fiat minor units (for example, USD cents) charged per unused native
       * unit. Omit to retain the current rate when editing quantity or dates. Only
       * supported for quantity postpaid commits; omit invoice item amounts, quantities,
       * and unit prices.
       */
      quantity_to_fiat_conversion_rate?: number;

      remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

      update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
    }

    export namespace InvoiceSchedule {
      export interface AddScheduleItem {
        timestamp: string;

        amount?: number;

        quantity?: number;

        unit_price?: number;
      }

      export interface RemoveScheduleItem {
        id: string;
      }

      export interface UpdateScheduleItem {
        id: string;

        amount?: number;

        quantity?: number;

        timestamp?: string;

        unit_price?: number;
      }
    }
  }

  export interface UpdateCredit {
    credit_id: string;

    access_schedule?: UpdateCredit.AccessSchedule;

    /**
     * Which products the credit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the credit applies to
     * all products.
     */
    applicable_product_ids?: Array<string> | null;

    /**
     * Which tags the credit applies to. If applicable_product_ids,
     * applicable_product_tags or specifiers are not provided, the credit applies to
     * all products.
     */
    applicable_product_tags?: Array<string> | null;

    description?: string;

    /**
     * Optional configuration for commit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    name?: string;

    netsuite_sales_order_id?: string | null;

    priority?: number | null;

    product_id?: string;

    /**
     * If provided, updates the credit to use the specified rate type for current and
     * future invoices. Previously finalized invoices will need to be voided and
     * regenerated to reflect the rate type change.
     */
    rate_type?: 'LIST_RATE' | 'COMMIT_RATE';

    rollover_fraction?: number | null;
  }

  export namespace UpdateCredit {
    export interface AccessSchedule {
      add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

      remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

      update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
    }

    export namespace AccessSchedule {
      export interface AddScheduleItem {
        amount: number;

        ending_before: string;

        starting_at: string;
      }

      export interface RemoveScheduleItem {
        id: string;
      }

      export interface UpdateScheduleItem {
        id: string;

        amount?: number;

        ending_before?: string;

        starting_at?: string;
      }
    }
  }

  export interface UpdatePrepaidBalanceThresholdConfiguration {
    commit?: UpdatePrepaidBalanceThresholdConfiguration.Commit;

    /**
     * If provided, the threshold, recharge-to amount, and the resulting threshold
     * commit amount will be in terms of this credit type instead of the fiat currency.
     */
    custom_credit_type_id?: string | null;

    discount_configuration?: UpdatePrepaidBalanceThresholdConfiguration.DiscountConfiguration | null;

    /**
     * When set to false, the contract will not be evaluated against the
     * threshold_amount. Toggling to true will result an immediate evaluation,
     * regardless of prior state.
     */
    is_enabled?: boolean;

    payment_gate_config?: Shared.PaymentGateConfigV2;

    /**
     * Specify the amount the balance should be recharged to.
     */
    recharge_to_amount?: number;

    /**
     * Specify the threshold amount for the contract. Each time the contract's balance
     * lowers to this amount, a threshold charge will be initiated.
     */
    threshold_amount?: number;

    /**
     * Determines which balances are excluded from remaining balance calculation for
     * threshold billing.
     */
    threshold_balance_specifiers?: Array<UpdatePrepaidBalanceThresholdConfiguration.ThresholdBalanceSpecifier> | null;
  }

  export namespace UpdatePrepaidBalanceThresholdConfiguration {
    export interface Commit extends Shared.UpdateBaseThresholdCommit {
      /**
       * Which products the threshold commit applies to. If both applicable_product_ids
       * and applicable_product_tags are not provided, the commit applies to all
       * products.
       */
      applicable_product_ids?: Array<string> | null;

      /**
       * Which tags the threshold commit applies to. If both applicable_product_ids and
       * applicable_product_tags are not provided, the commit applies to all products.
       */
      applicable_product_tags?: Array<string> | null;

      /**
       * The length of time the created commit will be valid, starting from the end of
       * the invoice's service period. Set to null to clear a previously configured
       * duration.
       */
      duration?: Commit.Duration | null;

      /**
       * Whether the created commits will be charged at commit rate or list rate. Set to
       * null to clear a previously configured rate type.
       */
      rate_type?: 'COMMIT_RATE' | 'LIST_RATE' | null;

      /**
       * Fraction of the created commit's unused balance that will roll over. Must be
       * between 0 and 1. Set to null to clear a previously configured rollover fraction.
       */
      rollover_fraction?: number | null;

      /**
       * List of filters that determine what kind of customer usage draws down a commit
       * or credit. A customer's usage needs to meet the condition of at least one of the
       * specifiers to contribute to a commit's or credit's drawdown. This field cannot
       * be used together with `applicable_product_ids` or `applicable_product_tags`.
       * Instead, to target usage by product or product tag, pass those values in the
       * body of `specifiers`.
       */
      specifiers?: Array<Shared.CommitSpecifierInput> | null;
    }

    export namespace Commit {
      /**
       * The length of time the created commit will be valid, starting from the end of
       * the invoice's service period. Set to null to clear a previously configured
       * duration.
       */
      export interface Duration {
        unit: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';

        value: number;
      }
    }

    export interface DiscountConfiguration {
      /**
       * Update the discount cap. Set to null to remove an existing cap.
       */
      cap?: DiscountConfiguration.Cap | null;

      /**
       * The fraction of the original amount that the customer pays after applying the
       * discount. Set to null to remove the discount fraction. For example, 0.85 means
       * the customer pays 85% of the original amount (a 15% discount).
       */
      payment_fraction?: number | null;
    }

    export namespace DiscountConfiguration {
      /**
       * Update the discount cap. Set to null to remove an existing cap.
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

  export interface UpdateRecurringCommit {
    recurring_commit_id: string;

    access_amount?: UpdateRecurringCommit.AccessAmount;

    ending_before?: string | null;

    invoice_amount?: UpdateRecurringCommit.InvoiceAmount;

    /**
     * If provided, updates the rounding config on the recurring commit. Set to null to
     * clear rounding. Omit to leave unchanged.
     */
    proration_rounding?: UpdateRecurringCommit.ProrationRounding | null;

    /**
     * If provided, updates the recurring commit to use the specified rate type when
     * generating future commits.
     */
    rate_type?: 'LIST_RATE' | 'COMMIT_RATE';
  }

  export namespace UpdateRecurringCommit {
    export interface AccessAmount {
      quantity?: number;

      unit_price?: number;
    }

    export interface InvoiceAmount {
      quantity?: number;

      unit_price?: number;
    }

    /**
     * If provided, updates the rounding config on the recurring commit. Set to null to
     * clear rounding. Omit to leave unchanged.
     */
    export interface ProrationRounding {
      access?: ProrationRounding.Access | null;

      invoice?: ProrationRounding.Invoice | null;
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

  export interface UpdateRecurringCredit {
    recurring_credit_id: string;

    access_amount?: UpdateRecurringCredit.AccessAmount;

    ending_before?: string | null;

    /**
     * If provided, updates the rounding config on the recurring credit. Set to null to
     * clear rounding. Omit to leave unchanged.
     */
    proration_rounding?: UpdateRecurringCredit.ProrationRounding | null;

    /**
     * If provided, updates the recurring credit to use the specified rate type when
     * generating future credits.
     */
    rate_type?: 'LIST_RATE' | 'COMMIT_RATE';
  }

  export namespace UpdateRecurringCredit {
    export interface AccessAmount {
      quantity?: number;

      unit_price?: number;
    }

    /**
     * If provided, updates the rounding config on the recurring credit. Set to null to
     * clear rounding. Omit to leave unchanged.
     */
    export interface ProrationRounding {
      access?: ProrationRounding.Access | null;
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

  export interface UpdateScheduledCharge {
    scheduled_charge_id: string;

    invoice_schedule?: UpdateScheduledCharge.InvoiceSchedule;

    netsuite_sales_order_id?: string | null;
  }

  export namespace UpdateScheduledCharge {
    export interface InvoiceSchedule {
      add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

      /**
       * Updated fiat minor units (for example, USD cents) charged per unused native
       * unit. Omit to retain the current rate when editing quantity or dates. Only
       * supported for quantity postpaid commits; omit invoice item amounts, quantities,
       * and unit prices.
       */
      quantity_to_fiat_conversion_rate?: number;

      remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

      update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
    }

    export namespace InvoiceSchedule {
      export interface AddScheduleItem {
        timestamp: string;

        amount?: number;

        quantity?: number;

        unit_price?: number;
      }

      export interface RemoveScheduleItem {
        id: string;
      }

      export interface UpdateScheduleItem {
        id: string;

        amount?: number;

        quantity?: number;

        timestamp?: string;

        unit_price?: number;
      }
    }
  }

  export interface UpdateSpendThresholdConfiguration {
    commit?: Shared.UpdateBaseThresholdCommit;

    discount_configuration?: UpdateSpendThresholdConfiguration.DiscountConfiguration | null;

    /**
     * When set to false, the contract will not be evaluated against the
     * threshold_amount. Toggling to true will result an immediate evaluation,
     * regardless of prior state.
     */
    is_enabled?: boolean;

    payment_gate_config?: Shared.PaymentGateConfigV2;

    /**
     * Specify the threshold amount for the contract. Each time the contract's usage
     * hits this amount, a threshold charge will be initiated.
     */
    threshold_amount?: number;
  }

  export namespace UpdateSpendThresholdConfiguration {
    export interface DiscountConfiguration {
      /**
       * Update the discount cap. Set to null to remove an existing cap.
       */
      cap?: DiscountConfiguration.Cap | null;

      /**
       * The fraction of the original amount that the customer pays after applying the
       * discount. Set to null to remove the discount fraction. For example, 0.85 means
       * the customer pays 85% of the original amount (a 15% discount).
       */
      payment_fraction?: number | null;
    }

    export namespace DiscountConfiguration {
      /**
       * Update the discount cap. Set to null to remove an existing cap.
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

  export interface UpdateSubscription {
    subscription_id: string;

    ending_before?: string | null;

    name?: string;

    proration_rounding?: UpdateSubscription.ProrationRounding | null;

    /**
     * Update the subscription's quantity management mode from QUANTITY_ONLY to
     * SEAT_BASED with the provided seat_group_key.
     */
    quantity_management_mode_update?: UpdateSubscription.QuantityManagementModeUpdate;

    /**
     * Quantity changes are applied on the effective date based on the order which they
     * are sent. For example, if I scheduled the quantity to be 12 on May 21 and then
     * scheduled a quantity delta change of -1, the result from that day would be 11.
     */
    quantity_updates?: Array<UpdateSubscription.QuantityUpdate>;

    seat_updates?: UpdateSubscription.SeatUpdates;
  }

  export namespace UpdateSubscription {
    export interface ProrationRounding {
      /**
       * Number of decimal places to round to. Applied directly to the stored monetary
       * representation. Negative values round to powers of 10 (e.g., -2 rounds to
       * nearest 100 in the stored unit).
       */
      decimal_places: number;

      rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
    }

    /**
     * Update the subscription's quantity management mode from QUANTITY_ONLY to
     * SEAT_BASED with the provided seat_group_key.
     */
    export interface QuantityManagementModeUpdate {
      quantity_management_mode: 'SEAT_BASED';

      seat_config: QuantityManagementModeUpdate.SeatConfig;
    }

    export namespace QuantityManagementModeUpdate {
      export interface SeatConfig {
        seat_group_key: string;
      }
    }

    export interface QuantityUpdate {
      starting_at: string;

      /**
       * The new quantity for the subscription. Must be provided if quantity_delta is not
       * provided. Must be non-negative.
       */
      quantity?: number;

      /**
       * The delta to add to the subscription's quantity. Must be provided if quantity is
       * not provided. Can't be zero. It also can't result in a negative quantity on the
       * subscription.
       */
      quantity_delta?: number;
    }

    export interface SeatUpdates {
      /**
       * Adds seat IDs to the subscription. If there are unassigned seats, the new seat
       * IDs will fill these unassigned seats and not increase the total subscription
       * quantity. Otherwise, if there are more new seat IDs than unassigned seats, the
       * total subscription quantity will increase.
       */
      add_seat_ids?: Array<SeatUpdates.AddSeatID>;

      /**
       * Adds unassigned seats to the subscription. This will increase the total
       * subscription quantity.
       */
      add_unassigned_seats?: Array<SeatUpdates.AddUnassignedSeat>;

      /**
       * Removes seat IDs from the subscription, if possible. If a seat ID is removed,
       * the total subscription quantity will decrease. Otherwise, if the seat ID is not
       * found on the subscription, this is a no-op.
       */
      remove_seat_ids?: Array<SeatUpdates.RemoveSeatID>;

      /**
       * Removes unassigned seats from the subscription. This will decrease the total
       * subscription quantity if there are are unassigned seats.
       */
      remove_unassigned_seats?: Array<SeatUpdates.RemoveUnassignedSeat>;
    }

    export namespace SeatUpdates {
      export interface AddSeatID {
        seat_ids: Array<string>;

        /**
         * Assigned seats will be added/removed starting at this date.
         */
        starting_at: string;
      }

      export interface AddUnassignedSeat {
        /**
         * The number of unassigned seats on the subscription will increase/decrease by
         * this delta. Must be greater than 0.
         */
        quantity: number;

        /**
         * Unassigned seats will be updated starting at this date.
         */
        starting_at: string;
      }

      export interface RemoveSeatID {
        seat_ids: Array<string>;

        /**
         * Assigned seats will be added/removed starting at this date.
         */
        starting_at: string;
      }

      export interface RemoveUnassignedSeat {
        /**
         * The number of unassigned seats on the subscription will increase/decrease by
         * this delta. Must be greater than 0.
         */
        quantity: number;

        /**
         * Unassigned seats will be updated starting at this date.
         */
        starting_at: string;
      }
    }
  }
}

export interface ContractEditCommitParams {
  /**
   * ID of the commit to edit
   */
  commit_id: string;

  /**
   * ID of the customer whose commit is being edited
   */
  customer_id: string;

  access_schedule?: ContractEditCommitParams.AccessSchedule;

  /**
   * Which contracts the customer-level commit applies to. If set to null, the commit
   * applies to all of the customer's contracts. This field cannot be edited for
   * POSTPAID commits or contract-level commits.
   */
  applicable_contract_ids?: Array<string> | null;

  /**
   * Which products the commit applies to. If applicable_product_ids,
   * applicable_product_tags or specifiers are not provided, the commit applies to
   * all products.
   */
  applicable_product_ids?: Array<string> | null;

  /**
   * Which tags the commit applies to. If applicable_product_ids,
   * applicable_product_tags or specifiers are not provided, the commit applies to
   * all products.
   */
  applicable_product_tags?: Array<string> | null;

  /**
   * Updated description for the commit
   */
  description?: string;

  /**
   * Optional configuration for commit hierarchy access control
   */
  hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

  /**
   * ID of contract to use for invoicing
   */
  invoice_contract_id?: string;

  invoice_schedule?: ContractEditCommitParams.InvoiceSchedule;

  /**
   * Updated name for the commit
   */
  name?: string;

  /**
   * If multiple commits are applicable, the one with the lower priority will apply
   * first. To consume credits and commits in earliest-expiration-first order, see
   * [Controlling the order credits are consumed](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/prioritization-rules#controlling-the-order-credits-are-consumed).
   */
  priority?: number | null;

  product_id?: string;

  /**
   * If provided, updates the commit to use the specified rate type for current and
   * future invoices. Previously finalized invoices will need to be voided and
   * regenerated to reflect the rate type change.
   */
  rate_type?: 'LIST_RATE' | 'COMMIT_RATE';

  /**
   * List of filters that determine what kind of customer usage draws down a commit
   * or credit. A customer's usage needs to meet the condition of at least one of the
   * specifiers to contribute to a commit's or credit's drawdown. This field cannot
   * be used together with `applicable_product_ids` or `applicable_product_tags`.
   * Instead, to target usage by product or product tag, pass those values in the
   * body of `specifiers`.
   */
  specifiers?: Array<Shared.CommitSpecifierInput> | null;
}

export namespace ContractEditCommitParams {
  export interface AccessSchedule {
    add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

    remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

    update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
  }

  export namespace AccessSchedule {
    export interface AddScheduleItem {
      amount: number;

      ending_before: string;

      starting_at: string;
    }

    export interface RemoveScheduleItem {
      id: string;
    }

    export interface UpdateScheduleItem {
      id: string;

      amount?: number;

      ending_before?: string;

      starting_at?: string;
    }
  }

  export interface InvoiceSchedule {
    add_schedule_items?: Array<InvoiceSchedule.AddScheduleItem>;

    /**
     * Updated fiat minor units (for example, USD cents) charged per unused native
     * unit. Omit to retain the current rate when editing quantity or dates. Only
     * supported for quantity postpaid commits; omit invoice item amounts, quantities,
     * and unit prices.
     */
    quantity_to_fiat_conversion_rate?: number;

    remove_schedule_items?: Array<InvoiceSchedule.RemoveScheduleItem>;

    update_schedule_items?: Array<InvoiceSchedule.UpdateScheduleItem>;
  }

  export namespace InvoiceSchedule {
    export interface AddScheduleItem {
      timestamp: string;

      amount?: number;

      quantity?: number;

      unit_price?: number;
    }

    export interface RemoveScheduleItem {
      id: string;
    }

    export interface UpdateScheduleItem {
      id: string;

      amount?: number;

      quantity?: number;

      timestamp?: string;

      unit_price?: number;
    }
  }
}

export interface ContractEditCreditParams {
  /**
   * ID of the credit to edit
   */
  credit_id: string;

  /**
   * ID of the customer whose credit is being edited
   */
  customer_id: string;

  access_schedule?: ContractEditCreditParams.AccessSchedule;

  /**
   * Which contracts the customer-level credit applies to. If set to null, the credit
   * applies to all of the customer's contracts. This field cannot be set on a
   * contract-level credit.
   */
  applicable_contract_ids?: Array<string> | null;

  /**
   * Which products the credit applies to. If both applicable_product_ids and
   * applicable_product_tags are not provided, the credit applies to all products.
   */
  applicable_product_ids?: Array<string> | null;

  /**
   * Which tags the credit applies to. If both applicable_product_ids and
   * applicable_product_tags are not provided, the credit applies to all products.
   */
  applicable_product_tags?: Array<string> | null;

  /**
   * Updated description for the credit
   */
  description?: string;

  /**
   * Optional configuration for credit hierarchy access control
   */
  hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

  /**
   * Updated name for the credit
   */
  name?: string;

  /**
   * If multiple commits are applicable, the one with the lower priority will apply
   * first. To consume credits and commits in earliest-expiration-first order, see
   * [Controlling the order credits are consumed](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/prioritization-rules#controlling-the-order-credits-are-consumed).
   */
  priority?: number | null;

  product_id?: string;

  /**
   * If provided, updates the credit to use the specified rate type for current and
   * future invoices. Previously finalized invoices will need to be voided and
   * regenerated to reflect the rate type change.
   */
  rate_type?: 'LIST_RATE' | 'COMMIT_RATE';

  /**
   * List of filters that determine what kind of customer usage draws down a commit
   * or credit. A customer's usage needs to meet the condition of at least one of the
   * specifiers to contribute to a commit's or credit's drawdown. This field cannot
   * be used together with `applicable_product_ids` or `applicable_product_tags`.
   * Instead, to target usage by product or product tag, pass those values in the
   * body of `specifiers`.
   */
  specifiers?: Array<Shared.CommitSpecifierInput> | null;
}

export namespace ContractEditCreditParams {
  export interface AccessSchedule {
    add_schedule_items?: Array<AccessSchedule.AddScheduleItem>;

    remove_schedule_items?: Array<AccessSchedule.RemoveScheduleItem>;

    update_schedule_items?: Array<AccessSchedule.UpdateScheduleItem>;
  }

  export namespace AccessSchedule {
    export interface AddScheduleItem {
      amount: number;

      ending_before: string;

      starting_at: string;
    }

    export interface RemoveScheduleItem {
      id: string;
    }

    export interface UpdateScheduleItem {
      id: string;

      amount?: number;

      ending_before?: string;

      starting_at?: string;
    }
  }
}

export interface ContractGetEditHistoryParams {
  contract_id: string;

  customer_id: string;
}

export declare namespace Contracts {
  export {
    type ContractRetrieveResponse as ContractRetrieveResponse,
    type ContractEditResponse as ContractEditResponse,
    type ContractEditCommitResponse as ContractEditCommitResponse,
    type ContractEditCreditResponse as ContractEditCreditResponse,
    type ContractGetEditHistoryResponse as ContractGetEditHistoryResponse,
    type ContractRetrieveParams as ContractRetrieveParams,
    type ContractListParams as ContractListParams,
    type ContractEditParams as ContractEditParams,
    type ContractEditCommitParams as ContractEditCommitParams,
    type ContractEditCreditParams as ContractEditCreditParams,
    type ContractGetEditHistoryParams as ContractGetEditHistoryParams,
  };
}

export { type ContractV2sBodyCursorPageCursorField };
