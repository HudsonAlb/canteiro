import { LogoIcon } from '@/components/icons/logo'
import React from 'react'

// Used by the admin panel, where the app's Tailwind classes are not loaded.
const color = 'var(--theme-elevation-1000)'

export const Icon = () => <LogoIcon height={22} style={{ color }} width={19} />

export const Logo = () => (
  <div style={{ alignItems: 'center', color, display: 'flex', gap: 16 }}>
    <LogoIcon height={48} style={{ color }} width={41} />
    <span style={{ fontSize: 36, fontWeight: 700 }}>Canteiro</span>
  </div>
)
