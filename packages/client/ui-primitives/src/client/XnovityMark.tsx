import type { IconProps } from './icons/props.ts'

/** Product mark shared by sidebar slots and local builds. */
export function XnovityMark({ size = 24, className }: IconProps) {
  return <svg width={size} height={size} className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect width="48" height="48" rx="12" fill="#12345B" />
    <path d="M12 11h8l16 26h-8L12 11Zm24 0h-8L12 37h8l16-26Z" fill="#68E0D4" />
  </svg>
}
