import type { ReactNode } from 'react'
import { Drift } from '@/shared/components/ui/Drift'
import {
  CleanAddressScene,
  FollowScene,
  FulfilmentScene,
  LabelsRunScene,
  NewNameScene,
  OneClickScene,
  OpenNotesScene,
  PackRightScene,
  PersonalScene,
  RoundScene,
  TillScene,
  XmlToNoteScene,
} from './appScenes'
import styles from './parts.module.css'

/** The drawings of single app and macro pages, by the last part of the address. The other pages draw their top from their data. */
export const appDrawings: Record<string, { top?: ReactNode; benefits?: ReactNode }> = {
  'active-ants-fulfilment': { top: <FulfilmentScene />, benefits: <FollowScene /> },
  'amazon-custom-information-to-notes': { top: <XmlToNoteScene /> },
  'convert-channel-notes-to-external-notes': { top: <OpenNotesScene /> },
  'hyper-pos-for-linnworks': {
    top: <TillScene />,
    benefits: (
      <Drift distance={14}>
        <img
          className={styles.photo}
          src="/linnworks/hyper-pos-for-linnworks/assistant.webp"
          width="1500"
          height="1000"
          alt="Shop assistant using a digital point-of-sale system"
          loading="lazy"
          decoding="async"
          data-motion="reveal-left"
        />
      </Drift>
    ),
  },
  'amazon-customisation': { top: <PersonalScene />, benefits: <PackRightScene /> },
  'order-address-character-replacement': { top: <CleanAddressScene />, benefits: <LabelsRunScene /> },
  'run-macro': { benefits: <OneClickScene /> },
  'rename-sku': { benefits: <NewNameScene /> },
  'stream-shipping-and-planning': { benefits: <RoundScene /> },
}
