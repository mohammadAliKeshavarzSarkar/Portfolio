import editorial384 from '../../../assets/brand/web/editorial-portrait-384.webp'
import editorial640 from '../../../assets/brand/web/editorial-portrait-640.webp'
import editorial768 from '../../../assets/brand/web/editorial-portrait-768.webp'
import editorial960 from '../../../assets/brand/web/editorial-portrait-960.webp'
import studio384 from '../../../assets/brand/web/studio-portrait-384.webp'
import studio640 from '../../../assets/brand/web/studio-portrait-640.webp'
import studio768 from '../../../assets/brand/web/studio-portrait-768.webp'
import studio960 from '../../../assets/brand/web/studio-portrait-960.webp'

const sources = {
  editorial: [editorial384, editorial640, editorial768, editorial960],
  studio: [studio384, studio640, studio768, studio960],
}

export type PortraitVariant = keyof typeof sources

export function readPortrait(value: string | null): PortraitVariant | undefined {
  return value === 'editorial' || value === 'studio' ? value : undefined
}

export function readAboutPortraitOption(value: string | null) {
  return value === 'none' ? value : readPortrait(value)
}

export function ProfilePortrait({ variant, className, sizes }: { variant: PortraitVariant; className: string; sizes: string }) {
  const [portrait384, portrait640, portrait768, portrait960] = sources[variant]
  return (
    <img className={className}
      src={portrait640}
      srcSet={`${portrait384} 384w, ${portrait640} 640w, ${portrait768} 768w, ${portrait960} 960w`}
      sizes={sizes}
      width="640" height="640" decoding="async" alt="Portrait of Mohammad Ali Keshavarz" />
  )
}
