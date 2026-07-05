'use client';

import Image from 'next/image';
import { ShieldCheck, BadgeCheck, FileCheck, Clock3, Target, ClipboardList, Play, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#04152F] pt-36 pb-16">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0d3b82_0%,#04152F_60%)]" />

        <div
          className="
          absolute
          inset-0
          opacity-[0.06]
          [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)]
          [background-size:48px_48px]
          "
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}

          <div>
            {/* Badge */}

            <div className="inline-flex rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold tracking-wide text-white">BUILT FOR CIVIL ENGINEERS</div>

            {/* Title */}

            <h1 className="mt-7 text-5xl font-bold leading-none text-white md:text-6xl xl:text-7xl">
              Save Hours on
              <br />
              Formatting
              <span className="text-blue-500">.</span>
            </h1>

            {/* Description */}

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">Professional civil engineering templates, calculation sheets, and project-ready tools that save you time and improve accuracy on every project.</p>

            {/* Trusted */}

            <div className="mt-8 flex items-center gap-3">
              <ShieldCheck className="text-blue-500" size={26} />

              <span className="text-lg text-white">
                Trusted by <span className="text-blue-400 font-semibold">50+ customers</span>
              </span>
            </div>

            {/* Tags */}

            <div className="mt-7 flex flex-wrap gap-4">
              <div className="rounded-xl bg-white px-5 py-3 text-xs font-semibold text-blue-700 shadow">ACI-1762</div>

              <div className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-blue-700 shadow">
                <BadgeCheck size={16} />
                Editable
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-blue-700 shadow">
                <ShieldCheck size={16} />
                Code-Compliant
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-semibold text-blue-700 shadow">
                <FileCheck size={16} />
                Ready to Use
              </div>
            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">
              <button
                className="
                flex
                items-center
                gap-3
                rounded-2xl
                bg-green-600
                px-6
                py-3
                text-md
                font-semibold
                text-white
                transition
                hover:bg-green-500
                "
              >
                Contact Us for Custom Templates
              </button>

              <button
                className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/30
                px-6
                py-3
                text-md
                font-semibold
                text-white
                hover:bg-white/10
                "
              >
                Explore Our Kits
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* RIGHT */}

          <div>
            <div
              className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-blue-400/50
              bg-[#0A1C3D]
              shadow-[0_0_60px_rgba(59,130,246,.35)]
              "
            >
              <Image src="/images/hero-video.png" alt="Hero Video" width={900} height={600} className="w-full" priority />

              {/* Play Button */}

              <button
                className="
                absolute
                left-1/2
                top-1/2
                flex
                h-24
                w-24
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                bg-blue-600/90
                backdrop-blur
                hover:scale-105
                transition
                "
              >
                <Play size={42} fill="white" color="white" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Features */}

        <div
          className="
          mt-5
          grid
          gap-10
          border-white/10
          pt-12
          md:grid-cols-3
          "
        >
          <div className="flex items-center gap-5">
            <Clock3 size={42} className="text-blue-500" />

            <div>
              <h4 className="text-xl font-semibold text-white">Save Valuable Time</h4>

              <p className="text-slate-400">Reduce repetitive work</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <Target size={42} className="text-blue-500" />

            <div>
              <h4 className="text-xl font-semibold text-white">Built for Accuracy</h4>

              <p className="text-slate-400">Engineered for precision</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <ClipboardList size={42} className="text-blue-500" />

            <div>
              <h4 className="text-xl font-semibold text-white">Industry Standard</h4>

              <p className="text-slate-400">Aligned with global codes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
