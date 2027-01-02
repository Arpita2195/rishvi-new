import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const digitalMarketing: MarketingPage = {
  path: routes.digitalMarketing,
  seoTitle: 'Digital Marketing Services for E-commerce | Rishvi Ltd',
  description:
    'SEO, PPC, Google Ads, social media, email marketing, remarketing and display advertising for e-commerce businesses. Talk to Rishvi Ltd about your goals.',
  title: 'Digital Marketing',
  ctaHeading: 'Bring More Visitors to Your Online Shop',
  blocks: [
    {
      type: 'story',
      kicker: 'Services',
      heading: 'Digital Marketing for Online Shops',
      parts: [
        {
          paragraphs: [
            'How do you **turn visitors into paying customers**? Your website is one of your most important marketing tools, and it should work like a good sales person. But that only helps if people can find it. As an award-winning online marketing company, we help you with both.',
            'We develop an online marketing plan with you that brings the right visitors to your site and turns more of them into customers. [Contact us](/contact-us/) and tell us what you want to achieve.',
          ],
          drawing: 'campaign',
        },
        {
          paragraphs: [
            'Our SEO work helps your website **appear higher in the search results**. We find the words your customers use, improve your page titles and texts, make the site faster and add useful content.',
            'Search engines change often, so this work is never finished in one go. We check your positions regularly and adjust the pages that lose visitors.',
            'You receive clear reports, so you can see which pages bring visitors and enquiries.',
          ],
          drawing: {
            src: '/services/search-results.webp',
            alt: 'Example of a search page: an online shop moves up to the first place, and a line shows more visitors over time.',
            width: 1440,
            height: 1190,
          },
        },
      ],
    },
    {
      type: 'mosaic',
      kicker: 'How We Can Help',
      heading: 'SEO, Advertising and Email Services',
      lead: 'Choose one service or combine several. We start with the one that helps your shop most.',
      items: [
        {
          title: 'Email Marketing',
          text: 'We help you stay in touch with your customers through regular newsletters. We design the email, write the text and divide your list into groups, so people receive offers that suit them.',
          drawing: 'newsletter',
        },
        {
          title: 'Remarketing Advertising',
          text: 'Most visitors do not buy on their first visit. Remarketing shows them your products again on other websites, for example 7, 45 or 90 days later, and brings some of them back to your shop.',
          drawing: 'remarketing',
        },
        {
          title: 'Pay Per Click Advertising (PPC)',
          text: 'With pay-per-click advertising you appear at the top of the search results right away and pay only when someone clicks. We set up your campaigns on Google and Microsoft and improve them step by step to lower the cost of each enquiry.',
          drawing: 'payPerClick',
        },
        {
          title: 'Social Media Marketing',
          text: 'Your customers spend time on Facebook, Instagram and LinkedIn every day. We plan posts and adverts that show your products, answer questions and lead people to your shop.',
          drawing: 'social',
        },
        {
          title: 'Display Advertising',
          text: 'Display adverts are pictures on other websites. They reach people who are similar to your present customers but do not know you yet, so they remember your brand when they need your product.',
          drawing: 'displayAds',
        },
        {
          title: 'SEO (Search Engine Optimization)',
          text: '93% of online experiences begin with a search engine. Search engine optimisation helps your website appear higher in those results, so more of the right visitors find you without paying for each click.',
          drawing: 'keywords',
        },
        {
          title: 'Google Advertising',
          text: 'Google Ads put your offer in front of people who are searching for it at that moment, on a phone or a computer. We choose the search words, write the adverts and watch the budget.',
          drawing: 'localAds',
        },
      ],
    },
  ],
}
