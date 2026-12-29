import {
  AtSign,
  CirclePoundSterling,
  Heart,
  Image as Picture,
  Link2,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MousePointer2,
  MousePointerClick,
  RotateCcw,
  Search,
  ShoppingBag,
  Star,
  ThumbsUp,
  UserPlus,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Portrait } from '@/shared/components/ui/People'
import { drawingStyles as styles, Bar, Canvas, Page, Product, Somebody, Tick, Tile } from '@/shared/components/ui/FlatDrawing'

// The drawings of the Digital Marketing page, in page order.

const Small = (props: { children: ReactNode }) => <Canvas w={300} h={150} {...props} />

/** One campaign goes out on every channel, and the visitors arrive in the shop. */
export function CampaignScene() {
  const channels = [
    { icon: Mail, x: 238, y: 64 },
    { icon: Search, x: 318, y: 132 },
    { icon: ThumbsUp, x: 342, y: 224 },
    { icon: Picture, x: 318, y: 316 },
    { icon: MousePointerClick, x: 238, y: 384 },
  ]
  return (
    <Canvas w={600} h={448}>
      <path className={styles.backdrop} d="M16 230C8 90 136 14 306 16C478 18 592 108 584 242C576 368 454 436 292 434C130 432 24 362 16 230Z" />
      {[96, 146].map(r => (
        <circle key={r} className={styles.halo} cx="146" cy="224" r={r} />
      ))}
      {channels.map(({ x, y }, i) => (
        <g key={y}>
          <path className={styles.track} d={`M172 224L${x} ${y}`} />
          <path className={i % 2 ? styles.curveBlue : styles.curve} d={`M172 224L${x} ${y}`} pathLength={1} data-build="draw" data-at={i * 0.05} data-span="0.2" />
          <path className={styles.dashes} d={`M${x} ${y}C${x + 60} ${y} 404 224 440 224`} />
        </g>
      ))}
      {channels.map(({ icon, x, y }, i) => (
        <Tile key={y} icon={icon} x={x} y={y} at={0.16 + i * 0.07} size={62} blue={i % 2 === 1} />
      ))}
      {/* The voice of the campaign */}
      <circle className={styles.white} cx="146" cy="224" r="70" />
      <Portrait id="campaign-noah" who="noah" x={146} y={224} r={64} />
      <Tile icon={Megaphone} x={92} y={278} at={0} size={64} />
      {/* The shop and what comes of it */}
      <Page x={410} y={120} w={172} h={208}>
        <Bar x={14} y={34} w={70} h={9} tone="navy" />
        <rect className={styles.violetSoft} x="14" y="54" width="144" height="86" rx="10" />
        {[22, 32, 28, 46, 64].map((h, i) => (
          <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={24 + i * 26} y={132 - h} width="17" height={h} rx="4" data-build="grow" data-at={0.45 + i * 0.07} data-span="0.2" />
        ))}
        {[14, 64, 114].map((x, i) => (
          <Product key={x} x={x} y={150} w={44} h={46} blue={i === 1} />
        ))}
      </Page>
      <Tile icon={ShoppingBag} x={580} y={128} at={0.75} size={52} blue />
      <Tick x={572} y={324} at={0.85} />
    </Canvas>
  )
}

/** The website climbs to the first place in the search. */
export function RankingScene() {
  return (
    <Canvas w={480} h={400}>
      <rect className={styles.paper} x="24" y="14" width="336" height="48" rx="24" />
      <Search className={styles.icon} x="42" y="26" size={24} strokeWidth={2.4} />
      <Bar x={78} y={33} w={150} h={10} tone="navy" at={0} />
      {[156, 236].map((y, i) => (
        <g key={y}>
          <rect className={styles.paper} x="24" y={y} width="336" height="68" rx="14" />
          <Bar x={44} y={y + 18} w={[150, 126][i] ?? 0} h={10} />
          <Bar x={44} y={y + 36} w={270} tone="soft" />
          <Bar x={44} y={y + 49} w={210} tone="soft" />
        </g>
      ))}
      <g data-build="move" data-y="160" data-at="0.1" data-span="0.5">
        <rect className={styles.violet} x="12" y="76" width="360" height="70" rx="16" />
        <Bar x={36} y={95} w={170} h={11} tone="white" />
        <Bar x={36} y={114} w={250} />
        <Bar x={36} y={127} w={180} />
        <Star x="318" y="93" size={34} fill="#fff" stroke="#fff" />
      </g>
      <path className={styles.connection} d="M408 220V92M394 108L408 92L422 108" />
      <Tile icon={Link2} x={408} y={250} at={0.35} size={54} blue />
      <rect className={styles.desk} x="8" y="380" width="464" height="12" rx="6" />
      <Somebody who="lena" x={330} y={280} scale={0.9} />
      <rect className={styles.paper} x="48" y="298" width="186" height="82" rx="12" />
      {[24, 34, 30, 46, 58].map((h, i) => (
        <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={66 + i * 32} y={368 - h} width="20" height={h} rx="5" data-build="grow" data-at={0.4 + i * 0.07} data-span="0.2" />
      ))}
      <Tick x={372} y={80} at={0.7} />
    </Canvas>
  )
}

/** The newsletter comes out of its envelope. */
export function NewsletterScene() {
  return (
    <Small>
      <path className={styles.violetDark} d="M66 72L150 24L234 72V84H66Z" />
      <g data-build="move" data-y="44" data-at="0.05" data-span="0.45">
        <rect className={styles.paper} x="86" y="10" width="128" height="106" rx="10" />
        <rect className={styles.blueTint} x="98" y="22" width="104" height="28" rx="6" />
        <Bar x={98} y={58} w={70} h={8} tone="navy" />
        <Bar x={98} y={72} w={104} />
      </g>
      <path className={styles.violet} d="M66 72L150 118L234 72V130A10 10 0 0 1 224 140H76A10 10 0 0 1 66 130Z" />
      <path className={styles.violetTint} d="M70 138L134 109L150 118L166 109L230 138A10 10 0 0 1 224 140H76A10 10 0 0 1 70 138Z" />
      <Tile icon={AtSign} x={250} y={44} at={0.5} size={46} blue />
      <Portrait id="mail-maya" who="maya" x={40} y={42} r={26} />
    </Small>
  )
}

/** The product somebody looked at comes back in an ad. */
export function RemarketingScene() {
  return (
    <Small>
      <path className={styles.track} d="M94 38C124 10 176 10 206 38" />
      <path className={styles.curve} d="M94 38C124 10 176 10 206 38" pathLength={1} data-build="draw" data-at="0.05" data-span="0.3" />
      <path className={styles.track} d="M206 114C176 142 124 142 94 114" />
      <path className={styles.curveBlue} d="M206 114C176 142 124 142 94 114" pathLength={1} data-build="draw" data-at="0.35" data-span="0.3" />
      <Page x={18} y={28} w={86} h={96}>
        <Product x={16} y={30} w={54} h={56} />
      </Page>
      <Portrait id="again-sam" who="sam" x={150} y={76} r={36} />
      <Page x={196} y={28} w={86} h={96}>
        <Bar x={12} y={30} w={62} tone="soft" />
        <Product x={16} y={42} w={54} h={46} at={0.5} />
      </Page>
      <Tile icon={RotateCcw} x={150} y={128} at={0.5} size={34} blue />
      <Tick x={282} y={30} at={0.7} />
    </Small>
  )
}

/** A click on the ad at the top of the results. */
export function PayPerClickScene() {
  return (
    <Small>
      <rect className={styles.violet} x="42" y="14" width="196" height="46" rx="12" />
      <rect className={styles.white} x="56" y="28" width="30" height="18" rx="6" />
      <Bar x={98} y={26} w={96} h={9} tone="white" at={0.05} />
      <Bar x={98} y={41} w={66} />
      {[70, 108].map((y, i) => (
        <g key={y}>
          <rect className={styles.paper} x="42" y={y} width="196" height="30" rx="10" />
          <Bar x={56} y={y + 11} w={[112, 88][i] ?? 0} h={8} tone="soft" />
        </g>
      ))}
      <g data-build="move" data-x="30" data-y="34" data-at="0.2" data-span="0.35">
        <MousePointer2 className={styles.pointer} x="196" y="40" size={34} strokeWidth={1.6} />
      </g>
      <Tile icon={CirclePoundSterling} x={256} y={104} at={0.5} size={54} blue />
    </Small>
  )
}

/** A post that people like, share and talk about. */
export function SocialScene() {
  return (
    <Small>
      <rect className={styles.frame} x="104" y="4" width="92" height="142" rx="17" />
      <rect className={styles.white} x="111" y="11" width="78" height="128" rx="11" />
      <Portrait id="social-lena" who="lena" x={128} y={28} r={10} />
      <Bar x={144} y={25} w={34} />
      <rect className={styles.violetTint} x="118" y="46" width="64" height="54" rx="8" />
      <path className={styles.violet} d="M118 92L140 68L154 82L164 74L182 92A8 8 0 0 1 174 100H126A8 8 0 0 1 118 92Z" />
      <Heart className={styles.icon} x="119" y="107" size={14} strokeWidth={2.4} />
      <Bar x={140} y={111} w={40} tone="soft" />
      <Bar x={119} y={127} w={50} tone="soft" />
      <Tile icon={ThumbsUp} x={72} y={40} at={0.1} size={50} />
      <Tile icon={MessageCircle} x={228} y={46} at={0.25} size={50} blue />
      <Tile icon={UserPlus} x={64} y={106} at={0.4} size={44} blue />
      <Tile icon={Heart} x={232} y={108} at={0.52} size={44} />
      <Portrait id="social-noah" who="noah" x={28} y={70} r={19} />
      <Portrait id="social-maya" who="maya" x={274} y={78} r={19} />
    </Small>
  )
}

/** Banners in the pages that the customers read. */
export function DisplayAdsScene() {
  return (
    <Small>
      <Page x={44} y={12} w={212} h={126}>
        <rect className={styles.blue} x="14" y="32" width="184" height="30" rx="7" data-build="pop" data-at="0.1" data-span="0.25" />
        <Bar x={26} y={43} w={78} h={8} tone="white" />
        {[74, 88, 102].map((y, i) => (
          <Bar key={y} x={14} y={y} w={[106, 92, 70][i] ?? 0} tone="soft" />
        ))}
        <rect className={styles.violet} x="136" y="72" width="62" height="42" rx="8" data-build="pop" data-at="0.35" data-span="0.25" />
        <Bar x={146} y={84} w={40} tone="white" />
        <Bar x={146} y={97} w={26} />
      </Page>
      <Tile icon={Picture} x={48} y={118} at={0.5} size={46} />
      <Tick x={254} y={44} at={0.65} />
    </Small>
  )
}

/** Better words, a better place. */
export function KeywordsScene() {
  return (
    <Small>
      <rect className={styles.paper} x="50" y="8" width="200" height="34" rx="17" />
      <Search className={styles.icon} x="64" y="15" size={20} strokeWidth={2.4} />
      <Bar x={94} y={21} w={104} h={8} tone="navy" at={0.05} />
      {[[50, 54, 'violet'], [122, 74, 'blue'], [214, 36, 'violet']].map(([x, w, tone], i) => (
        <rect key={i} className={tone === 'blue' ? styles.blueTint : styles.violetTint} x={Number(x)} y="54" width={Number(w)} height="20" rx="10" data-build="pop" data-at={0.2 + i * 0.1} data-span="0.16" />
      ))}
      {[22, 32, 42, 54].map((h, i) => (
        <rect key={h} className={i % 2 ? styles.blue : styles.violet} x={74 + i * 42} y={142 - h} width="28" height={h} rx="6" data-build="grow" data-at={0.3 + i * 0.1} data-span="0.25" />
      ))}
      <Tick x={254} y={92} at={0.75} />
    </Small>
  )
}

/** Somebody nearby finds the shop on the map. */
export function LocalAdsScene() {
  return (
    <Small>
      <rect className={styles.paper} x="30" y="20" width="240" height="116" rx="14" />
      <path className={styles.blueSoft} d="M30 34A14 14 0 0 1 44 20H112L74 136H44A14 14 0 0 1 30 122Z" />
      <path className={styles.violetSoft} d="M190 20H256A14 14 0 0 1 270 34V88H168Z" />
      <path className={styles.track} d="M112 20L74 136M168 88H270M190 20L152 136" />
      <path className={styles.curve} d="M66 116C96 112 104 84 132 84S158 72 168 62" pathLength={1} data-build="draw" data-at="0.05" data-span="0.4" />
      <Portrait id="map-noah" who="noah" x={62} y={112} r={22} />
      <Tile icon={MapPin} x={176} y={48} at={0.4} size={56} />
      <rect className={styles.paper} x="196" y="98" width="88" height="42" rx="11" />
      <Bar x={208} y={110} w={54} h={8} tone="navy" />
      <Bar x={208} y={124} w={38} tone="blueTint" />
      <Tick x={282} y={98} at={0.65} />
    </Small>
  )
}
