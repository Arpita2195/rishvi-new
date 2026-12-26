interface PhotoProps {
  /** Path without the extension. Both a .webp and a .jpg file must exist. */
  src: string
  alt: string
  width: number
  height: number
  className?: string
  imgClassName?: string
}

export function Photo({ src, alt, width, height, className, imgClassName }: PhotoProps) {
  return (
    <picture className={className}>
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img src={`${src}.jpg`} alt={alt} width={width} height={height} loading="lazy" className={imgClassName} />
    </picture>
  )
}
