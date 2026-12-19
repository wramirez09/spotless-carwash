import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'washClubSection',
  title: 'Wash Club — Memberships',
  type: 'document',

  description:
    'Manage the Spotless Wash Club membership content, Touch4Wash plans, loyalty rewards, app downloads and shared location callout.',

  preview: {
    prepare: () => ({
      title: 'Wash Club — Memberships',
    }),
  },

  groups: [
    { name: 'intro', title: 'Introduction', default: true },
    { name: 'benefits', title: 'Benefits & Locations' },
    { name: 'plans', title: 'Membership Plans' },
    { name: 'loyalty', title: 'Loyalty Rewards' },
    { name: 'app', title: 'App Downloads' },
    { name: 'callout', title: 'Location CTA' },
  ],

  fields: [
    // INTRODUCTION

    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      group: 'intro',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      group: 'intro',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'accent',
      title: 'Highlighted Headline',
      type: 'string',
      group: 'intro',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'description',
      title: 'Introduction',
      type: 'text',
      rows: 4,
      group: 'intro',
      validation: (r) => r.required(),
    }),

    defineField({
      name: 'valueLine',
      title: 'Starting Price Message',
      type: 'string',
      group: 'intro',
      validation: (r) => r.required(),
    }),

    // BENEFITS

    defineField({
      name: 'benefits',
      title: 'Membership Benefits',
      type: 'array',
      group: 'benefits',
      validation: (r) => r.required().min(3).max(3),
      of: [
        {
          type: 'object',
          name: 'membershipBenefit',
          fields: [
            defineField({
              name: 'title',
              title: 'Benefit Title',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'description',
              title: 'Benefit Description',
              type: 'text',
              rows: 2,
              validation: (r) => r.required(),
            }),
          ],
          preview: {
            select: { title: 'title' },
          },
        },
      ],
    }),

    defineField({
      name: 'locations',
      title: 'All Locations Message',
      type: 'object',
      group: 'benefits',
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'title',
          title: 'Heading',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
          validation: (r) => r.required(),
        }),
      ],
    }),

    // MEMBERSHIP PLANS

    defineField({
      name: 'plans',
      title: 'Membership Plans',
      type: 'array',
      group: 'plans',
      description:
        'Touch4Wash membership plans. Keep prices and features consistent with the external join pages.',
      validation: (r) => r.required().min(3).max(3),
      of: [
        {
          type: 'object',
          name: 'membershipPlan',
          fields: [
            defineField({
              name: 'name',
              title: 'Plan Name',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'category',
              title: 'Plan Category',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'price',
              title: 'Monthly Price',
              type: 'string',
              description:
                'Enter the amount without the dollar sign, e.g. 32.99.',
              validation: (r) =>
                r.required().regex(/^\d+(\.\d{2})?$/),
            }),
            defineField({
              name: 'theme',
              title: 'Card Color',
              type: 'string',
              options: {
                list: [
                  { title: 'Purple', value: 'purple' },
                  { title: 'Cyan', value: 'cyan' },
                  { title: 'Yellow', value: 'yellow' },
                ],
                layout: 'radio',
              },
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'featured',
              title: 'Featured Plan',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'features',
              title: 'Plan Features',
              type: 'array',
              of: [{ type: 'string' }],
              validation: (r) => r.required().min(1),
            }),
            defineField({
              name: 'button',
              title: 'Join Button Label',
              type: 'string',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'href',
              title: 'Touch4Wash Join URL',
              type: 'url',
              validation: (r) =>
                r.required().uri({ scheme: ['https'] }),
            }),
          ],
          preview: {
            select: {
              title: 'name',
              price: 'price',
            },
            prepare({ title, price }) {
              return {
                title,
                subtitle: `$${price ?? '0.00'} per month`,
              }
            },
          },
        },
      ],
    }),

    // LOYALTY REWARDS

    defineField({
      name: 'loyalty',
      title: 'Loyalty Rewards Callout',
      type: 'object',
      group: 'loyalty',
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'title',
          title: 'Heading',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'note',
          title: 'Additional Note',
          type: 'string',
          validation: (r) => r.required(),
        }),
      ],
    }),

    // APP DOWNLOADS

    defineField({
      name: 'app',
      title: 'Touch4Wash App',
      type: 'object',
      group: 'app',
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'title',
          title: 'Heading',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'accent',
          title: 'Highlighted Heading',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'apple',
          title: 'Apple App Store URL',
          type: 'url',
          validation: (r) =>
            r.required().uri({ scheme: ['https'] }),
        }),
        defineField({
          name: 'google',
          title: 'Google Play URL',
          type: 'url',
          validation: (r) =>
            r.required().uri({ scheme: ['https'] }),
        }),
      ],
    }),

    // SHARED LOCATION CTA

    defineField({
      name: 'callout',
      title: 'Shared Location Membership CTA',
      type: 'object',
      group: 'callout',
      description:
        'This content appears on both Madison Street and Roosevelt Road location pages.',
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Eyebrow',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'title',
          title: 'Heading',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 3,
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'cta',
          title: 'Explore Wash Club Button',
          type: 'ctaLink',
          validation: (r) => r.required(),
        }),
      ],
    }),
  ],
})
