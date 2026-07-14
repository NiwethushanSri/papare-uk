"use client";

import { useState } from "react";

export default function ImageUploader({
  value,
  onChange,
  folder,
  label = "Image",
}: {
  value: string | null | undefined;
  onChange: (url: string) => void;
  folder: string;
  label?: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    setUploading(false);

    if (!res.ok) {
      setError("Upload failed — check Cloudinary credentials in .env");
      return;
    }

    const data = await res.json();
    onChange(data.url);
  }

  return (
    <div>
      <label className="block text-sm text-neutral-300 mb-1">{label}</label>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="w-40 h-28 object-cover rounded-md mb-2 border border-neutral-800" />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handleFile}
        disabled={uploading}
        className="text-sm text-neutral-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-neutral-800 file:text-white file:text-sm hover:file:bg-neutral-700"
      />
      {uploading && <p className="text-xs text-neutral-500 mt-1">Uploading...</p>}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
