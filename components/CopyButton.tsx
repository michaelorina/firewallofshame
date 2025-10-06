"use client";

import { copyToClipboard } from "@/lib/passwordUtils";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type Props = {
  value: string;
  disabled?: boolean;
};

export function CopyButton({ value, disabled }: Props) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!value) return;
    await copyToClipboard(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <Button onClick={copy} disabled={disabled} className="bg-emerald-600 hover:bg-emerald-500 min-w-28">
      {copied ? "Copied!" : "Copy"}
    </Button>
  );
}


