"use client";

import { useState, useRef } from "react";
import { Upload, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Category = "RESTAURANT" | "WEDDING" | "FOOD" | "EVENTS" | "HOTEL";
const CATEGORIES: Category[] = ["RESTAURANT", "WEDDING", "FOOD", "EVENTS", "HOTEL"];

interface UploadedImage {
  id: string;
  secureUrl: string;
  publicId: string;
  category: Category;
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category | "ALL">("ALL");
  const [uploading, setUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>("RESTAURANT");
  const [images, setImages] = useState<UploadedImage[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (files: FileList) => {
    setUploading(true);
    for (const file of Array.from(files)) {
      try {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", `whitehousehotel/gallery/${selectedCategory.toLowerCase()}`);
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        if (res.ok) {
          const data = await res.json();
          setImages((prev) => [...prev, { id: data.publicId, secureUrl: data.secureUrl, publicId: data.publicId, category: selectedCategory }]);
        }
      } catch (e) {
        console.error("Upload error:", e);
      }
    }
    setUploading(false);
  };

  const filtered = activeCategory === "ALL" ? images : images.filter((i) => i.category === activeCategory);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-charcoal">Gallery Management</h1>
          <p className="text-gray-500 text-sm mt-0.5">{images.length} images uploaded</p>
        </div>
        <button
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 bg-gold text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-dark transition-all disabled:opacity-50"
        >
          <Upload className="w-4 h-4" />
          {uploading ? "Uploading..." : "Upload Images"}
        </button>
        <input
          ref={fileRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files && handleUpload(e.target.files)}
        />
      </div>

      {/* Category selector for upload */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Upload to category:</p>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat ? "bg-gold text-white" : "bg-gray-100 text-gray-600 hover:bg-gold/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["ALL", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as Category | "ALL")}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
              activeCategory === cat ? "bg-charcoal text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      {filtered.length === 0 ? (
        <div
          className="border-2 border-dashed border-gray-200 rounded-3xl p-20 text-center cursor-pointer hover:border-gold transition-all"
          onClick={() => fileRef.current?.click()}
        >
          <Upload className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-400 font-medium">Click to upload images</p>
          <p className="text-xs text-gray-300 mt-1">Supports JPG, PNG, WEBP</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img) => (
            <div key={img.id} className="relative group rounded-xl overflow-hidden aspect-square bg-stone-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.secureUrl} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="p-2 bg-red-500 rounded-lg text-white hover:bg-red-600 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <span className="absolute bottom-2 left-2 bg-black/50 text-white text-[10px] px-2 py-0.5 rounded-full">
                {img.category}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
