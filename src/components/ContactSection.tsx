import React, { useEffect, useState } from 'react';
import { CheckCircle2, Instagram, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BRAND, OFFICES, SERVICE_OPTIONS } from '../data/expoFusionData';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  preselectedService: string;
  prefilledLocation: string;
  prefilledEvent: string;
}

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectLocation: string;
  eventName: string;
  boothSize: string;
  projectDetails: string;
  efHpCheck: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  serviceRequired: SERVICE_OPTIONS[0],
  projectLocation: '',
  eventName: '',
  boothSize: '',
  projectDetails: '',
  efHpCheck: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  prefilledLocation,
  prefilledEvent,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService || prefilledLocation || prefilledEvent) {
      setForm((prev) => ({
        ...prev,
        serviceRequired: preselectedService || prev.serviceRequired,
        projectLocation: prefilledLocation || prev.projectLocation,
        eventName: prefilledEvent || prev.eventName,
      }));
    }
  }, [preselectedService, prefilledLocation, prefilledEvent]);

  const updateField =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (submitError) {
        setSubmitError('');
      }
      if (fieldErrors[field]) {
        setFieldErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (form.companyName.trim().length < 2) errors.companyName = 'Please enter your company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.phone.replace(/[^0-9+]/g, '').length < 7) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!form.serviceRequired) errors.serviceRequired = 'Please select a service.';
    if (form.projectLocation.trim().length < 2) {
      errors.projectLocation = 'Please enter the project city or venue.';
    }
    if (form.projectDetails.trim().length < 10) {
      errors.projectDetails = 'Please describe your project requirements (min 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(form),
        signal: controller.signal,
      });

      const contentType = res.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');
      const data = isJson
        ? ((await res.json().catch(() => null)) as {
            ok?: boolean;
            emailSent?: boolean;
            referenceId?: string;
            message?: string;
            fieldErrors?: Record<string, string>;
          } | null)
        : null;

      if (!res.ok || !data?.ok || !data.emailSent || !data.referenceId) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.message ||
            `We could not send your enquiry right now (Server ${res.status}). Please try again or email ${BRAND.email} directly.`
        );
        return;
      }

      setSubmittedRef(data.referenceId);
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        setSubmitError(
          `The request timed out while sending your enquiry. Please try again or email ${BRAND.email} directly.`
        );
      } else {
        setSubmitError(
          `Unable to reach the server. Please check your internet connection and try again, or email us directly at ${BRAND.email}.`
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full border border-[#F5EFE4]/25 bg-[#031C3E] px-4 py-3 text-[14.5px] text-[#FAF6EE] placeholder:text-[#E6DBC8]/50 transition-colors focus:border-[#DFC9A4] focus:bg-[#021734] focus:outline-none';

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F5EFE4] py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1380px] px-6 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Information & Studios */}
          <div className="lg:col-span-5">
            <SectionHeading
              kickerTop="Contact"
              kickerGold="Start a Project"
              title="Speak With Our Project Desk"
              theme="cream"
            />

            <p className="mt-5 text-[15px] leading-[1.7] text-[#2C476B]">
              Share your exhibition dates, venue, or corporate event brief. A senior project
              manager responds within four hours, and delivers a costed 3D concept within three
              working days.
            </p>

            {/* Direct Channels */}
            <div className="mt-9 space-y-5 border-y border-[#042A5A]/18 py-7">
              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-center gap-4 text-[#042A5A] transition-colors hover:text-[#0268DA]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#042A5A]/20 bg-[#042A5A] text-[#FAF6EE] transition-colors group-hover:border-[#0268DA] group-hover:bg-[#0268DA]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[12px] text-[#3B5578]">Primary Email</span>
                  <span className="font-display text-[16.5px] font-medium">{BRAND.email}</span>
                </span>
              </a>

              <div className="group flex items-start gap-4 text-[#042A5A]">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#042A5A]/20 bg-[#042A5A] text-[#FAF6EE] transition-colors group-hover:border-[#0268DA] group-hover:bg-[#0268DA]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[12px] text-[#3B5578]">Project Desk Phone</span>
                  <div className="mt-0.5 grid grid-cols-1 gap-x-5 gap-y-1 sm:grid-cols-2">
                    {BRAND.phones.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="font-display text-[15.5px] font-medium text-[#042A5A] transition-colors hover:text-[#0268DA] whitespace-nowrap"
                      >
                        {item.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-[#042A5A] transition-colors hover:text-[#0268DA]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#042A5A]/20 bg-[#042A5A] text-[#FAF6EE] transition-colors group-hover:border-[#0268DA] group-hover:bg-[#0268DA]">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[12px] text-[#3B5578]">Instagram Portfolio</span>
                  <span className="font-display text-[16.5px] font-medium">
                    {BRAND.instagramHandle}
                  </span>
                </span>
              </a>
            </div>

            {/* Studios & Workshops */}
            <div className="mt-8">
              <p className="text-[12.5px] font-medium text-[#0268DA]">
                Studios &amp; Fabrication Workshops
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                {OFFICES.map((office) => (
                  <p
                    key={office.city}
                    className="flex items-center gap-2 border-b border-[#042A5A]/15 pb-3 text-[14px] font-medium text-[#042A5A]"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0268DA]" aria-hidden="true" />
                    <span>{office.city}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Project Enquiry Form (Dark Logo Navy Panel) */}
          <div className="lg:col-span-7">
            <div className="border border-[#042A5A]/15 bg-[#042A5A] p-6 sm:p-10 shadow-xl shadow-[#042A5A]/18">
              {submittedRef ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-[#DFC9A4]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#FAF6EE]">
                    Enquiry Sent Successfully
                  </h3>
                  <p className="mt-2 text-[15px] text-[#E6DBC8]">
                    Thank you for contacting EXPOFUSION. Your project brief has been sent to our
                    project desk with reference{' '}
                    <span className="font-display font-semibold text-[#FAF6EE]">{submittedRef}</span>.
                    Our team will respond within four business hours.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-full bg-[#F5EFE4] px-6 py-3 text-[13.5px] font-medium text-[#042A5A] transition-colors hover:bg-[#0268DA] hover:text-[#FAF6EE] cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                    <a
                      href={`mailto:${BRAND.email}?subject=Project%20Brief%20(${submittedRef})`}
                      className="rounded-full border border-[#F5EFE4]/40 px-6 py-3 text-[13.5px] font-medium text-[#FAF6EE] transition-colors hover:border-[#F5EFE4] hover:bg-[#031C3E]"
                    >
                      Email {BRAND.email}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <input
                    type="text"
                    name="ef_hp_check"
                    value={form.efHpCheck}
                    onChange={updateField('efHpCheck')}
                    tabIndex={-1}
                    autoComplete="new-password"
                    aria-hidden="true"
                    hidden
                  />
                  <div className="mb-7 border-b border-[#F5EFE4]/18 pb-5">
                    <h3 className="font-display text-[21px] font-medium text-[#FAF6EE]">
                      Project Enquiry Form
                    </h3>
                    <p className="mt-1 text-[13.5px] text-[#E6DBC8]">
                      Fields marked with * are required. Direct email:{' '}
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="font-medium text-[#FAF6EE] underline decoration-[#DFC9A4]/55 underline-offset-4 hover:text-[#DFC9A4]"
                      >
                        {BRAND.email}
                      </a>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ef-fullName"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="ef-fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={updateField('fullName')}
                        placeholder="e.g. Rohan Mehta"
                        className={inputBase}
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs font-medium text-red-300">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ef-companyName"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Company Name *
                      </label>
                      <input
                        id="ef-companyName"
                        type="text"
                        required
                        value={form.companyName}
                        onChange={updateField('companyName')}
                        placeholder="e.g. Vantage Mobility Pvt. Ltd."
                        className={inputBase}
                      />
                      {fieldErrors.companyName && (
                        <p className="mt-1 text-xs font-medium text-red-300">
                          {fieldErrors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ef-email"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="ef-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={updateField('email')}
                        placeholder="name@company.com"
                        className={inputBase}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-red-300">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ef-phone"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="ef-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={updateField('phone')}
                        placeholder="+91 98XXX XXXXX"
                        className={inputBase}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs font-medium text-red-300">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ef-service"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Service Required *
                      </label>
                      <select
                        id="ef-service"
                        value={form.serviceRequired}
                        onChange={updateField('serviceRequired')}
                        className={inputBase}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#031C3E] text-[#FAF6EE]">
                            {opt}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.serviceRequired && (
                        <p className="mt-1 text-xs font-medium text-red-300">
                          {fieldErrors.serviceRequired}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ef-location"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Project Location *
                      </label>
                      <input
                        id="ef-location"
                        type="text"
                        required
                        value={form.projectLocation}
                        onChange={updateField('projectLocation')}
                        placeholder="e.g. Pragati Maidan, New Delhi / Dubai"
                        className={inputBase}
                      />
                      {fieldErrors.projectLocation && (
                        <p className="mt-1 text-xs font-medium text-red-300">
                          {fieldErrors.projectLocation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="ef-event"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Event / Exhibition Name
                      </label>
                      <input
                        id="ef-event"
                        type="text"
                        value={form.eventName}
                        onChange={updateField('eventName')}
                        placeholder="e.g. Auto Expo, Acetech, GITEX Global"
                        className={inputBase}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ef-size"
                        className="block text-[13px] font-medium text-[#FAF6EE]"
                      >
                        Approximate Booth Size
                      </label>
                      <input
                        id="ef-size"
                        type="text"
                        value={form.boothSize}
                        onChange={updateField('boothSize')}
                        placeholder="e.g. 54 SQM / 3-side open"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="ef-details"
                      className="block text-[13px] font-medium text-[#FAF6EE]"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="ef-details"
                      rows={4}
                      required
                      value={form.projectDetails}
                      onChange={updateField('projectDetails')}
                      placeholder="Share your show dates, open sides, display requirements, AV needs, or interior scope..."
                      className={`${inputBase} resize-y`}
                    />
                    {fieldErrors.projectDetails && (
                      <p className="mt-1 text-xs font-medium text-red-300">
                        {fieldErrors.projectDetails}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-5 border border-red-400/40 bg-red-950/60 px-4 py-3 text-sm font-medium text-red-100"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5EFE4] px-8 py-4 text-[14px] font-medium text-[#042A5A] transition-colors duration-200 hover:bg-[#0268DA] hover:text-[#FAF6EE] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Brief...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
