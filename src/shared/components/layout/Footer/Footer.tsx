import { Mail, Phone } from 'lucide-react'
import { footerMenus, legalLinks } from '@/shared/config/navigation'
import { linkHref } from '@/shared/config/routes'
import { site } from '@/shared/config/site'
import { cx } from '@/shared/lib/cx'
import { externalLinkProps } from '@/shared/lib/externalLink'
import styles from './Footer.module.css'

function SocialIcon({ kind }: { kind: (typeof site.socials)[number]['icon'] }) {
  if (kind === 'facebook') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    )
  }
  if (kind === 'instagram') {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (kind === 'linkedin') {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    )
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.6 1.9 3.2 3.5 3.5l1.2-1 1.6.7-.3 1.5c-.4.4-1 .5-1.6.4-2.7-.5-5-2.8-5.5-5.5-.1-.6 0-1.2.4-1.6l1.5-.3.7 1.6-1 .7z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={cx('wrap', styles.main)}>
        <div className={styles.brand}>
          <img src={site.logoWhite} alt="Rishvi Ltd" width="281" height="93" className={styles.logo} loading="lazy" />
          <p className={styles.tagline}>Thank you for visiting our website and we hope it interests you.</p>
          <div className={styles.socials}>
            {site.socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={styles.socialBtn}
                {...externalLinkProps(href)}
              >
                <SocialIcon kind={icon} />
              </a>
            ))}
          </div>
        </div>

        {footerMenus.map(({ title, links }) => (
          <div className={styles.col} key={title}>
            <h4>{title}</h4>
            <ul className={styles.list}>
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={linkHref(href)} {...externalLinkProps(href)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={styles.col}>
          <h4>Contact Us</h4>
          <ul className={styles.contactList}>
            <li>
              <a href={site.whatsapp.href} {...externalLinkProps(site.whatsapp.href)}>
                <WhatsAppIcon />
                <span>{site.whatsapp.label}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone}`}>
                <Phone size={16} strokeWidth={2} aria-hidden="true" />
                <span>{site.phone}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.badges}>
          <img
            src="/uploads/linnworks-certified-shield-small.webp"
            alt="Certified partner"
            width="192"
            height="192"
            className={styles.badgeShield}
            loading="lazy"
          />
          <div className={styles.badgeOdooCard}>
            <img
              src="/uploads/odoo-learning-partner-small.webp"
              alt="Odoo Learning Partner"
              width="256"
              height="128"
              className={styles.badgeOdoo}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={cx('wrap', styles.legalBar)}>
          <span>© Copyright 2026 Rishvi LTD, All Rights Reserved.</span>
          <div className={styles.legalLinks} aria-label="Legal">
            {legalLinks.map(({ label, href }) => (
              <a key={label} href={linkHref(href)} {...externalLinkProps(href)}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
