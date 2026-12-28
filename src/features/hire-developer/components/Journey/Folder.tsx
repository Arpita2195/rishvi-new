import { Portrait } from '@/shared/components/ui/People'
import styles from './Folder.module.css'

/** The project folder. Each station adds something: the brief, the developer, the flag and the tick. */
export function Folder() {
  return (
    <svg className={styles.folder} viewBox="0 0 84 76" focusable="false">
      <path className={styles.back} d="M8 24A6 6 0 0 1 14 18H31L38 25H70A6 6 0 0 1 76 31V64A6 6 0 0 1 70 70H14A6 6 0 0 1 8 64Z" />
      <g data-motion="add" data-order="0">
        <rect className={styles.paper} x="16" y="10" width="38" height="44" rx="4" />
        <path className={styles.line} d="M23 19H46M23 26H40" />
      </g>
      <g data-motion="add" data-order="2">
        <path className={styles.pole} d="M63 40V6" />
        <path className={styles.flag} d="M63 6C68 3 73 9 79 6V18C73 21 68 15 63 18Z" />
      </g>
      <path className={styles.front} d="M5 39A6 6 0 0 1 11 33H73A6 6 0 0 1 79 39L76 65A6 6 0 0 1 70 71H14A6 6 0 0 1 8 65Z" />
      <g data-motion="add" data-order="1">
        <circle className={styles.frame} cx="30" cy="52" r="15" />
        <Portrait id="folder-lena" who="lena" x={30} y={52} r={13} />
      </g>
      <g data-motion="add" data-order="3">
        <circle className={styles.badge} cx="63" cy="52" r="10" />
        <path className={styles.tick} d="M58.500 52.500L61.800 55.800L67.800 49" />
      </g>
    </svg>
  )
}
