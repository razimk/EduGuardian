'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { RequireRole } from '@/components/RequireRole';
import {
  fetchParent,
  fetchChildren,
  fetchReminders,
  createChild,
  updateChild,
  deleteChild,
} from '@/lib/mockApi';
import { cn } from '@/lib/utils';
import type { Child } from '@/types';

const INFO_FIELDS = [
  {
    key: 'email',
    label: 'Email',
    icon: 'M3 8l7.9 5.3a2 2 0 002.2 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    key: 'phone',
    label: 'Phone',
    icon: 'M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.8 12.8 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.8 12.8 0 002.81.7A2 2 0 0122 16.92z',
  },
  {
    key: 'age',
    label: 'Age',
    icon: 'M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8zm1-13h-2v6l5.25 3.15.75-1.23-4-2.37z',
  },
  {
    key: 'joined',
    label: 'Member since',
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
];

function InfoBadge({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-sand-300/60 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5">
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-sage-50 text-sage-600 dark:bg-sage-500/20 dark:text-sage-300">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d={icon}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">
          {label}
        </p>
        <p className="truncate text-sm font-medium text-ink">{value}</p>
      </div>
    </div>
  );
}

function ProfileContent() {
  const queryClient = useQueryClient();
  const { data: parent } = useQuery({
    queryKey: ['parent'],
    queryFn: fetchParent,
  });
  const { data: children } = useQuery({
    queryKey: ['children'],
    queryFn: fetchChildren,
  });
  const { data: reminders } = useQuery({
    queryKey: ['reminders'],
    queryFn: fetchReminders,
  });
  const [expandedChild, setExpandedChild] = useState<string | null>(null);

  const emptyForm = { name: '', pin: '', age: '', grade: '' };
  const [addForm, setAddForm] = useState(emptyForm);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [editForm, setEditForm] = useState(emptyForm);
  const [editChildId, setEditChildId] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editSubmitting, setEditSubmitting] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  async function handleAddChild() {
    if (!addForm.name.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      await createChild({
        name: addForm.name.trim(),
        pin: addForm.pin || undefined,
        age: addForm.age || undefined,
        grade: addForm.grade || undefined,
      });
      queryClient.invalidateQueries({ queryKey: ['children'] });
      setAddForm(emptyForm);
      setShowAddModal(false);
    } catch {
      setError("Failed to add child. Make sure you're logged in.");
    } finally {
      setSubmitting(false);
    }
  }

  function openEditModal(child: Child) {
    setEditForm({
      name: child.name,
      pin: child.pin,
      age: child.age ?? '',
      grade: child.grade ?? '',
    });
    setEditChildId(child.id);
    setEditError(null);
    setShowEditModal(true);
  }

  async function handleSaveEdit() {
    if (!editForm.name.trim() || !editChildId) return;
    setEditSubmitting(true);
    setEditError(null);
    try {
      await updateChild(editChildId, {
        name: editForm.name.trim(),
        pin: editForm.pin || undefined,
        age: editForm.age || undefined,
        grade: editForm.grade || undefined,
      });
      queryClient.invalidateQueries({ queryKey: ['children'] });
      setShowEditModal(false);
      setEditChildId(null);
    } catch {
      setEditError('Failed to update child.');
    } finally {
      setEditSubmitting(false);
    }
  }

  async function handleDeleteChild() {
    if (!deleteConfirmId) return;
    try {
      await deleteChild(deleteConfirmId);
      queryClient.invalidateQueries({ queryKey: ['children'] });
      setDeleteConfirmId(null);
    } catch {
      // ignore
    }
  }

  const completedCount = (reminders ?? []).filter(
    r => r.status === 'completed'
  ).length;
  const totalCount = (reminders ?? []).length;

  const joinDate = 'January 2026';

  const infoValues: Record<string, string> = {
    email: parent?.email ?? '—',
    phone: parent?.phone ?? '—',
    age: parent?.age?.toString() ?? '—',
    joined: joinDate,
  };

  return (
    <AppShell>
      <div>
        <div className="mb-8">
          <h1 className="font-display text-2xl italic text-ink">Profile</h1>
          <p className="mt-1 text-sm text-stone-500">
            Your account information and linked children.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {/* Profile Card */}
          <div className="flex items-center gap-5 rounded-2xl border border-sand-300 bg-white/70 p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <span className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-sage-100 font-display text-2xl italic text-sage-700 shadow-sm dark:bg-sage-500/20 dark:text-sage-300">
              {parent?.avatarInitials ??
                parent?.name
                  ?.split(' ')
                  .map(p => p[0])
                  .join('')
                  ?.toUpperCase() ??
                'P'}
            </span>
            <div>
              <h2 className="text-2xl font-semibold text-ink">
                {parent?.name}
              </h2>
              <p className="text-sm text-stone-500 dark:text-stone-400">
                Parent
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-sand-300/60 bg-white/60 px-4 py-3.5 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
              <p className="text-xl font-semibold text-sage-700 dark:text-sage-300">
                {totalCount}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Reminders
              </p>
            </div>
            <div className="rounded-xl border border-sand-300/60 bg-white/60 px-4 py-3.5 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
              <p className="text-xl font-semibold text-sage-700 dark:text-sage-300">
                {completedCount}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Completed
              </p>
            </div>
            <div className="rounded-xl border border-sand-300/60 bg-white/60 px-4 py-3.5 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
              <p className="text-xl font-semibold text-sage-700 dark:text-sage-300">
                {children?.length ?? 0}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Children
              </p>
            </div>
          </div>

          {/* Contact info grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {INFO_FIELDS.map(field => (
              <InfoBadge
                key={field.key}
                label={field.label}
                value={infoValues[field.key]}
                icon={field.icon}
              />
            ))}
          </div>

          {/* Add child modal */}
          {showAddModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 backdrop-blur-sm px-4">
              <div className="w-full max-w-md rounded-2xl border border-sand-300 bg-paper shadow-2xl dark:border-border dark:bg-surface-solid">
                <div className="flex items-center justify-between border-b border-sand-300/70 px-5 py-4 dark:border-border">
                  <div>
                    <h2 className="font-display text-lg italic text-ink">
                      Add a New Child
                    </h2>
                    <p className="text-xs text-muted mt-0.5">
                      Link a child to your account.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-sand-100 hover:text-ink dark:hover:bg-white/10"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path
                        d="M18 6L6 18M6 6l12 12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="px-5 py-5 flex flex-col gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted">
                      Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Arjun"
                      value={addForm.name}
                      onChange={e =>
                        setAddForm(p => ({ ...p, name: e.target.value }))
                      }
                      className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted">
                        PIN
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={4}
                        placeholder="1234"
                        value={addForm.pin}
                        onChange={e =>
                          setAddForm(p => ({
                            ...p,
                            pin: e.target.value.replace(/\D/g, ''),
                          }))
                        }
                        className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted">
                        Age
                      </label>
                      <input
                        type="number"
                        placeholder="8"
                        value={addForm.age}
                        onChange={e =>
                          setAddForm(p => ({ ...p, age: e.target.value }))
                        }
                        className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted">
                        Grade
                      </label>
                      <input
                        type="text"
                        placeholder="3rd"
                        value={addForm.grade}
                        onChange={e =>
                          setAddForm(p => ({ ...p, grade: e.target.value }))
                        }
                        className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                      />
                    </div>
                  </div>
                  {error && (
                    <p className="text-xs text-clay-600" role="alert">
                      {error}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-end gap-3 border-t border-sand-300/60 px-5 py-4 dark:border-border">
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="focus-ring rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-sand-100 dark:hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddChild}
                    disabled={!addForm.name.trim() || submitting}
                    className="focus-ring rounded-lg bg-sage-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting ? 'Adding…' : 'Add Child'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Edit child modal */}
          {showEditModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 backdrop-blur-sm px-4">
              <div className="w-full max-w-md rounded-2xl border border-sand-300 bg-paper shadow-2xl dark:border-border dark:bg-surface-solid">
                <div className="flex items-center justify-between border-b border-sand-300/70 px-5 py-4 dark:border-border">
                  <div>
                    <h2 className="font-display text-lg italic text-ink">
                      Edit Child
                    </h2>
                    <p className="text-xs text-muted mt-0.5">
                      Update child details.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-sand-100 hover:text-ink dark:hover:bg-white/10"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path
                        d="M18 6L6 18M6 6l12 12"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="px-5 py-5 flex flex-col gap-4">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted">
                      Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Arjun"
                      value={editForm.name}
                      onChange={e =>
                        setEditForm(p => ({ ...p, name: e.target.value }))
                      }
                      className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted">
                        PIN
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={4}
                        placeholder="1234"
                        value={editForm.pin}
                        onChange={e =>
                          setEditForm(p => ({
                            ...p,
                            pin: e.target.value.replace(/\D/g, ''),
                          }))
                        }
                        className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted">
                        Age
                      </label>
                      <input
                        type="number"
                        placeholder="8"
                        value={editForm.age}
                        onChange={e =>
                          setEditForm(p => ({ ...p, age: e.target.value }))
                        }
                        className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-muted">
                        Grade
                      </label>
                      <input
                        type="text"
                        placeholder="3rd"
                        value={editForm.grade}
                        onChange={e =>
                          setEditForm(p => ({ ...p, grade: e.target.value }))
                        }
                        className="w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-400 focus:border-sage-400 focus:outline-none focus:ring-1 focus:ring-sage-200 transition-colors dark:border-border dark:bg-surface-muted dark:placeholder:text-muted"
                      />
                    </div>
                  </div>
                  {editError && (
                    <p className="text-xs text-clay-600" role="alert">
                      {editError}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-end gap-3 border-t border-sand-300/60 px-5 py-4 dark:border-border">
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="focus-ring rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-sand-100 dark:hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    disabled={!editForm.name.trim() || editSubmitting}
                    className="focus-ring rounded-lg bg-sage-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-sage-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {editSubmitting ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Delete confirmation */}
          {deleteConfirmId && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 backdrop-blur-sm px-4">
              <div className="w-full max-w-sm rounded-2xl border border-sand-300 bg-paper shadow-2xl dark:border-border dark:bg-surface-solid">
                <div className="px-5 py-5 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-coral-50 text-coral-600 dark:bg-coral-500/20">
                    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                      <path
                        d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-ink">
                    Remove child?
                  </h3>
                  <p className="mt-1 text-sm text-stone-500">
                    This will permanently unlink this child from your account.
                    This action cannot be undone.
                  </p>
                </div>
                <div className="flex items-center justify-end gap-3 border-t border-sand-300/60 px-5 py-4 dark:border-border">
                  <button
                    onClick={() => setDeleteConfirmId(null)}
                    className="focus-ring rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors hover:bg-sand-100 dark:hover:bg-white/10"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteChild}
                    className="focus-ring rounded-lg bg-coral-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-coral-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Linked Children */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg italic text-ink">
                Linked Children
              </h2>
              <button
                onClick={() => {
                  setAddForm(emptyForm);
                  setShowAddModal(true);
                }}
                className="focus-ring flex items-center gap-1 rounded-full bg-sage-500 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-sage-600"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3">
                  <path
                    d="M12 4v16M4 12h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Add Kid
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {(children ?? []).length === 0 ? (
                <div className="rounded-2xl border border-dashed border-sand-300 bg-white/40 p-8 text-center dark:border-white/10 dark:bg-white/5">
                  <p className="text-sm text-stone-500">
                    No children linked yet.
                  </p>
                </div>
              ) : (
                (children ?? []).map(child => {
                  const open = expandedChild === child.id;
                  return (
                    <div
                      key={child.id}
                      className="rounded-2xl border border-sand-300 bg-white/70 shadow-soft transition-all hover:shadow-md dark:border-white/10 dark:bg-white/5"
                    >
                      <button
                        onClick={() => setExpandedChild(open ? null : child.id)}
                        className="flex w-full items-center gap-4 p-5 text-left"
                      >
                        <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sage-400 to-sage-600 text-lg font-bold text-white shadow-sm">
                          {child.avatarInitials}
                        </span>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-ink">
                            {child.name}
                          </h3>
                          <p className="text-sm text-stone-500">
                            {child.age ? `Age ${child.age}` : 'Child'} ·{' '}
                            {child.grade ?? '—'}
                          </p>
                        </div>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className={cn(
                            'h-5 w-5 flex-shrink-0 text-stone-400 transition-transform duration-200',
                            open && 'rotate-180'
                          )}
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                      {open && (
                        <div className="border-t border-sand-300/60 px-5 pb-5 pt-4 dark:border-white/10">
                          <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                            <div>
                              <p className="text-xs font-medium text-stone-400">
                                Username
                              </p>
                              <p className="text-sm text-ink">
                                @{child.name.toLowerCase()}_kid
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-stone-400">
                                GenExcel ID
                              </p>
                              <p className="text-sm font-mono text-ink">
                                {child.externalGenexcelId}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-stone-400">
                                Age
                              </p>
                              <p className="text-sm text-ink">
                                {child.age ?? '—'}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-stone-400">
                                Grade
                              </p>
                              <p className="text-sm text-ink">
                                {child.grade ?? '—'}
                              </p>
                            </div>
                            <div className="sm:col-span-2">
                              <p className="text-xs font-medium text-stone-400">
                                Linked since
                              </p>
                              <p className="text-sm text-ink">
                                {child.linkedAt
                                  ? new Date(child.linkedAt).toLocaleDateString(
                                      'en-US',
                                      {
                                        month: 'long',
                                        day: 'numeric',
                                        year: 'numeric',
                                      }
                                    )
                                  : '—'}
                              </p>
                            </div>
                          </div>
                          <div className="mt-4 flex items-center gap-3 border-t border-sand-300/60 pt-4 dark:border-white/10">
                            <button
                              onClick={() => openEditModal(child)}
                              className="focus-ring flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-sage-600 transition-colors hover:bg-sage-50 dark:text-sage-400 dark:hover:bg-sage-500/10"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-3.5 w-3.5"
                              >
                                <path
                                  d="M17 3a2.828 2.828 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              Edit
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(child.id)}
                              className="focus-ring flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-coral-600 transition-colors hover:bg-coral-50 dark:text-coral-400 dark:hover:bg-coral-500/10"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-3.5 w-3.5"
                              >
                                <path
                                  d="M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function ProfilePage() {
  return (
    <RequireRole role="parent">
      <ProfileContent />
    </RequireRole>
  );
}
