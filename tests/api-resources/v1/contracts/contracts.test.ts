// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Metronome from '@metronome/sdk';

const client = new Metronome({
  bearerToken: 'My Bearer Token',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource contracts', () => {
  test('create: only required params', async () => {
    const responsePromise = client.v1.contracts.create({
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      starting_at: '2020-01-01T00:00:00.000Z',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.v1.contracts.create({
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      starting_at: '2020-01-01T00:00:00.000Z',
      allow_subhour_alignment: true,
      billing_provider_configuration: {
        billing_provider: 'stripe',
        billing_provider_configuration_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        delivery_method: 'direct_to_billing_provider',
      },
      commits: [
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
      credits: [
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
      custom_fields: { foo: 'string' },
      discounts: [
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
      ending_before: '2019-12-27T18:11:19.117Z',
      hierarchy_configuration: {
        parent: {
          contract_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          customer_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        },
        parent_behavior: { invoice_consolidation_type: 'CONCATENATE' },
        payer: 'SELF',
        usage_statement_behavior: 'CONSOLIDATE',
      },
      multiplier_override_prioritization: 'LOWEST_MULTIPLIER',
      name: 'name',
      net_payment_terms_days: 0,
      netsuite_sales_order_id: 'netsuite_sales_order_id',
      overrides: [
        {
          starting_at: '2019-12-27T18:11:19.117Z',
          applicable_product_tags: ['string'],
          ending_before: '2019-12-27T18:11:19.117Z',
          entitled: true,
          is_commit_specific: true,
          multiplier: 0,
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
          priority: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          target: 'COMMIT_RATE',
          tiers: [{ multiplier: 0, size: 0 }],
          type: 'OVERWRITE',
        },
      ],
      package_alias: 'package_alias',
      package_customizations: {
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
        add_overrides: [
          {
            starting_at: '2019-12-27T18:11:19.117Z',
            applicable_product_tags: ['string'],
            ending_before: '2019-12-27T18:11:19.117Z',
            entitled: true,
            is_commit_specific: true,
            multiplier: 0,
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
                template_any_commit_or_credit_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
                template_commit_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
                template_recurring_commit_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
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
            priority: 0,
            product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            target: 'COMMIT_RATE',
            tiers: [{ multiplier: 0, size: 0 }],
            type: 'OVERWRITE',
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
              access_policy: 'BILLING_PERIOD_PAID',
              allocation: 'INDIVIDUAL',
              subscription_id: 'subscription_id',
              template_subscription_alias: 'template_subscription_alias',
              template_subscription_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
              access_policy: 'BILLING_PERIOD_PAID',
              allocation: 'INDIVIDUAL',
              subscription_id: 'subscription_id',
              template_subscription_alias: 'template_subscription_alias',
              template_subscription_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
            },
            temporary_id: 'temporary_id',
          },
        ],
        add_scheduled_charges: [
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
        modify_recurring_commits: [
          {
            anchor_date: '2019-12-27T18:11:19.117Z',
            template_recurring_commit_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          },
        ],
        modify_recurring_credits: [
          {
            anchor_date: '2019-12-27T18:11:19.117Z',
            template_recurring_credit_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          },
        ],
        modify_subscriptions: [
          {
            initial_quantity: 0,
            initial_seat_ids: ['string'],
            initial_unassigned_seats: 0,
            subscription_anchor_date: '2019-12-27T18:11:19.117Z',
            template_subscription_alias: 'template_subscription_alias',
            template_subscription_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          },
        ],
        modify_usage_statement_schedule: { billing_anchor_date: '2019-12-27T18:11:19.117Z' },
        set_billing_provider_configuration: {
          billing_provider: 'aws_marketplace',
          billing_provider_configuration_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          delivery_method: 'direct_to_billing_provider',
        },
        set_prepaid_balance_threshold_configuration: {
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
        set_spend_threshold_configuration: {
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
      },
      package_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      prepaid_balance_threshold_configuration: {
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
      professional_services: [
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
      rate_card_alias: 'rate_card_alias',
      rate_card_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      recurring_commits: [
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
            allocation: 'INDIVIDUAL',
          },
          temporary_id: 'temporary_id',
        },
      ],
      recurring_credits: [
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
            allocation: 'INDIVIDUAL',
          },
          temporary_id: 'temporary_id',
        },
      ],
      reseller_royalties: [
        {
          fraction: 0,
          netsuite_reseller_id: 'netsuite_reseller_id',
          reseller_type: 'AWS',
          starting_at: '2019-12-27T18:11:19.117Z',
          applicable_product_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          applicable_product_tags: ['string'],
          aws_options: {
            aws_account_number: 'aws_account_number',
            aws_offer_id: 'aws_offer_id',
            aws_payer_reference_id: 'aws_payer_reference_id',
          },
          ending_before: '2019-12-27T18:11:19.117Z',
          gcp_options: { gcp_account_id: 'gcp_account_id', gcp_offer_id: 'gcp_offer_id' },
          reseller_contract_value: 0,
        },
      ],
      revenue_system_configuration: {
        delivery_method: 'direct_to_billing_provider',
        provider: 'netsuite',
        revenue_system_configuration_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      },
      salesforce_opportunity_id: 'salesforce_opportunity_id',
      scheduled_charges: [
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
      scheduled_charges_on_usage_invoices: 'ALL',
      spend_threshold_configuration: {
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
      spend_trackers: [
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
      subscriptions: [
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
      total_contract_value: 0,
      transition: {
        from_contract_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        type: 'RENEWAL',
        future_invoice_behavior: { trueup: 'REMOVE' },
      },
      uniqueness_key: 'x',
      usage_filter: {
        group_key: 'group_key',
        group_values: ['string'],
        starting_at: '2019-12-27T18:11:19.117Z',
      },
      usage_statement_schedule: {
        frequency: 'MONTHLY',
        billing_anchor_date: '2019-12-27T18:11:19.117Z',
        day: 'FIRST_OF_MONTH',
        invoice_generation_starting_at: '2019-12-27T18:11:19.117Z',
      },
    });
  });

  test('retrieve: only required params', async () => {
    const responsePromise = client.v1.contracts.retrieve({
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
    const response = await client.v1.contracts.retrieve({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      include_balance: true,
      include_ledgers: true,
    });
  });

  test('list: only required params', async () => {
    const responsePromise = client.v1.contracts.list({ customer_id: '9b85c1c1-5238-4f2a-a409-61412905e1e1' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('list: required and optional params', async () => {
    const response = await client.v1.contracts.list({
      customer_id: '9b85c1c1-5238-4f2a-a409-61412905e1e1',
      covering_date: '2019-12-27T18:11:19.117Z',
      cursor: 'cursor',
      include_archived: true,
      include_balance: true,
      include_ledgers: true,
      limit: 1,
      starting_at: '2019-12-27T18:11:19.117Z',
    });
  });

  test('addManualBalanceEntry: only required params', async () => {
    const responsePromise = client.v1.contracts.addManualBalanceEntry({
      id: '6162d87b-e5db-4a33-b7f2-76ce6ead4e85',
      amount: -1000,
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      reason: 'Reason for entry',
      segment_id: '66368e29-3f97-4d15-a6e9-120897f0070a',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('addManualBalanceEntry: required and optional params', async () => {
    const response = await client.v1.contracts.addManualBalanceEntry({
      id: '6162d87b-e5db-4a33-b7f2-76ce6ead4e85',
      amount: -1000,
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      reason: 'Reason for entry',
      segment_id: '66368e29-3f97-4d15-a6e9-120897f0070a',
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      per_group_amounts: { foo: 0 },
      timestamp: '2019-12-27T18:11:19.117Z',
      uniqueness_key: 'x',
    });
  });

  test('amend: only required params', async () => {
    const responsePromise = client.v1.contracts.amend({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      starting_at: '2020-01-01T00:00:00.000Z',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('amend: required and optional params', async () => {
    const response = await client.v1.contracts.amend({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      starting_at: '2020-01-01T00:00:00.000Z',
      commits: [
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
      credits: [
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
      custom_fields: { foo: 'string' },
      discounts: [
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
      netsuite_sales_order_id: 'netsuite_sales_order_id',
      overrides: [
        {
          starting_at: '2019-12-27T18:11:19.117Z',
          applicable_product_tags: ['string'],
          ending_before: '2019-12-27T18:11:19.117Z',
          entitled: true,
          is_commit_specific: true,
          multiplier: 0,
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
          priority: 0,
          product_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          target: 'COMMIT_RATE',
          tiers: [{ multiplier: 0, size: 0 }],
          type: 'OVERWRITE',
        },
      ],
      professional_services: [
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
      reseller_royalties: [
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
      salesforce_opportunity_id: 'salesforce_opportunity_id',
      scheduled_charges: [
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
      total_contract_value: 0,
    });
  });

  test('archive: only required params', async () => {
    const responsePromise = client.v1.contracts.archive({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      void_invoices: true,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('archive: required and optional params', async () => {
    const response = await client.v1.contracts.archive({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      void_invoices: true,
    });
  });

  test('createHistoricalInvoices: only required params', async () => {
    const responsePromise = client.v1.contracts.createHistoricalInvoices({
      invoices: [
        {
          contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
          credit_type_id: '2714e483-4ff1-48e4-9e25-ac732e8f24f2',
          customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
          exclusive_end_date: '2020-02-01T00:00:00.000Z',
          inclusive_start_date: '2020-01-01T00:00:00.000Z',
          issue_date: '2020-02-01T00:00:00.000Z',
          usage_line_items: [
            {
              exclusive_end_date: '2020-02-01T00:00:00.000Z',
              inclusive_start_date: '2020-01-01T00:00:00.000Z',
              product_id: 'f14d6729-6a44-4b13-9908-9387f1918790',
            },
          ],
        },
      ],
      preview: false,
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('createHistoricalInvoices: required and optional params', async () => {
    const response = await client.v1.contracts.createHistoricalInvoices({
      invoices: [
        {
          contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
          credit_type_id: '2714e483-4ff1-48e4-9e25-ac732e8f24f2',
          customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
          exclusive_end_date: '2020-02-01T00:00:00.000Z',
          inclusive_start_date: '2020-01-01T00:00:00.000Z',
          issue_date: '2020-02-01T00:00:00.000Z',
          usage_line_items: [
            {
              exclusive_end_date: '2020-02-01T00:00:00.000Z',
              inclusive_start_date: '2020-01-01T00:00:00.000Z',
              product_id: 'f14d6729-6a44-4b13-9908-9387f1918790',
              presentation_group_values: { foo: 'string' },
              pricing_group_values: { foo: 'string' },
              quantity: 100,
              subtotals_with_quantity: [
                {
                  exclusive_end_date: '2019-12-27T18:11:19.117Z',
                  inclusive_start_date: '2019-12-27T18:11:19.117Z',
                  quantity: 0,
                },
              ],
            },
          ],
          billable_status: 'billable',
          breakdown_granularity: 'HOUR',
          custom_fields: { foo: 'string' },
        },
      ],
      preview: false,
    });
  });

  test('getNetBalance: only required params', async () => {
    const responsePromise = client.v1.contracts.getNetBalance({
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

  test('getNetBalance: required and optional params', async () => {
    const response = await client.v1.contracts.getNetBalance({
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      access_type: 'SPEND',
      credit_type_id: '2714e483-4ff1-48e4-9e25-ac732e8f24f2',
      filters: [
        {
          balance_types: ['CREDIT'],
          custom_fields: { campaign: 'free-trial' },
          ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
        },
        {
          balance_types: ['PREPAID_COMMIT', 'POSTPAID_COMMIT'],
          custom_fields: { campaign: 'signup-promotion' },
          ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
        },
      ],
      invoice_inclusion_mode: 'FINALIZED',
    });
  });

  test('getSubscriptionSeatsHistory: only required params', async () => {
    const responsePromise = client.v1.contracts.getSubscriptionSeatsHistory({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      subscription_id: '1a824d53-bde6-4d82-96d7-6347ff227d5c',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getSubscriptionSeatsHistory: required and optional params', async () => {
    const response = await client.v1.contracts.getSubscriptionSeatsHistory({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      subscription_id: '1a824d53-bde6-4d82-96d7-6347ff227d5c',
      covering_date: '2024-01-15T00:00:00.000Z',
      cursor: 'cursor',
      ending_before: '2019-12-27T18:11:19.117Z',
      limit: 10,
      starting_at: '2019-12-27T18:11:19.117Z',
    });
  });

  test('getSubscriptionStatus: only required params', async () => {
    const responsePromise = client.v1.contracts.getSubscriptionStatus({
      contract_id: 'da4fe8ae-3f52-4bca-aadb-1ac21fbaaa2a',
      customer_id: '0353d10f-9f86-4efb-aeb2-8f207bdfdb4c',
      subscription_id: '2c92a8fa-8c44-4f24-a583-43c447735f62',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('getSubscriptionStatus: required and optional params', async () => {
    const response = await client.v1.contracts.getSubscriptionStatus({
      contract_id: 'da4fe8ae-3f52-4bca-aadb-1ac21fbaaa2a',
      customer_id: '0353d10f-9f86-4efb-aeb2-8f207bdfdb4c',
      subscription_id: '2c92a8fa-8c44-4f24-a583-43c447735f62',
    });
  });

  test('listBalances: only required params', async () => {
    const responsePromise = client.v1.contracts.listBalances({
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

  test('listBalances: required and optional params', async () => {
    const response = await client.v1.contracts.listBalances({
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      id: '6162d87b-e5db-4a33-b7f2-76ce6ead4e85',
      access_type: 'SPEND',
      covering_date: '2019-12-27T18:11:19.117Z',
      effective_before: '2019-12-27T18:11:19.117Z',
      exclude_zero_balances: true,
      include_archived: true,
      include_balance: true,
      include_contract_balances: true,
      include_ledgers: true,
      limit: 1,
      next_page: 'next_page',
      starting_at: '2019-12-27T18:11:19.117Z',
    });
  });

  test('listSeatBalances: only required params', async () => {
    const responsePromise = client.v1.contracts.listSeatBalances({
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

  test('listSeatBalances: required and optional params', async () => {
    const response = await client.v1.contracts.listSeatBalances({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      covering_date: '2024-03-01T00:00:00.000Z',
      cursor: 'cursor',
      effective_before: '2019-12-27T18:11:19.117Z',
      include_credits_and_commits: true,
      include_ledgers: true,
      limit: 25,
      seat_ids: ['string'],
      skip_missing_seat_ids: true,
      starting_at: '2019-12-27T18:11:19.117Z',
      subscription_ids: ['8deed800-1b7a-495d-a207-6c52bac54dc9'],
    });
  });

  test('retrieveRateSchedule: only required params', async () => {
    const responsePromise = client.v1.contracts.retrieveRateSchedule({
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

  test('retrieveRateSchedule: required and optional params', async () => {
    const response = await client.v1.contracts.retrieveRateSchedule({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      limit: 1,
      next_page: 'next_page',
      at: '2020-01-01T00:00:00.000Z',
      selectors: [
        {
          billing_frequency: 'MONTHLY',
          partial_pricing_group_values: { region: 'us-west-2', cloud: 'aws' },
          pricing_group_values: { foo: 'string' },
          product_id: 'd6300dbb-882e-4d2d-8dec-5125d16b65d0',
          product_tags: ['string'],
        },
      ],
    });
  });

  test('retrieveSubscriptionQuantityHistory: only required params', async () => {
    const responsePromise = client.v1.contracts.retrieveSubscriptionQuantityHistory({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      subscription_id: '1a824d53-bde6-4d82-96d7-6347ff227d5c',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('retrieveSubscriptionQuantityHistory: required and optional params', async () => {
    const response = await client.v1.contracts.retrieveSubscriptionQuantityHistory({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      subscription_id: '1a824d53-bde6-4d82-96d7-6347ff227d5c',
    });
  });

  test('scheduleProServicesInvoice: only required params', async () => {
    const responsePromise = client.v1.contracts.scheduleProServicesInvoice({
      contract_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      customer_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      issued_at: '2019-12-27T18:11:19.117Z',
      line_items: [{ professional_service_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('scheduleProServicesInvoice: required and optional params', async () => {
    const response = await client.v1.contracts.scheduleProServicesInvoice({
      contract_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      customer_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      issued_at: '2019-12-27T18:11:19.117Z',
      line_items: [
        {
          professional_service_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          amendment_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          amount: 0,
          metadata: 'metadata',
          netsuite_invoice_billing_end: '2019-12-27T18:11:19.117Z',
          netsuite_invoice_billing_start: '2019-12-27T18:11:19.117Z',
          quantity: 0,
          unit_price: 0,
        },
      ],
      netsuite_invoice_header_end: '2019-12-27T18:11:19.117Z',
      netsuite_invoice_header_start: '2019-12-27T18:11:19.117Z',
    });
  });

  test('setUsageFilter: only required params', async () => {
    const responsePromise = client.v1.contracts.setUsageFilter({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      group_key: 'business_subscription_id',
      group_values: ['ID-1', 'ID-2'],
      starting_at: '2020-01-01T00:00:00.000Z',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('setUsageFilter: required and optional params', async () => {
    const response = await client.v1.contracts.setUsageFilter({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      group_key: 'business_subscription_id',
      group_values: ['ID-1', 'ID-2'],
      starting_at: '2020-01-01T00:00:00.000Z',
    });
  });

  test('updateEndDate: only required params', async () => {
    const responsePromise = client.v1.contracts.updateEndDate({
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

  test('updateEndDate: required and optional params', async () => {
    const response = await client.v1.contracts.updateEndDate({
      contract_id: 'd7abd0cd-4ae9-4db7-8676-e986a4ebd8dc',
      customer_id: '13117714-3f05-48e5-a6e9-a66093f13b4d',
      allow_ending_before_finalized_invoice: true,
      allow_subhour_alignment: true,
      ending_before: '2020-01-01T00:00:00.000Z',
    });
  });
});
