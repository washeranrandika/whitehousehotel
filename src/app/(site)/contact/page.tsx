"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  eventType: z.string().optional(),
  eventDate: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitted(true);
        reset();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#1E3A8A] to-[#0A192F] py-28 text-center">
        <p className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Get In Touch</p>
        <h1 className="font-serif text-5xl md:text-6xl text-white font-bold mb-4">Contact Us</h1>
        <p className="text-gray-300 text-lg max-w-xl mx-auto">
          We&apos;d love to hear from you. Reach out for reservations, inquiries, or just to say hello.
        </p>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Reach Us</h2>
                <div className="space-y-5">
                  {[
                    { icon: Phone, label: "Phone", value: "+94 XX XXX XXXX", href: "tel:+94XXXXXXXXX" },
                    { icon: Mail, label: "Email", value: "info@whitehousehotel.lk", href: "mailto:info@whitehousehotel.lk" },
                    { icon: MessageCircle, label: "WhatsApp", value: "+94 XX XXX XXXX", href: "https://wa.me/94XXXXXXXXX" },
                    { icon: MapPin, label: "Address", value: "Your Street Address, City, Sri Lanka", href: "https://maps.google.com" },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <a key={label} href={href} className="flex items-start gap-4 group">
                      <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                        <Icon className="w-5 h-5 text-gold group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
                        <p className="text-charcoal text-sm font-medium group-hover:text-gold transition-colors">{value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Business Hours */}
              <div>
                <h3 className="font-semibold text-charcoal mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold" /> Business Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    ["Mon – Fri", "6:00 AM – 11:00 PM"],
                    ["Saturday", "6:00 AM – 12:00 AM"],
                    ["Sunday", "7:00 AM – 11:00 PM"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-gray-500">{day}</span>
                      <span className="text-charcoal font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-cream rounded-3xl p-8 md:p-10">
                <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Send a Message</h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-7 h-7 text-green-600" />
                    </div>
                    <h3 className="font-serif text-2xl text-charcoal mb-2">Message Sent!</h3>
                    <p className="text-gray-600">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="mt-6 text-gold font-medium hover:underline">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Name *</label>
                        <input {...register("name")} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition" placeholder="Your full name" />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Email *</label>
                        <input {...register("email")} type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition" placeholder="your@email.com" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Phone</label>
                        <input {...register("phone")} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition" placeholder="+94 XX XXX XXXX" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Event Type</label>
                        <select {...register("eventType")} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition text-gray-600">
                          <option value="">Select event type</option>
                          <option>Table Reservation</option>
                          <option>Wedding</option>
                          <option>Engagement</option>
                          <option>Birthday Party</option>
                          <option>Corporate Event</option>
                          <option>General Inquiry</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Subject</label>
                      <input {...register("subject")} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition" placeholder="Brief subject" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Message *</label>
                      <textarea {...register("message")} rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition resize-none" placeholder="Tell us how we can help..." />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </div>
                    <Button type="submit" variant="gold" size="lg" loading={loading} className="w-full">
                      <Send className="w-4 h-4" />
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-16 rounded-3xl overflow-hidden bg-gray-100 aspect-[21/6] flex items-center justify-center border border-gray-200">
            <div className="text-center">
              <MapPin className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Google Map Embed</p>
              <p className="text-xs text-gray-400 mt-1">Add your Google Maps embed code here</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
