const files = import.meta.glob<string>('../assets/{projects,portrait}/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

interface PictureProps {
  /** Path below src/assets without width or extension, e.g. "projects/vvrue-home". */
  name: string
  widths: readonly [small: number, large: number]
  width: number
  height: number
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}

export function Picture({
  name,
  widths,
  width,
  height,
  alt,
  sizes,
  className,
  priority = false,
}: PictureProps) {
  const url = (size: number, format: string) => files[`../assets/${name}-${size}.${format}`]
  const srcSet = (format: string) => widths.map((size) => `${url(size, format)} ${size}w`).join(', ')

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        src={url(widths[1], 'webp')}
        srcSet={srcSet('webp')}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  )
}
