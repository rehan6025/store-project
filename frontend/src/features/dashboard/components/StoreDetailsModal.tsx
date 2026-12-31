import { useState, useId } from "react";
import type { UserStore, StorePlan, UpdateStoreInput } from "../types";

interface StoreDetailsModalProps {
  store: UserStore | null;
  isOpen: boolean;
  isSubmitting?: boolean;
  error?: string | null;
  onClose: () => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: UpdateStoreInput) => Promise<boolean> | boolean;
  onEditSite: (store: UserStore) => void;
}

export function StoreDetailsModal({
  store,
  isOpen,
  isSubmitting = false,
  error = null,
  onClose,
  onDelete,
  onUpdate,
  onEditSite,
}: StoreDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(store?.name ?? "");
  const [slug, setSlug] = useState(store?.slug ?? "");
  const [plan, setPlan] = useState<StorePlan>(store?.plan ?? "BASIC");
  const [status, setStatus] = useState<"active" | "draft" | "maintenance">(
    store?.status ?? "active",
  );
  const [allowsDelivery, setAllowsDelivery] = useState(store?.allowsDelivery ?? true);
  const [allowsPickup, setAllowsPickup] = useState(store?.allowsPickup ?? true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const editNameId = useId();
  const editSlugId = useId();
  const editDeliveryId = useId();
  const editPickupId = useId();

  if (!isOpen || !store) return null;

  function startEditing() {
    if (!store) return;
    setName(store.name);
    setSlug(store.slug);
    setPlan(store.plan);
    setStatus(store.status);
    setAllowsDelivery(store.allowsDelivery);
    setAllowsPickup(store.allowsPickup);
    setSaveSuccess(false);
    setIsEditing(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slug.trim() || isSubmitting) return;

    const ok = await onUpdate(store!.id, {
      name: name.trim(),
      slug: slug.trim(),
      plan,
      status,
      allowsDelivery,
      allowsPickup,
    });

    if (ok) {
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
        setIsEditing(false);
      }, 600);
    }
  }

  function handleCancelEdit() {
    if (store) {
      setName(store.name);
      setSlug(store.slug);
      setPlan(store.plan);
      setStatus(store.status);
      setAllowsDelivery(store.allowsDelivery);
      setAllowsPickup(store.allowsPickup);
    }
    setIsEditing(false);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-modal-title"
    >
      <div
        className="w-full max-w-md rounded-md border border-gray-400 bg-white p-8 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="mb-2 text-sm font-medium tracking-widest text-gray-400 uppercase">
              {isEditing ? "EDIT STORE" : "STORE OVERVIEW"}
            </p>
            <h2
              id="store-modal-title"
              className="line-clamp-1 text-2xl font-semibold tracking-tight text-gray-900"
            >
              {isEditing ? `Edit ${store.name}` : store.name}
            </h2>
            <p className="mt-1 font-mono text-xs text-gray-400">{store.slug}.store.app</p>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => onEditSite(store)}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-400 bg-white px-3 py-1.5 text-xs font-medium text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <path d="M9 4v16" />
              </svg>
              Edit site
            </button>
          )}
        </div>

        {/* Edit Mode View */}
        {isEditing ? (
          <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-900" htmlFor={editNameId}>
                Store name
              </label>
              <input
                id={editNameId}
                type="text"
                required
                disabled={isSubmitting}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Acme Studio"
                className="w-full rounded-md border border-gray-400 bg-white px-4 py-2.5 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 focus:border-gray-900 disabled:bg-gray-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-900" htmlFor={editSlugId}>
                Store URL identifier (slug)
              </label>
              <input
                id={editSlugId}
                type="text"
                required
                disabled={isSubmitting}
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="acme-studio"
                className="w-full rounded-md border border-gray-400 bg-white px-4 py-2.5 font-mono text-sm text-gray-900 transition outline-none placeholder:text-gray-400 focus:border-gray-900 disabled:bg-gray-50"
              />
              <p className="mt-1 font-mono text-xs text-gray-400">
                {slug ? `${slug}.store.app` : "slug.store.app"}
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
                    className={`rounded-md border py-2 text-xs font-semibold tracking-wider uppercase transition ${
                      plan === tier
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-400 bg-white text-gray-900 hover:border-gray-900"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-900">Status</label>
              <div className="grid grid-cols-3 gap-2">
                {(["active", "draft", "maintenance"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setStatus(st)}
                    className={`rounded-md border py-2 text-xs font-semibold tracking-wider uppercase transition ${
                      status === st
                        ? "border-gray-900 bg-gray-900 text-white"
                        : "border-gray-400 bg-white text-gray-900 hover:border-gray-900"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-sm font-medium text-gray-900">Fulfillment options</p>
              <div className="flex items-center gap-6">
                <label
                  htmlFor={editDeliveryId}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-900"
                >
                  <input
                    id={editDeliveryId}
                    type="checkbox"
                    disabled={isSubmitting}
                    checked={allowsDelivery}
                    onChange={(e) => setAllowsDelivery(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-400 text-gray-900 accent-gray-900"
                  />
                  Home delivery
                </label>
                <label
                  htmlFor={editPickupId}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-900"
                >
                  <input
                    id={editPickupId}
                    type="checkbox"
                    disabled={isSubmitting}
                    checked={allowsPickup}
                    onChange={(e) => setAllowsPickup(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-400 text-gray-900 accent-gray-900"
                  />
                  Store pickup
                </label>
              </div>
            </div>

            <div className="space-y-2 pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-md bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:text-white"
              >
                {saveSuccess ? "✓ Changes saved!" : isSubmitting ? "Saving..." : "Save changes"}
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleCancelEdit}
                className="w-full text-center text-sm text-gray-400 underline underline-offset-4 transition hover:text-gray-900"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          /* Normal Overview Mode View */
          <div>
            <div className="divide-y divide-gray-100 rounded-md border border-gray-200">
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="text-gray-400">Subscription Plan</span>
                <span className="font-medium text-gray-900">{store.plan}</span>
              </div>
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="text-gray-400">Status</span>
                <span className="inline-flex items-center gap-1.5 font-medium text-gray-900 capitalize">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      store.status === "active"
                        ? "bg-emerald-500"
                        : store.status === "draft"
                          ? "bg-amber-400"
                          : "bg-red-400"
                    }`}
                  />
                  {store.status}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="text-gray-400">Products Listed</span>
                <span className="font-medium text-gray-900">{store.productsCount}</span>
              </div>
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="text-gray-400">Home Delivery</span>
                <span className="font-medium text-gray-900">
                  {store.allowsDelivery ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="text-gray-400">In-Store Pickup</span>
                <span className="font-medium text-gray-900">
                  {store.allowsPickup ? "Enabled" : "Disabled"}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 text-sm">
                <span className="text-gray-400">Created On</span>
                <span className="font-medium text-gray-900">{store.createdAt}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={startEditing}
                  className="w-full rounded-md border border-gray-400 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none"
                >
                  Edit store
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-md bg-gray-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none"
                >
                  Done
                </button>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  title="Removes from dashboard view only (no backend delete endpoint)"
                  onClick={() => onDelete(store.id)}
                  className="text-xs text-red-500 underline underline-offset-4 transition hover:text-red-700"
                >
                  Delete store
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-gray-400 underline underline-offset-4 transition hover:text-gray-900"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
