import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router";
import { ROUTES } from "@/app/routes/paths";
import { useBuilderStore } from "@/features/builder/store";
import { useDashboardStore, useAuthStore } from "../../store";
import { StoreCard } from "./components/StoreCard";
import { AddStoreCard } from "./components/AddStoreCard";
import { CreateStoreModal } from "./components/CreateStoreModal";
import { StoreDetailsModal } from "./components/StoreDetailsModal";

export function Dashboard() {
  const navigate = useNavigate();
  const {
    stores,
    searchQuery,
    selectedStore,
    isCreateModalOpen,
    isDetailsModalOpen,
    isLoading,
    isSubmitting,
    error,
    setSearchQuery,
    fetchStores,
    addStore,
    updateStore,
    deleteStore,
    setSelectedStore,
    setCreateModalOpen,
    setDetailsModalOpen,
  } = useDashboardStore();

  const { user, accessToken, name, organisationName, fetchMe, logout } = useAuthStore();
  const setActiveStore = useBuilderStore((state) => state.setActiveStore);

  useEffect(() => {
    let active = true;

    async function hydrateDashboard() {
      let currentUser = useAuthStore.getState().user;
      if (accessToken && !currentUser) {
        currentUser = await fetchMe();
      }
      if (!active) return;
      await fetchStores(currentUser?.id);
    }

    void hydrateDashboard();

    return () => {
      active = false;
    };
  }, [accessToken, fetchMe, fetchStores]);

  const filteredStores = useMemo(() => {
    if (!searchQuery.trim()) return stores;
    const q = searchQuery.toLowerCase().trim();
    return stores.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        s.plan.toLowerCase().includes(q),
    );
  }, [stores, searchQuery]);

  const hasStores = stores.length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900">
      {/* Top Navigation Bar */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gray-900 text-sm font-bold tracking-wider text-white">
              S
            </div>
            <div>
              <span className="text-base font-semibold tracking-tight text-gray-900">
                StorePlatform
              </span>
              <span className="ml-2 rounded border border-gray-400 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-gray-400 uppercase">
                Dashboard
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* User / Org context */}
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-gray-900">
                {name || user?.email || "Store Owner"}
              </p>
              <p className="text-xs text-gray-400">
                {organisationName || (user ? user.role : "Not signed in")}
              </p>
            </div>

            {accessToken ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  void navigate(ROUTES.LOGIN);
                }}
                className="rounded-md border border-gray-400 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none"
              >
                Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void navigate(ROUTES.LOGIN)}
                className="rounded-md border border-gray-400 bg-white px-3.5 py-2 text-sm font-medium text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none"
              >
                Log in
              </button>
            )}

            {/* Quick Create Store Button */}
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-400 hover:text-gray-900 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none"
            >
              + New Store
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-6 py-10">
        <div className="mx-auto max-w-7xl">
          {/* Header Title & Controls */}
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-sm font-medium tracking-widest text-gray-400 uppercase">
                YOUR STORES
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Storefronts</h1>
              <p className="mt-2 text-sm text-gray-400">
                Manage your digital stores, configure domains, or deploy a new storefront.
              </p>
            </div>

            {/* Quick Testing Toggles & Search */}
            <div className="flex flex-wrap items-center gap-3">
              {hasStores && (
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter stores..."
                    className="w-56 rounded-md border border-gray-400 bg-white px-3.5 py-2 text-sm text-gray-900 transition outline-none placeholder:text-gray-400 focus:border-gray-900"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-900"
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {!accessToken && (
            <div className="mb-6 rounded-md border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
              Sign in to create or edit stores synced with the backend.{" "}
              <button
                type="button"
                onClick={() => void navigate(ROUTES.LOGIN)}
                className="font-medium text-gray-900 underline underline-offset-4"
              >
                Go to login
              </button>
            </div>
          )}

          {error && !isCreateModalOpen && !isDetailsModalOpen && (
            <div
              role="alert"
              className="mb-6 flex items-center justify-between gap-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={() => void fetchStores(user?.id)}
                className="shrink-0 font-medium underline underline-offset-4"
              >
                Retry
              </button>
            </div>
          )}

          {/* Conditional Store Listing */}
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className="aspect-square w-full animate-pulse rounded-md border border-gray-200 bg-gray-50"
                />
              ))}
            </div>
          ) : hasStores ? (
            <div>
              {/* Responsive Grid with Square Store Cards */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredStores.map((store) => (
                  <StoreCard
                    key={store.id}
                    store={store}
                    onClick={(clickedStore) => setSelectedStore(clickedStore)}
                  />
                ))}

                {/* Trailing Square Card with Plus Icon */}
                <AddStoreCard onClick={() => setCreateModalOpen(true)} />
              </div>

              {filteredStores.length === 0 && searchQuery && (
                <div className="mt-8 rounded-md border border-gray-200 p-8 text-center">
                  <p className="text-sm text-gray-400">
                    No stores matching &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="mt-2 text-xs text-gray-900 underline underline-offset-4"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Empty State: Shows the same square with plus icon */
            <div className="mt-12 flex flex-col items-center justify-center text-center">
              <div className="mb-8">
                <p className="mb-2 text-sm font-medium tracking-widest text-gray-400 uppercase">
                  NO STORES YET
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
                  You haven&rsquo;t created any stores yet
                </h2>
                <p className="mt-2 max-w-md text-sm text-gray-400">
                  Get started by creating your very first storefront. Click the square below to
                  begin.
                </p>
              </div>

              {/* The Same Square with Plus Icon */}
              <div className="w-72 sm:w-80">
                <AddStoreCard isHeroEmptyState onClick={() => setCreateModalOpen(true)} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-6 text-center text-xs text-gray-400">
        <p>StorePlatform &bull; Minimalist Store Management</p>
      </footer>

      {/* Create Store Modal */}
      <CreateStoreModal
        isOpen={isCreateModalOpen}
        isSubmitting={isSubmitting}
        error={isCreateModalOpen ? error : null}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={async (input) => {
          const newStore = await addStore(input);
          if (!newStore) return false;
          setActiveStore({
            id: newStore.id,
            name: newStore.name,
            slug: newStore.slug,
          });
          void navigate(ROUTES.BUILDER);
          return true;
        }}
      />

      {/* Store Details Modal */}
      <StoreDetailsModal
        key={selectedStore?.id ?? "closed"}
        store={selectedStore}
        isOpen={isDetailsModalOpen}
        isSubmitting={isSubmitting}
        error={isDetailsModalOpen ? error : null}
        onClose={() => setDetailsModalOpen(false)}
        onDelete={deleteStore}
        onUpdate={updateStore}
        onEditSite={(store) => {
          setDetailsModalOpen(false);
          setActiveStore({
            id: store.id,
            name: store.name,
            slug: store.slug,
          });
          void navigate(ROUTES.BUILDER);
        }}
      />
    </div>
  );
}

export default Dashboard;
