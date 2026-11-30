"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { SERVICE_GROUPS, VISIT_TYPES, groupById, groupForService } from "@/lib/service-groups";
import { Loader2, ShieldCheck } from "lucide-react";
import { submitContactForm, type SubmitResult } from "@/app/actions/contact";

// Client-side validation is a UX nicety only — the server re-validates
// everything and is the source of truth.
function getSchema(es: boolean) {
  return z.object({
    name: z.string().min(2, { message: es ? "Escribe tu nombre completo." : "Please enter your full name." }),
    email: z.string().email({ message: es ? "Escribe un correo válido." : "Please enter a valid email." }),
    phone: z.string().min(10, { message: es ? "Escribe un teléfono válido de EE. UU." : "Please enter a valid US phone number." }),
    service: z.string().min(1, { message: es ? "Elige en qué estás interesado." : "Please choose what you're interested in." }),
    visitType: z.string().min(1, { message: es ? "Elige cómo prefieres la visita." : "Please choose how you want to be seen." }),
    message: z.string().optional(),
    consent: z.boolean().refine((v) => v === true, { message: es ? "Confirma para continuar." : "Please confirm." }),
  });
}

type ContactFormValues = z.infer<ReturnType<typeof getSchema>>;

// The honeypot + time-trap fields are NOT in the typed schema — they
// piggyback on the form data via setValue / register below.
type AntiSpamFields = {
  website: string;
  formLoadedAt: number;
  formToken: string;
};

const ERROR_TOAST: Record<string, { title: string; description: string }> = {
  rate_limited: {
    title: "Slow down a sec",
    description: "You've sent a few messages recently. Please wait a few minutes or call (832) 263-1582.",
  },
  bad_origin: {
    title: "Couldn't verify your browser",
    description: "Please reload the page and try again.",
  },
  bad_token: {
    title: "Session expired",
    description: "Please reload the page and try again.",
  },
  honeypot: {
    title: "Submission blocked",
    description: "If you're a real patient, please call (832) 263-1582.",
  },
  too_fast: {
    title: "Take a moment",
    description: "Please review the form and submit when you're ready.",
  },
  expired: {
    title: "Form took too long",
    description: "Please reload the page and try again.",
  },
  invalid: {
    title: "Some fields look off",
    description: "Please double-check your details and try again.",
  },
  disposable_email: {
    title: "Please use a real email",
    description: "We can't accept disposable email addresses.",
  },
  bad_phone: {
    title: "Check your phone number",
    description: "Please enter a valid 10-digit US phone number.",
  },
  no_url_in_message: {
    title: "Remove the link",
    description: "We can't accept links in the first message. Call us at (832) 263-1582 if you need to share one.",
  },
  spam: {
    title: "Message flagged",
    description: "If you're a real patient, please call (832) 263-1582.",
  },
  email_not_configured: {
    title: "Server hiccup",
    description: "Please call (832) 263-1582 and we'll get you scheduled.",
  },
  upstream: {
    title: "Couldn't send your message",
    description: "Please try again or call (832) 263-1582.",
  },
};

export function ContactForm({ lang = 'en', initialService = '' }: { lang?: 'en' | 'es'; initialService?: string }) {
  const es = lang === 'es';
  const T = es
    ? {
        fullName: 'Nombre completo',
        email: 'Correo electrónico',
        phone: 'Teléfono',
        service: '¿En qué podemos ayudarte?',
        visitType: '¿Cómo prefieres la visita?',
        chooseVisitType: 'Elige el tipo de visita',
        chooseService: 'Elige un servicio',
        other: 'Otro',
        message: '¿Algo que debamos saber? (opcional)',
        messagePlaceholder: 'Una nota breve sobre lo que buscas. Sin enlaces, por favor. Te contactaremos para agendar.',
        consent: 'Soy un paciente real en Texas y acepto que Noble Health House Calls me contacte sobre mi solicitud. Respetamos tu privacidad.',
        sending: 'Enviando...',
        send: 'Enviar',
        privacy: 'Tu información se envía por una conexión cifrada. Nunca la compartimos.',
        loading: 'El formulario está cargando',
        loadingDesc: 'Espera un momento e inténtalo de nuevo.',
        aria: 'Contactar a Noble Health House Calls',
      }
    : {
        fullName: 'Full name',
        email: 'Email',
        phone: 'Phone',
        service: 'What can we help with?',
        visitType: 'How would you like to be seen?',
        chooseVisitType: 'Choose a visit type',
        chooseService: 'Choose a service',
        other: 'Something else',
        message: 'Anything we should know? (optional)',
        messagePlaceholder: "A short note about what you're looking for. No links please — we'll add you to the schedule and reach out.",
        consent: "I'm a real patient in Texas, and I agree to be contacted by Noble Health House Calls about my request. We respect your privacy.",
        sending: 'Sending...',
        send: 'Send',
        privacy: 'Your information is sent over an encrypted connection. We never share it.',
        loading: 'Form still loading',
        loadingDesc: 'Please wait a moment and try again.',
        aria: 'Contact Noble Health House Calls',
      };
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [antiSpam, setAntiSpam] = useState<AntiSpamFields | null>(null);
  const [submitCount, setSubmitCount] = useState(0);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(getSchema(es)),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: groupById(initialService) ? initialService : groupForService(initialService) ?? initialService,
      visitType: "",
      message: "",
      consent: false,
    },
  });

  // On mount: pull a CSRF token from the server action, stamp the time.
  // Bots that don't run JS will be missing these and get rejected.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch("/api/form-token", { method: "POST" });
      if (!res.ok) return;
      const data = (await res.json()) as { token: string; mountedAt: number };
      if (!cancelled) {
        setAntiSpam({
          website: "",
          formLoadedAt: data.mountedAt,
          formToken: data.token,
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function onSubmit(data: ContactFormValues) {
    if (!antiSpam) {
      toast({
        variant: "destructive",
        title: T.loading,
        description: T.loadingDesc,
      });
      return;
    }
    setSubmitCount((c) => c + 1);
    startTransition(async () => {
      const result: SubmitResult = await submitContactForm({
        ...data,
        ...antiSpam,
        // Coerce the consent boolean to the server's expected shape.
        consent: data.consent ? "on" : "",
      });
      if (result.success) {
        toast({
          title: "We got it — talk soon",
          description: "A real person from our team will reach out within one business day.",
        });
        form.reset();
        // Re-issue a fresh token so the next submit doesn't accidentally
        // reuse a stamped time.
        const res = await fetch("/api/form-token", { method: "POST" });
        if (res.ok) {
          const d = (await res.json()) as { token: string; mountedAt: number };
          setAntiSpam({ website: "", formLoadedAt: d.mountedAt, formToken: d.token });
        }
      } else {
        const t = ERROR_TOAST[result.code] ?? {
          title: "Something went wrong",
          description: result.message,
        };
        toast({ variant: "destructive", ...t });
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
        aria-label={T.aria}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{T.fullName}</FormLabel>
              <FormControl>
                <Input autoComplete="name" placeholder="Jane Smith" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{T.email}</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" placeholder="jane@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{T.phone}</FormLabel>
                <FormControl>
                  <Input type="tel" autoComplete="tel" placeholder="(832) 555-0123" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="visitType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{T.visitType}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={T.chooseVisitType} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {VISIT_TYPES.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      {es ? type.labelEs : type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{T.service}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={T.chooseService} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {SERVICE_GROUPS.map((group) => (
                    <SelectItem key={group.id} value={group.id}>
                      {es ? group.labelEs : group.label}
                    </SelectItem>
                  ))}
                  <SelectItem value="general">{T.other}</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{T.message}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={T.messagePlaceholder}
                  className="resize-none min-h-[100px]"
                  maxLength={2000}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem>
              <label className="flex items-start gap-3 text-sm leading-snug cursor-pointer">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={(v) => field.onChange(v === true)}
                  className="mt-0.5"
                />
                <span className="text-muted-foreground">
                  {T.consent}
                </span>
              </label>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Honeypot — hidden from real users. Bots that auto-fill every field fill this. */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '-9999px',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
          }}
        >
          <label htmlFor="website-hp">Leave this field empty</label>
          <input
            id="website-hp"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={antiSpam?.website ?? ''}
            onChange={(e) =>
              setAntiSpam((prev) => (prev ? { ...prev, website: e.target.value } : prev))
            }
          />
        </div>

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={isPending || !antiSpam}
        >
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isPending ? T.sending : T.send}
        </Button>

        <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5" />
          {T.privacy}
          {submitCount > 0 && <> &middot; attempt {submitCount}/3</>}
        </p>
      </form>
    </Form>
  );
}
