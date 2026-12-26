"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

type CopyButtonProps = {
  value: string;
  /** What is being copied, for screen readers. */
  subject: string;
};

const labels = { idle: "Copy", copied: "Copied", failed: "Couldn't copy" };

/** Copies `value`, then shows the result for a moment. */
export function CopyButton({ value, subject }: CopyButtonProps) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const Icon = status === "copied" ? Check : Copy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="flex min-w-28 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-orange hover:text-orange"
      >
        <Icon aria-hidden className="size-4" />
        {labels[status]}
        <span className="sr-only"> {subject}</span>
      </button>
      <span role="status" className="sr-only">
        {status !== "idle" && `${labels[status]} ${subject}`}
      </span>
    </>
  );
}
