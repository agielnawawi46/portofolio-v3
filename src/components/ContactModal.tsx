import { useState } from 'react'
import { Check, MapPin, Send } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import { GithubSvg, LinkedinSvg, MailSvg, WhatsappSvg } from './SocialIcons'
import NeoModal from './NeoModal'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const { personal } = portfolioData.en
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const quickContacts = [
    {
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: <MailSvg size={16} />,
      bg: 'bg-[#B6F336]',
    },
    {
      label: 'WhatsApp',
      value: personal.phone,
      href: `https://wa.me/${personal.phone.replace(/\D/gu, '')}`,
      icon: <WhatsappSvg size={16} />,
      bg: 'bg-[#FF7EA5]',
    },
    {
      label: 'GitHub',
      value: 'github.com/agielnawawi46',
      href: personal.github,
      icon: <GithubSvg size={16} />,
      bg: 'bg-white',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/agielnawawi46',
      href: personal.linkedin,
      icon: <LinkedinSvg size={16} />,
      bg: 'bg-white',
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )

    setTimeout(() => {
      setStatus('sent')
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 3500)
    }, 500)
  }

  return (
    <NeoModal
      open={open}
      onClose={onClose}
      title="GET IN TOUCH // CONTACT AGIEL"
      headerBg="bg-[#7B4DFF] text-white"
      maxWidthClass="max-w-4xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Info Column */}
        <div className="md:col-span-5 bg-[#B6F336] p-6 sm:p-7 border-b-[3px] md:border-b-0 md:border-r-[3px] border-black flex flex-col justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-black uppercase text-black leading-tight mb-2">
              LET&apos;S COLLABORATE
            </h2>
            <p className="font-mono-brutal text-xs text-black/85 leading-relaxed mb-5">
              Open for full-stack web projects, freelance collaborations, or internships. Reach out anytime!
            </p>

            <div className="space-y-3">
              {quickContacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 p-3 bg-white border-2 border-black shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000] transition-all"
                >
                  <span
                    className={`size-9 flex items-center justify-center border-2 border-black shrink-0 ${item.bg}`}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono-brutal text-[10px] font-bold uppercase opacity-65 block">
                      {item.label}
                    </span>
                    <span className="font-mono-brutal text-xs font-bold truncate block text-black">
                      {item.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-2 bg-white border-2 border-black font-mono-brutal text-[11px] font-bold w-fit">
            <MapPin size={14} />
            <span>{personal.location}</span>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8">
          <h3 className="font-display text-lg font-black uppercase text-black mb-1">
            SEND A MESSAGE
          </h3>
          <p className="font-mono-brutal text-xs text-black/70 mb-5">
            Fill out the form below to compose an email directly.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="modal-contact-name"
                className="block font-mono-brutal text-[11px] font-bold uppercase mb-1.5"
              >
                Your Name
              </label>
              <input
                id="modal-contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                placeholder="John Doe"
                className="w-full px-3.5 py-2.5 bg-[#F7F7F5] border-2 border-black font-mono-brutal text-xs focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-contact-email"
                className="block font-mono-brutal text-[11px] font-bold uppercase mb-1.5"
              >
                Email Address
              </label>
              <input
                id="modal-contact-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                placeholder="john@example.com"
                className="w-full px-3.5 py-2.5 bg-[#F7F7F5] border-2 border-black font-mono-brutal text-xs focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-contact-message"
                className="block font-mono-brutal text-[11px] font-bold uppercase mb-1.5"
              >
                Project Details / Message
              </label>
              <textarea
                id="modal-contact-message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                placeholder="Tell me about your idea, timeline, or question..."
                className="w-full px-3.5 py-2.5 bg-[#F7F7F5] border-2 border-black font-mono-brutal text-xs focus:bg-white focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`nb-btn w-full py-3 text-xs ${
                status === 'sent'
                  ? 'bg-[#B6F336] text-black'
                  : 'bg-[#FF7EA5] text-black'
              }`}
            >
              {status === 'sent' ? (
                <>
                  <Check size={15} />
                  <span>EMAIL CLIENT OPENED!</span>
                </>
              ) : (
                <>
                  <Send size={14} />
                  <span>{status === 'sending' ? 'PREPARING...' : 'SEND MESSAGE'}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </NeoModal>
  )
}
