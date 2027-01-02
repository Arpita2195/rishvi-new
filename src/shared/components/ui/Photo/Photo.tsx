interface PhotoProps {
  /** Path without the extension. Both a .webp and a .jpg file must exist. */
  src: string
  alt: string
  width: number
  height: number
  /** 'eager' for a picture at the top of the page. */
  loading?: 'lazy' | 'eager'
  className?: string
  imgClassName?: string
}

export function Photo({ src, alt, width, height, loading = 'lazy', className, imgClassName }: PhotoProps) {
  return (
    <picture className={className}>
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img
        src={`${src}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={loading === 'lazy' ? 'async' : undefined}
        className={imgClassName}
      />
    </picture>
  )
}
