import { useId } from 'react'
import type { ProductId } from '../../home.types'
import styles from './Products.module.css'

/** Small illustration on each product card. */
export function ProductVisual({ id }: { id: ProductId }) {
  // The ring shows every card more than once
  const gradient = useId()

  switch (id) {
    case 'hypership-ai':
      return (
        <svg viewBox="0 0 280 184" fill="none" className={styles.productMockSvg} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="260"
            height="164"
            rx="14"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect
            x="24"
            y="24"
            width="128"
            height="72"
            rx="10"
            fill="rgba(16,24,64,0.42)"
            stroke="rgba(157,189,245,0.32)"
          />
          <path
            d="M56 44l20-10 20 10v24l-20 10-20-10V44z"
            fill="rgba(157,189,245,0.22)"
            stroke="#b8d0ff"
            strokeWidth="1.6"
          />
          <path d="M56 44l20 10 20-10M76 54v24" stroke="#b8d0ff" strokeWidth="1.6" />
          <path
            d="M104 68c12-16 24-18 34-8"
            stroke="#93c5fd"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          <circle cx="104" cy="68" r="3.5" fill="#93c5fd" />
          <circle cx="138" cy="60" r="4" fill="#c4b5fd" />
          <rect x="162" y="24" width="94" height="32" rx="8" fill="rgba(255,255,255,0.12)" />
          <rect x="172" y="34" width="42" height="5" rx="2.5" fill="rgba(255,255,255,0.78)" />
          <rect x="172" y="44" width="28" height="4" rx="2" fill="rgba(255,255,255,0.42)" />
          <rect x="224" y="34" width="22" height="12" rx="6" fill="#93c5fd" />
          <rect x="162" y="64" width="94" height="32" rx="8" fill="rgba(255,255,255,0.08)" />
          <rect x="172" y="74" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.58)" />
          <rect x="172" y="84" width="32" height="4" rx="2" fill="rgba(255,255,255,0.34)" />
          <rect
            x="24"
            y="108"
            width="232"
            height="52"
            rx="10"
            fill="rgba(16,24,64,0.38)"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect x="36" y="122" width="84" height="6" rx="3" fill="rgba(255,255,255,0.74)" />
          <rect x="36" y="136" width="150" height="8" rx="4" fill="rgba(255,255,255,0.14)" />
          <rect x="36" y="136" width="114" height="8" rx="4" fill={`url(#${gradient})`} />
          <circle cx="232" cy="134" r="12" fill="rgba(147,197,253,0.22)" stroke="#bfdbfe" strokeWidth="1.4" />
          <path
            d="M227 134l3.5 3.5 6.5-7"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id={gradient} x1="36" y1="0" x2="150" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#93c5fd" />
              <stop offset="1" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
        </svg>
      )

    case 'hyperstock-ai':
      return (
        <svg viewBox="0 0 280 184" fill="none" className={styles.productMockSvg} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="260"
            height="164"
            rx="14"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect x="24" y="24" width="176" height="30" rx="10" fill="rgba(255,255,255,0.14)" />
          <circle cx="40" cy="39" r="7" fill="#d8b4fe" />
          <rect x="54" y="36" width="124" height="6" rx="3" fill="rgba(255,255,255,0.82)" />
          <rect
            x="46"
            y="62"
            width="210"
            height="44"
            rx="10"
            fill="rgba(24,18,58,0.44)"
            stroke="rgba(216,180,254,0.34)"
          />
          <path d="M64 76l3 6 6 3-6 3-3 6-3-6-6-3 6-3 3-6z" fill="#f3e8ff" />
          <rect x="82" y="75" width="132" height="6" rx="3" fill="rgba(255,255,255,0.84)" />
          <rect x="82" y="87" width="92" height="5" rx="2.5" fill="rgba(216,180,254,0.72)" />
          <rect x="24" y="114" width="232" height="46" rx="10" fill="rgba(255,255,255,0.09)" />
          <rect x="38" y="138" width="12" height="14" rx="3" fill="rgba(216,180,254,0.45)" />
          <rect x="58" y="130" width="12" height="22" rx="3" fill="rgba(216,180,254,0.65)" />
          <rect x="78" y="124" width="12" height="28" rx="3" fill="#d8b4fe" />
          <rect x="98" y="134" width="12" height="18" rx="3" fill="rgba(216,180,254,0.58)" />
          <rect x="118" y="120" width="12" height="32" rx="3" fill="#f3e8ff" />
          <path
            d="M148 144l20-12 18 6 24-16 26 8"
            stroke="#e9d5ff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="236" cy="130" r="3.5" fill="#fff" />
        </svg>
      )

    case 'hyper-pos':
      return (
        <svg viewBox="0 0 280 184" fill="none" className={styles.productMockSvg} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="260"
            height="164"
            rx="14"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect x="24" y="24" width="58" height="46" rx="8" fill="rgba(255,255,255,0.14)" />
          <rect x="34" y="34" width="26" height="14" rx="4" fill="rgba(196,181,253,0.55)" />
          <rect x="34" y="54" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.72)" />
          <rect x="90" y="24" width="58" height="46" rx="8" fill="rgba(255,255,255,0.1)" />
          <rect x="100" y="34" width="26" height="14" rx="4" fill="rgba(167,139,250,0.55)" />
          <rect x="100" y="54" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="24" y="78" width="58" height="46" rx="8" fill="rgba(255,255,255,0.1)" />
          <rect x="34" y="88" width="26" height="14" rx="4" fill="rgba(216,180,254,0.55)" />
          <rect x="34" y="108" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="90" y="78" width="58" height="46" rx="8" fill="rgba(255,255,255,0.14)" />
          <rect x="100" y="88" width="26" height="14" rx="4" fill="rgba(196,181,253,0.45)" />
          <rect x="100" y="108" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.72)" />
          <rect
            x="160"
            y="24"
            width="96"
            height="136"
            rx="10"
            fill="rgba(28,16,58,0.46)"
            stroke="rgba(196,181,253,0.32)"
          />
          <rect x="172" y="38" width="54" height="6" rx="3" fill="#ddd6fe" />
          <rect x="172" y="56" width="72" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <rect x="172" y="70" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.38)" />
          <rect x="172" y="84" width="68" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <line x1="172" y1="104" x2="244" y2="104" stroke="rgba(255,255,255,0.18)" />
          <rect x="172" y="122" width="72" height="24" rx="7" fill="#a78bfa" />
          <rect x="188" y="131" width="40" height="6" rx="3" fill="#fff" />
          <rect x="24" y="134" width="124" height="26" rx="8" fill="rgba(255,255,255,0.1)" />
          <circle cx="38" cy="147" r="4" fill="#93c5fd" />
          <rect x="48" y="144" width="82" height="6" rx="3" fill="rgba(255,255,255,0.78)" />
        </svg>
      )

    case 'hyperstock-inventory':
      return (
        <svg viewBox="0 0 280 184" fill="none" className={styles.productMockSvg} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="260"
            height="164"
            rx="14"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect
            x="24"
            y="24"
            width="150"
            height="136"
            rx="10"
            fill="rgba(16,28,66,0.44)"
            stroke="rgba(147,197,253,0.28)"
          />
          <rect x="36" y="38" width="72" height="6" rx="3" fill="#fff" />
          <rect x="36" y="58" width="124" height="20" rx="6" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="68" r="4" fill="#93c5fd" />
          <rect x="58" y="65" width="76" height="6" rx="3" fill="rgba(255,255,255,0.72)" />
          <rect x="36" y="86" width="124" height="20" rx="6" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="96" r="4" fill="#c4b5fd" />
          <rect x="58" y="93" width="64" height="6" rx="3" fill="rgba(255,255,255,0.72)" />
          <rect x="36" y="114" width="124" height="20" rx="6" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="124" r="4" fill="#93c5fd" />
          <rect x="58" y="121" width="84" height="6" rx="3" fill="rgba(255,255,255,0.72)" />
          <rect
            x="184"
            y="24"
            width="72"
            height="136"
            rx="12"
            fill="rgba(255,255,255,0.14)"
            stroke="rgba(255,255,255,0.34)"
          />
          <rect x="206" y="32" width="28" height="4" rx="2" fill="rgba(255,255,255,0.48)" />
          <rect x="194" y="46" width="52" height="44" rx="7" fill="rgba(16,28,66,0.52)" />
          <path
            d="M202 58v-6h6M238 58v-6h-6M202 78v6h6M238 78v6h-6"
            stroke="#93c5fd"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line x1="200" y1="68" x2="240" y2="68" stroke="#c4b5fd" strokeWidth="1.8" />
          <rect x="196" y="102" width="48" height="6" rx="3" fill="rgba(255,255,255,0.8)" />
          <rect x="196" y="116" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <rect x="196" y="132" width="48" height="16" rx="6" fill="#93c5fd" />
        </svg>
      )

    case 'hyperlook':
      return (
        <svg viewBox="0 0 280 184" fill="none" className={styles.productMockSvg} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="260"
            height="164"
            rx="14"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect x="24" y="24" width="72" height="40" rx="8" fill="rgba(255,255,255,0.13)" />
          <rect x="34" y="34" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
          <rect x="34" y="45" width="48" height="8" rx="3" fill="#fff" />
          <rect x="104" y="24" width="72" height="40" rx="8" fill="rgba(255,255,255,0.13)" />
          <rect x="114" y="34" width="34" height="5" rx="2.5" fill="rgba(255,255,255,0.52)" />
          <rect x="114" y="45" width="44" height="8" rx="3" fill="#e9d5ff" />
          <rect
            x="184"
            y="24"
            width="72"
            height="136"
            rx="10"
            fill="rgba(28,16,58,0.46)"
            stroke="rgba(216,180,254,0.3)"
          />
          <circle cx="220" cy="68" r="22" stroke="rgba(255,255,255,0.16)" strokeWidth="7" />
          <circle
            cx="220"
            cy="68"
            r="22"
            stroke="#d8b4fe"
            strokeWidth="7"
            strokeDasharray="86 140"
            strokeLinecap="round"
          />
          <circle
            cx="220"
            cy="68"
            r="22"
            stroke="#ddd6fe"
            strokeWidth="7"
            strokeDasharray="36 140"
            strokeDashoffset="-92"
            strokeLinecap="round"
          />
          <rect x="198" y="106" width="44" height="5" rx="2.5" fill="rgba(255,255,255,0.78)" />
          <rect x="198" y="118" width="32" height="5" rx="2.5" fill="rgba(255,255,255,0.48)" />
          <rect x="198" y="130" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.64)" />
          <rect x="24" y="74" width="152" height="86" rx="10" fill="rgba(28,16,58,0.4)" />
          <path
            d="M36 140c18-12 24-30 40-26 16 4 22-22 40-28 16-5 24 8 46-14"
            stroke="#f3e8ff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M36 140c18-12 24-30 40-26 16 4 22-22 40-28 16-5 24 8 46-14v56H36z"
            fill="rgba(216,180,254,0.2)"
          />
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 280 184" fill="none" className={styles.productMockSvg} aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="260"
            height="164"
            rx="14"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect
            x="24"
            y="28"
            width="66"
            height="38"
            rx="9"
            fill="rgba(16,28,58,0.48)"
            stroke="rgba(147,197,253,0.34)"
          />
          <circle cx="38" cy="47" r="6" fill="#93c5fd" />
          <rect x="50" y="44" width="30" height="6" rx="3" fill="rgba(255,255,255,0.82)" />
          <path d="M90 47h22" stroke="#bfdbfe" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect
            x="112"
            y="24"
            width="70"
            height="46"
            rx="10"
            fill="rgba(147,197,253,0.2)"
            stroke="#bfdbfe"
            strokeWidth="1.4"
          />
          <circle cx="147" cy="40" r="7" fill="#fff" />
          <rect x="128" y="54" width="38" height="5" rx="2.5" fill="#fff" />
          <path d="M182 47h22" stroke="#bfdbfe" strokeWidth="1.8" strokeDasharray="3 3" />
          <rect
            x="204"
            y="28"
            width="52"
            height="38"
            rx="9"
            fill="rgba(16,28,58,0.48)"
            stroke="rgba(196,181,253,0.34)"
          />
          <circle cx="230" cy="47" r="8" fill="rgba(147,197,253,0.24)" />
          <path
            d="M226 47l3 3 5-5.5"
            stroke="#93c5fd"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="24" y="84" width="232" height="34" rx="9" fill="rgba(255,255,255,0.12)" />
          <circle cx="40" cy="101" r="5" fill="#93c5fd" />
          <rect x="54" y="95" width="128" height="5" rx="2.5" fill="rgba(255,255,255,0.84)" />
          <rect x="54" y="105" width="84" height="4" rx="2" fill="rgba(255,255,255,0.5)" />
          <rect x="208" y="94" width="34" height="14" rx="7" fill="rgba(147,197,253,0.24)" />
          <rect x="24" y="126" width="232" height="34" rx="9" fill="rgba(255,255,255,0.09)" />
          <circle cx="40" cy="143" r="5" fill="#d8b4fe" />
          <rect x="54" y="137" width="140" height="5" rx="2.5" fill="rgba(255,255,255,0.78)" />
          <rect x="54" y="147" width="96" height="4" rx="2" fill="rgba(255,255,255,0.44)" />
        </svg>
      )
  }
}
