import { useId, useState } from 'react';
import { useForm, useFormContext } from 'react-hook-form';
import { ArrowUpRight, Check } from 'lucide-react';
import { Form } from '@/components/ui/form';

export function ProjectInquiryForm({ onAccepted }: { onAccepted?: () => void }) {
  const titleId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [deliveryError, setDeliveryError] = useState('');
  const inquiry = useForm({
    defaultValues: { firstName: '', lastName: '', phone: '', email: '', message: '' },
  });
  const errors = Object.keys(inquiry.formState.errors);

  const submit = inquiry.handleSubmit(async (values, event) => {
    setDeliveryError('');
    const formElement = event?.target as HTMLFormElement;
    const form = new FormData(formElement);
    // Keep the existing notification's combined-name field, without asking twice.
    form.set('name', `${values.firstName.trim()} ${values.lastName.trim()}`.trim());
    const body = new URLSearchParams();
    form.forEach((value, key) => body.append(key, String(value)));
    // Netlify handles the existing form in production; Vite does not collect leads.
    if (import.meta.env.DEV) {
      setDeliveryError('This preview cannot deliver inquiries. Your details have not been sent. Please use the live website, call or email Falcon.');
      return;
    }
    try {
      const response = await fetch(import.meta.env.BASE_URL, { method: 'POST', body, signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error('Inquiry was not accepted');
      setSubmitted(true);
    } catch {
      setDeliveryError('We could not confirm that your inquiry was received. Your details are still here. Please try again, or call or email Falcon before resending if you are unsure.');
      return;
    }
    onAccepted?.();
  });

  if (submitted) {
    return (
      <div className="flex h-full flex-col justify-center py-10 text-center" data-testid="status-form-success">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--primary)/.1)] text-[hsl(var(--primary))]"><Check size={32} /></div>
        <h2 className="mb-4 font-display text-3xl font-medium" tabIndex={-1} ref={(element) => element?.focus()}>Inquiry submitted.</h2>
        <p role="status" className="mx-auto max-w-sm text-base leading-relaxed text-[hsl(var(--muted-foreground))]">Thanks for reaching out. Your inquiry was accepted by our website. Falcon will review the details and follow up.</p>
        <button type="button" onClick={() => { inquiry.reset(); setDeliveryError(''); setSubmitted(false); }} className="mt-8 text-xs font-bold uppercase tracking-widest text-[hsl(var(--primary))] underline underline-offset-4" data-testid="button-send-another-inquiry">Send another note</button>
      </div>
    );
  }

  return (
    <Form {...inquiry}>
      <form name="project-inquiry" method="POST" action={import.meta.env.BASE_URL} data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} className="grid min-w-0 gap-6 [&_input]:min-w-0 [&_input]:w-full [&_textarea]:min-w-0" noValidate aria-labelledby={titleId} aria-busy={inquiry.formState.isSubmitting}>
        <div>
          <h2 id={titleId} className="font-display text-3xl font-medium">Request a Quote</h2>
          <p className="mt-3 text-sm leading-7 text-[hsl(var(--muted-foreground))]">Fill out the form below and Falcon Contracting Inc. will get back to you with a free, no-obligation estimate.</p>
        </div>
        <input type="hidden" name="form-name" value="project-inquiry" />
        <input type="hidden" name="bot-field" />
        <input type="hidden" name="name" value={`${inquiry.watch('firstName')} ${inquiry.watch('lastName')}`.trim()} />
        <div className="grid min-w-0 gap-6 sm:grid-cols-2">
          <Field name="firstName" label="First Name" autoComplete="given-name" required errors={errors} />
          <Field name="lastName" label="Last Name" autoComplete="family-name" errors={errors} />
        </div>
        <div className="grid min-w-0 gap-6 sm:grid-cols-2">
          <Field name="phone" label="Phone Number" autoComplete="tel" type="tel" required errors={errors} />
          <Field name="email" label="Email Address" autoComplete="email" type="email" required errors={errors} />
        </div>
        <label className="grid min-w-0 gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
          Project Description
          <textarea {...inquiry.register('message')} rows={5} className="w-full resize-y border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-4 py-3 text-sm outline-none focus:border-[hsl(var(--primary))]" data-testid="textarea-project-message" />
        </label>
        {errors.length > 0 && <p role="alert" className="text-sm text-[hsl(var(--destructive))]" data-testid="status-form-error">Please complete the highlighted fields with valid details, including a valid email address.</p>}
        {deliveryError && <p role="alert" className="text-sm leading-6 text-[hsl(var(--destructive))]" data-testid="status-form-delivery-error">{deliveryError}</p>}
        <button type="submit" disabled={inquiry.formState.isSubmitting} className="group mt-2 inline-flex w-full items-center justify-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-[11px] font-extrabold uppercase tracking-[.15em] text-[hsl(var(--primary-foreground))] transition-transform hover:-translate-y-0.5 disabled:opacity-60" data-testid="button-submit-quote">
          {inquiry.formState.isSubmitting ? 'Sending…' : 'Request Free Quote'} <ArrowUpRight size={15} />
        </button>
        <p className="text-[10px] text-[hsl(var(--muted-foreground))]">Fields marked * are required. Falcon aims to respond within two business days.</p>
      </form>
    </Form>
  );
}

function Field({ name, label, type = 'text', autoComplete, required = false, errors }: { name: string; label: string; type?: string; autoComplete?: string; required?: boolean; errors: string[] }) {
  const { register } = useFormContext();
  return (
    <label className="grid min-w-0 gap-2 text-[10px] font-bold uppercase tracking-widest text-[hsl(var(--foreground))]">
      <span>{label}{required && <span className="ml-1 text-[hsl(var(--primary))]">*</span>}</span>
      <input {...register(name, { required, validate: (value: string) => !required || Boolean(value.trim()), ...(type === 'email' ? { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ } : {}), ...(type === 'tel' ? { validate: (value: string) => value.replace(/\D/g, '').length >= 10 } : {}) })} type={type} autoComplete={autoComplete} required={required} aria-invalid={errors.includes(name)} className={`h-12 border bg-[hsl(var(--background))] px-4 text-sm outline-none focus:border-[hsl(var(--primary))] ${errors.includes(name) ? 'border-[hsl(var(--destructive))]' : 'border-[hsl(var(--input))]'}`} data-testid={`input-${name}`} />
    </label>
  );
}
