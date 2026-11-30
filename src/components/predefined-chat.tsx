'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MessageCircle, X, ArrowRight, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getChatGroups, type ChatGroup } from '@/lib/chat-groups';

type Message = {
  role: 'user' | 'bot';
  text: string;
  href?: string;
  hrefLabel?: string;
};

type Stage = 'name' | 'menu' | 'service';

const HUMAN_RE = /human|person|representative|agent|persona|humano|alguien/i;

export function PredefinedChat({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const es = lang === 'es';
  const router = useRouter();
  const groups = getChatGroups(lang);
  const contactHref = es ? '/es/contacto' : '/contact';

  const [open, setOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [stage, setStage] = useState<Stage>('name');
  const [selected, setSelected] = useState<ChatGroup | null>(null);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Message[]>([
    {
      role: 'bot',
      text: es
        ? 'Hola, soy Little Noble, el asistente de Noble Health. ¿En qué te puedo ayudar?'
        : 'Hi, I’m Little Noble, the Noble Health assistant. How can I help you today?',
    },
    { role: 'bot', text: es ? '¿Con quién tengo el gusto de hablar?' : 'Who do I have the pleasure of speaking with?' },
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.sessionStorage.getItem('noble-chat-greeted') === '1') return;
    const timer = window.setTimeout(() => {
      if (window.sessionStorage.getItem('noble-chat-greeted') !== '1') setShowGreeting(true);
    }, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  function openChat() {
    setOpen(true);
    setShowGreeting(false);
    if (typeof window !== 'undefined') window.sessionStorage.setItem('noble-chat-greeted', '1');
  }

  function dismissGreeting() {
    setShowGreeting(false);
    if (typeof window !== 'undefined') window.sessionStorage.setItem('noble-chat-greeted', '1');
  }

  const add = (message: Message) => setHistory((current) => [...current, message]);
  const addUser = (text: string) => add({ role: 'user', text });
  const addBot = (text: string, href?: string, hrefLabel?: string) =>
    add({ role: 'bot', text, href, hrefLabel });

  function human(trigger?: string) {
    if (trigger) addUser(trigger);
    addBot(
      es
        ? 'Lo siento, ahora no hay humanos disponibles. Por favor complete el formulario y nos pondremos en contacto con usted.'
        : 'I’m sorry, no humans are available right now. Please fill out the form and we will get back to you.',
      contactHref,
      es ? 'Abrir formulario' : 'Open the form',
    );
  }

  function chooseService(group: ChatGroup, announceUser = true) {
    if (announceUser) addUser(group.shortLabel);
    addBot(group.body);
    addBot(
      es
        ? `¿Quiere agendar ${group.shortLabel} o tener más información de otro servicio?`
        : `Do you want to schedule ${group.shortLabel} or get more information about another service?`,
    );
    setSelected(group);
    setStage('service');
  }

  function schedule() {
    if (!selected) return;
    addUser(es ? 'Agendar este servicio' : 'Schedule this service');
    addBot(
      es
        ? `Perfecto. Le llevo al formulario para ${selected.shortLabel}.`
        : `Great. Taking you to the booking form for ${selected.shortLabel}.`,
    );
    setOpen(false);
    router.push(`${contactHref}?service=${selected.id}#booking`);
  }

  function another() {
    addUser(es ? 'Más información de otro servicio' : 'More information about another service');
    addBot(es ? 'Claro. ¿Qué servicio le gustaría explorar?' : 'Of course. Which service would you like to explore?');
    setSelected(null);
    setStage('menu');
  }

  function quick(id: 'insurance' | 'hours' | 'emergency') {
    const answers = {
      insurance: es
        ? 'Aceptamos la mayoría de seguros. Verificamos sus beneficios antes de la visita y le explicamos cualquier costo antes de empezar.'
        : 'Most insurance accepted. We verify your benefits before the visit and explain any cost before care begins.',
      hours: es
        ? 'Clínica: 1618 S Mason Rd, Katy, TX 77450. Lunes a jueves 9:00-17:00, viernes 9:00-12:00. Telesalud con citas el mismo día o al siguiente.'
        : 'Clinic: 1618 S Mason Rd, Katy, TX 77450. Monday to Thursday 9:00-5:00, Friday 9:00-12:00. Telehealth has same-day or next-day openings.',
      emergency: es
        ? 'Este chat no es para emergencias. Para dolor de pecho, dificultad para respirar, síntomas de derrame o una lesión grave, llame al 911 ahora.'
        : 'This chat is not for emergencies. For chest pain, trouble breathing, stroke symptoms, or a severe injury, call 911 now.',
    };
    const labels = {
      insurance: es ? 'Seguros' : 'Insurance',
      hours: es ? 'Horario y ubicación' : 'Hours and location',
      emergency: es ? 'Emergencia' : 'Emergency',
    };
    addUser(labels[id]);
    addBot(answers[id]);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    addUser(text);

    if (HUMAN_RE.test(text)) {
      human();
      return;
    }

    if (stage === 'name') {
      const clean = text.replace(/\s+/g, ' ').slice(0, 60);
      addBot(
        es
          ? `Mucho gusto, ${clean}. ¿Necesita más información sobre alguno de estos servicios?`
          : `Nice to meet you, ${clean}. Do you need more information about any of these services?`,
      );
      setStage('menu');
      return;
    }

    const lower = text.toLowerCase();
    const match = groups.find(
      (group) =>
        lower.includes(group.shortLabel.toLowerCase()) ||
        lower.includes(group.label.toLowerCase()) ||
        lower.includes(group.id),
    );
    if (match) {
      chooseService(match, false);
      return;
    }

    addBot(
      es
        ? 'Puedo ayudarle con los servicios de abajo. Elija uno o escriba “hablar con un humano”.'
        : 'I can help with the services below. Pick one or type “talk to a human”.',
    );
    setStage('menu');
  }

  return (
    <>
      {showGreeting && !open && (
        <div
          role="status"
          className="fixed bottom-36 right-4 z-[60] w-[min(300px,calc(100vw-2rem))] animate-fade-in-up border bg-card p-4 shadow-xl lg:bottom-24 lg:right-6"
        >
          <button
            type="button"
            onClick={dismissGreeting}
            aria-label={es ? 'Cerrar saludo' : 'Dismiss greeting'}
            className="absolute right-2 top-2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2 pr-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-mono text-[10px] font-bold text-primary-foreground">
              LN
            </span>
            <p className="font-headline text-sm font-bold">Little Noble</p>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {es
              ? 'Hola, soy Little Noble. ¿En qué te puedo ayudar?'
              : 'Hi, I’m Little Noble. How can I help you today?'}
          </p>
          <button
            type="button"
            onClick={openChat}
            className="mt-3 w-full bg-primary py-2 text-xs font-bold text-primary-foreground"
          >
            {es ? 'Hablar con Little Noble' : 'Chat with Little Noble'}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-expanded={open}
        aria-label={es ? 'Abrir chat con Little Noble' : 'Chat with Little Noble'}
        className="fixed bottom-20 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 lg:bottom-6 lg:right-6"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={es ? 'Asistente de Noble Health' : 'Noble Health assistant'}
          className="fixed bottom-36 right-4 z-[60] flex max-h-[76vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-none border bg-background shadow-2xl lg:bottom-24 lg:right-6"
        >
          <div className="flex items-center justify-between border-b bg-secondary px-4 py-3">
            <div>
              <p className="font-headline text-sm font-bold">Little Noble</p>
              <p className="text-[11px] text-muted-foreground">{es ? 'Asistente de Noble Health' : 'Noble Health assistant'}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={es ? 'Cerrar chat' : 'Close chat'}>
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {history.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  'max-w-[90%] rounded-none px-3 py-2 text-sm',
                  message.role === 'bot'
                    ? 'bg-secondary text-foreground'
                    : 'ml-auto bg-primary text-primary-foreground',
                )}
              >
                <p>{message.text}</p>
                {message.href && (
                  <Link href={message.href} className="mt-2 inline-flex items-center gap-1 text-xs font-bold underline">
                    {message.hrefLabel ?? (es ? 'Ver más' : 'See more')} <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            ))}

            {stage === 'menu' && (
              <div className="grid grid-cols-2 gap-1.5">
                {groups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => chooseService(group)}
                    className="rounded-none border px-2 py-1.5 text-left text-[11px] font-semibold hover:border-primary hover:text-primary"
                  >
                    {group.shortLabel}
                  </button>
                ))}
              </div>
            )}

            {stage === 'service' && selected && (
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={schedule}
                  className="rounded-none bg-primary px-3 py-2 text-left text-xs font-bold text-primary-foreground"
                >
                  {es ? `Agendar ${selected.shortLabel}` : `Schedule ${selected.shortLabel}`}
                </button>
                <button
                  type="button"
                  onClick={another}
                  className="rounded-none border px-3 py-2 text-left text-xs font-semibold hover:border-primary hover:text-primary"
                >
                  {es ? 'Más información de otro servicio' : 'More information about another service'}
                </button>
              </div>
            )}
          </div>

          <div className="border-t p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              <button type="button" onClick={() => quick('insurance')} className="rounded-full border px-2.5 py-1 text-[11px] font-medium hover:border-primary hover:text-primary">
                {es ? 'Seguros' : 'Insurance'}
              </button>
              <button type="button" onClick={() => quick('hours')} className="rounded-full border px-2.5 py-1 text-[11px] font-medium hover:border-primary hover:text-primary">
                {es ? 'Horario' : 'Hours'}
              </button>
              <button type="button" onClick={() => quick('emergency')} className="rounded-full border px-2.5 py-1 text-[11px] font-medium hover:border-primary hover:text-primary">
                {es ? 'Emergencia' : 'Emergency'}
              </button>
              <button type="button" onClick={() => human(es ? 'Quiero hablar con un humano' : 'I want to talk to a human')} className="rounded-full border px-2.5 py-1 text-[11px] font-medium hover:border-primary hover:text-primary">
                {es ? 'Hablar con un humano' : 'Talk to a human'}
              </button>
            </div>

            <form onSubmit={submit} className="flex items-center gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={
                  stage === 'name'
                    ? es
                      ? 'Escriba su nombre...'
                      : 'Type your name...'
                    : es
                      ? 'Escriba un servicio o “humano”...'
                      : 'Type a service or “human”...'
                }
                aria-label={es ? 'Mensaje para el asistente' : 'Message to the assistant'}
                className="min-w-0 flex-1 rounded-none border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                aria-label={es ? 'Enviar' : 'Send'}
                className="flex h-9 w-9 items-center justify-center rounded-none bg-primary text-primary-foreground"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 text-[10px] text-muted-foreground">
              {es ? 'No es para emergencias. Para una urgencia, llame al 911.' : 'Not for emergencies. For an emergency, call 911.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
