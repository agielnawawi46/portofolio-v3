import React from 'react'
import { useLanguage } from '../context/LanguageContext'

export function GithubSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.27a11 11 0 00-3.48 21.46c.55.09.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.26-1.21-1.6-1.21-1.6-.99-.68.07-.67.07-.67 1.1.08 1.67 1.13 1.67 1.13.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 015.46 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.98 5.37.39.34.74 1.01.74 2.04v3.02c0 .29.19.63.74.52A11 11 0 0012 1.27z" />
    </svg>
  )
}

export function LinkedinSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

export function WhatsappSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  )
}

export function MailSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="1" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

interface SocialButtonsRowProps {
  onEmailClick?: () => void
  sizeClass?: string
}

export function SocialButtonsRow({ onEmailClick, sizeClass = 'size-9' }: SocialButtonsRowProps) {
  const { data } = useLanguage()
  const { personal } = data
  const waHref = `https://wa.me/${personal.phone.replace(/\D/gu, '')}`

  const items: Array<{
    id: string
    label: string
    href: string
    icon: React.ReactNode
    isEmail?: boolean
  }> = [
    { id: 'github', label: 'GitHub', href: personal.github, icon: <GithubSvg size={16} /> },
    { id: 'linkedin', label: 'LinkedIn', href: personal.linkedin, icon: <LinkedinSvg size={16} /> },
    { id: 'whatsapp', label: 'WhatsApp', href: waHref, icon: <WhatsappSvg size={16} /> },
    { id: 'email', label: 'Email', href: `mailto:${personal.email}`, icon: <MailSvg size={16} />, isEmail: true },
  ]

  return (
    <div className="flex items-center gap-2.5">
      {items.map((item) =>
        item.isEmail && onEmailClick ? (
          <button
            key={item.id}
            type="button"
            onClick={onEmailClick}
            className={`nb-icon-btn ${sizeClass}`}
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
          </button>
        ) : (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`nb-icon-btn ${sizeClass}`}
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
          </a>
        )
      )}
    </div>
  )
}
