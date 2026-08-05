"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, Upload } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { slugify } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name required"),
  slug: z.string().min(2, "Slug required"),
  description: z.string().default(""),
  categoryId: z.string().min(1, "Category required"),
  basePrice: z.string().min(1, "Price required"),
  spiceLevel: z.enum(["NONE", "MILD", "MEDIUM", "HOT", "EXTRA_HOT"]).default("NONE"),
  prepTime: z.string().default(""),
  isAvailable: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

type FormData = z.infer<typeof schema>;

export default function NewMenuItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: {
      spiceLevel: "NONE",
      isAvailable: true,
      isFeatured: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, basePrice: parseFloat(data.basePrice), prepTime: data.prepTime ? parseInt(data.prepTime) : null }),
      });
      if (res.ok) {
        router.push("/admin/menu/items");
      } else {
        const err = await res.json();
        setError(err.error || "Failed to create item");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <Link href="/admin/menu/items" className="inline-flex items-center gap-2 text-gray-500 hover:text-gold text-sm mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Menu Items
      </Link>

      <h1 className="font-serif text-2xl font-bold text-charcoal mb-8">Add New Menu Item</h1>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        {/* Name */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Name *</label>
          <input
            {...register("name")}
            onChange={(e) => {
              register("name").onChange(e);
              setValue("slug", slugify(e.target.value));
            }}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition"
            placeholder="e.g. Grilled Lobster"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{String(errors.name.message)}</p>}
        </div>

        {/* Slug */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Slug *</label>
          <input
            {...register("slug")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition bg-gray-50"
            placeholder="auto-generated-slug"
          />
          {errors.slug && <p className="text-red-500 text-xs mt-1">{String(errors.slug.message)}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Description</label>
          <textarea
            {...register("description")}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition resize-none"
            placeholder="Brief description..."
          />
        </div>

        {/* Category + Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Category ID *</label>
            <input
              {...register("categoryId")}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition"
              placeholder="Category ID from DB"
            />
            {errors.categoryId && <p className="text-red-500 text-xs mt-1">{String(errors.categoryId.message)}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Base Price (Rs.) *</label>
            <input
              {...register("basePrice")}
              type="number"
              step="0.01"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition"
              placeholder="e.g. 1200"
            />
            {errors.basePrice && <p className="text-red-500 text-xs mt-1">{String(errors.basePrice.message)}</p>}
          </div>
        </div>

        {/* Spice + Prep Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Spice Level</label>
            <select
              {...register("spiceLevel")}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition"
            >
              <option value="NONE">No Spice</option>
              <option value="MILD">Mild</option>
              <option value="MEDIUM">Medium</option>
              <option value="HOT">Hot</option>
              <option value="EXTRA_HOT">Extra Hot</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">Prep Time (min)</label>
            <input
              {...register("prepTime")}
              type="number"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold transition"
              placeholder="e.g. 20"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex gap-8">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" {...register("isAvailable")} className="w-4 h-4 accent-" />
            <span className="text-sm text-gray-700">Available</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" {...register("isFeatured")} className="w-4 h-4 accent-" />
            <span className="text-sm text-gray-700">Featured (Chef&apos;s Pick)</span>
          </label>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" variant="gold" loading={loading}>
            Create Menu Item
          </Button>
          <Link href="/admin/menu/items">
            <Button type="button" variant="white">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
