import { useState } from 'react'
import { CheckCircle2, Loader2, MessageCircle, AlertCircle } from 'lucide-react'
import { waLink } from '../data/site'

const classes = ['Nursery', 'Play School', 'LKG', 'UKG', ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`)]
const empty = { student: '', dob: '', gender: '', cls: '', parent: '', mobile: '', email: '', prev: '', address: '', message: '', consent: false }

const validate = (v) => {
  const e = {}
  if (!v.student.trim()) e.student = 'Enter the student name'
  if (!v.dob) e.dob = 'Select date of birth'
  if (!v.gender) e.gender = 'Select gender'
  if (!v.cls) e.cls = 'Select the class'
  if (!v.parent.trim()) e.parent = 'Enter parent / guardian name'
  const digits = v.mobile.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.mobile = 'Enter a valid 10-digit Indian mobile number'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter a valid email address'
  if (!v.consent) e.consent = 'Please accept the privacy consent'
  return e
}

const Field = ({ k, label, req, err, children }) => (
  <div>
    <label htmlFor={k} className="mb-1.5 block text-sm font-semibold text-navy">{label}{req && <span className="text-red-600"> *</span>}</label>
    {children}
    {err[k] && <p className="mt-1 text-sm text-red-600">{err[k]}</p>}
  </div>
)

export default function AdmissionForm() {
  const [v, setV] = useState(empty)
  const [err, setErr] = useState({})
  const [state, setState] = useState('idle') // idle | loading | success | error
  const [wa, setWa] = useState('')

  const set = (k) => (e) => { setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }) }

  const submit = async (e) => {
    e.preventDefault()
    const found = validate(v)
    setErr(found)
    if (Object.keys(found).length) { setState('error'); return }
    setState('loading')
    // Backend hook: replace with fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(v) })
    await new Promise((r) => setTimeout(r, 700))
    const text = `Admission Enquiry – Bhavishya High School\nStudent: ${v.student}\nDOB: ${v.dob}\nGender: ${v.gender}\nClass: ${v.cls}\nParent: ${v.parent}\nMobile: ${v.mobile}\nEmail: ${v.email || '-'}\nPrevious School: ${v.prev || '-'}\nAddress: ${v.address || '-'}\nMessage: ${v.message || '-'}`
    const link = waLink(text)
    setWa(link); setState('success')
    window.open(link, '_blank', 'noopener')
  }

  const f = 'w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-ink outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/20'
  if (state === 'success') return (
    <div className="rounded-3xl bg-white p-10 text-center shadow-lg ring-1 ring-navy/10">
      <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
      <h3 className="mt-4 font-heading text-2xl font-extrabold text-navy">Thank you for your enquiry</h3>
      <p className="mx-auto mt-2 max-w-md text-ink/70">WhatsApp should have opened with your details pre-filled. Press send to share them with the school office.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white"><MessageCircle className="h-5 w-5" />Open WhatsApp again</a>
        <button onClick={() => { setV(empty); setState('idle') }} className="rounded-full border border-navy/20 px-6 py-3 font-bold text-navy hover:bg-softblue">New enquiry</button>
      </div>
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-navy/10 sm:p-10">
      {state === 'error' && <div role="alert" className="mb-6 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700"><AlertCircle className="h-5 w-5" />Please correct the highlighted fields and try again.</div>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field err={err} k="student" label="Student Name" req><input id="student" className={f} value={v.student} onChange={set('student')} autoComplete="off" /></Field>
        <Field err={err} k="dob" label="Date of Birth" req><input id="dob" type="date" max={new Date().toISOString().split('T')[0]} className={f} value={v.dob} onChange={set('dob')} /></Field>
        <Field err={err} k="gender" label="Gender" req><select id="gender" className={f} value={v.gender} onChange={set('gender')}><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></Field>
        <Field err={err} k="cls" label="Applying for Class" req><select id="cls" className={f} value={v.cls} onChange={set('cls')}><option value="">Select</option>{classes.map((c) => <option key={c}>{c}</option>)}</select></Field>
        <Field err={err} k="parent" label="Parent Name" req><input id="parent" className={f} value={v.parent} onChange={set('parent')} autoComplete="name" /></Field>
        <Field err={err} k="mobile" label="Mobile Number" req><input id="mobile" type="tel" inputMode="tel" placeholder="10-digit mobile" className={f} value={v.mobile} onChange={set('mobile')} autoComplete="tel" /></Field>
        <Field err={err} k="email" label="Email"><input id="email" type="email" className={f} value={v.email} onChange={set('email')} autoComplete="email" /></Field>
        <Field err={err} k="prev" label="Previous School"><input id="prev" className={f} value={v.prev} onChange={set('prev')} /></Field>
        <div className="sm:col-span-2"><Field err={err} k="address" label="Address"><textarea id="address" rows={2} className={f} value={v.address} onChange={set('address')} /></Field></div>
        <div className="sm:col-span-2"><Field err={err} k="message" label="Additional Message"><textarea id="message" rows={3} className={f} value={v.message} onChange={set('message')} /></Field></div>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-ink/75">
        <input type="checkbox" checked={v.consent} onChange={set('consent')} className="mt-1 h-5 w-5 accent-royal" />
        I agree that Bhavishya High School may contact me regarding this enquiry and use these details only for admission communication.
      </label>
      {err.consent && <p className="mt-1 text-sm text-red-600">{err.consent}</p>}
      <button type="submit" disabled={state === 'loading'} className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-bold text-navy transition hover:bg-[#f2c35e] disabled:opacity-70 sm:w-auto">
        {state === 'loading' ? <><Loader2 className="h-5 w-5 animate-spin" />Submitting…</> : <><MessageCircle className="h-5 w-5" />Submit & Send on WhatsApp</>}
      </button>
    </form>
  )
}
