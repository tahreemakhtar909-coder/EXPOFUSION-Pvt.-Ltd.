import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { BRAND, WHATSAPP_TOPICS, getWhatsAppUrl } from '../data/expoFusionData';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppRedirectPageProps {
  onBack: () => void;
  onEnquireForm: () => void;
}

export const WhatsAppRedirectPage: React.FC<WhatsAppRedirectPageProps> = ({
  onBack,
  onEnquireForm,
}) => {
  const [selectedTopicId, setSelectedTopicId] = useState(WHATSAPP_TOPICS[0].id);
  const [message, setMessage] = useState(WHATSAPP_TOPICS[0].message);
  const [copiedField, setCopiedField] = useState<'phone' | 'message' | null>(null);

  const whatsappUrl = useMemo(() => getWhatsAppUrl(message.trim() || WHATSAPP_TOPICS[0].message), [
    message,
  ]);
  const apiWhatsappUrl = useMemo(() => {
    const text = encodeURIComponent(message.trim() || WHATSAPP_TOPICS[0].message);
    return `https://api.whatsapp.com/send?phone=${BRAND.whatsapp}&text=${text}`;
  }, [message]);

  const handleSelectTopic = (topicId: string) => {
    const found = WHATSAPP_TOPICS.find((t) => t.id === topicId);
    if (!found) return;
    setSelectedTopicId(topicId);
    setMessage(found.message);
  };

  const handleCopy = async (value: string, field: 'phone' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard fallback not critical
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5EFE4] text-[#042A5A]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#042A5A]/15 bg-[#F5EFE4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 w-full max-w-[1360px] items-center justify-between px-6 md:px-10">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="inline-flex items-center"
            aria-label="Return to EXPOFUSION homepage"
          >
            <BrandLogo variant="compact" onCream />
          </a>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full bg-[#042A5A] px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#0268DA] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Website</span>
          </button>
        </div>
      </header>

      {/* Main Redirect Card */}
      <main className="flex-1 py-12 md:py-16">
        <div className="mx-auto w-full max-w-[920px] px-6 md:px-10">
          <div className="overflow-hidden border border-[#042A5A]/15 bg-[#042A5A] text-[#FAF6EE] shadow-xl shadow-[#042A5A]/18">
            {/* Deep Logo Navy Header Strip */}
            <div className="flex flex-col justify-between gap-5 border-b-4 border-[#25D366] bg-[#021734] p-6 text-[#FAF6EE] sm:flex-row sm:items-center sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#25D366]/50 bg-[#075E54] text-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#DFC9A4]">
                    Official WhatsApp Redirect
                  </p>
                  <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#FAF6EE] sm:text-3xl">
                    Chat With {BRAND.name} Project Desk
                  </h1>
                </div>
              </div>

              <div className="border border-[#F5EFE4]/20 bg-[#031C3E] px-4 py-3">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC9A4]">
                  WhatsApp Contact Number
                </span>
                <span className="mt-0.5 block font-display text-lg font-bold text-[#FAF6EE]">
                  {BRAND.whatsappDisplay}
                </span>
              </div>
            </div>

            <div className="space-y-8 p-6 sm:p-10">
              {/* Contact Verification Bar */}
              <div className="flex flex-col justify-between gap-4 border border-[#F5EFE4]/18 bg-[#031C3E] p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#DFC9A4]">
                    Direct Project Manager Line
                  </p>
                  <p className="mt-1 text-sm text-[#E6DBC8]">
                    Review or customize your opening message below, then click to launch WhatsApp
                    directly with <span className="font-semibold text-[#FAF6EE]">{BRAND.whatsappDisplay}</span>.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(BRAND.whatsappDisplay, 'phone')}
                    className="inline-flex items-center gap-1.5 border border-[#F5EFE4]/25 bg-[#042A5A] px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Number
                      </>
                    )}
                  </button>

                  <a
                    href={BRAND.whatsappTelHref}
                    className="inline-flex items-center gap-1.5 border border-[#F5EFE4]/25 bg-[#042A5A] px-3.5 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF6EE] transition-colors hover:border-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#042A5A]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call Desk
                  </a>
                </div>
              </div>

              {/* Quick Opening Message Presets */}
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FAF6EE]">
                  1. Choose Project Topic
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {WHATSAPP_TOPICS.map((topic) => {
                    const active = topic.id === selectedTopicId;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleSelectTopic(topic.id)}
                        className={`border px-4 py-3 text-left font-display text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                          active
                            ? 'border-[#F5EFE4] bg-[#F5EFE4] text-[#042A5A]'
                            : 'border-[#F5EFE4]/20 bg-[#031C3E] text-[#E6DBC8] hover:border-[#DFC9A4] hover:text-[#FAF6EE]'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Editable Opening Message */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="wa-opening-message"
                    className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#FAF6EE]"
                  >
                    2. Opening WhatsApp Message
                  </label>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(message, 'message')}
                      className="inline-flex items-center gap-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#DFC9A4] transition-colors hover:text-[#FAF6EE] cursor-pointer"
                    >
                      {copiedField === 'message' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Text
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectTopic(selectedTopicId)}
                      className="inline-flex items-center gap-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E6DBC8]/80 transition-colors hover:text-[#FAF6EE] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  </div>
                </div>

                <textarea
                  id="wa-opening-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2.5 w-full resize-y border border-[#F5EFE4]/25 bg-[#031C3E] px-4 py-3.5 text-[15px] leading-relaxed text-[#FAF6EE] focus:border-[#DFC9A4] focus:bg-[#021734] focus:outline-none"
                />
                <p className="mt-2 text-xs text-[#E6DBC8]/85">
                  Clicking the button below opens WhatsApp with this message pre-filled for{' '}
                  <span className="font-semibold text-[#FAF6EE]">{BRAND.whatsappDisplay}</span>.
                </p>
              </div>

              {/* Primary Clickable WhatsApp Redirect CTA */}
              <div className="border-t border-[#F5EFE4]/18 pt-6">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-3 bg-[#075E54] px-7 py-4 font-display text-[13px] font-bold uppercase tracking-[0.15em] text-[#FAF6EE] shadow-sm transition-colors duration-200 hover:bg-[#064E46]"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                    <span>Continue to WhatsApp Chat</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={onEnquireForm}
                    className="inline-flex items-center justify-center gap-2 border border-[#F5EFE4]/35 bg-[#F5EFE4] px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#042A5A] transition-colors hover:border-[#0268DA] hover:bg-[#0268DA] hover:text-[#FAF6EE] cursor-pointer"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Project Brief Form</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E6DBC8]">
                  <a
                    href={apiWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#DFC9A4] underline-offset-4 transition-colors hover:text-[#FAF6EE]"
                  >
                    Direct WhatsApp Web / Mobile Link (api.whatsapp.com)
                  </a>

                  <a
                    href={`mailto:${BRAND.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#FAF6EE] hover:text-[#DFC9A4]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#DFC9A4]" aria-hidden="true" />
                    {BRAND.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Compact Footer Strip */}
      <footer className="border-t border-[#F5EFE4]/15 bg-[#021734] py-5 text-xs text-[#E6DBC8]/85">
        <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 px-6 md:px-10">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.legalName}
          </span>
          <span>
            WhatsApp Project Desk: {BRAND.whatsappDisplay} &middot; {BRAND.email}
          </span>
        </div>
      </footer>
    </div>
  );
};
