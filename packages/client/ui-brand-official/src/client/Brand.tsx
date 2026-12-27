import { XnovityMark } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'

/** Render the Xnovity mark in the host surface. */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps) {
  return <XnovityMark size={size} />
}

/** Render the product name alongside its independently slotted mark. */
export function OfficialBrandName() {
  return <span>Xnovity Harness</span>
}
