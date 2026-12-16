'use client'

import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CAL_LINK, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

type Props = {
  label?: string
  size?: 'default' | 'lg'
  variant?: 'default' | 'outline'
  className?: string
}

/**
 * Opens the Cal.com booking popup when CAL_LINK is set,
 * otherwise opens a WhatsApp chat in a new tab.
 */
export function BookCall({ label = 'Book a free call', size = 'default', variant = 'default', className }: Props) {
  useEffect(() => {
    if (!CAL_LINK) return
    ;(async () => {
      const cal = await getCalApi()
      cal('ui', { theme: 'light', hideEventTypeDetails: false, layout: 'month_view', cssVarsPerTheme: { light: { 'cal-brand': '#141414' }, dark: { 'cal-brand': '#fafaf7' } } })
    })()
  }, [])

  if (CAL_LINK) {
    return (
      <Button
        size={size}
        variant={variant}
        className={cn(className)}
        data-cal-link={CAL_LINK}
        data-cal-config='{"layout":"month_view","theme":"light"}'
      >
        {label}
        <ArrowUpRight aria-hidden />
      </Button>
    )
  }

  return (
    <Button asChild size={size} variant={variant} className={cn(className)}>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight aria-hidden />
      </a>
    </Button>
  )
}
