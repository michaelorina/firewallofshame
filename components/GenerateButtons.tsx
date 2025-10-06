"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { generateStrongPassword, generateThemedPassword, Theme } from "@/lib/passwordUtils";
import { CopyButton } from "@/components/CopyButton";

type Props = {
  onGenerate: (pwd: string) => void;
};

export function GenerateButtons({ onGenerate }: Props) {
  const [last, setLast] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>("cyberpunk");

  const themedBtnClasses: Record<Theme, string> = {
    cyberpunk: "bg-fuchsia-600 hover:bg-fuchsia-500",
    fantasy: "bg-indigo-600 hover:bg-indigo-500",
    pirate: "bg-amber-700 hover:bg-amber-600",
    space: "bg-cyan-600 hover:bg-cyan-500",
    food: "bg-rose-600 hover:bg-rose-500",
    memes: "bg-lime-600 hover:bg-lime-500",
  };

  const generateStrong = () => {
    const p = generateStrongPassword();
    setLast(p);
    onGenerate(p);
  };
  const generateTheme = () => {
    const p = generateThemedPassword(theme);
    setLast(p);
    onGenerate(p);
  };

  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex gap-2">
        <Button onClick={generateStrong} className="flex-1 bg-emerald-600 hover:bg-emerald-500">Strong Password</Button>
        <Button onClick={generateTheme} className={`flex-1 ${themedBtnClasses[theme]}`}>Themed Password</Button>
      </div>
      <div className="flex items-center gap-2">
        <select
          className="flex-1 bg-white/10 dark:bg-black/30 backdrop-blur-md border border-white/20 rounded-md px-3 py-2 text-sm"
          value={theme}
          onChange={(e) => setTheme(e.target.value as Theme)}
        >
          <option value="cyberpunk">Cyberpunk</option>
          <option value="fantasy">Fantasy</option>
          <option value="pirate">Pirate</option>
          <option value="space">Space</option>
          <option value="food">Food</option>
          <option value="memes">Memes</option>
        </select>
        <CopyButton value={last ?? ""} disabled={!last} />
      </div>
    </div>
  );
}


