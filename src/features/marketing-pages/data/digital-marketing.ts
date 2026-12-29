import { routes } from '@/shared/config/routes'
import type { MarketingPage } from '../marketing-pages.types'

export const digitalMarketing: MarketingPage = {
  path: routes.digitalMarketing,
  seoTitle: 'Digital Marketing Services for E-commerce | Rishvi Ltd',
  description:
    'SEO, PPC, Google Ads, social media, email marketing, remarketing and display advertising for e-commerce businesses. Talk to Rishvi Ltd about your goals.',
  title: 'Digital Marketing',
  blocks: [
    {
      type: 'story',
      kicker: 'Services',
      heading: 'Digital Marketing',
      parts: [
        {
          paragraphs: [
            'How do you **switch those on-line customers into paying customers**? With best net advertising and marketing offerings from an award-prevailing on-line advertising and marketing company. Your internet site is arguably your maximum essential advertising and marketing asset and have to function your on-line income representative. But how effortlessly can or not it’s found?',
            'We help you develop an online marketing strategy to drive more qualified visitors to your site and convert those visitors into leads and sales. What are you waiting for? [Contact Us](https://linnworkscustom.com/contact-us/) today and start dominating the web.',
          ],
          drawing: 'campaign',
        },
        {
          paragraphs: [
            'Looking to **boost your online presence and climb the search engine rankings**? Our SEO services are tailored to optimize your website for maximum visibility and organic traffic. With a dedicated team of experts, we employ cutting-edge strategies to enhance your website’s performance, from keyword research and on-page optimization to link building and content creation.',
            'By staying ahead of the curve with the latest SEO trends and algorithms, we ensure that your website not only ranks higher but also maintains its position in the long run.',
            'Let us help you unlock the full potential of your online business with our comprehensive and results-driven SEO solutions tailored to your needs.',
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
      heading: 'We offer a range of SEO service options to suit your specific needs and goals:',
      lead: 'Offering tailored solutions to meet your unique needs with our featured services.',
      items: [
        {
          title: 'Email Marketing',
          text: 'Our expert electronic mail entrepreneurs assist your enterprise live top-of-thoughts together along with your possibilities and present clients via way of means of sending custom electronic mail newsletters each month. Our crew handles the design, copywriting, and your client listing segmentation even as you generate extra leads and sales.',
          drawing: 'newsletter',
        },
        {
          title: 'Remarketing Advertising',
          text: 'After you search for a product online, have you ever wondered why you see that product and company wherever you search? This is remarketing in action. Target site visitors who don’t convert 7, 45, or even 90 days after visiting your site with remarketing ads and convert them to paying customers.',
          drawing: 'remarketing',
        },
        {
          title: 'Pay Per Click Advertising (PPC)',
          text: 'Pay-per-click (PPC) marketing and marketing is each a short-time period and long-time period virtual advertising approach to place your organization on the pinnacle of seek engine results. No ready to develop rankings; you get immediate visibility and leads. You get a PPC crew sponsored with the aid of using Google and Microsoft optimizing your campaigns, reducing your cost-per-lead from PPC.',
          drawing: 'payPerClick',
        },
        {
          title: 'Social Media Marketing',
          text: 'Social media users spend an average of three hours a day browsing their preferred platforms, making social media marketing an effective advertising strategy for generating leads and engaging with the local community. Get more likes and followers for your Page on popular channels like Facebook, Instagram, LinkedIn, Twitter and more!',
          drawing: 'social',
        },
        {
          title: 'Display Advertising',
          text: 'Display marketing and marketing is a shape of PPC advertising and marketing those objectives unsuspecting customers primarily based totally at the demographics of your present day clients. Create enticing advertisements that develop emblem recognition and resonate with clients earlier than they want you.',
          drawing: 'displayAds',
        },
        {
          title: 'SEO (Search Engine Optimization)',
          text: '93% of on line reviews begin with seek engines, so in case your commercial enterprise desires to generate greater internet site traffic, leads, and income, you want search engine marketing services. search engine marketing generates better key-word scores on Google, ensuing in greater certified internet site traffic, leads, and income from the web.',
          drawing: 'keywords',
        },
        {
          title: 'Google Advertising',
          text: 'Google advertisements are the maximum low cost domestic offerings advertising strategy. Found on the very pinnacle of Google on each cell seeks and computer seeks, Local Services connects your commercial enterprise with certified clients seeking out your precise offerings proper now.',
          drawing: 'localAds',
        },
      ],
    },
  ],
}
