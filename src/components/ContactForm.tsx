'use client';

import { useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';
import { getContactFormWhatsAppUrl } from '@/lib/whatsapp';
import type { ContactFormData } from '@/types';

const initialData: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  destination: '',
  travelDate: '',
  travellers: '',
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!formData.message.trim()) newErrors.message = 'Please enter a message.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = getContactFormWhatsAppUrl(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(initialData);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100">
        <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle size={30} className="text-[#25D366]" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">WhatsApp Opened!</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          Your enquiry details have been prepared. Please review the message in WhatsApp and
          tap <strong>Send</strong> to submit it to Godus Travel And Tour.
        </p>
        <button
          onClick={handleReset}
          className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-all ${
              errors.fullName ? 'border-red-400' : 'border-gray-200 hover:border-gray-300'
            }`}
          />
          {errors.fullName && (
            <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-all ${
              errors.email ? 'border-red-400' : 'border-gray-200 hover:border-gray-300'
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+233 ..."
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-all ${
              errors.phone ? 'border-red-400' : 'border-gray-200 hover:border-gray-300'
            }`}
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Destination */}
        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1.5">
            Destination of Interest
          </label>
          <input
            id="destination"
            name="destination"
            type="text"
            value={formData.destination}
            onChange={handleChange}
            placeholder="e.g. Dubai, Cape Coast..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-gray-300 text-sm bg-white transition-all"
          />
        </div>

        {/* Travel Date */}
        <div>
          <label htmlFor="travelDate" className="block text-sm font-medium text-gray-700 mb-1.5">
            Preferred Travel Date
          </label>
          <input
            id="travelDate"
            name="travelDate"
            type="date"
            value={formData.travelDate}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-gray-300 text-sm bg-white transition-all"
          />
        </div>

        {/* Number of Travellers */}
        <div>
          <label htmlFor="travellers" className="block text-sm font-medium text-gray-700 mb-1.5">
            Number of Travellers
          </label>
          <select
            id="travellers"
            name="travellers"
            value={formData.travellers}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-gray-300 text-sm bg-white transition-all"
          >
            <option value="">Select...</option>
            <option value="1">1 — Solo</option>
            <option value="2">2 — Couple</option>
            <option value="3-5">3–5 — Small Group</option>
            <option value="6-10">6–10 — Group</option>
            <option value="10+">10+ — Large Group</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your travel plans, interests, or any special requirements..."
          className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-all resize-none ${
            errors.message ? 'border-red-400' : 'border-gray-200 hover:border-gray-300'
          }`}
        />
        {errors.message && (
          <p className="text-red-500 text-xs mt-1">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="btn-whatsapp w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm"
        >
          <Send size={16} />
          Send via WhatsApp
        </button>
        <p className="text-xs text-gray-500 self-center text-center sm:text-left">
          This will open WhatsApp with your message pre-filled. Review and send.
        </p>
      </div>
    </form>
  );
}
