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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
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
            <h2>{title}</h2>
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
          <h2>Contact Us</h2>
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
