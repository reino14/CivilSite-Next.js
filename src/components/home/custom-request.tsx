'use client';

import { useRef, useState } from 'react';
import {
  Target,
  Code2,
  Zap,
  Send,
  MessageCircle,
  UploadCloud,
  ShieldCheck,
  Lock,
  X,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';

/* ---------------------------------------------------
   Config — ganti nomor WhatsApp & opsi dropdown sesuai kebutuhan
--------------------------------------------------- */

const WHATSAPP_NUMBER = '19295550123'; // format internasional tanpa +, spasi, atau tanda kurung

const templateTypeOptions = ['Engineering Calculator', 'CAD / 3D Model', 'Project Document', 'Other'];
const requiredFormatOptions = ['Excel (.xlsx)', 'AutoCAD (.dwg)', 'SketchUp (.skp)', 'Word (.docx)', 'PDF (.pdf)', 'Other'];
const budgetRangeOptions = ['Under $50', '$50 - $150', '$150 - $300', '$300+', 'Not sure yet'];

const MAX_FILE_SIZE_MB = 20;

const sidebarItems = [
  { icon: Target, title: 'Tailored to your workflow', description: 'Built around your project needs and working style.' },
  { icon: Code2, title: 'Code-aware templates', description: 'Clean, standards-compliant files ready to use.' },
  { icon: Zap, title: 'Fast response', description: 'Quick turnaround and clear communication.' },
];

const bottomTrust = [
  { icon: ShieldCheck, label: 'Trusted by 50+ civil engineers' },
  { icon: Lock, label: 'Secure. Confidential.' },
  { icon: Target, label: 'Delivering accuracy. Saving you time.' },
];

interface FormState {
  name: string;
  contact: string;
  templateType: string;
  requiredFormat: string;
  projectUseCase: string;
  deadline: string;
  budgetRange: string;
  notes: string;
}

const initialForm: FormState = {
  name: '',
  contact: '',
  templateType: '',
  requiredFormat: '',
  projectUseCase: '',
  deadline: '',
  budgetRange: '',
  notes: '',
};

export default function CustomRequest({
  onSubmit,
}: {
  onSubmit?: (data: FormState & { files: File[] }) => void;
}) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = incoming.filter((f) => f.size > MAX_FILE_SIZE_MB * 1024 * 1024);
    const ok = incoming.filter((f) => f.size <= MAX_FILE_SIZE_MB * 1024 * 1024);

    setFileError(tooBig.length > 0 ? `${tooBig.map((f) => f.name).join(', ')} melebihi ${MAX_FILE_SIZE_MB}MB dan tidak ditambahkan.` : '');
    setFiles((prev) => [...prev, ...ok]);
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.contact.trim()) next.contact = 'Contact is required';
    if (!form.templateType) next.templateType = 'Please select a template type';
    if (!form.requiredFormat) next.requiredFormat = 'Please select a required format';
    if (!form.projectUseCase.trim()) next.projectUseCase = 'Please describe your project';
    if (!form.deadline) next.deadline = 'Please select a deadline';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit?.({ ...form, files });
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialForm);
    setFiles([]);
    setErrors({});
    setSubmitted(false);
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Civsite Studio, I'd like to request a custom template.\n\nName: ${form.name || '-'}\nTemplate Type: ${form.templateType || '-'}\nProject: ${form.projectUseCase || '-'}`,
  )}`;

  const inputClass = (field: keyof FormState) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm text-[#04152F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
      errors[field] ? 'border-red-400' : 'border-slate-200 focus:border-blue-500'
    }`;

  return (
    <section className="bg-[#04152F] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Custom Request<span className="text-blue-500">.</span>
          </h1>
          <p className="mt-3 text-slate-300">Tell us what you need and we&apos;ll build a tailored template for your project.</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px] lg:items-start">
          {/* Form card */}
          <div className="rounded-3xl bg-white p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 size={48} className="text-green-600" />
                <h3 className="mt-4 text-xl font-bold text-[#04152F]">Request received!</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  Thanks, {form.name || 'there'}. Our team will get back to you within 1 business day.
                </p>
                <button
                  onClick={handleReset}
                  className="mt-6 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#04152F] transition hover:bg-slate-50"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    className={inputClass('name')}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Contact (Email / WhatsApp) *</label>
                  <input
                    value={form.contact}
                    onChange={(e) => updateField('contact', e.target.value)}
                    placeholder="Email or WhatsApp number"
                    className={inputClass('contact')}
                  />
                  {errors.contact && <p className="mt-1 text-xs text-red-500">{errors.contact}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Template Type *</label>
                  <div className="relative">
                    <select
                      value={form.templateType}
                      onChange={(e) => updateField('templateType', e.target.value)}
                      className={`${inputClass('templateType')} appearance-none pr-9`}
                    >
                      <option value="">Select template type</option>
                      {templateTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                  {errors.templateType && <p className="mt-1 text-xs text-red-500">{errors.templateType}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Required Format *</label>
                  <div className="relative">
                    <select
                      value={form.requiredFormat}
                      onChange={(e) => updateField('requiredFormat', e.target.value)}
                      className={`${inputClass('requiredFormat')} appearance-none pr-9`}
                    >
                      <option value="">Select format</option>
                      {requiredFormatOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                  {errors.requiredFormat && <p className="mt-1 text-xs text-red-500">{errors.requiredFormat}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Project / Use Case *</label>
                  <input
                    value={form.projectUseCase}
                    onChange={(e) => updateField('projectUseCase', e.target.value)}
                    placeholder="Briefly describe your project"
                    className={inputClass('projectUseCase')}
                  />
                  {errors.projectUseCase && <p className="mt-1 text-xs text-red-500">{errors.projectUseCase}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Deadline *</label>
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) => updateField('deadline', e.target.value)}
                    className={inputClass('deadline')}
                  />
                  {errors.deadline && <p className="mt-1 text-xs text-red-500">{errors.deadline}</p>}
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Budget Range</label>
                  <div className="relative">
                    <select
                      value={form.budgetRange}
                      onChange={(e) => updateField('budgetRange', e.target.value)}
                      className={`${inputClass('budgetRange')} appearance-none pr-9`}
                    >
                      <option value="">Select budget range</option>
                      {budgetRangeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center justify-between text-sm font-semibold text-[#04152F]">
                    <span>Notes / Request Details</span>
                    <span className="text-xs font-normal text-slate-400">{form.notes.length}/500</span>
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value.slice(0, 500))}
                    maxLength={500}
                    rows={1}
                    placeholder="Describe your requirements, key features, or any specific details..."
                    className={`${inputClass('notes')} resize-none`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-[#04152F]">Upload Files / References (Optional)</label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      addFiles(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed p-6 text-center transition ${
                      isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <UploadCloud size={22} className="text-blue-500" />
                    <p className="text-sm font-medium text-[#04152F]">Drag &amp; drop files here or click to upload</p>
                    <p className="text-xs text-slate-400">PDF, DWG, XLSX, DOCX, Images (Max {MAX_FILE_SIZE_MB}MB each)</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      hidden
                      accept=".pdf,.dwg,.xlsx,.docx,image/*"
                      onChange={(e) => addFiles(e.target.files)}
                    />
                  </div>
                  {fileError && <p className="mt-1.5 text-xs text-red-500">{fileError}</p>}

                  {files.length > 0 && (
                    <ul className="mt-3 space-y-1.5">
                      {files.map((file, idx) => (
                        <li key={`${file.name}-${idx}`} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                          <span className="truncate">{file.name}</span>
                          <button type="button" onClick={() => removeFile(idx)} aria-label="Remove file">
                            <X size={14} className="text-slate-400 hover:text-slate-600" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                  <button
                    type="submit"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    <Send size={16} />
                    Send Request
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-[#04152F] transition hover:bg-slate-50"
                  >
                    <MessageCircle size={16} className="text-green-600" />
                    Chat on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col">
            {sidebarItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className={`flex items-start gap-4 py-5 ${idx > 0 ? 'border-t border-white/10' : ''}`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-blue-400/40 bg-blue-500/10 text-blue-400">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom trust bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-8 sm:flex-row sm:justify-center sm:gap-0 sm:divide-x sm:divide-white/10">
          {bottomTrust.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-2 px-6 text-sm text-slate-300">
                <Icon size={16} className="text-blue-400" />
                {item.label}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}