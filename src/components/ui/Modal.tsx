import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight } from "lucide-react";
import { cx } from "../../constants";

export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
        <motion.div
          initial={{ y: 16, scale: 0.98 }}
          animate={{ y: 0, scale: 1 }}
          className={cx("w-full rounded-3xl border border-white/10 bg-[#12121f] text-white shadow-2xl", wide ? "max-h-[88vh] max-w-6xl overflow-hidden" : "max-w-lg p-6")}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <div className={cx("flex items-center justify-between", wide && "border-b border-white/10 px-6 py-4")}>
            <h3 className={cx("font-semibold text-white", wide ? "text-2xl" : "text-xl")}>{title}</h3>
            <button onClick={onClose} className="rounded-2xl bg-white/10 p-2 hover:bg-white/15"><X className="h-5 w-5" /></button>
          </div>
          <div className={cx(wide ? "max-h-[calc(88vh-73px)] overflow-y-auto p-6" : "mt-5")}>{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Panel({ title, subtitle, children, nested = false, headerActions }: { title: string; subtitle: string; children: React.ReactNode; nested?: boolean; headerActions?: React.ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={cx(nested ? "" : "mt-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 shadow-sm backdrop-blur-xl")}>
      {!nested && (
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">{title}</h2>
            <p className="text-xs text-white/50">{subtitle}</p>
          </div>
          {headerActions}
        </div>
      )}
      <div className={cx(!nested && "mt-3")}>{children}</div>
    </motion.section>
  );
}

export function StatCard({ icon: Icon, label, value, detail, onClick, accent = "from-white/15 to-white/5" }: { icon: React.ElementType; label: string; value: string; detail: string; onClick: () => void; accent?: string }) {
  return (
    <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} onClick={onClick} className={cx("rounded-xl border border-white/10 bg-gradient-to-br px-3 py-2.5 text-left shadow-sm backdrop-blur-xl transition hover:border-white/20", accent)}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div className="rounded-lg bg-white/10 p-1.5 ring-1 ring-white/10"><Icon className="h-3.5 w-3.5 text-white" /></div>
          <div className="min-w-0"><p className="truncate text-[11px] text-white/50">{label}</p><p className="truncate text-base font-semibold text-white">{value}</p></div>
        </div>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/35" />
      </div>
      <p className="mt-1 truncate text-[11px] text-white/40">{detail}</p>
    </motion.button>
  );
}

export function Mini({ icon: Icon, title, text }: { icon: React.ElementType; title: string; text: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-white/10 p-1.5"><Icon className="h-3.5 w-3.5 text-white" /></div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-white">{title}</h3>
          <p className="truncate text-[11px] text-white/50">{text}</p>
        </div>
      </div>
    </div>
  );
}

export function MacroPill({ label, value }: { label: string; value: string }) {
  return <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/70 ring-1 ring-white/10">{label}: {value}</span>;
}

export function Ring({ label, value, target, icon: Icon, tone }: { label: string; value: number; target: number; icon: React.ElementType; tone: string }) {
  const pct = target <= 0 ? 0 : Math.min(100, Math.round((value / target) * 100));
  const dash = 2 * Math.PI * 45;
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur-xl">
      <div className="relative h-16 w-16 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="9" className="text-white/10" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeDasharray={dash} strokeDashoffset={dash - (dash * pct) / 100} className={`${tone} transition-all drop-shadow-sm`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center"><Icon className={`h-4 w-4 ${tone}`} /><p className="mt-0.5 text-sm font-semibold text-white">{pct}%</p></div>
      </div>
      <div className="min-w-0 text-left"><p className="text-sm font-medium text-white">{label}</p><p className="text-xs text-white/50">{value} / {target}</p></div>
    </div>
  );
}
