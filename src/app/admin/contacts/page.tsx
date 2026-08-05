import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Mail, Eye } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function ContactsPage() {
  let submissions: Awaited<ReturnType<typeof prisma.contactSubmission.findMany>> = [];
  try {
    submissions = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // DB not connected
  }

  const unread = submissions.filter((s: any) => !s.isRead).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Contact Inquiries</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {submissions.length} total · <span className="text-red-500">{unread} unread</span>
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Event Type</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {submissions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400 text-sm">
                  No inquiries yet. They&apos;ll appear here when customers submit the contact form.
                </td>
              </tr>
            ) : (
              submissions.map((s: any) => (
                <tr key={s.id} className={`hover:bg-gray-50/50 transition-colors ${!s.isRead ? "bg-blue-50/30" : ""}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {!s.isRead && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />}
                      <div>
                        <p className="font-medium text-sm text-charcoal">{s.name}</p>
                        {s.phone && <p className="text-xs text-gray-400">{s.phone}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <a href={`mailto:${s.email}`} className="text-sm text-gold hover:underline flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" /> {s.email}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{s.eventType || "—"}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{formatDate(s.createdAt)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      s.isRead ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-600"
                    }`}>
                      {s.isRead ? "Read" : "Unread"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
