import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import LinkedinIcon from './icons/LinkedinIcon.jsx'
import { profile } from '../data.js'
import useDevMode from '../hooks/useDevMode.jsx'
import { devOutline, devTagClass } from '../lib/devFrame.js'

export default function Contact() {
  const { devMode } = useDevMode()

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const subject = encodeURIComponent(`Contato via portfólio — ${form.get('name')}`)
    const body = encodeURIComponent(
      `${form.get('message')}\n\n— ${form.get('name')} (${form.get('email')})`
    )
    // TODO: Integrate reCAPTCHA before dispatching the message — this mailto
    // fallback has no bot protection since it never touches a server.
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contato" className={`relative py-28 px-6 ${devOutline(devMode, 'emerald')}`}>
      {devMode && <span className={devTagClass('emerald')}>‹Contact /›</span>}
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          index="05 · Contato"
          title="Vamos conversar"
          subtitle="Aberto a novas oportunidades, colaborações e trocas de ideias sobre tecnologia."
        />

        <div className="grid md:grid-cols-[1fr_1.3fr] gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <ContactRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactRow icon={Phone} label="Telefone" value={profile.phone} href={`tel:+55${profile.phone.replace(/\D/g, '')}`} />
            <ContactRow icon={MapPin} label="Localização" value={profile.location} />
            <ContactRow
              icon={LinkedinIcon}
              label="LinkedIn"
              value={profile.linkedinLabel}
              href={profile.linkedin}
              external
            />
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <Field name="name" label="Nome" placeholder="Seu nome" required />
            <Field name="email" type="email" label="Email" placeholder="voce@email.com" required />
            <Field name="message" label="Mensagem" placeholder="Como posso ajudar?" textarea required />

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-cyan text-ink font-mono text-sm font-semibold hover:bg-emerald transition-colors"
            >
              <Send size={15} />
              Enviar mensagem
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon: Icon, label, value, href, external }) {
  const content = (
    <div className="flex items-center gap-4 rounded-lg border border-line bg-panel px-5 py-4 hover:border-cyan/40 transition-colors group">
      <Icon size={18} className="text-cyan shrink-0" />
      <div>
        <p className="text-[11px] font-mono text-mist uppercase tracking-wider">{label}</p>
        <p className="text-sm text-fog group-hover:text-cyan transition-colors">{value}</p>
      </div>
    </div>
  )
  if (!href) return content
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {content}
    </a>
  )
}

function Field({ name, label, placeholder, type = 'text', textarea, required }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="block text-xs font-mono text-mist uppercase tracking-wider mb-2">
        {label}
      </span>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        placeholder={placeholder}
        required={required}
        rows={textarea ? 4 : undefined}
        className="w-full bg-transparent border-0 border-b border-line focus:border-cyan outline-none py-2 text-fog placeholder:text-mist/50 transition-colors resize-none"
      />
    </label>
  )
}
