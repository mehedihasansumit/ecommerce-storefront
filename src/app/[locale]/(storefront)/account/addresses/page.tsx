"use client";

import { Link, useRouter } from "@/i18n/navigation";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Plus, ArrowLeft, MapPin } from "lucide-react";
import { AddressForm } from "@/features/auth/components/AddressForm";
import { AddressCard } from "@/features/auth/components/AddressCard";
import type { IAddress } from "@/features/auth/types";
import { useTenant } from "@/shared/hooks/useTenant";
import {
  Button,
  Card,
  CardHeader,
  EmptyState,
  ConfirmDialog,
  Skeleton,
  SkeletonRegion,
  SkeletonText,
} from "@/shared/components/ui";

export default function AddressesPage() {
  const t = useTranslations("addresses");
  const tc = useTranslations("common");
  const router = useRouter();
  const tenant = useTenant();

  useEffect(() => {
    document.title = `Addresses | ${tenant?.name ?? "Store"}`;
  }, [tenant?.name]);

  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<IAddress | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Load once; state is only set once the response arrives.
  useEffect(() => {
    let cancelled = false;
    async function fetchAddresses() {
      try {
        const res = await fetch("/api/addresses");
        if (cancelled) return;
        if (res.status === 401) {
          router.replace("/account/login");
          return;
        }
        const data = await res.json();
        if (res.ok && !cancelled) setAddresses(data.addresses);
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void fetchAddresses();
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function handleAdd(data: Omit<IAddress, "_id">) {
    const res = await fetch("/api/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error);
    setAddresses(result.addresses);
    setShowAddForm(false);
  }

  async function handleUpdate(data: Omit<IAddress, "_id">) {
    if (!editingAddress) return;
    const res = await fetch(`/api/addresses/${editingAddress._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.error);
    setAddresses(result.addresses);
    setEditingAddress(null);
  }

  async function handleDelete() {
    if (!deletingId) return;
    const res = await fetch(`/api/addresses/${deletingId}`, { method: "DELETE" });
    const result = await res.json();
    if (res.ok) setAddresses(result.addresses);
    setDeletingId(null);
  }

  async function handleSetDefault(addressId: string) {
    const res = await fetch(`/api/addresses/${addressId}/default`, { method: "PUT" });
    const result = await res.json();
    if (res.ok) setAddresses(result.addresses);
  }

  if (loading) return <AddressesSkeleton label={tc("loading")} />;

  const canAddMore = !showAddForm && !editingAddress && addresses.length < 10;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/account"
            className="w-9 h-9 rounded-lg flex items-center justify-center bg-bg border border-border-subtle hover:border-primary/40 transition-colors shrink-0"
            aria-label="Back to account"
          >
            <ArrowLeft size={16} className="text-text-secondary" />
          </Link>
          <h1 className="text-xl font-bold text-[var(--color-text)] tracking-tight">
            {t("title")}
          </h1>
        </div>
        {canAddMore && (
          <Button
            variant="brand"
            size="sm"
            leftIcon={<Plus size={15} />}
            onClick={() => setShowAddForm(true)}
          >
            {t("addNew")}
          </Button>
        )}
      </div>

      {/* Add form */}
      {showAddForm && (
        <Card padding="lg">
          <CardHeader title={t("addNew")} />
          <AddressForm
            onSubmit={handleAdd}
            onCancel={() => setShowAddForm(false)}
          />
        </Card>
      )}

      {/* Edit form */}
      {editingAddress && (
        <Card padding="lg">
          <CardHeader title={t("editAddress")} />
          <AddressForm
            initialData={editingAddress}
            onSubmit={handleUpdate}
            onCancel={() => setEditingAddress(null)}
          />
        </Card>
      )}

      {/* Address list or empty state */}
      {addresses.length === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={MapPin}
            title={t("noAddresses")}
            description="Add an address to make checkout faster."
            action={
              !showAddForm && (
                <Button
                  variant="brand"
                  leftIcon={<Plus size={15} />}
                  onClick={() => setShowAddForm(true)}
                >
                  {t("addNew")}
                </Button>
              )
            }
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <AddressCard
              key={addr._id}
              address={addr}
              onEdit={(a) => {
                setEditingAddress(a);
                setShowAddForm(false);
              }}
              onDelete={(id) => setDeletingId(id)}
              onSetDefault={handleSetDefault}
            />
          ))}
        </div>
      )}

      {addresses.length >= 10 && (
        <p className="text-sm text-amber-600 dark:text-amber-400 px-1">{t("maxReached")}</p>
      )}

      {/* Delete confirm dialog */}
      <ConfirmDialog
        open={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title={t("deleteConfirm")}
        description="This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel={t("cancel")}
        tone="danger"
      />
    </div>
  );
}

/** Mirrors the loaded page: back button + title, "Add new" button, two AddressCards. */
function AddressesSkeleton({ label }: { label: string }) {
  return (
    <SkeletonRegion label={label} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
      <div aria-hidden className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton radius="lg" className="size-9 shrink-0" />
          <SkeletonText className="text-xl" width="w-32" />
        </div>
        <Skeleton radius="lg" className="h-8 w-28" />
      </div>
      <div aria-hidden className="space-y-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="p-4 rounded-lg border border-border-subtle"
            style={{ backgroundColor: "var(--color-card-bg)" }}
          >
            <div className="flex items-center justify-between gap-2 min-h-10">
              <div className="flex items-center gap-2">
                <Skeleton radius="full" className="size-[15px] shrink-0" />
                <SkeletonText className="text-sm" width="w-20" />
              </div>
            </div>
            <div className="mt-2 ml-6 space-y-0.5">
              <SkeletonText className="text-sm" width="w-48 max-w-full" />
              <SkeletonText className="text-sm" width="w-64 max-w-full" />
              <SkeletonText className="text-sm" width="w-24" />
            </div>
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}
