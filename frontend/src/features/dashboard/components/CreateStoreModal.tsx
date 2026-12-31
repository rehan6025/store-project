import { useState, useId } from "react";
import type { CreateStoreInput, StorePlan } from "../types";

interface CreateStoreModalProps {
  isOpen: boolean;
  isSubmitting?: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (input: CreateStoreInput) => Promise<boolean> | boolean;
}

export function CreateStoreModal({
  isOpen,
  isSubmitting = false,
  error = null,
  onClose,
  onSubmit,
}: CreateStoreModalProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [plan, setPlan] = useState<StorePlan>("BASIC");
  const [allowsDelivery, setAllowsDelivery] = useState(true);
  const [allowsPickup, setAllowsPickup] = useState(true);
  const [autoSlug, setAutoSlug] = useState(true);

  const nameId = useId();
  const slugId = useId();
  const deliveryId = useId();
  const pickupId = useId();

  if (!isOpen) return null;

  function handleNameChange(val: string) {
    setName(val);
    if (autoSlug) {
      setSlug(
        val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      );
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slug.trim() || isSubmitting) return;

    const ok = await onSubmit({
      name: name.trim(),
      slug: slug.trim(),
      plan,
      allowsDelivery,
      allowsPickup,
    });

    if (ok) {
      setName("");
      setSlug("");
      setPlan("BASIC");
      setAllowsDelivery(true);
      setAllowsPickup(true);
      setAutoSlug(true);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-md rounded-md border border-gray-400 bg-white p-8 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6">
          <p className="mb-2 text-sm font-medium tracking-widest text-gray-400 uppercase">
            CREATE YOUR STORE
          </p>
          <h2 id="modal-title" className="text-3xl font-semibold tracking-tight text-gray-900">
            Launch a storefront
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Configure your brand name, domain, and fulfillment settings.
          </p>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900" htmlFor={nameId}>
              Store name
            </label>
            <input
              id={nameId}
              type="text"
              required
              autoFocus
              disabled={isSubmitting}
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Acme Studio"
              className="w-full rounded-md border border-gray-400 bg-white px-4 py-3 text-gray-900 transition outline-none placeholder:text-gray-400 focus:border-gray-900 disabled:bg-gray-50"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-900" htmlFor={slugId}>
                Store URL identifier (slug)
              </label>
              {autoSlug && (
                <button
                  type="button"
                  onClick={() => setAutoSlug(false)}
                  className="text-xs text-gray-400 underline underline-offset-4 hover:text-gray-900"
                >
                  Custom slug
                </button>
              )}
            </div>
            <div className="relative flex items-center">
              <input
                id={slugId}
                type="text"
                required
                disabled={isSubmitting}
                value={slug}
                onChange={(e) => {
                  setAutoSlug(false);
                  setSlug(e.target.value);
                }}
                placeholder="acme-studio"
                className="w-full rounded-md border border-gray-400 bg-white px-4 py-3 text-gray-900 transition outline-none placeholder:text-gray-400 focus:border-gray-900 disabled:bg-gray-50"
              />
            </div>
            <p className="mt-1 font-mono text-xs text-gray-400">
              {slug ? `${slug}.store.app` : "your-subdomain.store.app"}
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Subscription Plan
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["BASIC", "PRO", "ENTERPRISE"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setPlan(tier)}
                  className={`rounded-md border py-2.5 text-xs font-semibold tracking-wider uppercase transition ${
                    plan === tier
                      ? "border-gray-900 bg-gray-900 text-white"
                      : "border-gray-400 bg-white text-gray-900 hover:border-gray-900"
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-gray-400">
              New stores start on BASIC (backend default).
            </p>
          </div>

          {/* Fulfillment options */}
          <div className="space-y-2 pt-1">
            <p className="text-sm font-medium text-gray-900">Fulfillment options</p>
            <div className="flex items-center gap-6">
              <label
                htmlFor={deliveryId}
                className="flex cursor-pointer items-center gap-2 text-sm text-gray-900"
              >
                <input
                  id={deliveryId}
                  type="checkbox"
                  disabled={isSubmitting}
                  checked={allowsDelivery}
                  onChange={(e) => setAllowsDelivery(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-400 text-gray-900 accent-gray-900 focus:ring-gray-900"
                />
                Home delivery
              </label>
              <label
                htmlFor={pickupId}
                className="flex cursor-pointer items-center gap-2 text-sm text-gray-900"
              >
                <input
                  id={pickupId}
                  type="checkbox"
                  disabled={isSubmitting}
                  checked={allowsPickup}
                  onChange={(e) => setAllowsPickup(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-400 text-gray-900 accent-gray-900 focus:ring-gray-900"
                />
                Store pickup
              </label>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:text-white"
            >
              {isSubmitting ? "Creating store..." : "Create store"}
            </button>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="w-full text-center text-sm text-gray-400 underline underline-offset-4 transition hover:text-gray-900"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
