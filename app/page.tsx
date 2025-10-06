"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordInput } from "@/components/PasswordInput";
import { RoastDisplay } from "@/components/RoastDisplay";
import { GenerateButtons } from "@/components/GenerateButtons";
import { pickRoastFor, randomRoast } from "@/lib/roasts";
import { estimateStrengthBits } from "@/lib/passwordUtils";

export default function Home() {
  const [value, setValue] = useState("");
  const [roast, setRoast] = useState<string | null>(null);

  const onRoast = () => {
    const result = Math.random() < 0.2 ? randomRoast() : pickRoastFor(value);
    setRoast(result.text);
  };

  const onGenerate = (pwd: string) => {
    setValue(pwd);
    const result = pickRoastFor(pwd);
    setRoast(result.text);
  };

  const bits = estimateStrengthBits(value);

  return (
    <div className="min-h-dvh w-full px-4 py-16 grid place-items-center">
      <div className="w-full max-w-3xl flex flex-col items-stretch gap-8">
        <div className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-emerald-300">
            Firewall of Shame
          </h1>
          <p className="text-white/85 text-base sm:text-lg max-w-prose mx-auto">
            A playful, private password coach. Get roasted for weak passwords and generate
            stronger ones—all locally in your browser.
          </p>
        </div>
        <div className="rounded-2xl p-4 sm:p-6 bg-white/10 dark:bg-black/30 border border-white/15 backdrop-blur-xl">
          <h2 className="text-base sm:text-lg font-semibold text-emerald-200">October: Cybersecurity Awareness Month</h2>
          <p className="text-white/75 text-sm sm:text-[0.95rem] mt-2 leading-relaxed">
            Use unique passwords, enable multi‑factor authentication, and consider a password manager.
            Small habits harden your defenses. Don’t feed the flames—keep your credentials safe.
          </p>
        </div>

        <Card className="w-full bg-white/10 dark:bg-black/30 border-white/15 backdrop-blur-2xl shadow-2xl shadow-emerald-500/10">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-2xl sm:text-3xl font-bold text-white">Roast & Generate</CardTitle>
            <p className="text-xs text-white/70">Professional, clean, and mobile‑first.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <PasswordInput value={value} onChange={setValue} onRoast={onRoast} />
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>Entropy: ~{bits} bits</span>
              <span className="inline-flex gap-1">
                <span className="h-2 w-12 rounded bg-red-500/60" />
                <span className={`h-2 w-12 rounded ${bits > 40 ? "bg-yellow-500/60" : "bg-white/10"}`} />
                <span className={`h-2 w-12 rounded ${bits > 64 ? "bg-emerald-500/70" : "bg-white/10"}`} />
              </span>
            </div>
            <RoastDisplay roast={roast} />
            <GenerateButtons onGenerate={onGenerate} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
