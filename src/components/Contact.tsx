import { useState, type FormEvent } from 'react';
import {
  Briefcase,
  Camera,
  CheckCircle2,
  GitBranch,
  Mail,
  Play,
  Send,
} from 'lucide-react';
import type { ProfileConfig, SectionHeaderConfig } from '../types/config';

interface ContactProps {
  profile: ProfileConfig;
  section?: SectionHeaderConfig;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact({ profile, section }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Desarrollo DAM');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [successMessage, setSuccessMessage] = useState('');

  const badge = section?.badge ?? '05 // Contacto Directo';
  const title = section?.title ?? '¿Trabajamos juntos?';
  const subtitle =
    section?.subtitle ??
    'Tanto si buscas un desarrollador DAM para tu equipo técnico como si necesitas editar tus próximos vídeos, escríbeme y te respondo en menos de 24 horas.';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('submitting');
    const endpoint = profile.contactEndpoint?.trim() || '';

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ name, email, topic, message }),
        });

        if (!response.ok) {
          throw new Error('Error al enviar el formulario');
        }

        setSuccessMessage(
          'Mensaje enviado correctamente. ¡Gracias por contactar!',
        );
      } else {
        const subject = encodeURIComponent(`[Portfolio] ${topic} - ${name}`);
        const body = encodeURIComponent(
          `Nombre: ${name}\nEmail: ${email}\nMotivo: ${topic}\n\nMensaje:\n${message}`,
        );
        const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        window.location.href = mailtoUrl;

        setSuccessMessage(
          `Se ha abierto tu cliente de correo para enviar el mensaje a ${profile.email}.`,
        );
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contacto"
      className="border-b border-slate-800/80 bg-[#05070B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left column: direct info & socials */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              {badge}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {subtitle}
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0A0F1A] p-4 text-sm text-slate-200 transition hover:border-blue-500/50 hover:text-white"
              >
                <Mail className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] text-slate-400">
                    EMAIL DIRECTO
                  </p>
                  <p className="font-medium">{profile.email}</p>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 font-mono text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white"
                >
                  <GitBranch className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 font-mono text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white"
                >
                  <Briefcase className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={profile.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 font-mono text-xs font-medium text-slate-300 transition hover:border-emerald-500/50 hover:text-white"
                >
                  <Play className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  YouTube
                </a>
                <a
                  href={profile.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0A0F1A] px-4 py-3 font-mono text-xs font-medium text-slate-300 transition hover:border-emerald-500/50 hover:text-white"
                >
                  <Camera className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-800/90 bg-[#0A0F1A] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Nombre
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Tu nombre"
                    className="mt-2 w-full rounded-xl border border-slate-800 bg-[#05070B] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="tu@email.com"
                    className="mt-2 w-full rounded-xl border border-slate-800 bg-[#05070B] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Motivo de contacto
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-800 bg-[#05070B] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="Desarrollo DAM">
                    Desarrollo de Software / Perfil DAM
                  </option>
                  <option value="Edición de Vídeo">
                    Edición de Vídeo / Presupuesto
                  </option>
                  <option value="Colaboración Híbrida">
                    Proyecto Híbrido (Tech + Audiovisual)
                  </option>
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Cuéntame brevemente tu proyecto, oferta o idea..."
                  className="mt-2 w-full rounded-xl border border-slate-800 bg-[#05070B] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{successMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                  No se pudo enviar el mensaje. Escríbeme directamente a{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline hover:text-white"
                  >
                    {profile.email}
                  </a>
                  .
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === 'submitting' ? 'Enviando...' : 'Enviar mensaje'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
