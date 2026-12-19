"use client";

import { usePlanIds, writePlanIds } from "@/lib/use-plan";

export function SaveButton({ id, removeOnly = false, labels }: { id: string; removeOnly?: boolean; labels?: { save: string; saved: string } }) {
  const ids = usePlanIds();
  const saved = ids.includes(id);

  function toggle() {
    writePlanIds(saved ? ids.filter((item) => item !== id) : [...ids, id]);
  }

  return (
    <button
      aria-pressed={saved}
      className={`save-plan-button${saved ? " saved" : ""}`}
      type="button"
      onClick={toggle}
    >
      {saved ? (removeOnly ? "Remove" : labels?.saved ?? "Saved - Remove") : labels?.save ?? "Add to My Plan"}
    </button>
  );
}
