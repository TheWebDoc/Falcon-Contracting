import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { captureEstimateAttribution, emitEstimateEvent, estimateCategories, estimateSelection, leadAttribution, saveEstimateReceipt } from '@/lib/estimate';

type Inquiry = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  category: string;
  service: string;
  message: string;
};

const controlStyle =
  'min-h-12 w-full min-w-0 rounded-none border border-[hsl(var(--input))] bg-white px-4 py-3 text-sm text-[hsl(var(--paper-ink))] outline-none transition-colors focus-visible:border-[hsl(var(--primary))] focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary)/.35)] aria-[invalid=true]:border-red-500';
const labelStyle = 'grid min-w-0 content-start gap-2 text-[13px] font-semibold text-[hsl(var(--paper-ink))]';
const attributionFields = [
  'landingPage',
  'originatingPage',
  'referrer',
  'leadSource',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
];

export function ProjectInquiryForm({ onAccepted }: { onAccepted?: () => void }) {
  const id = useId();
  const inFlight = useRef(false);
  const [deliveryError, setDeliveryError] = useState('');
  const [attribution, setAttribution] = useState<Record<string, string>>({});
  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Inquiry>({
    defaultValues: { firstName: '', lastName: '', phone: '', email: '', category: '', service: '', message: '' },
    shouldFocusError: true,
  });

  useEffect(() => {
    setAttribution(captureEstimateAttribution());
    const applySelection = (event?: Event) => {
      const choice = event instanceof CustomEvent ? event.detail : estimateSelection();
      const validCategory = Object.hasOwn(estimateCategories, choice.category) ? choice.category : '';
      setValue('category', validCategory);
      setValue('service', estimateCategories[validCategory]?.includes(choice.service) ? choice.service : '');
    };
    applySelection();
    window.addEventListener('falcon:estimate-selection', applySelection);
    window.addEventListener('popstate', applySelection);
    return () => {
      window.removeEventListener('falcon:estimate-selection', applySelection);
      window.removeEventListener('popstate', applySelection);
    };
  }, [setValue]);

  const submit = handleSubmit(async (values, event) => {
    if (inFlight.current) return;
    setDeliveryError('');
    const formElement = event?.target as HTMLFormElement;
    const data = new FormData(formElement);
    data.set('name', `${values.firstName.trim()} ${values.lastName.trim()}`.trim());
    for (const [key, value] of Object.entries(leadAttribution())) data.set(key, value);
    if (import.meta.env.DEV) {
      setDeliveryError('Preview only: your inquiry has not been sent. All details remain here. Live delivery will be tested on Netlify before launch.');
      return;
    }
    // Keep the same Netlify form identity and historical submissions.
    inFlight.current = true;
    const submissionId = crypto.randomUUID();
    data.set('submissionId', submissionId);
    try {
      const response = await fetch(import.meta.env.BASE_URL, {
        method: 'POST',
        body: data,
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error(`Form rejected (${response.status})`);
    } catch {
      setDeliveryError('We could not confirm receipt. Your details are still here. Please call 587-435-7321 or email info@falconcontractinginc.com before resending if you are unsure.');
      inFlight.current = false;
      return;
    }
    saveEstimateReceipt(submissionId);
    // One event feeds consent-aware GA4 / Ads / Meta tags configured by the site owner.
    // Never include contact details or descriptions in analytics.
    try {
      emitEstimateEvent('falcon_estimate_success', { submission_id: submissionId, service_category: values.category });
    } catch {
      /* Analytics must never turn an accepted inquiry into an apparent failure. */
    }
    onAccepted?.();
    window.location.assign(`${import.meta.env.BASE_URL}thank-you`);
  });

  const requiredText = {
    required: 'This field is required.',
    validate: (value: string) => Boolean(value.trim()) || 'This field is required.',
  };
  const error = (name: keyof Inquiry) =>
    errors[name] ? (
      <span id={`${id}-${name}-error`} className="text-xs font-normal text-red-600" role="alert">
        {String(errors[name]?.message)}
      </span>
    ) : null;

  return (
    <form
      name="project-inquiry"
      method="POST"
      action={`${import.meta.env.BASE_URL}thank-you`}
      encType="multipart/form-data"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={submit}
      className="grid min-w-0 gap-6"
      noValidate
      aria-labelledby={`${id}-title`}
      aria-busy={isSubmitting}
      data-testid="estimate-form"
    >
      <div>
        <h2 id={`${id}-title`} className="font-display text-3xl font-extrabold tracking-tight text-[hsl(var(--paper-ink))] md:text-[2.15rem]">
          Request a Quote
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[hsl(var(--muted-foreground))]">
          Fill out the form below and our team will get back to you with a free, no-obligation estimate.
        </p>
      </div>

      <input type="hidden" name="form-name" value="project-inquiry" />
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="name" value={`${watch('firstName')} ${watch('lastName')}`.trim()} />
      <input type="hidden" name="category" value={watch('category')} />
      <input type="hidden" name="service" value={watch('service')} />
      <input type="hidden" name="submissionId" value="" />
      {attributionFields.map((name) => (
        <input key={name} type="hidden" name={name} value={attribution[name] || ''} />
      ))}

      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <label className={labelStyle}>
          <span>
            First Name <span className="text-[hsl(var(--primary))]">*</span>
          </span>
          <input
            {...register('firstName', requiredText)}
            required
            type="text"
            maxLength={150}
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? `${id}-firstName-error` : undefined}
            className={controlStyle}
            data-testid="input-firstName"
          />
          {error('firstName')}
        </label>

        <label className={labelStyle}>
          <span>Last Name</span>
          <input
            {...register('lastName')}
            type="text"
            maxLength={150}
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? `${id}-lastName-error` : undefined}
            className={controlStyle}
            data-testid="input-lastName"
          />
          {error('lastName')}
        </label>

        <label className={labelStyle}>
          <span>
            Phone Number <span className="text-[hsl(var(--primary))]">*</span>
          </span>
          <input
            {...register('phone', {
              ...requiredText,
              validate: (value: string) =>
                (value.replace(/\D/g, '').length >= 10 && value.replace(/\D/g, '').length <= 15) ||
                'Enter a valid phone number.',
            })}
            required
            type="tel"
            maxLength={150}
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            className={controlStyle}
            data-testid="input-phone"
          />
          {error('phone')}
        </label>

        <label className={labelStyle}>
          <span>
            Email Address <span className="text-[hsl(var(--primary))]">*</span>
          </span>
          <input
            {...register('email', {
              ...requiredText,
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' },
            })}
            required
            type="email"
            maxLength={150}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            className={controlStyle}
            data-testid="input-email"
          />
          {error('email')}
        </label>
      </div>

      <label className={labelStyle}>
        <span>Project Description</span>
        <textarea
          {...register('message')}
          rows={5}
          maxLength={10000}
          className={`${controlStyle} resize-y`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          data-testid="textarea-project-message"
        />
        {error('message')}
      </label>

      {Object.keys(errors).length > 0 && (
        <p role="alert" className="text-sm text-red-600" data-testid="status-form-error">
          Please complete the highlighted fields with valid details.
        </p>
      )}
      {deliveryError && (
        <p role="alert" className="text-sm leading-6 text-red-600" data-testid="status-form-delivery-error">
          {deliveryError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-14 w-full items-center justify-center bg-[hsl(var(--primary))] px-6 py-4 font-display text-sm font-extrabold uppercase tracking-[.14em] text-[hsl(var(--primary-foreground))] transition-all hover:brightness-105 disabled:opacity-60"
        data-testid="button-submit-quote"
      >
        {isSubmitting ? 'Sending…' : 'Request Free Quote'}
      </button>
    </form>
  );
}
