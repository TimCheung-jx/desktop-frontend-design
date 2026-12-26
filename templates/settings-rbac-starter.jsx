import React, { useMemo, useState } from "react";

/**
 * Single-file Enterprise Settings, RBAC Matrix, Quota & Danger Zone Starter
 * Design references: Clerk, ClickUp, Supabase, BaseHub, Taskade
 * Requirements: React 18+ & Tailwind CSS
 */

const ACTIONS = ["View", "Edit", "Delete", "Export"];
const INITIAL_MATRIX = {
  Reviews: { View: true, Edit: true, Delete: false, Export: true },
  Billing: { View: true, Edit: false, Delete: false, Export: true },
  Automations: { View: true, Edit: true, Delete: false, Export: false },
  "Audit Logs": { View: true, Edit: false, Delete: false, Export: false },
};

const WORKSPACE_NAME = "velox-ops";

export default function EnterpriseSettingsStarter() {
  const [matrix, setMatrix] = useState(INITIAL_MATRIX);
  const [savedMatrix, setSavedMatrix] = useState(INITIAL_MATRIX);
  const [ssoEnabled, setSsoEnabled] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const isDirty = useMemo(
    () => JSON.stringify(matrix) !== JSON.stringify(savedMatrix),
    [matrix, savedMatrix]
  );

  function togglePermission(resource, action) {
    setMatrix((prev) => {
      const current = prev[resource];
      const nextValue = !current[action];
      const nextRow = { ...current, [action]: nextValue };
      // Guardrail: enabling Delete/Edit automatically grants View
      if (nextValue && action !== "View") nextRow.View = true;
      // Guardrail: revoking View clears dependent permissions
      if (!nextValue && action === "View") {
        ACTIONS.forEach((a) => { nextRow[a] = false; });
      }
      return { ...prev, [resource]: nextRow };
    });
  }

  return (
    <div className="min-h-screen bg-[#F4F5F8] text-slate-900 antialiased pb-24">
      <div className="mx-auto max-w-5xl px-6 py-10 space-y-10">
        {/* Header */}
        <header className="flex items-end justify-between border-b border-slate-900/10 pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-slate-400">
              (WORKSPACE) · SETTINGS &amp; ACCESS
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              Security &amp; Permissions
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/15 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Pro Plan
          </span>
        </header>

        {/* Two-column Security Toggle (Clerk-style inline tier chip) */}
        <section className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="text-sm font-semibold">Single Sign-On (SSO)</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Require SAML 2.0 authentication for all workspace members.
            </p>
          </div>
          <div className="rounded-xl border border-slate-900/[0.07] bg-white p-5 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <span>Enforce SAML SSO</span>
                <span className="rounded-full border border-indigo-600/20 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-700">
                  Business
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Members without an active SSO session will be prompted to re-authenticate.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSsoEnabled((v) => !v)}
              aria-pressed={ssoEnabled}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                ssoEnabled ? "bg-slate-900" : "bg-slate-200"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  ssoEnabled ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        </section>

        {/* RBAC Matrix (no auto-save; uses sticky bottom bar) */}
        <section className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="text-sm font-semibold">RBAC Permission Matrix</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Changes are staged locally. Use the bottom confirmation bar to save or discard.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-900/[0.07] bg-white">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-slate-50 font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="sticky left-0 bg-slate-50 px-4 py-3 font-medium">Resource</th>
                  {ACTIONS.map((a) => (
                    <th key={a} className="px-4 py-3 text-center font-medium">{a}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(matrix).map(([resource, perms]) => (
                  <tr key={resource} className="border-t border-slate-900/[0.06] hover:bg-slate-50/70">
                    <td className="sticky left-0 bg-white px-4 py-3 font-medium text-slate-800">
                      {resource}
                    </td>
                    {ACTIONS.map((action) => (
                      <td key={action} className="px-4 py-3 text-center">
                        <input
                          type="checkbox"
                          checked={perms[action]}
                          onChange={() => togglePermission(resource, action)}
                          className="h-4 w-4 cursor-pointer rounded accent-indigo-600"
                          aria-label={`${resource} ${action}`}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quota & Usage Transparency (BaseHub / Supabase pattern) */}
        <section className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="text-sm font-semibold">Usage &amp; Quotas</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Billing cycle: Apr 11 – May 11 · 16 days remaining.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: "AI Reviews", used: 248, limit: 375, overage: "$2.50 per 125" },
              { name: "API Requests", used: 42100, limit: 75000, overage: "$1.00 per 10k" },
            ].map((q) => {
              const pct = Math.min(100, Math.round((q.used / q.limit) * 100));
              return (
                <div key={q.name} className="rounded-xl border border-slate-900/[0.07] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-600">{q.name}</span>
                    <span className="rounded-full border border-amber-700/20 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                      Limit Set
                    </span>
                  </div>
                  <div className="mt-2 font-mono text-lg font-semibold tabular-nums">
                    {q.used.toLocaleString()}{" "}
                    <span className="text-xs font-normal text-slate-400">
                      / {q.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-slate-900" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-2 text-[11px] text-slate-400">Overage rate: {q.overage}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Danger Zone (Type-to-confirm friction) */}
        <section className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="text-sm font-semibold text-rose-700">Danger Zone</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Destructive actions include a 7-day soft-delete recovery window.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-rose-700/20 bg-rose-50/50 p-5">
            <div>
              <div className="text-sm font-semibold text-rose-900">Delete Workspace</div>
              <p className="mt-0.5 text-xs text-rose-800/75">
                Permanently archive all reviews, audit logs, and API keys for{" "}
                <code className="font-mono font-semibold">{WORKSPACE_NAME}</code>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => { setConfirmText(""); setConfirmOpen(true); }}
              className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Delete Workspace
            </button>
          </div>
        </section>
      </div>

      {/* Sticky Unsaved Changes Bar */}
      {isDirty && (
        <div className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/15 bg-zinc-900 px-5 py-2.5 text-xs text-zinc-100 shadow-2xl">
          <span>You have unsaved permission changes</span>
          <button
            type="button"
            onClick={() => setMatrix(savedMatrix)}
            className="rounded-full px-3 py-1 text-zinc-300 hover:bg-white/10"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={() => setSavedMatrix(matrix)}
            className="rounded-full bg-white px-3.5 py-1 font-semibold text-zinc-900 hover:bg-zinc-200"
          >
            Save Changes
          </button>
        </div>
      )}

      {/* Type-to-confirm Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-900/10 bg-white p-6 shadow-2xl">
            <h3 className="text-base font-semibold">Confirm workspace deletion</h3>
            <p className="mt-1.5 text-xs text-slate-500">
              Type <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono font-semibold text-slate-800">{WORKSPACE_NAME}</code> to proceed.
            </p>
            <input
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder={WORKSPACE_NAME}
              className="mt-4 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm outline-none focus:border-rose-500"
            />
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmText !== WORKSPACE_NAME}
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
