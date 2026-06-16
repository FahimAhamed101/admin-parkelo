'use client'

import { FormEvent, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Edit3,
  Mail,
  Plus,
  Search,
  ShieldAlert,
  Star,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'
import { AdminLayoutWrapper } from '@/components/admin/layout-wrapper'
import {
  HostUser,
  useCreateHostMutation,
  useDeleteHostMutation,
  useGetHostsQuery,
  useUpdateHostMutation,
} from '@/lib/rtk-admin-api'

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  vehiclePlate: '',
  password: 'secret123',
  isEmailVerified: true,
  isPhoneVerified: true,
}

type HostForm = typeof emptyForm

export default function HostsPage() {
  const [search, setSearch] = useState('')
  const [verification, setVerification] = useState('')
  const [editingHost, setEditingHost] = useState<HostUser | null>(null)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState<HostForm>(emptyForm)
  const [notice, setNotice] = useState('')

  const { data, isFetching, error, refetch } = useGetHostsQuery({ search, verification })
  const [createHost, createState] = useCreateHostMutation()
  const [updateHost, updateState] = useUpdateHostMutation()
  const [deleteHost, deleteState] = useDeleteHostMutation()

  const hosts = data?.users || []
  const busy = createState.isLoading || updateState.isLoading || deleteState.isLoading

  const stats = useMemo(() => {
    return {
      total: hosts.length,
      verified: hosts.filter((host) => host.hostStats?.verification === 'verified').length,
      pending: hosts.filter((host) => host.hostStats?.verification === 'pending').length,
      revenue: hosts.reduce((sum, host) => sum + (host.hostStats?.revenue || 0), 0),
      spaces: hosts.reduce((sum, host) => sum + (host.hostStats?.spaces || 0), 0),
    }
  }, [hosts])

  function openCreate() {
    setForm(emptyForm)
    setEditingHost(null)
    setCreating(true)
    setNotice('')
  }

  function openEdit(host: HostUser) {
    const [firstName, ...rest] = (host.name || '').split(' ')
    setForm({
      firstName: host.firstName || firstName || '',
      lastName: host.lastName || rest.join(' ') || '',
      email: host.email || '',
      phoneNumber: host.phoneNumber || '',
      vehiclePlate: host.vehiclePlate || '',
      password: '',
      isEmailVerified: host.isEmailVerified === true,
      isPhoneVerified: host.isPhoneVerified === true,
    })
    setEditingHost(host)
    setCreating(false)
    setNotice('')
  }

  function closeModal() {
    setCreating(false)
    setEditingHost(null)
    setForm(emptyForm)
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('')
    const payload = {
      ...form,
      role: 'host' as const,
      password: form.password || undefined,
    }

    try {
      if (editingHost) {
        await updateHost({ id: editingHost.id, body: payload }).unwrap()
        setNotice('Host updated')
      } else {
        await createHost(payload).unwrap()
        setNotice('Host created')
      }
      closeModal()
    } catch (err) {
      setNotice(getErrorMessage(err))
    }
  }

  async function verifyHost(host: HostUser) {
    setNotice('')
    try {
      await updateHost({
        id: host.id,
        body: { role: 'host', isEmailVerified: true, isPhoneVerified: true },
      }).unwrap()
      setNotice(`${host.name} verified`)
    } catch (err) {
      setNotice(getErrorMessage(err))
    }
  }

  async function demoteHost(host: HostUser) {
    if (!window.confirm(`Move ${host.name} back to driver role?`)) return
    setNotice('')
    try {
      await updateHost({ id: host.id, body: { role: 'user' } }).unwrap()
      setNotice(`${host.name} moved to driver role`)
    } catch (err) {
      setNotice(getErrorMessage(err))
    }
  }

  async function removeHost(host: HostUser) {
    if (!window.confirm(`Delete ${host.name}? This removes the user and pauses their host listings.`)) return
    setNotice('')
    try {
      await deleteHost(host.id).unwrap()
      setNotice(`${host.name} deleted`)
    } catch (err) {
      setNotice(getErrorMessage(err))
    }
  }

  return (
    <AdminLayoutWrapper title="Host Management">
      <section className="rounded-[8px] border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#58709A]">Operations console / Host Management</p>
            <h1 className="mt-1 text-2xl font-black text-[#1E2A3A]">Host Management</h1>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#1A56C4] px-4 py-2.5 text-sm font-black text-white shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Create host
          </button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Hosts" value={stats.total} />
        <StatCard label="Verified" value={stats.verified} tone="green" />
        <StatCard label="Pending" value={stats.pending} tone="amber" />
        <StatCard label="Spaces" value={stats.spaces} />
        <StatCard label="Revenue" value={`RD$${Math.round(stats.revenue)}`} tone="green" />
      </section>

      <section className="rounded-[8px] border border-[#E2E8F0] bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-[1fr_180px_140px]">
          <label className="flex items-center gap-2 rounded-[8px] border border-[#D8E1F0] bg-[#F8FAFF] px-3 py-2.5">
            <Search className="h-4 w-4 text-[#6B7A99]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email or business..."
              className="w-full bg-transparent text-sm font-semibold text-[#1E2A3A] outline-none placeholder:text-[#6B7A99]"
            />
          </label>
          <select
            value={verification}
            onChange={(event) => setVerification(event.target.value)}
            className="rounded-[8px] border border-[#D8E1F0] bg-white px-3 py-2.5 text-sm font-bold text-[#58709A] outline-none"
          >
            <option value="">Verification</option>
            <option value="verified">Verified</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-[8px] border border-[#C5D8F8] bg-[#E8F0FB] px-3 py-2.5 text-sm font-black text-[#1A56C4]"
          >
            Refresh
          </button>
        </div>
      </section>

      {notice ? <div className="rounded-[8px] border border-[#C5D8F8] bg-[#E8F0FB] p-3 text-sm font-bold text-[#1A56C4]">{notice}</div> : null}
      {error ? <div className="rounded-[8px] border border-rose-200 bg-rose-50 p-3 text-sm font-bold text-rose-700">{getErrorMessage(error)}</div> : null}

      <section className="overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1120px] border-collapse text-left">
            <thead className="bg-[#F6F8FC] text-xs uppercase text-[#58709A]">
              <tr>
                <th className="px-4 py-3 font-black">Host info</th>
                <th className="px-4 py-3 font-black">Business</th>
                <th className="px-4 py-3 font-black">Verification</th>
                <th className="px-4 py-3 font-black">Spaces</th>
                <th className="px-4 py-3 font-black">Revenue</th>
                <th className="px-4 py-3 font-black">Rating</th>
                <th className="px-4 py-3 font-black">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {isFetching ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm font-bold text-[#6B7A99]">Loading hosts...</td>
                </tr>
              ) : hosts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-sm font-bold text-[#6B7A99]">No hosts found.</td>
                </tr>
              ) : hosts.map((host) => (
                <tr key={host.id} className="hover:bg-[#E8F0FB]/35">
                  <td className="px-4 py-4">
                    <p className="font-black text-[#1E2A3A]">{host.name}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#58709A]">
                      <Mail className="h-3.5 w-3.5" />
                      {host.email || host.phoneNumber || 'No contact'}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-sm font-semibold text-[#58709A]">{host.hostStats?.businessName || host.name}</td>
                  <td className="px-4 py-4"><VerificationBadge value={host.hostStats?.verification || 'pending'} /></td>
                  <td className="px-4 py-4 text-sm font-black text-[#1E2A3A]">{host.hostStats?.spaces ?? 0}</td>
                  <td className="px-4 py-4 text-sm font-black text-[#1E2A3A]">{host.hostStats?.revenueLabel || 'RD$0'}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-1 text-sm font-black text-[#1E2A3A]">
                      <Star className="h-4 w-4 fill-[#F5B800] text-[#F5B800]" />
                      {(host.hostStats?.rating || 0).toFixed(1)}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <IconButton title="Edit" onClick={() => openEdit(host)}><Edit3 className="h-4 w-4" /></IconButton>
                      <IconButton title="Verify" onClick={() => verifyHost(host)} disabled={busy}><CheckCircle2 className="h-4 w-4" /></IconButton>
                      <IconButton title="Make driver" onClick={() => demoteHost(host)} disabled={busy}><ShieldAlert className="h-4 w-4" /></IconButton>
                      <IconButton title="Delete" onClick={() => removeHost(host)} disabled={busy} danger><Trash2 className="h-4 w-4" /></IconButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {(creating || editingHost) ? (
        <HostModal
          title={editingHost ? 'Update host' : 'Create host'}
          form={form}
          setForm={setForm}
          onClose={closeModal}
          onSubmit={submitForm}
          busy={busy}
          editing={Boolean(editingHost)}
        />
      ) : null}
    </AdminLayoutWrapper>
  )
}

function HostModal({
  title,
  form,
  setForm,
  onClose,
  onSubmit,
  busy,
  editing,
}: {
  title: string
  form: HostForm
  setForm: (form: HostForm) => void
  onClose: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  busy: boolean
  editing: boolean
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 px-4 py-6">
      <form onSubmit={onSubmit} className="w-full max-w-2xl rounded-[8px] bg-white p-5 shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#1A56C4]">Backend host user</p>
            <h2 className="mt-1 text-xl font-black text-[#1E2A3A]">{title}</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-[8px] border border-[#E2E8F0] p-2 text-[#58709A]">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field label="First name" value={form.firstName} onChange={(value) => setForm({ ...form, firstName: value })} required />
          <Field label="Last name" value={form.lastName} onChange={(value) => setForm({ ...form, lastName: value })} required />
          <Field label="Email" value={form.email} onChange={(value) => setForm({ ...form, email: value })} type="email" />
          <Field label="Phone" value={form.phoneNumber} onChange={(value) => setForm({ ...form, phoneNumber: value })} />
          <Field label="Vehicle plate" value={form.vehiclePlate} onChange={(value) => setForm({ ...form, vehiclePlate: value })} />
          <Field label={editing ? 'New password (optional)' : 'Password'} value={form.password} onChange={(value) => setForm({ ...form, password: value })} type="password" required={!editing} />
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <label className="flex items-center gap-2 rounded-[8px] bg-[#F6F8FC] p-3 text-sm font-bold text-[#58709A]">
            <input type="checkbox" checked={form.isEmailVerified} onChange={(event) => setForm({ ...form, isEmailVerified: event.target.checked })} />
            Email verified
          </label>
          <label className="flex items-center gap-2 rounded-[8px] bg-[#F6F8FC] p-3 text-sm font-bold text-[#58709A]">
            <input type="checkbox" checked={form.isPhoneVerified} onChange={(event) => setForm({ ...form, isPhoneVerified: event.target.checked })} />
            Phone verified
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-[8px] border border-[#D8E1F0] px-4 py-2.5 text-sm font-black text-[#58709A]">
            Cancel
          </button>
          <button disabled={busy} className="rounded-[8px] bg-[#1A56C4] px-4 py-2.5 text-sm font-black text-white">
            {busy ? 'Saving...' : editing ? 'Update host' : 'Create host'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  required?: boolean
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-black text-[#1E2A3A]">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-[8px] border border-[#D8E1F0] bg-[#F8FAFF] px-3 py-2.5 text-sm font-semibold text-[#1E2A3A] outline-none focus:border-[#1A56C4]"
      />
    </label>
  )
}

function VerificationBadge({ value }: { value: string }) {
  const styles: Record<string, string> = {
    verified: 'bg-[#DDF7EA] text-[#13855A]',
    pending: 'bg-[#FEF3C7] text-[#B88700]',
    rejected: 'bg-[#FEE8E8] text-[#E83030]',
  }
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black capitalize ${styles[value] || styles.pending}`}>
      {value}
    </span>
  )
}

function IconButton({
  title,
  children,
  onClick,
  disabled,
  danger,
}: {
  title: string
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  danger?: boolean
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-[8px] border ${
        danger ? 'border-rose-200 bg-rose-50 text-rose-600' : 'border-[#C5D8F8] bg-[#E8F0FB] text-[#1A56C4]'
      } disabled:opacity-50`}
    >
      {children}
    </button>
  )
}

function StatCard({ label, value, tone = 'blue' }: { label: string; value: string | number; tone?: 'blue' | 'green' | 'amber' }) {
  const color = {
    blue: 'text-[#1A56C4]',
    green: 'text-[#13855A]',
    amber: 'text-[#B88700]',
  }[tone]
  return (
    <div className="rounded-[8px] border border-[#E2E8F0] bg-white p-4 shadow-sm">
      <p className="text-sm font-bold text-[#58709A]">{label}</p>
      <p className={`mt-2 text-2xl font-black ${color}`}>{value}</p>
    </div>
  )
}

function getErrorMessage(error: unknown) {
  if (typeof error === 'object' && error && 'data' in error) {
    const data = (error as { data?: any }).data
    return data?.message || JSON.stringify(data)
  }
  return error instanceof Error ? error.message : 'Request failed'
}
