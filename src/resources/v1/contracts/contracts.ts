// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import { ContractsBodyCursorPageCursorField } from '../../shared';
import * as NamedSchedulesAPI from './named-schedules';
import {
  NamedScheduleRetrieveParams,
  NamedScheduleRetrieveResponse,
  NamedScheduleUpdateParams,
  NamedSchedules,
} from './named-schedules';
import * as ProductsAPI from './products';
import {
  ProductArchiveParams,
  ProductArchiveResponse,
  ProductCreateParams,
  ProductCreateResponse,
  ProductListItemState,
  ProductListParams,
  ProductListResponse,
  ProductListResponsesCursorPage,
  ProductRetrieveParams,
  ProductRetrieveResponse,
  ProductUpdateParams,
  ProductUpdateResponse,
  Products,
  QuantityConversion,
  QuantityRounding,
} from './products';
import * as InvoicesAPI from '../customers/invoices';
import * as RateCardsAPI from './rate-cards/rate-cards';
import {
  RateCardArchiveParams,
  RateCardArchiveResponse,
  RateCardCreateParams,
  RateCardCreateResponse,
  RateCardListParams,
  RateCardListResponse,
  RateCardListResponsesCursorPage,
  RateCardRetrieveParams,
  RateCardRetrieveRateScheduleParams,
  RateCardRetrieveRateScheduleResponse,
  RateCardRetrieveResponse,
  RateCardUpdateParams,
  RateCardUpdateResponse,
  RateCards,
} from './rate-cards/rate-cards';
import { APIPromise } from '../../../core/api-promise';
import {
  BodyCursorPage,
  BodyCursorPageCursorField,
  type BodyCursorPageCursorFieldParams,
  type BodyCursorPageParams,
  PagePromise,
} from '../../../core/pagination';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';

export class Contracts extends APIResource {
  products: ProductsAPI.Products = new ProductsAPI.Products(this._client);
  rateCards: RateCardsAPI.RateCards = new RateCardsAPI.RateCards(this._client);
  namedSchedules: NamedSchedulesAPI.NamedSchedules = new NamedSchedulesAPI.NamedSchedules(this._client);

  /**
   * Contracts define a customer's products, pricing, discounts, access duration, and
   * billing configuration. Contracts serve as the central billing agreement for both
   * PLG and Enterprise customers. You can automatically grant customers access to
   * your products and services directly from your product or CRM.
   *
   * ### Use this endpoint to:
   *
   * - PLG onboarding: Automatically provision new self-serve customers with
   *   contracts when they sign up.
   * - Enterprise sales: Push negotiated contracts from Salesforce with custom
   *   pricing and commitments
   * - Promotional pricing: Implement time-limited discounts and free trials through
   *   overrides
   *
   * ### Key components:
   *
   * #### Contract Term and Billing Schedule
   *
   * - Set contract duration using `starting_at` and `ending_before` fields. PLG
   *   contracts typically use perpetual agreements (no end date), while Enterprise
   *   contracts have fixed end dates which can be edited over time in the case of
   *   co-term upsells.
   *
   * #### Rate Card
   *
   * If you are offering usage based pricing, you can set a rate card for the
   * contract to reference through `rate_card_id` or `rate_card_alias`. The rate card
   * is a store of all of your usage based products and their centralized pricing.
   * Any new products or price changes on the rate card can be set to automatically
   * propagate to all associated contracts - this ensures consistent pricing and
   * product launches flow to contracts without manual updates and migrations. The
   * `usage_statement_schedule` determines the cadence on which Metronome will
   * finalize a usage invoice for the customer. This defaults to monthly on the 1st,
   * with options for custom dates, quarterly, or annual cadences. Note: Most usage
   * based billing companies align usage statements to be evaluated aligned to the
   * first of the month. Read more about
   * [Rate Cards](https://docs.metronome.com/pricing-packaging/create-manage-rate-cards/).
   *
   * #### Overrides and discounts
   *
   * Customize pricing on the contract through time-bounded overrides that can target
   * specific products, product families, or complex usage scenarios. Overrides
   * enable two key capabilities:
   *
   * - Discounts: Apply percentage discounts, fixed rate reductions, or
   *   quantity-based pricing tiers
   * - Entitlements: Provide special pricing or access to specific products for
   *   negotiated deals
   *
   * Read more about
   * [Contract Overrides](https://docs.metronome.com/manage-product-access/add-contract-override/).
   *
   * #### Commits and Credits
   *
   * Using commits, configure prepaid or postpaid spending commitments where
   * customers promise to spend a certain amount over the contract period paid in
   * advance or in arrears. Use credits to provide free spending allowances. Under
   * the hood these are the same mechanisms, however, credits are typically offered
   * for free (SLA or promotional) or as a part of an allotment associated with a
   * Subscription.
   *
   * In Metronome, you can set commits and credits to only be applicable for a subset
   * of usage. Use `applicable_product_ids` or `applicable_product_tags` to create
   * product or product-family specific commits or credits, or you can build complex
   * boolean logic specifiers to target usage based on pricing and presentation group
   * values using `override_specifiers`.
   *
   * These objects can also also be configured to have a recurrence schedule to
   * easily model customer packaging which includes recurring monthly or quarterly
   * allotments.
   *
   * Commits support rollover settings (`rollover_fraction`) to transfer unused
   * balances between contract periods, either entirely or as a percentage.
   *
   * Read more about
   * [Credits and Commits](https://docs.metronome.com/pricing-packaging/apply-credits-commits/).
   *
   * #### Subscriptions
   *
   * You can add a fixed recurring charge to a contract, like monthly licenses or
   * seat-based fees, using the subscription charge. Subscription charges are defined
   * on your rate card and you can select which subscription is applicable to add to
   * each contract. When you add a subscription to a contract you need to:
   *
   * - Define whether the subscription is paid for in-advance or in-arrears
   *   (`collection_schedule`)
   * - Define the proration behavior (`proration`)
   * - Specify an initial quantity (`initial_quantity`)
   * - Define which subscription rate on the rate card should be used
   *   (`subscription_rate`)
   *
   * Read more about
   * [Subscriptions](https://docs.metronome.com/manage-product-access/create-subscription/).
   *
   * #### Scheduled Charges
   *
   * Set up one-time, recurring, or entirely custom charges that occur on specific
   * dates, separate from usage-based billing or commitments. These can be used to
   * model non-recurring platform charges or professional services.
   *
   * #### Threshold Billing
   *
   * Metronome allows you to configure automatic billing triggers when customers
   * reach spending thresholds to prevent fraud and manage risk. You can use
   * `spend_threshold_configuration` to trigger an invoice to cover current charges
   * whenever the threshold is reached or you can ensure the customer maintains a
   * minimum prepaid balance using the `prepaid_balance_configuration`.
   *
   * Read more about
   * [Spend Threshold](https://docs.metronome.com/manage-product-access/spend-thresholds/)
   * and
   * [Prepaid Balance Thresholds](https://docs.metronome.com/manage-product-access/prepaid-balance-thresholds/).
   *
   * ### Usage guidelines:
   *
   * - You can always
   *   [Edit Contracts](https://docs.metronome.com/manage-product-access/edit-contract/)
   *   after it has been created, using the `editContract` endpoint. Metronome keeps
   *   track of all edits, both in the audit log and over the `getEditHistory`
   *   endpoint.
   * - Customers in Metronome can have multiple concurrent contracts at one time. Use
   *   `usage_filters` to route the correct usage to each contract.
   *   [Read more about usage filters](https://docs.metronome.com/manage-product-access/provision-customer/#create-a-usage-filter).
   *
   * @example
   * ```ts
   * const contract = await client.v1.contracts.create({
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   starting_at: '2020-01-01T00:00:00.000Z',
   *   billing_provider_configuration: {
   *     billing_provider: 'stripe',
   *     delivery_method: 'direct_to_billing_provider',
   *   },
   *   rate_card_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   * });
   * ```
   */
  create(body: ContractCreateParams, options?: RequestOptions): APIPromise<ContractCreateResponse> {
    return this._client.post('/v1/contracts/create', { body, ...options });
  }

  /**
   * This is the v1 endpoint to get a contract. New clients should implement using
   * the v2 endpoint.
   *
   * @example
   * ```ts
   * const contract = await client.v1.contracts.retrieve({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   * });
   * ```
   */
  retrieve(body: ContractRetrieveParams, options?: RequestOptions): APIPromise<ContractRetrieveResponse> {
    return this._client.post('/v1/contracts/get', { body, ...options });
  }

  /**
   * Retrieves a page of contracts for a specific customer, including pricing, terms,
   * credits, and commitments. Use this to view a customer's contract history and
   * current agreements for billing management. Returns contract details with
   * optional ledgers and balance information.
   *
   * ### Usage guidelines:
   *
   * - Pagination: Results are limited to 20 contracts per page; use 'cursor' for
   *   more
   *
   * ⚠️ Note: This is the legacy v1 endpoint - new integrations should use the v2
   * endpoint for enhanced features.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const contract of client.v1.contracts.list({
   *   customer_id: '9b85c1c1-5238-4f2a-a409-61412905e1e1',
   * })) {
   *   // ...
   * }
   * ```
   */
  list(
    body: ContractListParams,
    options?: RequestOptions,
  ): PagePromise<ContractsBodyCursorPageCursorField, Shared.Contract> {
    return this._client.getAPIList('/v1/contracts/list', BodyCursorPageCursorField<Shared.Contract>, {
      body,
      method: 'post',
      ...options,
    });
  }

  /**
   * Manually adjust the available balance on a commit or credit. This entry is
   * appended to the commit ledger as a new event. Optionally include a description
   * that provides the reasoning for the entry.
   *
   * ### Use this endpoint to:
   *
   * - Address incorrect usage burn-down caused by malformed usage or invalid config
   * - Decrease available balance to account for outages where usage may have not
   *   been tracked or sent to Metronome
   * - Issue credits to customers in the form of increased balance on existing commit
   *   or credit
   *
   * ### Usage guidelines:
   *
   * Manual ledger entries can be extremely useful for resolving discrepancies in
   * Metronome. However, most corrections to inaccurate billings can be modified
   * upstream of the commit, whether that is via contract editing, rate editing, or
   * other actions that cause an invoice to be recalculated.
   *
   * @example
   * ```ts
   * await client.v1.contracts.addManualBalanceEntry({
   *   id: '6162d87b-e5db-4a33-b7f2-76ce6ead4e85',
   *   amount: -1000,
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   reason: 'Reason for entry',
   *   segment_id: '66368e29-3f97-4d15-a6e9-120897f0070a',
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   * });
   * ```
   */
  addManualBalanceEntry(
    body: ContractAddManualBalanceEntryParams,
    options?: RequestOptions,
  ): APIPromise<void> {
    return this._client.post('/v1/contracts/addManualBalanceLedgerEntry', {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Amendments will be replaced by Contract editing. New clients should implement
   * using the `editContract` endpoint. Read more about the migration to contract
   * editing [here](/guides/implement-metronome/migrate-amendments-to-edits/) and
   * contact us via the [Metronome support portal](https://app.metronome.com/support)
   * for more details. Once contract editing is enabled, access to this endpoint will
   * be removed.
   *
   * @example
   * ```ts
   * const response = await client.v1.contracts.amend({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   starting_at: '2020-01-01T00:00:00.000Z',
   * });
   * ```
   */
  amend(body: ContractAmendParams, options?: RequestOptions): APIPromise<ContractAmendResponse> {
    return this._client.post('/v1/contracts/amend', { body, ...options });
  }

  /**
   * Permanently end and archive a contract along with all its terms. Any draft
   * invoices will be canceled, and all upcoming scheduled invoices will be
   * voided–also all finalized invoices can optionally be voided. Use this in the
   * event a contract was incorrectly created and needed to be removed from a
   * customer.
   *
   * #### Impact on commits and credits:
   *
   * When archiving a contract, all associated commits and credits are also archived.
   * For prepaid commits with active segments, Metronome automatically generates
   * expiration ledger entries to close out any remaining balances, ensuring accurate
   * accounting of unused prepaid amounts. These ledger entries will appear in the
   * commit's transaction history with type `PREPAID_COMMIT_EXPIRATION`.
   *
   * #### Archived contract visibility:
   *
   * Archived contracts remain accessible for historical reporting and audit
   * purposes. They can be retrieved using the `ListContracts` endpoint by setting
   * the `include_archived` parameter to `true` or in the Metronome UI when the "Show
   * archived" option is enabled.
   *
   * @example
   * ```ts
   * const response = await client.v1.contracts.archive({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   void_invoices: true,
   * });
   * ```
   */
  archive(body: ContractArchiveParams, options?: RequestOptions): APIPromise<ContractArchiveResponse> {
    return this._client.post('/v1/contracts/archive', { body, ...options });
  }

  /**
   * Create historical usage invoices for past billing periods on specific contracts.
   * Use this endpoint to generate retroactive invoices with custom usage line items,
   * quantities, and date ranges. Supports preview mode to validate invoice data
   * before creation. Ideal for billing migrations or correcting past billing
   * periods.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.contracts.createHistoricalInvoices({
   *     invoices: [
   *       {
   *         customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *         contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *         credit_type_id:
   *           '2714e483-4ff1-48e4-9e25-ac732e8f24f2',
   *         inclusive_start_date: '2020-01-01T00:00:00.000Z',
   *         exclusive_end_date: '2020-02-01T00:00:00.000Z',
   *         issue_date: '2020-02-01T00:00:00.000Z',
   *         usage_line_items: [
   *           {
   *             product_id:
   *               'f14d6729-6a44-4b13-9908-9387f1918790',
   *             inclusive_start_date:
   *               '2020-01-01T00:00:00.000Z',
   *             exclusive_end_date: '2020-02-01T00:00:00.000Z',
   *             quantity: 100,
   *           },
   *         ],
   *       },
   *     ],
   *     preview: false,
   *   });
   * ```
   */
  createHistoricalInvoices(
    body: ContractCreateHistoricalInvoicesParams,
    options?: RequestOptions,
  ): APIPromise<ContractCreateHistoricalInvoicesResponse> {
    return this._client.post('/v1/contracts/createHistoricalInvoices', { body, ...options });
  }

  /**
   * Retrieve the combined current balance across any grouping of credits and commits
   * for a customer in a single API call.
   *
   * - Display real-time available balance to customers in billing dashboards
   * - Build finance dashboards showing credit utilization across customer segments
   * - Validate expected vs. actual balance during billing reconciliation
   *
   * ### Key response fields:
   *
   * - `balance`: The combined net balance available to use at this moment across all
   *   matching commits and credits
   * - `credit_type_id`: The credit type (fiat or custom pricing unit) the balance is
   *   denominated in
   *
   * ### Filtering options:
   *
   * Balance filters allow you to scope the calculation to specific subsets of
   * commits and credits. When using multiple filter objects, they are OR'd together
   * — if a commit or credit matches any filter, it's included in the net balance.
   * Within a single filter object, all specified conditions are AND'd together.
   *
   * - **Balance types**: Include any combination of `PREPAID_COMMIT`,
   *   `POSTPAID_COMMIT`, and `CREDIT` (e.g., `["PREPAID_COMMIT", "CREDIT"]` to
   *   exclude postpaid commits). If not specified, all balance types are included.
   * - **Specific IDs**: Target exact commit or credit IDs for precise balance
   *   queries
   * - **Custom fields**: Filter by custom field key-value pairs; when multiple pairs
   *   are provided, commits must match all of them
   *
   * **Example**: To get the balance of all free-trial credits OR all
   * signup-promotion commits, you'd pass two filter objects — one filtering for
   * CREDIT with custom field campaign: free-trial, and another filtering for
   * PREPAID_COMMIT with custom field campaign: signup-promotion.
   *
   * ### Usage guidelines:
   *
   * - **Balance ledger details**: Use the
   *   [listBalances](https://docs.metronome.com/api-reference/credits-and-commits/list-balances)
   *   endpoint instead to understand detailed ledger drawdowns for each individual
   *   balance
   * - **Draft invoice handling**: Use `invoice_inclusion_mode` to control whether
   *   pending draft invoice deductions are included (`FINALIZED_AND_DRAFT`, the
   *   default) or excluded (`FINALIZED`) from the balance calculation
   * - **Account hierarchies**: When querying a child customer, shared commits from
   *   parent contracts are not included — query the parent customer directly to see
   *   shared commit balances
   * - **Negative balances**: Manual ledger entries can cause negative segment
   *   balances; these are treated as zero when calculating the net balance
   * - **Credit types**: If `credit_type_id` is not specified, the balance defaults
   *   to USD (cents)
   *
   * @example
   * ```ts
   * const response = await client.v1.contracts.getNetBalance({
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   credit_type_id: '2714e483-4ff1-48e4-9e25-ac732e8f24f2',
   *   filters: [
   *     {
   *       balance_types: ['CREDIT'],
   *       custom_fields: { campaign: 'free-trial' },
   *     },
   *     {
   *       balance_types: ['PREPAID_COMMIT', 'POSTPAID_COMMIT'],
   *       custom_fields: { campaign: 'signup-promotion' },
   *     },
   *   ],
   * });
   * ```
   */
  getNetBalance(
    body: ContractGetNetBalanceParams,
    options?: RequestOptions,
  ): APIPromise<ContractGetNetBalanceResponse> {
    return this._client.post('/v1/contracts/customerBalances/getNetBalance', { body, ...options });
  }

  /**
   * Get the history of subscription seats schedule over time for a given
   * `subscription_id`. This endpoint provides information about seat assignments and
   * total quantities for different time periods, allowing you to track how seat
   * assignments have changed over time.
   *
   * ### Use this endpoint to:
   *
   * - Track changes to seat assignments over time
   * - Get seat schedule for a specific date using the `covering_date` parameter
   * - Get seat schedule history with optional date range filtering using
   *   `starting_at` and `ending_before`
   *
   * ### Key response fields:
   *
   * - data: array of seat schedule entries with time periods, quantity, and
   *   assignments
   * - next_page: cursor for pagination to retrieve additional results
   *
   * ### Usage guidelines:
   *
   * - Use `covering_date` to get the active seats for a specific point in time.
   *   `covering_date` cannot be used with `starting_at` or `ending_before`.
   * - Use `starting_at` and `ending_before` to filter results by time range.
   *   `starting_at` and `ending_before` cannot be used with `covering_date`.
   * - Maximum limit is 10 seat schedule entries per request
   * - Results are ordered by `starting_at` timestamp
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.contracts.getSubscriptionSeatsHistory({
   *     contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *     customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *     subscription_id: '1a824d53-bde6-4d82-96d7-6347ff227d5c',
   *     covering_date: '2024-01-15T00:00:00.000Z',
   *     limit: 10,
   *   });
   * ```
   */
  getSubscriptionSeatsHistory(
    body: ContractGetSubscriptionSeatsHistoryParams,
    options?: RequestOptions,
  ): APIPromise<ContractGetSubscriptionSeatsHistoryResponse> {
    return this._client.post('/v1/contracts/getSubscriptionSeatsHistory', { body, ...options });
  }

  /**
   * Get the current payment and invoice status for a payment-gated subscription.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.contracts.getSubscriptionStatus({
   *     contract_id: 'da4fe8ae-3f52-4bca-aadb-1ac21fbaaa2a',
   *     customer_id: '0353d10f-9f86-4efb-aeb2-8f207bdfdb4c',
   *     subscription_id: '2c92a8fa-8c44-4f24-a583-43c447735f62',
   *   });
   * ```
   */
  getSubscriptionStatus(
    body: ContractGetSubscriptionStatusParams,
    options?: RequestOptions,
  ): APIPromise<ContractGetSubscriptionStatusResponse> {
    return this._client.post('/v1/subscriptions/getStatus', { body, ...options });
  }

  /**
   * Retrieve a comprehensive view of all available balances (commits and credits)
   * for a customer. This endpoint provides real-time visibility into prepaid funds,
   * postpaid commitments, promotional credits, and other balance types that can
   * offset usage charges, helping you build transparent billing experiences.
   *
   * ### Use this endpoint to:
   *
   * - Display current available balances in customer dashboards
   * - Verify available funds before approving high-usage operations
   * - Generate balance reports for finance teams
   * - Filter balances by contract or date ranges
   *
   * ### Key response fields:
   *
   * An array of balance objects (all credits and commits) containing:
   *
   * - Balance details: Current available amount for each commit or credit
   * - Metadata: Product associations, priorities, applicable date ranges
   * - Optional ledger entries: Detailed transaction history (if
   *   `include_ledgers=true`)
   * - Balance calculations: Including pending transactions and future-dated entries
   * - Custom fields: Any additional metadata attached to balances
   *
   * ### Usage guidelines:
   *
   * - Use the
   *   [getNetBalance](https://docs.metronome.com/api-reference/credits-and-commits/get-the-net-balance-of-a-customer)
   *   endpoint to retrieve a single combined current balance
   * - Date filtering: Use `effective_before` to include only balances with access
   *   before a specific date (exclusive)
   * - Set `include_balance=true` for calculated balance amounts on each commit or
   *   credit
   * - Set `include_ledgers=true` for full transaction history
   * - Set `include_contract_balances = true` to see contract level balances
   * - Balance logic: Reflects currently accessible amounts, excluding expired/future
   *   segments
   * - Manual adjustments: Includes all manual ledger entries, even future-dated ones
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const contractListBalancesResponse of client.v1.contracts.listBalances(
   *   {
   *     customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *     id: '6162d87b-e5db-4a33-b7f2-76ce6ead4e85',
   *     include_ledgers: true,
   *   },
   * )) {
   *   // ...
   * }
   * ```
   */
  listBalances(
    body: ContractListBalancesParams,
    options?: RequestOptions,
  ): PagePromise<ContractListBalancesResponsesBodyCursorPage, ContractListBalancesResponse> {
    return this._client.getAPIList(
      '/v1/contracts/customerBalances/list',
      BodyCursorPage<ContractListBalancesResponse>,
      { body, method: 'post', ...options },
    );
  }

  /**
   * Retrieve detailed balance for seat-based credits and commits from the contract's
   * subscriptions, broken down by individual seats.
   *
   * ### Use this endpoint to:
   *
   * - Display per-seat balance information in customer dashboards
   * - Filter balance data by subscription or specific seats
   *
   * ### Key response fields:
   *
   * An array of seat balance objects containing:
   *
   * - Seat id
   * - Balance: current total balance across all commits and credits
   *
   * ### Usage guidelines:
   *
   * - Date filtering: use `covering_date` OR `starting_at`/`ending_before` to filter
   *   balance data by time range
   * - Set `include_credits_and_commits=true` for detailed commits and credits
   *   breakdown per seat
   * - Set `include_ledgers=true` for detailed transaction history per commit/credit
   *   per seat
   *
   * @example
   * ```ts
   * const response = await client.v1.contracts.listSeatBalances(
   *   {
   *     contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *     customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *     covering_date: '2024-03-01T00:00:00.000Z',
   *     include_credits_and_commits: true,
   *     include_ledgers: true,
   *     limit: 25,
   *     subscription_ids: [
   *       '8deed800-1b7a-495d-a207-6c52bac54dc9',
   *     ],
   *   },
   * );
   * ```
   */
  listSeatBalances(
    body: ContractListSeatBalancesParams,
    options?: RequestOptions,
  ): APIPromise<ContractListSeatBalancesResponse> {
    return this._client.post('/v1/contracts/seatBalances/list', { body, ...options });
  }

  /**
   * For a specific customer and contract, get the rates at a specific point in time.
   * This endpoint takes the contract's rate card into consideration, including
   * scheduled changes. It also takes into account overrides on the contract.
   *
   * For example, if you want to show your customer a summary of the prices they are
   * paying, inclusive of any negotiated discounts or promotions, use this endpoint.
   * This endpoint only returns rates that are entitled.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.contracts.retrieveRateSchedule({
   *     contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *     customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *     at: '2020-01-01T00:00:00.000Z',
   *     selectors: [
   *       {
   *         product_id: 'd6300dbb-882e-4d2d-8dec-5125d16b65d0',
   *         partial_pricing_group_values: {
   *           region: 'us-west-2',
   *           cloud: 'aws',
   *         },
   *       },
   *     ],
   *   });
   * ```
   */
  retrieveRateSchedule(
    params: ContractRetrieveRateScheduleParams,
    options?: RequestOptions,
  ): APIPromise<ContractRetrieveRateScheduleResponse> {
    const { limit, next_page, ...body } = params;
    return this._client.post('/v1/contracts/getContractRateSchedule', {
      query: { limit, next_page },
      body,
      ...options,
    });
  }

  /**
   * Get the history of subscription quantities and prices over time for a given
   * `subscription_id`. This endpoint can be used to power an in-product experience
   * where you show a customer their historical changes to seat count. Future changes
   * are not included in this endpoint - use the `getContract` endpoint to view the
   * future scheduled changes to a subscription's quantity.
   *
   * Subscriptions are used to model fixed recurring fees as well as seat-based
   * recurring fees. To model changes to the number of seats in Metronome, you can
   * increment or decrement the quantity on a subscription at any point in the past
   * or future.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.contracts.retrieveSubscriptionQuantityHistory(
   *     {
   *       contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *       customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *       subscription_id:
   *         '1a824d53-bde6-4d82-96d7-6347ff227d5c',
   *     },
   *   );
   * ```
   */
  retrieveSubscriptionQuantityHistory(
    body: ContractRetrieveSubscriptionQuantityHistoryParams,
    options?: RequestOptions,
  ): APIPromise<ContractRetrieveSubscriptionQuantityHistoryResponse> {
    return this._client.post('/v1/contracts/getSubscriptionQuantityHistory', { body, ...options });
  }

  /**
   * Create a new scheduled invoice for Professional Services terms on a contract.
   * This endpoint's availability is dependent on your client's configuration.
   *
   * @example
   * ```ts
   * const response =
   *   await client.v1.contracts.scheduleProServicesInvoice({
   *     contract_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     customer_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *     issued_at: '2019-12-27T18:11:19.117Z',
   *     line_items: [
   *       {
   *         professional_service_id:
   *           '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
   *       },
   *     ],
   *   });
   * ```
   */
  scheduleProServicesInvoice(
    body: ContractScheduleProServicesInvoiceParams,
    options?: RequestOptions,
  ): APIPromise<ContractScheduleProServicesInvoiceResponse> {
    return this._client.post('/v1/contracts/scheduleProServicesInvoice', { body, ...options });
  }

  /**
   * If a customer has multiple contracts with overlapping rates, the usage filter
   * routes usage to the appropriate contract based on a predefined group key.
   *
   * As an example, imagine you have a customer associated with two projects. Each
   * project is associated with its own contract. You can create a usage filter with
   * group key `project_id` on each contract, and route usage for `project_1` to the
   * first contract and `project_2` to the second contract.
   *
   * ### Use this endpoint to:
   *
   * - Support enterprise contracting scenarios where multiple contracts are
   *   associated to the same customer with the same rates.
   * - Update the usage filter associated with the contract over time.
   *
   * ### Usage guidelines:
   *
   * To use usage filters, the `group_key` must be defined on the billable metrics
   * underlying the rate card on the contracts.
   *
   * @example
   * ```ts
   * await client.v1.contracts.setUsageFilter({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   group_key: 'business_subscription_id',
   *   group_values: ['ID-1', 'ID-2'],
   *   starting_at: '2020-01-01T00:00:00.000Z',
   * });
   * ```
   */
  setUsageFilter(body: ContractSetUsageFilterParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post('/v1/contracts/setUsageFilter', {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Update or add an end date to a contract. Ending a contract early will impact
   * draft usage statements, truncate any terms, and remove upcoming scheduled
   * invoices. Moving the date into the future will only extend the contract length.
   * Terms and scheduled invoices are not extended. In-advance subscriptions will not
   * be extended. Use this if a contract's end date has changed or if a perpetual
   * contract ends.
   *
   * @example
   * ```ts
   * const response = await client.v1.contracts.updateEndDate({
   *   contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
   *   customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
   *   ending_before: '2020-01-01T00:00:00.000Z',
   * });
   * ```
   */
  updateEndDate(
    body: ContractUpdateEndDateParams,
    options?: RequestOptions,
  ): APIPromise<ContractUpdateEndDateResponse> {
    return this._client.post('/v1/contracts/updateEndDate', { body, ...options });
  }
}

export type ContractListBalancesResponsesBodyCursorPage = BodyCursorPage<ContractListBalancesResponse>;

export interface ContractCreateResponse {
  data: ContractCreateResponse.Data;
}

export namespace ContractCreateResponse {
  export interface Data {
    id: string;

    /**
     * The created contract.
     */
    contract?: Data.Contract;
  }

  export namespace Data {
    /**
     * The created contract.
     */
    export interface Contract {
      id: string;

      commits: Array<Shared.Commit>;

      created_at: string;

      created_by: string;

      customer_id: string;

      overrides: Array<Shared.Override>;

      scheduled_charges: Array<Shared.ScheduledCharge>;

      starting_at: string;

      transitions: Array<Contract.Transition>;

      usage_filter: Array<Contract.UsageFilter>;

      usage_statement_schedule: Contract.UsageStatementSchedule;

      credits?: Array<Shared.Credit>;

      /**
       * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
       */
      custom_fields?: { [key: string]: string };

      customer_billing_provider_configuration?: Contract.CustomerBillingProviderConfiguration;

      ending_before?: string;

      /**
       * Indicates whether there are more items than the limit for this endpoint. Use the
       * respective list endpoints to get the full lists.
       */
      has_more?: Contract.HasMore;

      /**
       * Either a **parent** configuration with a list of children or a **child**
       * configuration with a single parent.
       */
      hierarchy_configuration?: Shared.HierarchyConfiguration;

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
       * ID of the package this contract was created from, if applicable.
       */
      package_id?: string;

      prepaid_balance_threshold_configuration?: Shared.PrepaidBalanceThresholdConfiguration;

      rate_card_id?: string;

      recurring_commits?: Array<Contract.RecurringCommit>;

      recurring_credits?: Array<Contract.RecurringCredit>;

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

      spend_threshold_configuration?: Shared.SpendThresholdConfiguration;

      /**
       * List of subscriptions on the contract.
       */
      subscriptions?: Array<Shared.Subscription>;

      /**
       * Optional uniqueness key to prevent duplicate contract creations.
       */
      uniqueness_key?: string;
    }

    export namespace Contract {
      export interface Transition {
        from_contract_id: string;

        to_contract_id: string;

        type: 'RENEWAL';
      }

      export interface UsageFilter {
        group_key: string;

        group_values: Array<string>;

        starting_at: string;

        ending_before?: string;
      }

      export interface UsageStatementSchedule {
        /**
         * Contract usage statements follow a selected cadence based on this date.
         */
        billing_anchor_date: string;

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';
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
    }
  }
}

export interface ContractRetrieveResponse {
  data: Shared.Contract;
}

export interface ContractAmendResponse {
  data: Shared.ID;
}

export interface ContractArchiveResponse {
  data: Shared.ID;
}

export interface ContractCreateHistoricalInvoicesResponse {
  data: Array<InvoicesAPI.Invoice>;
}

export interface ContractGetNetBalanceResponse {
  data: ContractGetNetBalanceResponse.Data;
}

export namespace ContractGetNetBalanceResponse {
  export interface Data {
    /**
     * The combined net balance that the customer has access to use at this moment
     * across all pertinent commits and credits.
     */
    balance: number;

    /**
     * This ID identifies the credit type for the balance. The credit type can be fiat
     * or a custom pricing unit. Quantity-based balances return the null credit type
     * UUID.
     */
    credit_type_id: string;
  }
}

export interface ContractGetSubscriptionSeatsHistoryResponse {
  data: Array<ContractGetSubscriptionSeatsHistoryResponse.Data>;

  /**
   * Cursor for the next page of results
   */
  next_page: string | null;
}

export namespace ContractGetSubscriptionSeatsHistoryResponse {
  export interface Data {
    /**
     * Array of seat IDs that are assigned in this period
     */
    assigned_seat_ids: Array<string>;

    /**
     * The end time of this seat schedule period (null if ongoing)
     */
    ending_before: string | null;

    /**
     * The start time of this seat schedule period
     */
    starting_at: string;

    /**
     * Total number of assigned and unassigned seats in this period
     */
    total_quantity: number;
  }
}

export interface ContractGetSubscriptionStatusResponse {
  data: ContractGetSubscriptionStatusResponse.Data;
}

export namespace ContractGetSubscriptionStatusResponse {
  export interface Data {
    id: string;

    latest_cycle_invoice: Data.LatestCycleInvoice | null;

    open_invoices: Array<Data.OpenInvoice>;

    paid_quantity: number;

    status: 'NOT_STARTED' | 'INCOMPLETE' | 'ACTIVE' | 'UNPAID' | 'ENDED';
  }

  export namespace Data {
    export interface LatestCycleInvoice {
      id: string;

      end_timestamp: string;

      external_invoice: LatestCycleInvoice.ExternalInvoice | null;

      quantity: number;

      start_timestamp: string;
    }

    export namespace LatestCycleInvoice {
      export interface ExternalInvoice {
        external_status:
          | 'DRAFT'
          | 'FINALIZED'
          | 'PAID'
          | 'PARTIALLY_PAID'
          | 'UNCOLLECTIBLE'
          | 'VOID'
          | 'DELETED'
          | 'PAYMENT_FAILED'
          | 'INVALID_REQUEST_ERROR'
          | 'SKIPPED'
          | 'SENT'
          | 'QUEUED';

        billing_provider_error?: string;

        invoice_id?: string;
      }
    }

    export interface OpenInvoice {
      id: string;

      end_timestamp: string;

      external_invoice: OpenInvoice.ExternalInvoice | null;

      quantity: number;

      reason: 'subscription_cycle' | 'subscription_quantity_update';

      start_timestamp: string;
    }

    export namespace OpenInvoice {
      export interface ExternalInvoice {
        external_status:
          | 'DRAFT'
          | 'FINALIZED'
          | 'PAID'
          | 'PARTIALLY_PAID'
          | 'UNCOLLECTIBLE'
          | 'VOID'
          | 'DELETED'
          | 'PAYMENT_FAILED'
          | 'INVALID_REQUEST_ERROR'
          | 'SKIPPED'
          | 'SENT'
          | 'QUEUED';

        billing_provider_error?: string;

        invoice_id?: string;
      }
    }
  }
}

export type ContractListBalancesResponse = Shared.Commit | Shared.Credit;

export interface ContractListSeatBalancesResponse {
  data: Array<ContractListSeatBalancesResponse.Data>;

  pagination: ContractListSeatBalancesResponse.Pagination;
}

export namespace ContractListSeatBalancesResponse {
  export interface Data {
    balances: Array<Data.Balance>;

    /**
     * The unique identifier for the seat
     */
    seat_id: string;

    /**
     * Array of commits applicable to this seat with their balances
     */
    commits?: Array<Data.Commit> | null;

    /**
     * Array of credits applicable to this seat with their balances
     */
    credits?: Array<Data.Credit>;
  }

  export namespace Data {
    export interface Balance {
      /**
       * The total balance across all commits and credits for this seat, of this credit
       * type.
       */
      balance: number;

      /**
       * This ID identifies the credit type for the balance. Quantity-based balances
       * return the null credit type UUID.
       */
      credit_type_id: string;

      /**
       * The total initial balances of all commits and credits for this seat, of this
       * credit type.
       */
      starting_balance: number;

      /**
       * Indicates how the balance is drawn down. `SPEND` deducts the dollar cost of
       * usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';
    }

    export interface Commit {
      /**
       * The commit or credit ID
       */
      id: string;

      /**
       * The current balance for this commit for this specific seat
       */
      balance: number;

      /**
       * The datetime when the commit becomes active
       */
      start_date: string;

      /**
       * Indicates how the balance is drawn down. `SPEND` deducts the dollar cost of
       * usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      /**
       * The credit type for this commit. Quantity-based commits return the null credit
       * type UUID.
       */
      credit_type_id?: string;

      /**
       * The datetime when the commit expires
       */
      end_date?: string | null;

      /**
       * Transaction history for this commit for this seat (only included if
       * include_ledgers=true)
       */
      ledger_entries?: Array<Commit.LedgerEntry>;
    }

    export namespace Commit {
      export interface LedgerEntry {
        /**
         * Amount of the ledger entry
         */
        amount: number;

        /**
         * The datetime when the ledger is created
         */
        timestamp: string;

        /**
         * Commit ledger type
         */
        type:
          | 'PREPAID_COMMIT_SEGMENT_START'
          | 'PREPAID_COMMIT_AUTOMATED_INVOICE_DEDUCTION'
          | 'PREPAID_COMMIT_ROLLOVER'
          | 'PREPAID_COMMIT_EXPIRATION'
          | 'PREPAID_COMMIT_CANCELED'
          | 'PREPAID_COMMIT_CREDITED'
          | 'PREPAID_COMMIT_MANUAL'
          | 'PREPAID_COMMIT_SEAT_BASED_ADJUSTMENT';
      }
    }

    export interface Credit {
      /**
       * The credit ID
       */
      id: string;

      /**
       * The current balance for this credit for this specific seat
       */
      balance: number;

      /**
       * The datetime when the credit becomes active
       */
      start_date: string;

      /**
       * Indicates how the balance is drawn down. `SPEND` deducts the dollar cost of
       * usage. `QUANTITY` deducts the number of units used.
       */
      access_type?: 'SPEND' | 'QUANTITY';

      /**
       * The credit type for this credit. Quantity-based credits return the null credit
       * type UUID.
       */
      credit_type_id?: string;

      /**
       * The datetime when the credit expires
       */
      end_date?: string | null;

      /**
       * Transaction history for this credit for this seat (only included if
       * include_ledgers=true)
       */
      ledger_entries?: Array<Credit.LedgerEntry>;
    }

    export namespace Credit {
      export interface LedgerEntry {
        /**
         * Amount of the ledger entry
         */
        amount: number;

        /**
         * The datetime when the ledger is created
         */
        timestamp: string;

        /**
         * Credit ledger type
         */
        type:
          | 'CREDIT_SEGMENT_START'
          | 'CREDIT_AUTOMATED_INVOICE_DEDUCTION'
          | 'CREDIT_EXPIRATION'
          | 'CREDIT_CANCELED'
          | 'CREDIT_CREDITED'
          | 'CREDIT_MANUAL'
          | 'CREDIT_SEAT_BASED_ADJUSTMENT'
          | 'CREDIT_ROLLOVER';
      }
    }
  }

  export interface Pagination {
    /**
     * Number of seats available to fetch in the next page
     */
    seats_available_for_next_page: number;

    /**
     * Number of seats included in this response
     */
    seats_included: number;

    /**
     * Token to retrieve the next page of results. Null if no more pages available
     */
    next_page?: string | null;
  }
}

export interface ContractRetrieveRateScheduleResponse {
  data: Array<ContractRetrieveRateScheduleResponse.Data>;

  next_page?: string | null;
}

export namespace ContractRetrieveRateScheduleResponse {
  export interface Data {
    entitled: boolean;

    list_rate: Shared.Rate;

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    product_custom_fields: { [key: string]: string };

    product_id: string;

    product_name: string;

    product_tags: Array<string>;

    rate_card_id: string;

    starting_at: string;

    billing_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

    /**
     * A distinct rate on the rate card. You can choose to use this rate rather than
     * list rate when consuming a credit or commit.
     */
    commit_rate?: Shared.CommitRate;

    ending_before?: string;

    override_rate?: Shared.Rate;

    pricing_group_values?: { [key: string]: string };
  }
}

export interface ContractRetrieveSubscriptionQuantityHistoryResponse {
  data: ContractRetrieveSubscriptionQuantityHistoryResponse.Data;
}

export namespace ContractRetrieveSubscriptionQuantityHistoryResponse {
  export interface Data {
    /**
     * The pricing unit for history prices when present. Otherwise prices use
     * fiat_credit_type_id.
     */
    custom_credit_type_id?: string;

    fiat_credit_type_id?: string;

    history?: Array<Data.History>;

    subscription_id?: string;
  }

  export namespace Data {
    export interface History {
      data: Array<History.Data>;

      starting_at: string;
    }

    export namespace History {
      export interface Data {
        quantity: number;

        total: number;

        unit_price: number;
      }
    }
  }
}

export interface ContractScheduleProServicesInvoiceResponse {
  data: Array<InvoicesAPI.Invoice>;
}

export interface ContractUpdateEndDateResponse {
  data: Shared.ID;
}

export interface ContractCreateParams {
  customer_id: string;

  /**
   * inclusive contract start time
   */
  starting_at: string;

  /**
   * If true, `starting_at` and `ending_before` may fall off an hour boundary (e.g.
   * 1:30 instead of 1:00). Defaults to false, which requires both to be on an hour
   * boundary.
   */
  allow_subhour_alignment?: boolean;

  /**
   * The billing provider configuration associated with a contract. Provide either an
   * ID or the provider and delivery method.
   */
  billing_provider_configuration?: ContractCreateParams.BillingProviderConfiguration;

  commits?: Array<ContractCreateParams.Commit>;

  credits?: Array<ContractCreateParams.Credit>;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  /**
   * This field's availability is dependent on your client's configuration.
   */
  discounts?: Array<ContractCreateParams.Discount>;

  /**
   * exclusive contract end time
   */
  ending_before?: string;

  hierarchy_configuration?: ContractCreateParams.HierarchyConfiguration;

  /**
   * Defaults to LOWEST_MULTIPLIER, which applies the greatest discount to list
   * prices automatically. EXPLICIT prioritization requires specifying priorities for
   * each multiplier; the one with the lowest priority value will be prioritized
   * first. If tiered overrides are used, prioritization must be explicit.
   */
  multiplier_override_prioritization?: 'LOWEST_MULTIPLIER' | 'EXPLICIT';

  name?: string;

  net_payment_terms_days?: number;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;

  overrides?: Array<ContractCreateParams.Override>;

  /**
   * Selects the package linked to the specified alias as of the contract's start
   * date. Mutually exclusive with package_id.
   */
  package_alias?: string;

  /**
   * Adjustments applied on top of the package's baseline configuration when
   * provisioning the contract.
   */
  package_customizations?: ContractCreateParams.PackageCustomizations;

  /**
   * If provided, provisions a customer on a package instead of creating a
   * traditional contract. When specified, only customer_id, starting_at, package_id,
   * uniqueness_key, transition, and custom_fields are allowed.
   */
  package_id?: string;

  prepaid_balance_threshold_configuration?: Shared.PrepaidBalanceThresholdConfiguration;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  professional_services?: Array<ContractCreateParams.ProfessionalService>;

  /**
   * Selects the rate card linked to the specified alias as of the contract's start
   * date.
   */
  rate_card_alias?: string;

  rate_card_id?: string;

  recurring_commits?: Array<ContractCreateParams.RecurringCommit>;

  recurring_credits?: Array<ContractCreateParams.RecurringCredit>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  reseller_royalties?: Array<ContractCreateParams.ResellerRoyalty>;

  /**
   * The revenue system configuration associated with a contract. Provide either an
   * ID or the provider and delivery method.
   */
  revenue_system_configuration?: ContractCreateParams.RevenueSystemConfiguration;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  salesforce_opportunity_id?: string;

  scheduled_charges?: Array<ContractCreateParams.ScheduledCharge>;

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

  spend_threshold_configuration?: Shared.SpendThresholdConfiguration;

  /**
   * Spend trackers to attach to this contract. Aliases must be unique within a
   * contract.
   */
  spend_trackers?: Array<ContractCreateParams.SpendTracker>;

  /**
   * Optional list of
   * [subscriptions](https://docs.metronome.com/manage-product-access/create-subscription/)
   * to add to the contract.
   */
  subscriptions?: Array<ContractCreateParams.Subscription>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  total_contract_value?: number;

  transition?: ContractCreateParams.Transition;

  /**
   * Prevents the creation of duplicates. If a request to create a record is made
   * with a previously used uniqueness key, a new record will not be created and the
   * request will fail with a 409 error.
   */
  uniqueness_key?: string;

  usage_filter?: Shared.BaseUsageFilter;

  usage_statement_schedule?: ContractCreateParams.UsageStatementSchedule;
}

export namespace ContractCreateParams {
  /**
   * The billing provider configuration associated with a contract. Provide either an
   * ID or the provider and delivery method.
   */
  export interface BillingProviderConfiguration {
    /**
     * Do not specify if using billing_provider_configuration_id.
     */
    billing_provider?: 'aws_marketplace' | 'azure_marketplace' | 'gcp_marketplace' | 'stripe' | 'netsuite';

    /**
     * The Metronome ID of the billing provider configuration. Use when a customer has
     * multiple configurations with the same billing provider and delivery method.
     * Otherwise, specify the billing_provider and delivery_method.
     */
    billing_provider_configuration_id?: string;

    /**
     * Do not specify if using billing_provider_configuration_id.
     */
    delivery_method?: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';
  }

  export interface Commit {
    product_id: string;

    type: 'PREPAID' | 'POSTPAID';

    /**
     * Required: Schedule for distributing the commit to the customer. For "POSTPAID"
     * commits only one schedule item is allowed. Spend access must match the invoice
     * total; quantity access specifies the committed quantity units.
     */
    access_schedule?: Commit.AccessSchedule;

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
    invoice_schedule?: Commit.InvoiceSchedule;

    /**
     * displayed on invoices
     */
    name?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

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
     * Quantity postpaid commits do not support rollover; omit this field or set it
     * to 0.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown. This field cannot
     * be used together with `applicable_product_ids` or `applicable_product_tags`.
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;

    /**
     * Optional attributes for spend tracker integration. Immutable after creation.
     */
    spend_tracker_attributes?: Commit.SpendTrackerAttributes;

    /**
     * A temporary ID for the commit that can be used to reference the commit for
     * commit specific overrides.
     */
    temporary_id?: string;
  }

  export namespace Commit {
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

      /**
       * Defaults to USD (cents) if not passed
       */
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
       * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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

  export interface Credit {
    /**
     * Schedule for distributing the credit to the customer.
     */
    access_schedule: Credit.AccessSchedule;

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
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;
  }

  export namespace Credit {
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

      /**
       * Defaults to USD (cents) if not passed
       */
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

  export interface Discount {
    product_id: string;

    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    schedule: Discount.Schedule;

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

  export namespace Discount {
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
       * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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

  export interface HierarchyConfiguration {
    parent?: HierarchyConfiguration.Parent;

    parent_behavior?: HierarchyConfiguration.ParentBehavior;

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

  export namespace HierarchyConfiguration {
    export interface Parent {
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

  export interface Override {
    /**
     * RFC 3339 timestamp indicating when the override will start applying (inclusive)
     */
    starting_at: string;

    /**
     * tags identifying products whose rates are being overridden. Cannot be used in
     * conjunction with override_specifiers.
     */
    applicable_product_tags?: Array<string>;

    /**
     * RFC 3339 timestamp indicating when the override will stop applying (exclusive)
     */
    ending_before?: string;

    entitled?: boolean;

    /**
     * Indicates whether the override should only apply to commits. Defaults to
     * `false`. If `true` you can specify relevant commits in `override_specifiers` by
     * passing `commit_ids`, `recurring_commit_ids`, or `any_commit_or_credit_ids`. If
     * you do not specify any of these fields, the override will apply when consuming
     * any prepaid commit, postpaid commit, or credit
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
    override_specifiers?: Array<Override.OverrideSpecifier>;

    /**
     * Required for OVERWRITE type.
     */
    overwrite_rate?: Override.OverwriteRate;

    /**
     * Required for EXPLICIT multiplier prioritization scheme and all TIERED overrides.
     * Under EXPLICIT prioritization, overwrites are prioritized first, and then tiered
     * and multiplier overrides are prioritized by their priority value (lowest first).
     * Must be > 0.
     */
    priority?: number;

    /**
     * ID of the product whose rate is being overridden. Cannot be used in conjunction
     * with override_specifiers.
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
    tiers?: Array<Override.Tier>;

    /**
     * Overwrites are prioritized over multipliers and tiered overrides.
     */
    type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';
  }

  export namespace Override {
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
       * Can only be used for commit specific overrides. Must be used in conjunction with
       * one of `product_id`, `product_tags`, `pricing_group_values`, or
       * `presentation_group_values`. If provided, the override will only apply to the
       * specified commits. If not provided, the override will apply to all commits.
       */
      commit_ids?: Array<string>;

      /**
       * A map of group names to values. The override will only apply to line items with
       * the specified presentation group values.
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
       * one of `product_id`, `product_tags`, `pricing_group_values`, or
       * `presentation_group_values`. If provided, the override will only apply to
       * commits created by the specified recurring commit ids.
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

  /**
   * Adjustments applied on top of the package's baseline configuration when
   * provisioning the contract.
   */
  export interface PackageCustomizations {
    /**
     * Commits added to the contract on top of the package's baseline configuration.
     * Same shape as create_contract's commits.
     */
    add_commits?: Array<PackageCustomizations.AddCommit>;

    /**
     * Credits added to the contract on top of the package's baseline configuration.
     * Same shape as create_contract's credits.
     */
    add_credits?: Array<PackageCustomizations.AddCredit>;

    /**
     * Rate overrides layered onto the contract on top of the package's baseline
     * configuration. Same shape as create_contract's overrides, except override
     * specifiers can also name commits defined on the package by template id.
     */
    add_overrides?: Array<PackageCustomizations.AddOverride>;

    /**
     * Recurring commits added to the contract on top of the package's baseline
     * configuration. Same shape as create_contract's recurring_commits, except
     * subscription_config can also name a subscription defined on the package by
     * template_subscription_id or template_subscription_alias.
     */
    add_recurring_commits?: Array<PackageCustomizations.AddRecurringCommit>;

    /**
     * Recurring credits added to the contract on top of the package's baseline
     * configuration. Same shape as create_contract's recurring_credits, except
     * subscription_config can also name a subscription defined on the package by
     * template_subscription_id or template_subscription_alias.
     */
    add_recurring_credits?: Array<PackageCustomizations.AddRecurringCredit>;

    /**
     * Scheduled charges added to the contract on top of the package's baseline
     * configuration. Same shape as create_contract's scheduled_charges.
     */
    add_scheduled_charges?: Array<PackageCustomizations.AddScheduledCharge>;

    /**
     * Spend trackers added to the contract on top of the package's baseline
     * configuration. Same shape as create_contract's spend_trackers; aliases must be
     * unique within a contract.
     */
    add_spend_trackers?: Array<PackageCustomizations.AddSpendTracker>;

    /**
     * New subscriptions added to the contract on top of the package's baseline
     * configuration. Distinct from modify_subscriptions, which adjusts subscriptions
     * defined on the package template. Same shape as create_contract's subscriptions.
     */
    add_subscriptions?: Array<PackageCustomizations.AddSubscription>;

    /**
     * Per-contract values for recurring commits defined on the package. Every template
     * recurring commit whose `anchor_date` is `CUSTOM_DATE` needs exactly one entry.
     */
    modify_recurring_commits?: Array<PackageCustomizations.ModifyRecurringCommit>;

    /**
     * Per-contract values for recurring credits defined on the package. Every template
     * recurring credit whose `anchor_date` is `CUSTOM_DATE` needs exactly one entry.
     */
    modify_recurring_credits?: Array<PackageCustomizations.ModifyRecurringCredit>;

    /**
     * Per-subscription overrides for the subscriptions defined on the package
     * template. Each entry targets one template subscription and sets its starting
     * quantity or seats.
     */
    modify_subscriptions?: Array<PackageCustomizations.ModifySubscription>;

    /**
     * Per-contract adjustments to the usage statement schedule defined on the package.
     */
    modify_usage_statement_schedule?: PackageCustomizations.ModifyUsageStatementSchedule;

    /**
     * Billing provider configuration for the contract, replacing the package's billing
     * provider. Provide either an ID or the provider and delivery method, as for
     * create_contract's billing_provider_configuration. Set
     * billing_provider_configuration_id to null to create the contract with no billing
     * provider.
     */
    set_billing_provider_configuration?: PackageCustomizations.SetBillingProviderConfiguration;

    /**
     * Prepaid balance (credit balance recharge) threshold configuration for the
     * contract, using set (create-or-replace) semantics: supply the complete
     * configuration and it replaces the package's baseline in full. Same shape as
     * create_contract's prepaid_balance_threshold_configuration.
     */
    set_prepaid_balance_threshold_configuration?: Shared.PrepaidBalanceThresholdConfiguration;

    /**
     * Spend threshold configuration for the contract, using set (create-or-replace)
     * semantics: supply the complete configuration and it replaces the package's
     * baseline in full. Same shape as create_contract's spend_threshold_configuration.
     */
    set_spend_threshold_configuration?: Shared.SpendThresholdConfiguration;
  }

  export namespace PackageCustomizations {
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
       * If multiple commits are applicable, the one with the lower priority will apply
       * first. Defaults to 100 if not specified. To consume credits and commits in
       * earliest-expiration-first order, see
       * [Controlling the order credits are consumed](https://docs.metronome.com/guides/pricing-packaging/apply-credits-and-commits/prioritization-rules#controlling-the-order-credits-are-consumed).
       */
      priority?: number;

      rate_type?: 'COMMIT_RATE' | 'LIST_RATE';

      /**
       * Fraction of unused segments that will be rolled over. Must be between 0 and 1.
       * Quantity postpaid commits do not support rollover; omit this field or set it
       * to 0.
       */
      rollover_fraction?: number;

      /**
       * List of filters that determine what kind of customer usage draws down a commit
       * or credit. A customer's usage needs to meet the condition of at least one of the
       * specifiers to contribute to a commit's or credit's drawdown. This field cannot
       * be used together with `applicable_product_ids` or `applicable_product_tags`.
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

        /**
         * Defaults to USD (cents) if not passed
         */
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
         * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

          frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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

        /**
         * Defaults to USD (cents) if not passed
         */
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

    export interface AddOverride {
      /**
       * RFC 3339 timestamp indicating when the override will start applying (inclusive)
       */
      starting_at: string;

      /**
       * tags identifying products whose rates are being overridden. Cannot be used in
       * conjunction with override_specifiers.
       */
      applicable_product_tags?: Array<string>;

      /**
       * RFC 3339 timestamp indicating when the override will stop applying (exclusive)
       */
      ending_before?: string;

      entitled?: boolean;

      /**
       * Indicates whether the override should only apply to commits. Defaults to
       * `false`. If `true` you can specify relevant commits in `override_specifiers` by
       * passing `commit_ids`, `recurring_commit_ids`, or `any_commit_or_credit_ids`. If
       * you do not specify any of these fields, the override will apply when consuming
       * any prepaid commit, postpaid commit, or credit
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
       * ID of the product whose rate is being overridden. Cannot be used in conjunction
       * with override_specifiers.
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
         * Can only be used for commit specific overrides. Must be used in conjunction with
         * one of `product_id`, `product_tags`, `pricing_group_values`, or
         * `presentation_group_values`. If provided, the override will only apply to the
         * specified commits. If not provided, the override will apply to all commits.
         */
        commit_ids?: Array<string>;

        /**
         * A map of group names to values. The override will only apply to line items with
         * the specified presentation group values.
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
         * one of `product_id`, `product_tags`, `pricing_group_values`, or
         * `presentation_group_values`. If provided, the override will only apply to
         * commits created by the specified recurring commit ids.
         */
        recurring_commit_ids?: Array<string>;

        /**
         * Can only be used for commit specific overrides. Commits, credits, recurring
         * commits, or recurring credits defined on the package, by the `id` of each
         * template returned by getPackage. Each is resolved to the term the package
         * creates on this contract and applied like `any_commit_or_credit_ids`. Cannot be
         * combined with `commit_ids`, `template_commit_ids`, `recurring_commit_ids`, or
         * `template_recurring_commit_ids`.
         */
        template_any_commit_or_credit_ids?: Array<string>;

        /**
         * Can only be used for commit specific overrides. Commits defined on the package,
         * by the `id` of each commit template returned by getPackage. Each is resolved to
         * the commit the package creates on this contract and applied like `commit_ids`;
         * credits must use `template_any_commit_or_credit_ids`.
         */
        template_commit_ids?: Array<string>;

        /**
         * Can only be used for commit specific overrides. Recurring commits defined on the
         * package, by the `id` of each recurring commit template returned by getPackage.
         * Each is resolved to the recurring commit the package creates on this contract
         * and applied like `recurring_commit_ids`; recurring credits must use
         * `template_any_commit_or_credit_ids`.
         */
        template_recurring_commit_ids?: Array<string>;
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
       * Optional configuration for recurring commit/credit hierarchy access control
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
       */
      specifiers?: Array<Shared.CommitSpecifierInput>;

      /**
       * Attach a subscription to the recurring commit/credit: a subscription added in
       * the same customization (by its temporary_id) or a subscription defined on the
       * package.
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

      /**
       * Attach a subscription to the recurring commit/credit: a subscription added in
       * the same customization (by its temporary_id) or a subscription defined on the
       * package.
       */
      export interface SubscriptionConfig {
        apply_seat_increase_config: SubscriptionConfig.ApplySeatIncreaseConfig;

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
        allocation?: 'INDIVIDUAL' | 'POOLED';

        /**
         * The temporary_id of a subscription added in the same customization
         * (add_subscriptions).
         */
        subscription_id?: string;

        /**
         * Human-readable alias of a subscription template on the package, as an
         * alternative to template_subscription_id.
         */
        template_subscription_alias?: string;

        /**
         * ID of a subscription template on the package. The recurring commit/credit is
         * attached to the subscription the contract creates from it.
         */
        template_subscription_id?: string;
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
       * Optional configuration for recurring commit/credit hierarchy access control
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
       */
      specifiers?: Array<Shared.CommitSpecifierInput>;

      /**
       * Attach a subscription to the recurring commit/credit: a subscription added in
       * the same customization (by its temporary_id) or a subscription defined on the
       * package.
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
           * nearest 100 in the stored unit. For USD, this means rounding to the nearest
           * dollar).
           */
          decimal_places: number;

          rounding_method: 'HALF_UP' | 'FLOOR' | 'CEILING';
        }
      }

      /**
       * Attach a subscription to the recurring commit/credit: a subscription added in
       * the same customization (by its temporary_id) or a subscription defined on the
       * package.
       */
      export interface SubscriptionConfig {
        apply_seat_increase_config: SubscriptionConfig.ApplySeatIncreaseConfig;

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
        allocation?: 'INDIVIDUAL' | 'POOLED';

        /**
         * The temporary_id of a subscription added in the same customization
         * (add_subscriptions).
         */
        subscription_id?: string;

        /**
         * Human-readable alias of a subscription template on the package, as an
         * alternative to template_subscription_id.
         */
        template_subscription_alias?: string;

        /**
         * ID of a subscription template on the package. The recurring commit/credit is
         * attached to the subscription the contract creates from it.
         */
        template_subscription_id?: string;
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
         * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

          frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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
           * nearest 100 in the stored unit. For USD, this means rounding to the nearest
           * dollar).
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

    export interface ModifyRecurringCommit {
      /**
       * Recurring cycle anchor date for this recurring commit or credit, required when
       * the template's `anchor_date` is `CUSTOM_DATE` and disallowed otherwise. Must be
       * on or before the recurring commit's or credit's `starting_at`.
       */
      anchor_date: string;

      /**
       * ID of the template recurring commit on the package to customize.
       */
      template_recurring_commit_id: string;
    }

    export interface ModifyRecurringCredit {
      /**
       * Recurring cycle anchor date for this recurring commit or credit, required when
       * the template's `anchor_date` is `CUSTOM_DATE` and disallowed otherwise. Must be
       * on or before the recurring commit's or credit's `starting_at`.
       */
      anchor_date: string;

      /**
       * ID of the template recurring credit on the package to customize.
       */
      template_recurring_credit_id: string;
    }

    export interface ModifySubscription {
      /**
       * The initial quantity for the subscription. Must be a non-negative value. Provide
       * for a QUANTITY_ONLY subscription.
       */
      initial_quantity?: number;

      /**
       * Seat identifiers to assign at the start of a SEAT_BASED subscription.
       */
      initial_seat_ids?: Array<string>;

      /**
       * Number of unassigned seats to provision at the start of a SEAT_BASED
       * subscription.
       */
      initial_unassigned_seats?: number;

      /**
       * Billing cycle anchor date for this subscription, required when the template's
       * billing_cycle_anchor is CUSTOM_DATE and disallowed otherwise. Must be on or
       * before the subscription's starting_at.
       */
      subscription_anchor_date?: string;

      /**
       * Human-readable alias of the template subscription on the package to customize,
       * as an alternative to template_subscription_id. Provide exactly one of the two.
       */
      template_subscription_alias?: string;

      /**
       * ID of the template subscription on the package to customize. Provide exactly one
       * of template_subscription_id or template_subscription_alias.
       */
      template_subscription_id?: string;
    }

    /**
     * Per-contract adjustments to the usage statement schedule defined on the package.
     */
    export interface ModifyUsageStatementSchedule {
      /**
       * Billing cycle anchor date, required when the package's usage statement schedule
       * uses a CUSTOM_DATE anchor and disallowed otherwise. Must be on or before the
       * contract's starting_at.
       */
      billing_anchor_date?: string;
    }

    /**
     * Billing provider configuration for the contract, replacing the package's billing
     * provider. Provide either an ID or the provider and delivery method, as for
     * create_contract's billing_provider_configuration. Set
     * billing_provider_configuration_id to null to create the contract with no billing
     * provider.
     */
    export interface SetBillingProviderConfiguration {
      /**
       * Do not specify if using billing_provider_configuration_id.
       */
      billing_provider?: 'aws_marketplace' | 'azure_marketplace' | 'gcp_marketplace' | 'stripe' | 'netsuite';

      /**
       * The Metronome ID of the billing provider configuration. Use when a customer has
       * multiple configurations with the same billing provider and delivery method.
       * Otherwise, specify the billing_provider and delivery_method. Null creates the
       * contract with no billing provider.
       */
      billing_provider_configuration_id?: string | null;

      /**
       * Do not specify if using billing_provider_configuration_id.
       */
      delivery_method?: 'direct_to_billing_provider' | 'aws_sqs' | 'aws_sns';
    }
  }

  export interface ProfessionalService {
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

  export interface RecurringCommit {
    /**
     * The amount of commit to grant.
     */
    access_amount: RecurringCommit.AccessAmount;

    /**
     * Defines the length of the access schedule for each created commit/credit. The
     * value represents the number of units. Unit defaults to "PERIODS", where the
     * length of a period is determined by the recurrence_frequency.
     */
    commit_duration: RecurringCommit.CommitDuration;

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
     * Optional configuration for recurring commit/credit hierarchy access control
     */
    hierarchy_configuration?: Shared.CommitHierarchyConfiguration;

    /**
     * The amount the customer should be billed for the commit. Not required.
     */
    invoice_amount?: RecurringCommit.InvoiceAmount;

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
    proration_rounding?: RecurringCommit.ProrationRounding;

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
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: RecurringCommit.SubscriptionConfig;

    /**
     * A temporary ID that can be used to reference the recurring commit for commit
     * specific overrides.
     */
    temporary_id?: string;
  }

  export namespace RecurringCommit {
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
      allocation?: 'INDIVIDUAL' | 'POOLED';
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

  export interface RecurringCredit {
    /**
     * The amount of commit to grant.
     */
    access_amount: RecurringCredit.AccessAmount;

    /**
     * Defines the length of the access schedule for each created commit/credit. The
     * value represents the number of units. Unit defaults to "PERIODS", where the
     * length of a period is determined by the recurrence_frequency.
     */
    commit_duration: RecurringCredit.CommitDuration;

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
     * Optional configuration for recurring commit/credit hierarchy access control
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
    proration_rounding?: RecurringCredit.ProrationRounding;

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
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;

    /**
     * Attach a subscription to the recurring commit/credit.
     */
    subscription_config?: RecurringCredit.SubscriptionConfig;

    /**
     * A temporary ID that can be used to reference the recurring commit for commit
     * specific overrides.
     */
    temporary_id?: string;
  }

  export namespace RecurringCredit {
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
         * nearest 100 in the stored unit. For USD, this means rounding to the nearest
         * dollar).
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
      allocation?: 'INDIVIDUAL' | 'POOLED';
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

  export interface ResellerRoyalty {
    fraction: number;

    netsuite_reseller_id: string;

    reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

    starting_at: string;

    /**
     * Must provide at least one of applicable_product_ids or applicable_product_tags.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Must provide at least one of applicable_product_ids or applicable_product_tags.
     */
    applicable_product_tags?: Array<string>;

    aws_options?: ResellerRoyalty.AwsOptions;

    ending_before?: string;

    gcp_options?: ResellerRoyalty.GcpOptions;

    reseller_contract_value?: number;
  }

  export namespace ResellerRoyalty {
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
   * The revenue system configuration associated with a contract. Provide either an
   * ID or the provider and delivery method.
   */
  export interface RevenueSystemConfiguration {
    /**
     * How revenue recognition records should be delivered to the revenue system. Do
     * not specify if using revenue_system_configuration_id.
     */
    delivery_method?: 'direct_to_billing_provider';

    /**
     * The system that is providing services for revenue recognition. Do not specify if
     * using revenue_system_configuration_id.
     */
    provider?: 'netsuite';

    /**
     * The Metronome ID of the revenue system configuration. Use when a customer has
     * multiple configurations with the same provider and delivery method. Otherwise,
     * specify the provider and delivery_method.
     */
    revenue_system_configuration_id?: string;
  }

  export interface ScheduledCharge {
    product_id: string;

    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    schedule: ScheduledCharge.Schedule;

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
       * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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

  export interface SpendTracker {
    /**
     * Human-readable identifier, unique per contract.
     */
    alias: string;

    applicable_spend_specifiers: Array<SpendTracker.ApplicableSpendSpecifier>;

    credit_type_id: string;

    reset_frequency: 'BILLING_PERIOD';
  }

  export namespace SpendTracker {
    export interface ApplicableSpendSpecifier {
      sources: Array<'THRESHOLD_RECHARGE' | 'MANUAL'>;

      spend_type: 'COMMIT_PURCHASE';

      /**
       * Filter by whether the spend was discounted. Defaults to ANY if omitted.
       */
      discounted?: 'ANY' | 'DISCOUNTED_ONLY' | 'UNDISCOUNTED_ONLY';
    }
  }

  export interface Subscription {
    collection_schedule: 'ADVANCE' | 'ARREARS';

    proration: Subscription.Proration;

    subscription_rate: Subscription.SubscriptionRate;

    billing_cycle_config?: Subscription.BillingCycleConfig;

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

    payment_gate_config?: Subscription.PaymentGateConfig;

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

    seat_config?: Subscription.SeatConfig;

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

  export namespace Subscription {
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
         * nearest 100 in the stored unit. For USD, this means rounding to the nearest
         * dollar).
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

  export interface Transition {
    from_contract_id: string;

    /**
     * This field's available values may vary based on your client's configuration.
     */
    type: 'RENEWAL';

    future_invoice_behavior?: Transition.FutureInvoiceBehavior;
  }

  export namespace Transition {
    export interface FutureInvoiceBehavior {
      /**
       * Controls whether future trueup invoices are billed or removed. Default behavior
       * is AS_IS if not specified.
       */
      trueup?: 'REMOVE' | 'AS_IS' | null;
    }
  }

  export interface UsageStatementSchedule {
    frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

    /**
     * Required when using CUSTOM_DATE. This option lets you set a historical billing
     * anchor date, aligning future billing cycles with a chosen cadence. For example,
     * if a contract starts on 2024-09-15 and you set the anchor date to 2024-09-10
     * with a MONTHLY frequency, the first usage statement will cover 09-15 to 10-10.
     * Subsequent statements will follow the 10th of each month.
     */
    billing_anchor_date?: string;

    /**
     * If not provided, defaults to the first day of the month.
     */
    day?: 'FIRST_OF_MONTH' | 'CONTRACT_START' | 'CUSTOM_DATE';

    /**
     * The date Metronome should start generating usage invoices. If unspecified,
     * contract start date will be used. This is useful to set if you want to import
     * historical invoices via our 'Create Historical Invoices' API rather than having
     * Metronome automatically generate them.
     */
    invoice_generation_starting_at?: string;
  }
}

export interface ContractRetrieveParams {
  contract_id: string;

  customer_id: string;

  /**
   * Include the balance of credits and commits in the response. Setting this flag
   * may cause the query to be slower.
   */
  include_balance?: boolean;

  /**
   * Include commit ledgers in the response. Setting this flag may cause the query to
   * be slower.
   */
  include_ledgers?: boolean;
}

export interface ContractListParams extends BodyCursorPageCursorFieldParams {
  customer_id: string;

  /**
   * Optional RFC 3339 timestamp. If provided, the response will include only
   * contracts effective on the provided date. This cannot be provided if the
   * starting_at filter is provided.
   */
  covering_date?: string;

  /**
   * Include archived contracts in the response
   */
  include_archived?: boolean;

  /**
   * Include the balance of credits and commits in the response. Setting this flag
   * may cause the query to be slower.
   */
  include_balance?: boolean;

  /**
   * Include commit ledgers in the response. Setting this flag may cause the query to
   * be slower.
   */
  include_ledgers?: boolean;

  /**
   * Optional RFC 3339 timestamp. If provided, the response will include only
   * contracts where starting_at is on or after the provided date. This cannot be
   * provided if the covering_date filter is provided.
   */
  starting_at?: string;
}

export interface ContractAddManualBalanceEntryParams {
  /**
   * ID of the balance (commit or credit) to update.
   */
  id: string;

  /**
   * Amount to add to the segment. A negative number will draw down from the balance.
   */
  amount: number;

  /**
   * ID of the customer whose balance is to be updated.
   */
  customer_id: string;

  /**
   * Reason for the manual adjustment. This will be displayed in the ledger.
   */
  reason: string;

  /**
   * ID of the segment to update.
   */
  segment_id: string;

  /**
   * ID of the contract to update. Leave blank to update a customer level balance.
   */
  contract_id?: string;

  /**
   * If using individually configured commits/credits attached to seat managed
   * subscriptions, the amount to add for each seat. Must sum to total amount.
   */
  per_group_amounts?: { [key: string]: number };

  /**
   * RFC 3339 timestamp indicating when the manual adjustment takes place. If not
   * provided, it will default to the start of the segment.
   */
  timestamp?: string;

  /**
   * Prevents the creation of duplicates. If a request to create a record is made
   * with a previously used uniqueness key, a new record will not be created and the
   * request will fail with a 409 error.
   */
  uniqueness_key?: string;
}

export interface ContractAmendParams {
  /**
   * ID of the contract to amend
   */
  contract_id: string;

  /**
   * ID of the customer whose contract is to be amended
   */
  customer_id: string;

  /**
   * inclusive start time for the amendment
   */
  starting_at: string;

  commits?: Array<ContractAmendParams.Commit>;

  credits?: Array<ContractAmendParams.Credit>;

  /**
   * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
   */
  custom_fields?: { [key: string]: string };

  /**
   * This field's availability is dependent on your client's configuration.
   */
  discounts?: Array<ContractAmendParams.Discount>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  netsuite_sales_order_id?: string;

  overrides?: Array<ContractAmendParams.Override>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  professional_services?: Array<ContractAmendParams.ProfessionalService>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  reseller_royalties?: Array<ContractAmendParams.ResellerRoyalty>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  salesforce_opportunity_id?: string;

  scheduled_charges?: Array<ContractAmendParams.ScheduledCharge>;

  /**
   * This field's availability is dependent on your client's configuration.
   */
  total_contract_value?: number;
}

export namespace ContractAmendParams {
  export interface Commit {
    product_id: string;

    type: 'PREPAID' | 'POSTPAID';

    /**
     * Required: Schedule for distributing the commit to the customer. For "POSTPAID"
     * commits only one schedule item is allowed. Spend access must match the invoice
     * total; quantity access specifies the committed quantity units.
     */
    access_schedule?: Commit.AccessSchedule;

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
    invoice_schedule?: Commit.InvoiceSchedule;

    /**
     * displayed on invoices
     */
    name?: string;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    netsuite_sales_order_id?: string;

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
     * Quantity postpaid commits do not support rollover; omit this field or set it
     * to 0.
     */
    rollover_fraction?: number;

    /**
     * List of filters that determine what kind of customer usage draws down a commit
     * or credit. A customer's usage needs to meet the condition of at least one of the
     * specifiers to contribute to a commit's or credit's drawdown. This field cannot
     * be used together with `applicable_product_ids` or `applicable_product_tags`.
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;

    /**
     * Optional attributes for spend tracker integration. Immutable after creation.
     */
    spend_tracker_attributes?: Commit.SpendTrackerAttributes;

    /**
     * A temporary ID for the commit that can be used to reference the commit for
     * commit specific overrides.
     */
    temporary_id?: string;
  }

  export namespace Commit {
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

      /**
       * Defaults to USD (cents) if not passed
       */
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
       * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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

  export interface Credit {
    /**
     * Schedule for distributing the credit to the customer.
     */
    access_schedule: Credit.AccessSchedule;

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
     */
    specifiers?: Array<Shared.CommitSpecifierInput>;
  }

  export namespace Credit {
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

      /**
       * Defaults to USD (cents) if not passed
       */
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

  export interface Discount {
    product_id: string;

    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    schedule: Discount.Schedule;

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

  export namespace Discount {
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
       * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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

  export interface Override {
    /**
     * RFC 3339 timestamp indicating when the override will start applying (inclusive)
     */
    starting_at: string;

    /**
     * tags identifying products whose rates are being overridden. Cannot be used in
     * conjunction with override_specifiers.
     */
    applicable_product_tags?: Array<string>;

    /**
     * RFC 3339 timestamp indicating when the override will stop applying (exclusive)
     */
    ending_before?: string;

    entitled?: boolean;

    /**
     * Indicates whether the override should only apply to commits. Defaults to
     * `false`. If `true` you can specify relevant commits in `override_specifiers` by
     * passing `commit_ids`, `recurring_commit_ids`, or `any_commit_or_credit_ids`. If
     * you do not specify any of these fields, the override will apply when consuming
     * any prepaid commit, postpaid commit, or credit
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
    override_specifiers?: Array<Override.OverrideSpecifier>;

    /**
     * Required for OVERWRITE type.
     */
    overwrite_rate?: Override.OverwriteRate;

    /**
     * Required for EXPLICIT multiplier prioritization scheme and all TIERED overrides.
     * Under EXPLICIT prioritization, overwrites are prioritized first, and then tiered
     * and multiplier overrides are prioritized by their priority value (lowest first).
     * Must be > 0.
     */
    priority?: number;

    /**
     * ID of the product whose rate is being overridden. Cannot be used in conjunction
     * with override_specifiers.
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
    tiers?: Array<Override.Tier>;

    /**
     * Overwrites are prioritized over multipliers and tiered overrides.
     */
    type?: 'OVERWRITE' | 'MULTIPLIER' | 'TIERED';
  }

  export namespace Override {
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
       * Can only be used for commit specific overrides. Must be used in conjunction with
       * one of `product_id`, `product_tags`, `pricing_group_values`, or
       * `presentation_group_values`. If provided, the override will only apply to the
       * specified commits. If not provided, the override will apply to all commits.
       */
      commit_ids?: Array<string>;

      /**
       * A map of group names to values. The override will only apply to line items with
       * the specified presentation group values.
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
       * one of `product_id`, `product_tags`, `pricing_group_values`, or
       * `presentation_group_values`. If provided, the override will only apply to
       * commits created by the specified recurring commit ids.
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

  export interface ProfessionalService {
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

  export interface ResellerRoyalty {
    reseller_type: 'AWS' | 'AWS_PRO_SERVICE' | 'GCP' | 'GCP_PRO_SERVICE';

    /**
     * Must provide at least one of applicable_product_ids or applicable_product_tags.
     */
    applicable_product_ids?: Array<string>;

    /**
     * Must provide at least one of applicable_product_ids or applicable_product_tags.
     */
    applicable_product_tags?: Array<string>;

    aws_options?: ResellerRoyalty.AwsOptions;

    /**
     * Use null to indicate that the existing end timestamp should be removed.
     */
    ending_before?: string | null;

    fraction?: number;

    gcp_options?: ResellerRoyalty.GcpOptions;

    netsuite_reseller_id?: string;

    reseller_contract_value?: number;

    starting_at?: string;
  }

  export namespace ResellerRoyalty {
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

  export interface ScheduledCharge {
    product_id: string;

    /**
     * Must provide either schedule_items or recurring_schedule.
     */
    schedule: ScheduledCharge.Schedule;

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
       * Must be greater than zero; zero-rate postpaid settlement is not supported.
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

        frequency: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL';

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
}

export interface ContractArchiveParams {
  /**
   * ID of the contract to archive
   */
  contract_id: string;

  /**
   * ID of the customer whose contract is to be archived
   */
  customer_id: string;

  /**
   * If false, the existing finalized invoices will remain after the contract is
   * archived.
   */
  void_invoices: boolean;
}

export interface ContractCreateHistoricalInvoicesParams {
  invoices: Array<ContractCreateHistoricalInvoicesParams.Invoice>;

  preview: boolean;
}

export namespace ContractCreateHistoricalInvoicesParams {
  export interface Invoice {
    contract_id: string;

    credit_type_id: string;

    customer_id: string;

    exclusive_end_date: string;

    inclusive_start_date: string;

    issue_date: string;

    usage_line_items: Array<Invoice.UsageLineItem>;

    /**
     * This field's availability is dependent on your client's configuration.
     */
    billable_status?: 'billable' | 'unbillable';

    breakdown_granularity?: 'HOUR' | 'DAY';

    /**
     * Custom fields to be added eg. { "key1": "value1", "key2": "value2" }
     */
    custom_fields?: { [key: string]: string };
  }

  export namespace Invoice {
    export interface UsageLineItem {
      exclusive_end_date: string;

      inclusive_start_date: string;

      product_id: string;

      presentation_group_values?: { [key: string]: string };

      pricing_group_values?: { [key: string]: string };

      quantity?: number;

      subtotals_with_quantity?: Array<UsageLineItem.SubtotalsWithQuantity>;
    }

    export namespace UsageLineItem {
      export interface SubtotalsWithQuantity {
        exclusive_end_date: string;

        inclusive_start_date: string;

        quantity: number;
      }
    }
  }
}

export interface ContractGetNetBalanceParams {
  /**
   * The ID of the customer.
   */
  customer_id: string;

  /**
   * Filters balances by how they are drawn down. Defaults to `SPEND`. If set to
   * `QUANTITY`, `credit_type_id` must not be provided.
   */
  access_type?: 'SPEND' | 'QUANTITY';

  /**
   * The ID of the credit type (can be fiat or a custom pricing unit) to get the
   * balance for. Defaults to USD (cents) if not specified.
   */
  credit_type_id?: string;

  /**
   * Balance filters are OR'd together, so if a given commit or credit matches any of
   * the filters, it will be included in the net balance.
   */
  filters?: Array<Shared.BalanceFilter>;

  /**
   * Controls which invoices are considered when calculating the remaining balance.
   * `FINALIZED` considers only deductions from finalized invoices.
   * `FINALIZED_AND_DRAFT` also includes deductions from pending draft invoices.
   */
  invoice_inclusion_mode?: 'FINALIZED' | 'FINALIZED_AND_DRAFT';
}

export interface ContractGetSubscriptionSeatsHistoryParams {
  contract_id: string;

  customer_id: string;

  subscription_id: string;

  /**
   * Get the seats history segment for the covering date. Cannot be used with
   * `starting_at` or `ending_before`.
   */
  covering_date?: string | null;

  /**
   * Cursor for pagination. Use the value from the `next_page` field of the previous
   * response to retrieve the next page of results.
   */
  cursor?: string | null;

  /**
   * Include seats history segments that are active at or before this timestamp. Use
   * with `starting_at` to get a specific time range. If not set, there's no upper
   * bound.
   */
  ending_before?: string | null;

  /**
   * Maximum number of seat schedule entries to return. Defaults to 10. Required
   * range: 1 <= x <= 10.
   */
  limit?: number | null;

  /**
   * Include seats history segments that are active at or after this timestamp. Use
   * with `ending_before` to get a specific time range. If not set, there's no lower
   * bound.
   */
  starting_at?: string | null;
}

export interface ContractGetSubscriptionStatusParams {
  contract_id: string;

  customer_id: string;

  subscription_id: string;
}

export interface ContractListBalancesParams extends BodyCursorPageParams {
  customer_id: string;

  id?: string;

  /**
   * Filters balances by how they are drawn down. `SPEND` deducts the dollar cost of
   * usage. `QUANTITY` deducts the number of units used.
   */
  access_type?: 'SPEND' | 'QUANTITY';

  /**
   * Return only balances that have access schedules that "cover" the provided date
   */
  covering_date?: string;

  /**
   * Include only balances that have any access before the provided date (exclusive)
   */
  effective_before?: string;

  /**
   * Exclude balances with zero amounts from the response.
   */
  exclude_zero_balances?: boolean;

  /**
   * Include archived credits and credits from archived contracts.
   */
  include_archived?: boolean;

  /**
   * Include the balance of credits and commits in the response. Setting this flag
   * may cause the query to be slower.
   */
  include_balance?: boolean;

  /**
   * Include balances on the contract level.
   */
  include_contract_balances?: boolean;

  /**
   * Include ledgers in the response. Setting this flag may cause the query to be
   * slower.
   */
  include_ledgers?: boolean;

  /**
   * Include only balances that have any access on or after the provided date
   */
  starting_at?: string;
}

export interface ContractListSeatBalancesParams {
  /**
   * The contract ID to retrieve seat balances for
   */
  contract_id: string;

  /**
   * The customer ID to retrieve seat balances for
   */
  customer_id: string;

  /**
   * Include only commits or credits with access that cover this specific date
   * (cannot be used with starting_at or ending_before).
   */
  covering_date?: string;

  /**
   * Page token from a previous response to retrieve the next page
   */
  cursor?: string;

  /**
   * Include only commits or credits with access effective on or before this date
   * (cannot be used with covering_date).
   */
  effective_before?: string;

  /**
   * Include credits and commits in the response
   */
  include_credits_and_commits?: boolean;

  /**
   * Include ledger entries for each commit and commit. `include_credits_and_commits`
   * must be set to `true` for `include_ledgers=true` to apply.
   */
  include_ledgers?: boolean;

  /**
   * Maximum number of seats to return. Range: 1-100. Default: 25. When
   * `include_credits_and_commits = true`, if the total commits/credits across all
   * seats exceeds 100, a limit of 100 applies to the total credits and commits.
   * Seats are included greedily to maximize the number of seats returned. Example:
   * if seat 1 has 98 commits and seat 2 has 10 commits, both seats will be returned
   * (total: 108 commits). Each returned seat includes all of its associated credits
   * and commits.
   */
  limit?: number;

  /**
   * Optional filter to only include specific seats.
   */
  seat_ids?: Array<string>;

  /**
   * When true, any seat_ids not found in contract subscriptions will be silently
   * omitted from the response instead of returning a 400 error.
   */
  skip_missing_seat_ids?: boolean;

  /**
   * Include only commits or credits with access effective on or after this date
   * (cannot be used with covering_date).
   */
  starting_at?: string;

  /**
   * Optional filter to only include seats from specific subscriptions. If
   * subscriptions ids are not mapped to SEAT_BASED subscriptions, error will be
   * returned.
   */
  subscription_ids?: Array<string>;
}

export interface ContractRetrieveRateScheduleParams {
  /**
   * Body param: ID of the contract to get the rate schedule for.
   */
  contract_id: string;

  /**
   * Body param: ID of the customer for whose contract to get the rate schedule for.
   */
  customer_id: string;

  /**
   * Query param: Max number of results that should be returned
   */
  limit?: number;

  /**
   * Query param: Cursor that indicates where the next page of results should start.
   */
  next_page?: string;

  /**
   * Body param: optional timestamp which overlaps with the returned rate schedule
   * segments. When not specified, the current timestamp will be used.
   */
  at?: string;

  /**
   * Body param: List of rate selectors, rates matching ANY of the selectors will be
   * included in the response. Passing no selectors will result in all rates being
   * returned.
   */
  selectors?: Array<ContractRetrieveRateScheduleParams.Selector>;
}

export namespace ContractRetrieveRateScheduleParams {
  export interface Selector {
    /**
     * Subscription rates matching the billing frequency will be included in the
     * response.
     */
    billing_frequency?: 'MONTHLY' | 'QUARTERLY' | 'SEMI_ANNUAL' | 'ANNUAL' | 'WEEKLY';

    /**
     * List of pricing group key value pairs, rates containing the matching key / value
     * pairs will be included in the response.
     */
    partial_pricing_group_values?: { [key: string]: string };

    /**
     * List of pricing group key value pairs, rates matching all of the key / value
     * pairs will be included in the response.
     */
    pricing_group_values?: { [key: string]: string };

    /**
     * Rates matching the product id will be included in the response.
     */
    product_id?: string;

    /**
     * List of product tags, rates matching any of the tags will be included in the
     * response.
     */
    product_tags?: Array<string>;
  }
}

export interface ContractRetrieveSubscriptionQuantityHistoryParams {
  contract_id: string;

  customer_id: string;

  subscription_id: string;
}

export interface ContractScheduleProServicesInvoiceParams {
  contract_id: string;

  customer_id: string;

  /**
   * The date the invoice is issued
   */
  issued_at: string;

  /**
   * Each line requires an amount or both unit_price and quantity.
   */
  line_items: Array<ContractScheduleProServicesInvoiceParams.LineItem>;

  /**
   * The end date of the invoice header in Netsuite
   */
  netsuite_invoice_header_end?: string;

  /**
   * The start date of the invoice header in Netsuite
   */
  netsuite_invoice_header_start?: string;
}

export namespace ContractScheduleProServicesInvoiceParams {
  /**
   * Describes the line item for a professional service charge on an invoice.
   */
  export interface LineItem {
    professional_service_id: string;

    /**
     * If the professional_service_id was added on an amendment, this is required.
     */
    amendment_id?: string;

    /**
     * Amount for the term on the new invoice.
     */
    amount?: number;

    /**
     * For client use.
     */
    metadata?: string;

    /**
     * The end date for the billing period on the invoice.
     */
    netsuite_invoice_billing_end?: string;

    /**
     * The start date for the billing period on the invoice.
     */
    netsuite_invoice_billing_start?: string;

    /**
     * Quantity for the charge. Will be multiplied by unit_price to determine the
     * amount.
     */
    quantity?: number;

    /**
     * If specified, this overrides the unit price on the pro service term. Must also
     * provide quantity (but not amount) if providing unit_price.
     */
    unit_price?: number;
  }
}

export interface ContractSetUsageFilterParams {
  contract_id: string;

  customer_id: string;

  group_key: string;

  group_values: Array<string>;

  starting_at: string;
}

export interface ContractUpdateEndDateParams {
  /**
   * ID of the contract to update
   */
  contract_id: string;

  /**
   * ID of the customer whose contract is to be updated
   */
  customer_id: string;

  /**
   * If true, allows setting the contract end date earlier than the end_timestamp of
   * existing finalized invoices. Finalized invoices will be unchanged; if you want
   * to incorporate the new end date, you can void and regenerate finalized usage
   * invoices. Defaults to true.
   */
  allow_ending_before_finalized_invoice?: boolean;

  /**
   * If true, `ending_before` may fall off an hour boundary (e.g. 1:30 instead of
   * 1:00). Defaults to false, which requires it to be on an hour boundary.
   */
  allow_subhour_alignment?: boolean;

  /**
   * RFC 3339 timestamp indicating when the contract will end (exclusive). If not
   * provided, the contract will be updated to be open-ended.
   */
  ending_before?: string;
}

Contracts.Products = Products;
Contracts.RateCards = RateCards;
Contracts.NamedSchedules = NamedSchedules;

export declare namespace Contracts {
  export {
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
    Products as Products,
    type ProductListItemState as ProductListItemState,
    type QuantityConversion as QuantityConversion,
    type QuantityRounding as QuantityRounding,
    type ProductCreateResponse as ProductCreateResponse,
    type ProductRetrieveResponse as ProductRetrieveResponse,
    type ProductUpdateResponse as ProductUpdateResponse,
    type ProductListResponse as ProductListResponse,
    type ProductArchiveResponse as ProductArchiveResponse,
    type ProductListResponsesCursorPage as ProductListResponsesCursorPage,
    type ProductCreateParams as ProductCreateParams,
    type ProductRetrieveParams as ProductRetrieveParams,
    type ProductUpdateParams as ProductUpdateParams,
    type ProductListParams as ProductListParams,
    type ProductArchiveParams as ProductArchiveParams,
  };

  export {
    RateCards as RateCards,
    type RateCardCreateResponse as RateCardCreateResponse,
    type RateCardRetrieveResponse as RateCardRetrieveResponse,
    type RateCardUpdateResponse as RateCardUpdateResponse,
    type RateCardListResponse as RateCardListResponse,
    type RateCardArchiveResponse as RateCardArchiveResponse,
    type RateCardRetrieveRateScheduleResponse as RateCardRetrieveRateScheduleResponse,
    type RateCardListResponsesCursorPage as RateCardListResponsesCursorPage,
    type RateCardCreateParams as RateCardCreateParams,
    type RateCardRetrieveParams as RateCardRetrieveParams,
    type RateCardUpdateParams as RateCardUpdateParams,
    type RateCardListParams as RateCardListParams,
    type RateCardArchiveParams as RateCardArchiveParams,
    type RateCardRetrieveRateScheduleParams as RateCardRetrieveRateScheduleParams,
  };

  export {
    NamedSchedules as NamedSchedules,
    type NamedScheduleRetrieveResponse as NamedScheduleRetrieveResponse,
    type NamedScheduleRetrieveParams as NamedScheduleRetrieveParams,
    type NamedScheduleUpdateParams as NamedScheduleUpdateParams,
  };
}

export { type ContractsBodyCursorPageCursorField };
