// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Metronome from '@metronome/sdk';

const client = new Metronome({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource contracts', () => {
  test('retrieve: only required params', async () => {
    const responsePromise = client.v2.contracts.retrieve({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieve: required and optional params', async () => {
    const response = await client.v2.contracts.retrieve({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      as_of_date: '2019-12-27T18:11:19.117Z',
      include_balance: true,
      include_ledgers: true,
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.v2.contracts.list({ customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.v2.contracts.list({
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      covering_date: '2019-12-27T18:11:19.117Z',
      cursor: 'cursor',
      include_archived: true,
      include_balance: true,
      include_ledgers: true,
      limit: 1,
      starting_at: '2019-12-27T18:11:19.117Z',
    });
  });

  test('edit: only required params', async () => {
    const responsePromise = client.v2.contracts.edit({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('edit: required and optional params', async () => {
    const response = await client.v2.contracts.edit({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      add_billing_provider_configuration_update: {
        billing_provider_configuration: {
          billing_provider: 'aws_marketplace',
          billing_provider_configuration_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          delivery_method: 'direct_to_billing_provider',
        },
        schedule: { effective_at: 'START_OF_CURRENT_PERIOD' },
      },
      add_commits: [
        {
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          type: 'PREPAID',
          access_schedule: {
            schedule_items: [
              {
                amount: 0,
                ending_before: '2019-12-27T18:11:19.117Z',
                starting_at: '2019-12-27T18:11:19.117Z',
              },
            ],
            access_type: 'SPEND',
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          },
          amount: 0,
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          custom_fields: { foo: 'string' },
          description: 'description',
          hierarchy_configuration: { child_access: { type: 'ALL' } },
          invoice_schedule: {
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            do_not_invoice: true,
            quantity_to_fiat_conversion_rate: 0,
            recurring_schedule: {
              amount_distribution: 'DIVIDED',
              ending_before: '2019-12-27T18:11:19.117Z',
              frequency: 'MONTHLY',
              starting_at: '2019-12-27T18:11:19.117Z',
              amount: 0,
              quantity: 0,
              unit_price: 0,
            },
            schedule_items: [
              {
                timestamp: '2019-12-27T18:11:19.117Z',
                amount: 0,
                quantity: 0,
                unit_price: 0,
              },
            ],
          },
          name: 'x',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
          payment_gate_config: {
            payment_gate_type: 'NONE',
            precalculated_tax_config: { tax_amount: 0, tax_name: 'tax_name' },
            stripe_config: {
              payment_type: 'INVOICE',
              invoice_metadata: { foo: 'string' },
              on_session_payment: true,
            },
            tax_type: 'NONE',
          },
          priority: 0,
          rate_type: 'COMMIT_RATE',
          rollover_fraction: 0,
          specifiers: [
            {
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
            },
          ],
          spend_tracker_attributes: { counts_as_discounted: true },
          temporary_id: 'temporary_id',
        },
      ],
      add_credits: [
        {
          access_schedule: {
            schedule_items: [
              {
                amount: 0,
                ending_before: '2019-12-27T18:11:19.117Z',
                starting_at: '2019-12-27T18:11:19.117Z',
              },
            ],
            access_type: 'SPEND',
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          },
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          custom_fields: { foo: 'string' },
          description: 'description',
          hierarchy_configuration: { child_access: { type: 'ALL' } },
          name: 'x',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
          priority: 0,
          rate_type: 'COMMIT_RATE',
          rollover_fraction: 0,
          specifiers: [
            {
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
            },
          ],
        },
      ],
      add_discounts: [
        {
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          schedule: {
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            do_not_invoice: true,
            quantity_to_fiat_conversion_rate: 0,
            recurring_schedule: {
              amount_distribution: 'DIVIDED',
              ending_before: '2019-12-27T18:11:19.117Z',
              frequency: 'MONTHLY',
              starting_at: '2019-12-27T18:11:19.117Z',
              amount: 0,
              quantity: 0,
              unit_price: 0,
            },
            schedule_items: [
              {
                timestamp: '2019-12-27T18:11:19.117Z',
                amount: 0,
                quantity: 0,
                unit_price: 0,
              },
            ],
          },
          custom_fields: { foo: 'string' },
          name: 'x',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
        },
      ],
      add_overrides: [
        {
          starting_at: '2024-11-02T00:00:00Z',
          applicable_product_tags: ['string'],
          ending_before: '2019-12-27T18:11:19.117Z',
          entitled: true,
          is_commit_specific: true,
          multiplier: 2,
          override_specifiers: [
            {
              any_commit_or_credit_ids: ['string'],
              billing_frequency: 'MONTHLY',
              commit_ids: ['string'],
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
              recurring_commit_ids: ['string'],
            },
          ],
          overwrite_rate: {
            rate_type: 'FLAT',
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            custom_rate: { foo: 'bar' },
            is_prorated: true,
            price: 0,
            quantity: 0,
            tiers: [{ price: 0, size: 0 }],
          },
          priority: 100,
          product_id: 'd4fc086c-d8e5-4091-a235-fbba5da4ec14',
          target: 'COMMIT_RATE',
          tiers: [{ multiplier: 0, size: 0 }],
          type: 'MULTIPLIER',
        },
      ],
      add_prepaid_balance_threshold_configuration: {
        commit: {
          product_id: 'product_id',
          description: 'description',
          name: 'name',
          priority: 0,
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          duration: { unit: 'DAYS', value: 0 },
          rate_type: 'COMMIT_RATE',
          rollover_fraction: 0,
          specifiers: [
            {
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
            },
          ],
        },
        is_enabled: true,
        payment_gate_config: {
          payment_gate_type: 'NONE',
          precalculated_tax_config: { tax_amount: 0, tax_name: 'tax_name' },
          stripe_config: {
            payment_type: 'INVOICE',
            invoice_metadata: { foo: 'string' },
          },
          tax_type: 'NONE',
        },
        recharge_to_amount: 0,
        threshold_amount: 0,
        custom_credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        discount_configuration: {
          payment_fraction: 0,
          cap: { amount: 0, spend_tracker_alias: 'spend_tracker_alias' },
        },
        threshold_balance_specifiers: [
          {
            exclude: [
              {
                custom_field_filters: [
                  {
                    entity: 'Commit',
                    key: 'key',
                    value: 'value',
                  },
                ],
              },
            ],
          },
        ],
      },
      add_professional_services: [
        {
          max_amount: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          quantity: 0,
          unit_price: 0,
          custom_fields: { foo: 'string' },
          description: 'description',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
        },
      ],
      add_recurring_commits: [
        {
          access_amount: {
            unit_price: 0,
            access_type: 'SPEND',
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            quantity: 0,
          },
          commit_duration: { value: 0, unit: 'PERIODS' },
          priority: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          starting_at: '2019-12-27T18:11:19.117Z',
          anchor_date: '2019-12-27T18:11:19.117Z',
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          custom_fields: { foo: 'string' },
          description: 'description',
          ending_before: '2019-12-27T18:11:19.117Z',
          hierarchy_configuration: { child_access: { type: 'ALL' } },
          invoice_amount: {
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            quantity: 0,
            unit_price: 0,
          },
          name: 'x',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
          proration: 'NONE',
          proration_rounding: {
            access: { decimal_places: -5, rounding_method: 'HALF_UP' },
            invoice: { decimal_places: -5, rounding_method: 'HALF_UP' },
          },
          rate_type: 'COMMIT_RATE',
          recurrence_frequency: 'MONTHLY',
          rollover_fraction: 0,
          specifiers: [
            {
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
            },
          ],
          subscription_config: {
            apply_seat_increase_config: { is_prorated: true },
            subscription_id: 'subscription_id',
            access_policy: 'BILLING_PERIOD_PAID',
            allocation: 'POOLED',
          },
          temporary_id: 'temporary_id',
        },
      ],
      add_recurring_credits: [
        {
          access_amount: {
            unit_price: 0,
            access_type: 'SPEND',
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            quantity: 0,
          },
          commit_duration: { value: 0, unit: 'PERIODS' },
          priority: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          starting_at: '2019-12-27T18:11:19.117Z',
          anchor_date: '2019-12-27T18:11:19.117Z',
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          custom_fields: { foo: 'string' },
          description: 'description',
          ending_before: '2019-12-27T18:11:19.117Z',
          hierarchy_configuration: { child_access: { type: 'ALL' } },
          name: 'x',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
          proration: 'NONE',
          proration_rounding: { access: { decimal_places: -5, rounding_method: 'HALF_UP' } },
          rate_type: 'COMMIT_RATE',
          recurrence_frequency: 'MONTHLY',
          rollover_fraction: 0,
          specifiers: [
            {
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
            },
          ],
          subscription_config: {
            apply_seat_increase_config: { is_prorated: true },
            subscription_id: 'subscription_id',
            access_policy: 'BILLING_PERIOD_PAID',
            allocation: 'POOLED',
          },
          temporary_id: 'temporary_id',
        },
      ],
      add_reseller_royalties: [
        {
          reseller_type: 'AWS',
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          aws_options: {
            aws_account_number: 'aws_account_number',
            aws_offer_id: 'aws_offer_id',
            aws_payer_reference_id: 'aws_payer_reference_id',
          },
          ending_before: '2019-12-27T18:11:19.117Z',
          fraction: 0,
          gcp_options: { gcp_account_id: 'gcp_account_id', gcp_offer_id: 'gcp_offer_id' },
          netsuite_reseller_id: 'netsuite_reseller_id',
          reseller_contract_value: 0,
          starting_at: '2019-12-27T18:11:19.117Z',
        },
      ],
      add_revenue_system_configuration_update: {
        revenue_system_configuration: {
          delivery_method: 'direct_to_billing_provider',
          provider: 'netsuite',
          revenue_system_configuration_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        },
        schedule: { effective_at: 'START_OF_CURRENT_PERIOD' },
      },
      add_scheduled_charges: [
        {
          product_id: '2e30f074-d04c-412e-a134-851ebfa5ceb2',
          schedule: {
            credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            do_not_invoice: true,
            quantity_to_fiat_conversion_rate: 0,
            recurring_schedule: {
              amount_distribution: 'DIVIDED',
              ending_before: '2019-12-27T18:11:19.117Z',
              frequency: 'MONTHLY',
              starting_at: '2019-12-27T18:11:19.117Z',
              amount: 0,
              quantity: 0,
              unit_price: 0,
            },
            schedule_items: [
              {
                timestamp: '2020-02-15T00:00:00.000Z',
                amount: 0,
                quantity: 1,
                unit_price: 1000000,
              },
            ],
          },
          custom_fields: { foo: 'string' },
          name: 'x',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
        },
      ],
      add_spend_threshold_configuration: {
        commit: {
          product_id: 'product_id',
          description: 'description',
          name: 'name',
          priority: 0,
        },
        is_enabled: true,
        payment_gate_config: {
          payment_gate_type: 'NONE',
          precalculated_tax_config: { tax_amount: 0, tax_name: 'tax_name' },
          stripe_config: {
            payment_type: 'INVOICE',
            invoice_metadata: { foo: 'string' },
          },
          tax_type: 'NONE',
        },
        threshold_amount: 0,
        discount_configuration: {
          payment_fraction: 0,
          cap: { amount: 0, spend_tracker_alias: 'spend_tracker_alias' },
        },
      },
      add_spend_trackers: [
        {
          alias: 'alias',
          applicable_spend_specifiers: [
            {
              sources: ['THRESHOLD_RECHARGE'],
              spend_type: 'COMMIT_PURCHASE',
              discounted: 'ANY',
            },
          ],
          credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          reset_frequency: 'BILLING_PERIOD',
        },
      ],
      add_subscriptions: [
        {
          collection_schedule: 'ADVANCE',
          proration: {
            invoice_behavior: 'BILL_IMMEDIATELY',
            is_prorated: true,
            rounding: { decimal_places: -5, rounding_method: 'HALF_UP' },
          },
          subscription_rate: {
            billing_frequency: 'MONTHLY',
            product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          },
          billing_cycle_config: {
            anchor_date: '2019-12-27T18:11:19.117Z',
            invoice_placement: 'ON_SCHEDULED_INVOICE',
          },
          custom_fields: { foo: 'string' },
          description: 'description',
          ending_before: '2019-12-27T18:11:19.117Z',
          initial_quantity: 0,
          name: 'name',
          payment_gate_config: { payment_gate_type: 'STRIPE', tax_type: 'NONE' },
          quantity_management_mode: 'SEAT_BASED',
          seat_config: {
            initial_seat_ids: ['string'],
            seat_group_key: 'seat_group_key',
            initial_unassigned_seats: 0,
          },
          starting_at: '2019-12-27T18:11:19.117Z',
          temporary_id: 'temporary_id',
        },
      ],
      allow_contract_ending_before_finalized_invoice: true,
      allow_subhour_alignment: true,
      archive_commits: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      archive_credits: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      archive_scheduled_charges: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      archive_spend_trackers: ['string'],
      remove_overrides: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
      uniqueness_key: 'x',
      update_commits: [
        {
          commit_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          access_schedule: {
            add_schedule_items: [
              {
                amount: 0,
                ending_before: '2019-12-27T18:11:19.117Z',
                starting_at: '2019-12-27T18:11:19.117Z',
              },
            ],
            remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
            update_schedule_items: [
              {
                id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                amount: 0,
                ending_before: '2019-12-27T18:11:19.117Z',
                starting_at: '2019-12-27T18:11:19.117Z',
              },
            ],
          },
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          description: 'description',
          hierarchy_configuration: { child_access: { type: 'ALL' } },
          invoice_schedule: {
            add_schedule_items: [
              {
                timestamp: '2019-12-27T18:11:19.117Z',
                amount: 0,
                quantity: 0,
                unit_price: 0,
              },
            ],
            quantity_to_fiat_conversion_rate: 0,
            remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
            update_schedule_items: [
              {
                id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                amount: 0,
                quantity: 0,
                timestamp: '2019-12-27T18:11:19.117Z',
                unit_price: 0,
              },
            ],
          },
          name: 'name',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
          priority: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          rate_type: 'LIST_RATE',
          rollover_fraction: 0,
        },
      ],
      update_contract_end_date: '2019-12-27T18:11:19.117Z',
      update_contract_name: 'update_contract_name',
      update_credits: [
        {
          credit_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          access_schedule: {
            add_schedule_items: [
              {
                amount: 0,
                ending_before: '2019-12-27T18:11:19.117Z',
                starting_at: '2019-12-27T18:11:19.117Z',
              },
            ],
            remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
            update_schedule_items: [
              {
                id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                amount: 0,
                ending_before: '2019-12-27T18:11:19.117Z',
                starting_at: '2019-12-27T18:11:19.117Z',
              },
            ],
          },
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          description: 'description',
          hierarchy_configuration: { child_access: { type: 'ALL' } },
          name: 'name',
          netsuite_sales_order_id: 'netsuite_sales_order_id',
          priority: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          rate_type: 'LIST_RATE',
          rollover_fraction: 0,
        },
      ],
      update_net_payment_terms_days: 0,
      update_prepaid_balance_threshold_configuration: {
        commit: {
          description: 'description',
          name: 'name',
          priority: 0,
          product_id: 'product_id',
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          duration: { unit: 'DAYS', value: 0 },
          rate_type: 'COMMIT_RATE',
          rollover_fraction: 0,
          specifiers: [
            {
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
              product_tags: ['string'],
            },
          ],
        },
        custom_credit_type_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        discount_configuration: {
          cap: { amount: 0, spend_tracker_alias: 'spend_tracker_alias' },
          payment_fraction: 0,
        },
        is_enabled: true,
        payment_gate_config: {
          payment_gate_type: 'NONE',
          precalculated_tax_config: { tax_amount: 0, tax_name: 'tax_name' },
          stripe_config: {
            payment_type: 'INVOICE',
            invoice_metadata: { foo: 'string' },
          },
          tax_type: 'NONE',
        },
        recharge_to_amount: 0,
        threshold_amount: 0,
        threshold_balance_specifiers: [
          {
            exclude: [
              {
                custom_field_filters: [
                  {
                    entity: 'Commit',
                    key: 'key',
                    value: 'value',
                  },
                ],
              },
            ],
          },
        ],
      },
      update_recurring_commits: [
        {
          recurring_commit_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          access_amount: { quantity: 0, unit_price: 0 },
          ending_before: '2019-12-27T18:11:19.117Z',
          invoice_amount: { quantity: 0, unit_price: 0 },
          proration_rounding: {
            access: { decimal_places: -5, rounding_method: 'HALF_UP' },
            invoice: { decimal_places: -5, rounding_method: 'HALF_UP' },
          },
          rate_type: 'LIST_RATE',
        },
      ],
      update_recurring_credits: [
        {
          recurring_credit_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          access_amount: { quantity: 0, unit_price: 0 },
          ending_before: '2019-12-27T18:11:19.117Z',
          proration_rounding: { access: { decimal_places: -5, rounding_method: 'HALF_UP' } },
          rate_type: 'LIST_RATE',
        },
      ],
      update_scheduled_charges: [
        {
          scheduled_charge_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          invoice_schedule: {
            add_schedule_items: [
              {
                timestamp: '2019-12-27T18:11:19.117Z',
                amount: 0,
                quantity: 0,
                unit_price: 0,
              },
            ],
            quantity_to_fiat_conversion_rate: 0,
            remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
            update_schedule_items: [
              {
                id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
                amount: 0,
                quantity: 0,
                timestamp: '2019-12-27T18:11:19.117Z',
                unit_price: 0,
              },
            ],
          },
          netsuite_sales_order_id: 'netsuite_sales_order_id',
        },
      ],
      update_spend_threshold_configuration: {
        commit: {
          description: 'description',
          name: 'name',
          priority: 0,
          product_id: 'product_id',
        },
        discount_configuration: {
          cap: { amount: 0, spend_tracker_alias: 'spend_tracker_alias' },
          payment_fraction: 0,
        },
        is_enabled: true,
        payment_gate_config: {
          payment_gate_type: 'NONE',
          precalculated_tax_config: { tax_amount: 0, tax_name: 'tax_name' },
          stripe_config: {
            payment_type: 'INVOICE',
            invoice_metadata: { foo: 'string' },
          },
          tax_type: 'NONE',
        },
        threshold_amount: 0,
      },
      update_subscriptions: [
        {
          subscription_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          ending_before: '2019-12-27T18:11:19.117Z',
          name: 'name',
          proration_rounding: { decimal_places: -5, rounding_method: 'HALF_UP' },
          quantity_management_mode_update: {
            quantity_management_mode: 'SEAT_BASED',
            seat_config: { seat_group_key: 'seat_group_key' },
          },
          quantity_updates: [
            {
              starting_at: '2019-12-27T18:11:19.117Z',
              quantity: 0,
              quantity_delta: 0,
            },
          ],
          seat_updates: {
            add_seat_ids: [{ seat_ids: ['string'], starting_at: '2019-12-27T18:11:19.117Z' }],
            add_unassigned_seats: [{ quantity: 1, starting_at: '2019-12-27T18:11:19.117Z' }],
            remove_seat_ids: [{ seat_ids: ['string'], starting_at: '2019-12-27T18:11:19.117Z' }],
            remove_unassigned_seats: [{ quantity: 1, starting_at: '2019-12-27T18:11:19.117Z' }],
          },
        },
      ],
    });
  });

  test('editCommit: only required params', async () => {
    const responsePromise = client.v2.contracts.editCommit({
      commit_id: '5e7e82cf-ccb7-428c-a96f-a8e4f67af822',
      customer_id: '4c91c473-fc12-445a-9c38-40421d47023f',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('editCommit: required and optional params', async () => {
    const response = await client.v2.contracts.editCommit({
      commit_id: '5e7e82cf-ccb7-428c-a96f-a8e4f67af822',
      customer_id: '4c91c473-fc12-445a-9c38-40421d47023f',
      access_schedule: {
        add_schedule_items: [
          {
            amount: 0,
            ending_before: '2019-12-27T18:11:19.117Z',
            starting_at: '2019-12-27T18:11:19.117Z',
          },
        ],
        remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
        update_schedule_items: [
          {
            id: 'd5edbd32-c744-48cb-9475-a9bca0e6fa39',
            amount: 0,
            ending_before: '2025-03-12T00:00:00Z',
            starting_at: '2019-12-27T18:11:19.117Z',
          },
        ],
      },
      applicable_contract_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      applicable_product_tags: ['string'],
      description: 'description',
      hierarchy_configuration: { child_access: { type: 'ALL' } },
      invoice_contract_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      invoice_schedule: {
        add_schedule_items: [
          {
            timestamp: '2019-12-27T18:11:19.117Z',
            amount: 0,
            quantity: 0,
            unit_price: 0,
          },
        ],
        quantity_to_fiat_conversion_rate: 0,
        remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
        update_schedule_items: [
          {
            id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            amount: 0,
            quantity: 0,
            timestamp: '2019-12-27T18:11:19.117Z',
            unit_price: 0,
          },
        ],
      },
      name: 'name',
      priority: 0,
      product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      rate_type: 'LIST_RATE',
      specifiers: [
        {
          presentation_group_values: { foo: 'string' },
          pricing_group_values: { foo: 'string' },
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          product_tags: ['string'],
        },
      ],
    });
  });

  test('editCredit: only required params', async () => {
    const responsePromise = client.v2.contracts.editCredit({
      credit_id: '5e7e82cf-ccb7-428c-a96f-a8e4f67af822',
      customer_id: '4c91c473-fc12-445a-9c38-40421d47023f',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('editCredit: required and optional params', async () => {
    const response = await client.v2.contracts.editCredit({
      credit_id: '5e7e82cf-ccb7-428c-a96f-a8e4f67af822',
      customer_id: '4c91c473-fc12-445a-9c38-40421d47023f',
      access_schedule: {
        add_schedule_items: [
          {
            amount: 0,
            ending_before: '2019-12-27T18:11:19.117Z',
            starting_at: '2019-12-27T18:11:19.117Z',
          },
        ],
        remove_schedule_items: [{ id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
        update_schedule_items: [
          {
            id: 'd5edbd32-c744-48cb-9475-a9bca0e6fa39',
            amount: 0,
            ending_before: '2025-03-12T00:00:00Z',
            starting_at: '2019-12-27T18:11:19.117Z',
          },
        ],
      },
      applicable_contract_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
      applicable_product_tags: ['string'],
      description: 'description',
      hierarchy_configuration: { child_access: { type: 'ALL' } },
      name: 'name',
      priority: 0,
      product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      rate_type: 'LIST_RATE',
      specifiers: [
        {
          presentation_group_values: { foo: 'string' },
          pricing_group_values: { foo: 'string' },
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          product_tags: ['string'],
        },
      ],
    });
  });

  test('getEditHistory: only required params', async () => {
    const responsePromise = client.v2.contracts.getEditHistory({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getEditHistory: required and optional params', async () => {
    const response = await client.v2.contracts.getEditHistory({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
    });
  });
});
