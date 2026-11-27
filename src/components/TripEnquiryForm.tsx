'use client';

import { useState } from 'react';
import {
  User, Phone, Mail, MapPin, Calendar, Users,
  DollarSign, Compass, MessageSquare, ChevronRight,
  ChevronLeft, Send, CheckCircle, RotateCcw,
} from 'lucide-react';
import { getTripEnquiryWhatsAppUrl, type TripEnquiryData } from '@/lib/whatsapp';

// ── Data ─────────────────────────────────────────────────────────────────────

const COUNTRIES = [
  'Ghana', 'Nigeria', 'United Kingdom', 'United States', 'Canada',
  'Germany', 'France', 'Italy', 'Spain', 'Netherlands', 'Belgium',
  'Portugal', 'Switzerland', 'Austria', 'Sweden', 'Norway', 'Denmark',
  'Turkey', 'United Arab Emirates', 'Saudi Arabia', 'Malaysia', 'Thailand',
  'Australia', 'South Africa', 'Kenya', 'Tanzania', 'India', 'China',
  'Japan', 'Brazil', 'Other',
];

const DESTINATIONS = [
  'Dubai, UAE', 'London, UK', 'Paris, France', 'Istanbul, Turkey',
  'New York, USA', 'Toronto, Canada', 'Kuala Lumpur, Malaysia',
  'Bangkok, Thailand', 'Sydney, Australia', 'Cape Town, South Africa',
  'Maldives', 'Mecca / Medina, Saudi Arabia', 'Accra, Ghana',
  'Cape Coast, Ghana', 'Kumasi, Ghana', 'Volta Region, Ghana',
  'Amsterdam, Netherlands', 'Rome, Italy', 'Barcelona, Spain',
  'Berlin, Germany', 'Other / Custom Destination',
];

const TRAVELLER_OPTIONS = [
  { value: '1',    label: '1 — Solo'         },
  { value: '2',    label: '2 — Couple'        },
  { value: '3',    label: '3 people'          },
  { value: '4',    label: '4 people'          },
  { value: '5',    label: '5 people'          },
  { value: '6-10', label: '6–10 — Group'      },
  { value: '11-20',label: '11–20 — Large Group'},
  { value: '20+',  label: '20+ — Large Group' },
];

const CURRENCIES = [
  { code: 'GHS', label: 'GHS — Ghana Cedis'      },
  { code: 'USD', label: 'USD — US Dollar'         },
  { code: 'GBP', label: 'GBP — British Pound'     },
  { code: 'EUR', label: 'EUR — Euro'              },
  { code: 'CAD', label: 'CAD — Canadian Dollar'   },
  { code: 'AUD', label: 'AUD — Australian Dollar' },
  { code: 'AED', label: 'AED — UAE Dirham'        },
];

const PURPOSES = [
  { value: 'holiday',   label: '🏖️  Holiday / Vacation'           },
  { value: 'business',  label: '💼  Business Travel'              },
  { value: 'family',    label: '👨‍👩‍👧  Family Visit'                 },
  { value: 'study',     label: '🎓  Study / Education'            },
  { value: 'religious', label: '🕌  Religious Travel (Umrah/Hajj)' },
  { value: 'medical',   label: '🏥  Medical Travel'               },
  { value: 'other',     label: '✈️  Other'                        },
];

// ── Types ─────────────────────────────────────────────────────────────────────

type Errors = Partial<Record<keyof TripEnquiryData, string>>;

const EMPTY: TripEnquiryData = {
  fullName: '', phone: '', email: '',
  departureCountry: '', destination: '', travelDate: '', returnDate: '',
  travellers: '', budget: '', currency: 'GHS', budgetType: '',
  purpose: '', message: '',
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-red-500 text-xs mt-1">{msg}</p>;
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-gray-700 mb-1.5">
      {children}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

function inputCls(error?: string) {
  return `w-full px-4 py-3 rounded-xl border text-sm bg-white transition-all focus:outline-none focus:ring-2 focus:ring-[#13B9D5]/30 ${
    error ? 'border-red-400 bg-red-50/30' : 'border-gray-200 hover:border-gray-300 focus:border-[#13B9D5]'
  }`;
}

// ── Step config ───────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, label: 'Your Details',  icon: User     },
  { id: 2, label: 'Trip Details',  icon: Compass  },
  { id: 3, label: 'Budget',        icon: DollarSign },
  { id: 4, label: 'Review & Send', icon: Send     },
];

// ── Main component ────────────────────────────────────────────────────────────

export default function TripEnquiryForm() {
  const [step, setStep]       = useState(1);
  const [data, setData]       = useState<TripEnquiryData>(EMPTY);
  const [errors, setErrors]   = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (field: keyof TripEnquiryData, value: string) => {
    setData((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  // ── Validation per step ──
  const validateStep = (s: number): boolean => {
    const e: Errors = {};
    if (s === 1) {
      if (!data.fullName.trim())  e.fullName = 'Full name is required.';
      if (!data.phone.trim())     e.phone    = 'Phone number is required.';
      if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        e.email = 'Please enter a valid email address.';
    }
    if (s === 2) {
      if (!data.departureCountry) e.departureCountry = 'Please select your departure country.';
      if (!data.destination.trim()) e.destination   = 'Please enter your destination.';
      if (!data.travelDate)       e.travelDate       = 'Please select your travel date.';
      if (!data.travellers)       e.travellers       = 'Please select the number of travellers.';
      if (!data.purpose)          e.purpose          = 'Please select your travel purpose.';
    }
    if (s === 3) {
      if (!data.budget.trim())    e.budget    = 'Please enter an estimated budget.';
      if (!data.budgetType)       e.budgetType = 'Please select per person or entire trip.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validateStep(step)) setStep((s) => s + 1); };
  const back = () => { setStep((s) => s - 1); setErrors({}); };

  const reset = () => {
    setData(EMPTY); setErrors({}); setStep(1); setSubmitted(false);
  };

  const submit = () => {
    const url = getTripEnquiryWhatsAppUrl(data);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  // ── Progress bar ──
  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  // ── Success screen ──
  if (submitted) {
    return (
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12 text-center max-w-lg mx-auto">
        <div className="w-20 h-20 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={38} className="text-[#25D366]" />
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-3">WhatsApp is Opening!</h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-2">
          Your travel enquiry has been prepared and formatted. WhatsApp should open automatically.
        </p>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          Simply review your message in WhatsApp and tap <strong>Send</strong> — our team will respond as soon as possible.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-7">
          <p className="text-amber-800 text-xs sm:text-sm">
            ⚠️ Your enquiry has <strong>not</strong> been submitted yet. You must tap <strong>Send</strong> inside WhatsApp to complete your request.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={reset} className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm">
            <RotateCcw size={15} /> Submit Another Enquiry
          </button>
          <a
            href={getTripEnquiryWhatsAppUrl(data)}
            target="_blank" rel="noopener noreferrer"
            className="btn-whatsapp flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm"
          >
            <Send size={15} /> Open WhatsApp Again
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

      {/* ── Header ── */}
      <div className="bg-gradient-to-r from-[#13B9D5] to-[#64218F] px-6 sm:px-8 pt-7 pb-6">
        <h2 className="text-white font-extrabold text-lg sm:text-xl mb-1">Plan Your Trip</h2>
        <p className="text-white/80 text-xs sm:text-sm">Complete all steps to request your personalised travel quote.</p>

        {/* Step indicators */}
        <div className="flex items-center gap-2 mt-5">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold flex-shrink-0 transition-all ${
                step > s.id  ? 'bg-[#25D366] text-white' :
                step === s.id ? 'bg-white text-[#13B9D5]' :
                'bg-white/20 text-white/60'
              }`}>
                {step > s.id ? <CheckCircle size={16} /> : s.id}
              </div>
              <div className="hidden sm:block ml-2 flex-shrink-0">
                <p className={`text-xs font-medium ${step === s.id ? 'text-white' : 'text-white/50'}`}>{s.label}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-1 mx-2 h-0.5 bg-white/20 rounded-full overflow-hidden">
                  <div className={`h-full bg-white transition-all duration-500 ${step > s.id ? 'w-full' : 'w-0'}`} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#F5D51B] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/60 text-xs mt-1 text-right">Step {step} of {STEPS.length}</p>
      </div>

      {/* ── Form body ── */}
      <div className="px-6 sm:px-8 py-7 sm:py-8">

        {/* ══ STEP 1: Personal Details ══ */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="bg-[#13B9D5]/10 rounded-xl p-2"><User size={18} className="text-[#13B9D5]" /></div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Your Details</h3>
                <p className="text-gray-500 text-xs">We need your contact information to send your quote.</p>
              </div>
            </div>

            <div>
              <Label htmlFor="fullName" required>Full Name</Label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input id="fullName" type="text" autoComplete="name" value={data.fullName}
                  onChange={(e) => set('fullName', e.target.value)} placeholder="Your full name"
                  className={`${inputCls(errors.fullName)} pl-10`} />
              </div>
              <FieldError msg={errors.fullName} />
            </div>

            <div>
              <Label htmlFor="phone" required>Phone Number</Label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input id="phone" type="tel" autoComplete="tel" value={data.phone}
                  onChange={(e) => set('phone', e.target.value)} placeholder="+233 ..."
                  className={`${inputCls(errors.phone)} pl-10`} />
              </div>
              <FieldError msg={errors.phone} />
            </div>

            <div>
              <Label htmlFor="email">Email Address <span className="text-gray-400 font-normal text-xs">(optional)</span></Label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input id="email" type="email" autoComplete="email" value={data.email}
                  onChange={(e) => set('email', e.target.value)} placeholder="your@email.com"
                  className={`${inputCls(errors.email)} pl-10`} />
              </div>
              <FieldError msg={errors.email} />
            </div>
          </div>
        )}

        {/* ══ STEP 2: Trip Details ══ */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="bg-[#13B9D5]/10 rounded-xl p-2"><Compass size={18} className="text-[#13B9D5]" /></div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Trip Details</h3>
                <p className="text-gray-500 text-xs">Tell us about your travel plans.</p>
              </div>
            </div>

            {/* Departure */}
            <div>
              <Label htmlFor="departureCountry" required>Departure Country</Label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                <select id="departureCountry" value={data.departureCountry}
                  onChange={(e) => set('departureCountry', e.target.value)}
                  className={`${inputCls(errors.departureCountry)} pl-10 appearance-none`}>
                  <option value="">Select your country...</option>
                  {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <FieldError msg={errors.departureCountry} />
            </div>

            {/* Destination */}
            <div>
              <Label htmlFor="destination" required>Destination</Label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                <select id="destination" value={data.destination}
                  onChange={(e) => set('destination', e.target.value)}
                  className={`${inputCls(errors.destination)} pl-10 appearance-none`}>
                  <option value="">Select destination...</option>
                  {DESTINATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              {/* Custom destination input if "Other" selected */}
              {data.destination === 'Other / Custom Destination' && (
                <input
                  type="text"
                  placeholder="Enter your destination..."
                  onChange={(e) => set('destination', e.target.value || 'Other / Custom Destination')}
                  className={`${inputCls()} mt-2`}
                />
              )}
              <FieldError msg={errors.destination} />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="travelDate" required>Departure Date</Label>
                <div className="relative">
                  <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input id="travelDate" type="date" value={data.travelDate}
                    onChange={(e) => set('travelDate', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`${inputCls(errors.travelDate)} pl-10`} />
                </div>
                <FieldError msg={errors.travelDate} />
              </div>
              <div>
                <Label htmlFor="returnDate">Return Date <span className="text-gray-400 font-normal text-xs">(optional)</span></Label>
                <div className="relative">
                  <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input id="returnDate" type="date" value={data.returnDate}
                    onChange={(e) => set('returnDate', e.target.value)}
                    min={data.travelDate || new Date().toISOString().split('T')[0]}
                    className={`${inputCls()} pl-10`} />
                </div>
              </div>
            </div>

            {/* Travellers */}
            <div>
              <Label htmlFor="travellers" required>Number of Travellers</Label>
              <div className="relative">
                <Users size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <select id="travellers" value={data.travellers}
                  onChange={(e) => set('travellers', e.target.value)}
                  className={`${inputCls(errors.travellers)} pl-10 appearance-none`}>
                  <option value="">Select...</option>
                  {TRAVELLER_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
              <FieldError msg={errors.travellers} />
            </div>

            {/* Purpose */}
            <div>
              <Label htmlFor="purpose" required>Travel Purpose</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                {PURPOSES.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => set('purpose', p.value)}
                    className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all ${
                      data.purpose === p.value
                        ? 'border-[#13B9D5] bg-[#13B9D5]/8 text-[#13B9D5]'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <span className="text-base">{p.label.split('  ')[0]}</span>
                    <span className="text-xs sm:text-sm">{p.label.split('  ')[1]}</span>
                  </button>
                ))}
              </div>
              <FieldError msg={errors.purpose} />
            </div>
          </div>
        )}

        {/* ══ STEP 3: Budget ══ */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="bg-[#13B9D5]/10 rounded-xl p-2"><DollarSign size={18} className="text-[#13B9D5]" /></div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Budget &amp; Message</h3>
                <p className="text-gray-500 text-xs">Help us find the right package for your budget.</p>
              </div>
            </div>

            {/* Budget amount + currency */}
            <div>
              <Label htmlFor="budget" required>Estimated Budget</Label>
              <div className="flex gap-2">
                <select
                  value={data.currency}
                  onChange={(e) => set('currency', e.target.value)}
                  className="px-3 py-3 rounded-xl border border-gray-200 hover:border-gray-300 focus:border-[#13B9D5] focus:outline-none text-sm bg-white w-36 flex-shrink-0 font-medium text-gray-700"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
                </select>
                <div className="relative flex-1">
                  <DollarSign size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="budget" type="number" min="0" value={data.budget}
                    onChange={(e) => set('budget', e.target.value)}
                    placeholder="e.g. 5000"
                    className={`${inputCls(errors.budget)} pl-10`}
                  />
                </div>
              </div>
              <FieldError msg={errors.budget} />
            </div>

            {/* Budget type */}
            <div>
              <Label htmlFor="budgetType" required>Budget Type</Label>
              <div className="grid grid-cols-2 gap-3 mt-1">
                {[
                  { value: 'per-person',   label: '👤 Per Person'  },
                  { value: 'entire-trip',  label: '👥 Entire Trip' },
                ].map((bt) => (
                  <button
                    key={bt.value}
                    type="button"
                    onClick={() => set('budgetType', bt.value)}
                    className={`flex items-center justify-center gap-2 py-3.5 rounded-xl border text-sm font-semibold transition-all ${
                      data.budgetType === bt.value
                        ? 'border-[#13B9D5] bg-[#13B9D5]/8 text-[#13B9D5]'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {bt.label}
                  </button>
                ))}
              </div>
              <FieldError msg={errors.budgetType} />
            </div>

            {/* Additional message */}
            <div>
              <Label htmlFor="message">
                Additional Message <span className="text-gray-400 font-normal text-xs">(optional)</span>
              </Label>
              <div className="relative">
                <MessageSquare size={15} className="absolute left-3.5 top-3.5 text-gray-400" />
                <textarea
                  id="message" rows={4} value={data.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder="Any special requirements, questions, or extra details about your trip..."
                  className={`${inputCls()} pl-10 resize-none`}
                />
              </div>
            </div>
          </div>
        )}

        {/* ══ STEP 4: Review & Send ══ */}
        {step === 4 && (
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-[#25D366]/10 rounded-xl p-2"><CheckCircle size={18} className="text-[#25D366]" /></div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Review Your Enquiry</h3>
                <p className="text-gray-500 text-xs">Check everything looks correct before sending.</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Personal */}
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Personal Details</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { label: 'Full Name', value: data.fullName },
                    { label: 'Phone',     value: data.phone    },
                    { label: 'Email',     value: data.email || '—' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-gray-400">{label}</p>
                      <p className="text-sm font-semibold text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trip */}
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Trip Details</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { label: 'From',           value: data.departureCountry },
                    { label: 'Destination',    value: data.destination      },
                    { label: 'Departure Date', value: data.travelDate       },
                    { label: 'Return Date',    value: data.returnDate || '—'},
                    { label: 'Travellers',     value: data.travellers       },
                    { label: 'Purpose',        value: PURPOSES.find((p) => p.value === data.purpose)?.label.split('  ')[1] ?? data.purpose },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs text-gray-400">{label}</p>
                      <p className="text-sm font-semibold text-gray-900">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Budget</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <p className="text-xs text-gray-400">Amount</p>
                    <p className="text-sm font-semibold text-gray-900">{data.currency} {Number(data.budget).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Type</p>
                    <p className="text-sm font-semibold text-gray-900">{data.budgetType === 'per-person' ? 'Per Person' : 'Entire Trip'}</p>
                  </div>
                </div>
              </div>

              {/* Message */}
              {data.message && (
                <div className="bg-gray-50 rounded-2xl p-4 sm:p-5">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Additional Message</p>
                  <p className="text-sm text-gray-700 leading-relaxed">{data.message}</p>
                </div>
              )}
            </div>

            {/* WhatsApp info box */}
            <div className="mt-5 bg-[#25D366]/8 border border-[#25D366]/20 rounded-2xl p-4 sm:p-5">
              <p className="text-sm font-semibold text-gray-800 mb-1">What happens next?</p>
              <ol className="space-y-1.5 text-xs sm:text-sm text-gray-600">
                <li className="flex items-start gap-2"><span className="font-bold text-[#25D366]">1.</span> Click <strong>Send Enquiry via WhatsApp</strong> below.</li>
                <li className="flex items-start gap-2"><span className="font-bold text-[#25D366]">2.</span> WhatsApp will open with your message pre-filled.</li>
                <li className="flex items-start gap-2"><span className="font-bold text-[#25D366]">3.</span> Review and tap <strong>Send</strong> inside WhatsApp.</li>
                <li className="flex items-start gap-2"><span className="font-bold text-[#25D366]">4.</span> Our team will reply with package options and pricing.</li>
              </ol>
            </div>
          </div>
        )}

        {/* ── Navigation buttons ── */}
        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <button
              type="button" onClick={back}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold text-sm transition-all hover:bg-gray-50"
            >
              <ChevronLeft size={16} /> Back
            </button>
          )}

          {step < 4 ? (
            <button
              type="button" onClick={next}
              className="btn-primary flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm sm:text-base"
            >
              Continue <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="button" onClick={submit}
              className="btn-whatsapp flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg"
            >
              <Send size={18} /> Send Enquiry via WhatsApp
            </button>
          )}
        </div>

        {/* Reset link */}
        <div className="text-center mt-4">
          <button type="button" onClick={reset} className="text-gray-400 hover:text-gray-600 text-xs underline underline-offset-2 transition-colors">
            Reset form
          </button>
        </div>
      </div>
    </div>
  );
}
