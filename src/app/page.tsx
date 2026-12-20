"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const ROLL = [
  { frame: "01A", stock: "KODAK PORTRA 400", src: "/images/hero.jpg", place: "LA JOLLA CLIFFS" },
  { frame: "02A", stock: "ILFORD HP5 400", src: "/images/editorial.jpg", place: "BALBOA PARK" },
  { frame: "03A", stock: "PORTRA 800 · 120MM", src: "/images/hero.jpg", place: "CORONADO DUSK" },
  { frame: "04A", stock: "TRI-X 400 · 35MM", src: "/images/editorial.jpg", place: "SAN DIEGO ELOPEMENT" },
];

export default function PalomaBlancaFilmContactSheet() {
  const [filmStock, setFilmStock] = useState<"portra" | "ilford">("portra");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ names: "", email: "", date: "" });

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#181A17] selection:bg-[#7C8C6E] selection:text-white">
      <header className="sticky top-0 z-50 border-b border-[#181A17]/12 bg-[#F8F5EF]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#" className="font-medium">Paloma Blanca</a>
          <div className="flex items-center gap-3">
            <button onClick={() => setFilmStock("portra")} className={`px-3 py-1 text-[10px] ${filmStock === "portra" ? "bg-[#7C8C6E] text-white" : "border border-[#181A17]/20"}`}>PORTRA 400</button>
            <button onClick={() => setFilmStock("ilford")} className={`px-3 py-1 text-[10px] ${filmStock === "ilford" ? "bg-[#181A17] text-white" : "border border-[#181A17]/20"}`}>ILFORD HP5 B&amp;W</button>
          </div>
        </div>
      </header>

      <section className="pt-14 pb-20 lg:pt-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7C8C6E]">PALOMA CONNOLLY · 35MM + 120 FILM + DIGITAL · SAN DIEGO</p>
          <h1 className="font-serif mt-4 max-w-4xl text-[clamp(3rem,8vw,7.4rem)] leading-[0.94] font-normal">
            California love stories shot on <span className="italic text-[#7C8C6E]">real film</span>.
          </h1>
        </div>
      </section>

      {/* Sprocketed Analog Film Contact Sheet (Unique to Paloma!) */}
      <section className="border-y border-[#181A17]/15 bg-[#151614] py-16 text-[#E8E2D5]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="mb-8 flex justify-between font-mono text-[10px] tracking-[0.26em] text-[#D8B46C]">
            <span>CONTACT SHEET · ROLL 042 · SAN DIEGO, CA</span>
            <span>5.0★ GOOGLE &amp; UNSCRIPTED</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROLL.map((r, i) => (
              <motion.figure
                key={r.frame}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-white/15 bg-[#0C0D0B] p-3"
              >
                <div className="mb-2 flex justify-between font-mono text-[9px] text-[#D8B46C]">
                  <span>▶ {r.frame}</span>
                  <span>{r.stock}</span>
                </div>
                <img
                  src={r.src}
                  alt={r.place}
                  className={`aspect-[4/5] w-full object-cover transition duration-700 ${filmStock === "ilford" ? "grayscale contrast-125" : "sepia-[0.06]"}`}
                />
                <figcaption className="mt-2 font-mono text-[9px] tracking-[0.2em] text-white/55">{r.place}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="inquire" className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7C8C6E]">PALOMABLANCACONNOLLY@GMAIL.COM · (619) 829-6557</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Book Paloma for 2026–2027</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#181A17] pt-6 text-2xl italic">Thank you, {form.names}. Paloma will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Couple names" value={form.names} onChange={(e) => setForm({ ...form, names: e.target.value })} className="border-b border-[#181A17]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C8C6E]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#181A17]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C8C6E]" />
              <input type="text" placeholder="Wedding / elopement date & venue" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="border-b border-[#181A17]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7C8C6E] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#181A17] bg-[#181A17] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F5EF] transition hover:bg-transparent hover:text-[#181A17]">Check Availability</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
