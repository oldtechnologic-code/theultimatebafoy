"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Car, Calendar, FileText, MapPin, Euro, Shield } from "lucide-react";
import { useI18n } from "@/components/site/i18n-provider";
import { SignaturePad } from "@/components/site/signature-pad";
import { formatMAD, formatDate } from "@/lib/format";

interface ContractData {
  reference: string;
  vehicle: { brand: string; model: string; plate: string } | null;
  startDate: string;
  endDate: string;
  days: number;
  pickupLocation: string | null;
  dropoffLocation: string | null;
  subtotalHT: number;
  tvaAmount: number;
  totalTTC: number;
  depositAmount: number;
  status: string;
  alreadySigned: boolean;
  signedAt: string | null;
}

export function SignaturePortalClient({ token, data }: { token: string; data: ContractData }) {
  const { t } = useI18n();
  const [signature, setSignature] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [signed, setSigned] = useState(data.alreadySigned);

  const vehicleLabel = data.vehicle ? `${data.vehicle.brand} ${data.vehicle.model}` : "Véhicule";

  async function submit() {
    if (!signature) return;
    setState("sending");
    try {
      const res = await fetch(`/api/public/signature/${token}/sign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signature }),
      });
      if (res.ok) {
        setSigned(true);
        setState("done");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (signed) {
    return (
      <section className="bg-hero">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-emerald-500/30 bg-[#0b0b0f] p-10 shadow-2xl shadow-black/50">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30">
              <CheckCircle2 className="h-11 w-11 text-emerald-400" />
            </div>
            <h1 className="mt-6 font-display text-3xl font-extrabold text-white">{t.signature.signed}</h1>
            <p className="mt-3 text-white/70">{t.signature.signedDesc}</p>
            <p className="mt-6 font-mono text-sm text-[#ff2a36]">{data.reference}</p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a0d] transition-transform hover:scale-105"
            >
              {t.signature.back}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-[#ff2a36]/20 bg-[#0b0b0f] p-8 shadow-2xl shadow-black/50 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-navy text-white">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-white">{t.signature.title}</h1>
              <p className="text-sm text-white/60">{t.signature.lead}</p>
            </div>
          </div>

          {/* Récapitulatif du contrat */}
          <div className="mt-8 rounded-2xl border border-border bg-[#0a0a0d] p-6">
            <h2 className="font-display text-lg font-bold text-white">{t.signature.contractTitle}</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Car className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-white/70">{t.signature.vehicle} :</span>
                <strong className="text-white">{vehicleLabel}</strong>
                {data.vehicle?.plate && <span className="text-white/40" dir="ltr">({data.vehicle.plate})</span>}
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-white/70">{t.signature.period} :</span>
                <strong className="text-white">{formatDate(data.startDate)} → {formatDate(data.endDate)}</strong>
              </div>
              {data.pickupLocation && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-gold" />
                  <span className="text-white/70">{data.pickupLocation}</span>
                </div>
              )}
            </div>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/60">TVA</span>
                <span className="text-white">{formatMAD(data.tvaAmount)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">{t.signature.total}</span>
                <strong className="text-[#ff2a36]">{formatMAD(data.totalTTC)}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">{t.signature.deposit}</span>
                <span className="text-white">{formatMAD(data.depositAmount)}</span>
              </div>
            </div>
          </div>

          {/* Conditions */}
          <div className="mt-6 rounded-2xl border border-border bg-[#0a0a0d] p-6">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-gold" />
              <h3 className="font-display text-sm font-bold text-white">{t.signature.termsTitle}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/60">{t.signature.termsText}</p>
          </div>

          {/* Signature */}
          <div className="mt-8">
            <h3 className="font-display text-base font-bold text-white">{t.signature.signHere.split(" ").slice(0, -4).join(" ")}</h3>
            <div className="mt-3">
              <SignaturePad onChange={setSignature} placeholder={t.signature.signHere} />
            </div>

            {state === "error" && (
              <p className="mt-3 text-sm text-red-400">{t.signature.error}</p>
            )}

            <button
              type="button"
              onClick={submit}
              disabled={!signature || state === "sending"}
              className="mt-6 w-full rounded-full bg-gradient-to-r from-[#ff2a36] to-[#c8121e] py-4 text-sm font-bold text-white transition-all hover:scale-[1.01] hover:shadow-[0_0_30px_-6px_rgba(255,42,54,0.6)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {state === "sending" ? t.signature.signing : t.signature.signBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
