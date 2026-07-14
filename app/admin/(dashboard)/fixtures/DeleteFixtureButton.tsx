"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteFixtureButton({ id }: { id: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this fixture? This cannot be undone.")) return;
    setDeleting(true);
    await fetch(`/api/admin/fixtures/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="text-red-500 hover:text-red-400 text-sm disabled:opacity-50"
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}
