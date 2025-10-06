"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onRoast: () => void;
};

export function PasswordInput({ value, onChange, onRoast }: Props) {
  const [show, setShow] = useState(false);
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-[minmax(0,420px)_auto_auto] items-center gap-2 sm:gap-3">
      <Input
        type={show ? "text" : "password"}
        placeholder="Enter your password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 text-base"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="px-3 py-2 rounded-md text-xs bg-white/10 hover:bg-white/20 border border-white/20"
      >
        {show ? "Hide" : "Show"}
      </button>
      <button
        type="button"
        onClick={onRoast}
        className="px-4 sm:px-5 py-2 rounded-md text-sm bg-gradient-to-r from-emerald-500/90 to-green-600/90 hover:from-emerald-500 hover:to-green-600 text-white shadow-md whitespace-nowrap"
      >
        Roast Me
      </button>
    </div>
  );
}


