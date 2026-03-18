"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function EmailForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("Inserisci una email valida");
      return;
    }

    setStatus("Loading...");

    const { error } = await supabase.from("waitlist").insert([{ email }]);

    if (error) {
      console.error("Supabase insert error:", error);
      setStatus("Error. Please try again.");
      return;
    }

    setStatus("You’re in 🚀");
    setEmail("");
  };

  return (
    <div className="w-full max-w-[680px]">
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-3 sm:flex-row sm:items-start"
      >
        <div className="min-w-0 flex-1">
          <label htmlFor="email" className="sr-only">
            Email
          </label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-gray-400 outline-none transition duration-200 focus:border-violet-400 focus:bg-white/10 focus:ring-4 focus:ring-violet-500/20"
          />
        </div>

        <button
          type="submit"
          className="rounded-2xl bg-violet-500 px-7 py-4 font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-violet-400 hover:shadow-violet-500/30 active:translate-y-0"
        >
          Get Access
        </button>
      </form>

      <div className="mt-3 min-h-[24px] text-sm text-gray-300">
        {status && <p>{status}</p>}
      </div>
    </div>
  );
}