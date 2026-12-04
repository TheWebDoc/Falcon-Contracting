import { useEffect, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowUpRight, Paperclip } from 'lucide-react';
import { captureEstimateAttribution, emitEstimateEvent, estimateCategories, estimateSelection, leadAttribution, saveEstimateReceipt } from '@/lib/estimate';

type Inquiry = {
  firstName: string; lastName: string; phone: string; email: string;
  projectLocation: string; category: string; service: string; message: string;
  budget: string; startDate: string; attachment: FileList | null;
};
const budgets = ['Under $5,000', '$5,000–$10,000', '$10,000–$25,000', '$25,000–$50,000', '$50,000–$100,000', 'Over $100,000', 'Not sure'];
const startDates = ['ASAP', 'Within one month', '1–3 months', '3–6 months', '6+ months', 'Exploring'];
const controlStyle = 'min-h-12 w-full min-w-0 rounded-none border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-4 py-3 text-sm text-[hsl(var(--foreground))] outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))] aria-[invalid=true]:border-red-500';
const labelStyle = 'grid min-w-0 content-start gap-2 text-xs font-semibold tracking-wide';
const attributionFields = ['landingPage', 'originatingPage', 'referrer', 'leadSource', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'fbclid'];

export function ProjectInquiryForm({ onAccepted }: { onAccepted?: () => void }) {
  const id = useId();
  const inFlight = useRef(false);
  const [deliveryError, setDeliveryError] = useState('');
  const [attribution, setAttribution] = useState<Record<string, string>>({});
  const { register, watch, setValue, handleSubmit, formState: { errors, isSubmitting } } = useForm<Inquiry>({
    defaultValues: { firstName: '', lastName: '', phone: '', email: '', projectLocation: '', category: '', service: '', message: '', budget: '', startDate: '', attachment: null },
    shouldFocusError: true,
  });
  const category = watch('category');
  const services = estimateCategories[category] || [];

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
    data.set('name', `${values.firstName.trim()} ${values.lastName.trim()}`);
    for (const [key, value] of Object.entries(leadAttribution())) data.set(key, value);
    if (!values.attachment?.length) data.delete('attachment');
    if (import.meta.env.DEV) {
      setDeliveryError('Preview only: your inquiry has not been sent. All details remain here. Live delivery and uploads will be tested on Netlify before launch.');
      return;
    }
    // Keep the same Netlify form identity and historical submissions.
    inFlight.current = true;
    const submissionId = crypto.randomUUID();
    data.set('submissionId', submissionId);
    try {
      const response = await fetch(import.meta.env.BASE_URL, {
        method: 'POST', body: data, signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) throw new Error(`Form rejected (${response.status})`);
    } catch {
      setDeliveryError('We could not confirm receipt. Your details are still here. Please call 587-435-7321 or email info@falconcontractinginc.com before resending if you are unsure.');
      inFlight.current = false;
      return;
    }
    saveEstimateReceipt(submissionId);
    // One event feeds consent-aware GA4 / Ads / Meta tags configured by the site owner.
    // Never include contact details, descriptions or uploaded filenames in analytics.
    try { emitEstimateEvent('falcon_estimate_success', { submission_id: submissionId, service_category: values.category }); } catch { /* Analytics must never turn an accepted inquiry into an apparent failure. */ }
    onAccepted?.();
    window.location.assign(`${import.meta.env.BASE_URL}thank-you`);
  });

  const requiredText = { required: 'This field is required.', validate: (value: string) => Boolean(value.trim()) || 'This field is required.' };
  const error = (name: keyof Inquiry) => errors[name] ? <span id={`${id}-${name}-error`} className="text-xs font-normal text-red-500" role="alert">{String(errors[name]?.message)}</span> : null;
  const input = (name: 'firstName' | 'lastName' | 'phone' | 'email' | 'projectLocation', label: string, type = 'text', autoComplete?: string) => (
    <label className={labelStyle}>
      <span>{label} <span className="text-[hsl(var(--primary))]">*</span></span>
      <input {...register(name, {
        ...requiredText,
        ...(type === 'email' ? { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address.' } } : {}),
        ...(type === 'tel' ? { validate: (value: string) => (value.replace(/\D/g, '').length >= 10 && value.replace(/\D/g, '').length <= 15) || 'Enter a valid phone number.' } : {}),
      })} required type={type} maxLength={name === 'projectLocation' ? 200 : 150} autoComplete={autoComplete} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${id}-${name}-error` : undefined} className={controlStyle} data-testid={`input-${name}`} />
      {error(name)}
    </label>
  );

  return (
    <form name="project-inquiry" method="POST" action={`${import.meta.env.BASE_URL}thank-you`} encType="multipart/form-data" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit} className="grid min-w-0 gap-6" noValidate aria-labelledby={`${id}-title`} aria-busy={isSubmitting} data-testid="estimate-form">
      <div>
        <h2 id={`${id}-title`} className="font-display text-3xl font-medium md:text-4xl">Let’s Build Something Great Together.</h2>
        <p className="mt-4 text-sm leading-7 text-[hsl(var(--muted-foreground))]">Tell us about your project. Our team will be in touch within one business day to discuss your requirements and next steps.</p>
      </div>
      <input type="hidden" name="form-name" value="project-inquiry" />
      <div className="hidden" aria-hidden="true"><label>Leave this field empty<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
      <input type="hidden" name="name" value={`${watch('firstName')} ${watch('lastName')}`.trim()} />
      <input type="hidden" name="submissionId" value="" />
      {attributionFields.map((name) => <input key={name} type="hidden" name={name} value={attribution[name] || ''} />)}
      <div className="grid min-w-0 gap-6 sm:grid-cols-2">
        {input('firstName', 'First Name', 'text', 'given-name')}
        {input('lastName', 'Last Name', 'text', 'family-name')}
        {input('email', 'Email Address', 'email', 'email')}
        {input('phone', 'Phone Number', 'tel', 'tel')}
      </div>
      {input('projectLocation', 'Project Location (City / Neighbourhood)')}
      <div className="grid min-w-0 gap-6 sm:grid-cols-2">
        <label className={labelStyle}>
          <span>Service Category <span className="text-[hsl(var(--primary))]">*</span></span>
          <select {...register('category', { required: 'Choose a service category.', validate: (value) => Object.hasOwn(estimateCategories, value) || 'Choose a service category.', onChange: () => setValue('service', '') })} value={category} required className={controlStyle} aria-invalid={Boolean(errors.category)} data-testid="select-category">
            <option value="">Select a category</option>
            {Object.keys(estimateCategories).map((item) => <option key={item}>{item}</option>)}
          </select>
          {error('category')}
        </label>
        <label className={labelStyle}>
          <span>Specific Service <span className="font-normal opacity-60">(optional)</span></span>
          <select {...register('service')} value={watch('service')} className={controlStyle} disabled={!services.length} data-testid="select-service">
            <option value="">{services.length ? 'Select a service' : 'Choose a category first'}</option>
            {services.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <label className={labelStyle}>
        <span>Project Description <span className="text-[hsl(var(--primary))]">*</span></span>
        <textarea {...register('message', requiredText)} required rows={5} maxLength={10000} className={`${controlStyle} resize-y`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${id}-message-error` : undefined} data-testid="textarea-project-message" />
        {error('message')}
      </label>
      <div className="grid min-w-0 gap-6 sm:grid-cols-2">
        <label className={labelStyle}>
          <span>Estimated Budget <span className="font-normal opacity-60">(optional)</span></span>
          <select {...register('budget')} className={controlStyle}><option value="">Select a budget</option>{budgets.map((item) => <option key={item}>{item}</option>)}</select>
        </label>
        <label className={labelStyle}>
          <span>Preferred Start Date <span className="font-normal opacity-60">(optional)</span></span>
          <select {...register('startDate')} className={controlStyle}><option value="">Select a timeframe</option>{startDates.map((item) => <option key={item}>{item}</option>)}</select>
        </label>
      </div>
      <label className={labelStyle}>
        <span className="flex items-center gap-2"><Paperclip size={15} /> Photo or Plan <span className="font-normal opacity-60">(optional)</span></span>
        <input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" {...register('attachment', {
          validate: (files) => !files?.length || (files[0].size <= 7_000_000 && /\.(jpe?g|png|webp|pdf)$/i.test(files[0].name) && ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(files[0].type)) || 'Choose a JPG, PNG, WebP or PDF no larger than 7 MB.',
        })} className={`${controlStyle} file:mr-4 file:border-0 file:bg-transparent file:font-semibold file:text-[hsl(var(--primary))]`} aria-invalid={Boolean(errors.attachment)} aria-describedby={`${id}-upload-help`} />
        <span id={`${id}-upload-help`} className="text-xs font-normal leading-5 text-[hsl(var(--muted-foreground))]">One JPG, PNG, WebP or PDF, up to 7 MB. Please do not upload IDs, financial information or other sensitive personal documents.</span>
        {error('attachment')}
      </label>
      {Object.keys(errors).length > 0 && <p role="alert" className="text-sm text-red-500" data-testid="status-form-error">Please complete the highlighted fields with valid details.</p>}
      {deliveryError && <p role="alert" className="text-sm leading-6 text-red-500" data-testid="status-form-delivery-error">{deliveryError}</p>}
      <button type="submit" disabled={isSubmitting} className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-[hsl(var(--primary))] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-[hsl(var(--primary-foreground))] transition-colors hover:brightness-110 disabled:opacity-60" data-testid="button-submit-quote">
        {isSubmitting ? 'Sending…' : 'Request My Free Estimate'} <ArrowUpRight size={16} />
      </button>
      <p className="text-xs leading-6 text-[hsl(var(--muted-foreground))]">Fields marked * are required. For immediate inquiries, call <a href="tel:+15874357321" className="underline underline-offset-4">587-435-7321</a>.</p>
    </form>
  );
}
