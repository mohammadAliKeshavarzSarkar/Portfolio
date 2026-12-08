import portrait384 from '../../../assets/brand/web/editorial-portrait-384.webp'
import portrait640 from '../../../assets/brand/web/editorial-portrait-640.webp'
import portrait768 from '../../../assets/brand/web/editorial-portrait-768.webp'
import portrait960 from '../../../assets/brand/web/editorial-portrait-960.webp'

export function EditorialPortrait({ className, sizes }: { className: string; sizes: string }) {
  return (
    <img className={className}
      src={portrait640}
      srcSet={`${portrait384} 384w, ${portrait640} 640w, ${portrait768} 768w, ${portrait960} 960w`}
      sizes={sizes}
      width="640" height="640" decoding="async" alt="Portrait of Mohammad Ali Keshavarz" />
  )
}
