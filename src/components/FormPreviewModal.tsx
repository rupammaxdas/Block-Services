import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  FileText,
  Printer,
  X,
} from 'lucide-react';
import type { AvailableForm } from '../data/assamBlocksData';

interface FormPreviewModalProps {
  form: AvailableForm | null;
  onClose: () => void;
  onFillOnline: (form: AvailableForm) => void;
}

export function FormPreviewModal({ form, onClose, onFillOnline }: FormPreviewModalProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'checklist'>('pdf');

  useEffect(() => {
    if (!form) return;
    setViewMode(form.pdfUrl ? 'pdf' : 'checklist');
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [form, onClose]);

  if (!form) return null;

  const handleDownloadTxt = () => {
    const content = [
      'GOVERNMENT OF ASSAM — BLOCK & DISTRICT CITIZEN SERVICES',
      'OFFICIAL CITIZEN APPLICATION PROFORMA',
      '================================================================',
      `Form Code       : ${form.formCode}`,
      `Form Title      : ${form.title}`,
      `Department      : ${form.department}`,
      `Submission Desk : ${form.submissionDesk}`,
      '',
      '1. JURISDICTION & APPLICANT PARTICULARS',
      '----------------------------------------------------------------',
      'District                     : _______________________________',
      'Development Block            : _______________________________',
      'Gram Panchayat / Ward        : _______________________________',
      'Revenue Village / Post       : _______________________________',
      'Applicant Full Name          : _______________________________',
      'Father / Spouse Name         : _______________________________',
      'Mobile Number (10 digits)    : _______________________________',
      'Aadhaar Number (Last 4)      : XXXX-XXXX-____',
      '',
      '2. SCHEME-SPECIFIC DETAILS',
      '----------------------------------------------------------------',
      ...form.formFields.map((field, i) => `${i + 1}. ${field}: _________________________________`),
      '',
      '3. REQUIRED ENCLOSURES CHECKLIST',
      '----------------------------------------------------------------',
      ...form.enclosures.map((item) => `[ ] ${item}`),
      '',
      '4. DECLARATION & SIGNATURES',
      '----------------------------------------------------------------',
      'I hereby declare that the particulars furnished above are true to',
      'the best of my knowledge and belief.',
      '',
      'Date: _______________      Signature / Thumb Impression of Applicant',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${form.formCode.toLowerCase()}_assam_form.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadOriginalPdf = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (!form.pdfUrl) return;
    event.preventDefault();
    const filename = form.downloadFileName ?? `${form.formCode}.pdf`;
    try {
      const response = await fetch(form.pdfUrl);
      if (!response.ok) throw new Error('PDF fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = form.pdfUrl;
      fallbackLink.download = filename;
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }
  };

  const showingPdf = Boolean(form.pdfUrl) && viewMode === 'pdf';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-preview-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-stone-200 bg-[#FBF9F5] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-stone-200 bg-[#FBF9F5] px-6 py-4 no-print">
          <div>
            <p className="font-mono text-xs text-stone-500 tabular-nums">
              {form.formCode} · {form.department} · {form.pages}{' '}
              {form.pages === 1 ? 'Page' : 'Pages'}
            </p>
            <h2
              id="form-preview-title"
              className="mt-1 font-serif text-xl font-semibold text-stone-900 sm:text-2xl"
            >
              {form.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {form.pdfUrl && (
            <div className="flex flex-wrap items-center justify-between gap-3 no-print">
              <div
                role="tablist"
                aria-label="Form view mode"
                className="inline-flex items-center gap-1 border border-stone-200 bg-[#F3EFE7] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'pdf'}
                  onClick={() => setViewMode('pdf')}
                  className={`min-h-9 px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'pdf'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Official PDF Form
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'checklist'}
                  onClick={() => setViewMode('checklist')}
                  className={`min-h-9 px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'checklist'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Enclosures &amp; Fields Checklist
                </button>
              </div>

              <a
                href={form.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Open PDF in New Tab</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          {showingPdf && form.pdfUrl ? (
            <div className="border border-stone-300 bg-white">
              <iframe
                src={form.pdfUrl}
                title={form.title}
                className="h-[540px] w-full border-0 bg-stone-100"
              />
            </div>
          ) : (
            <div className="border border-stone-300 bg-white p-6">
              <div className="border-b border-stone-200 pb-4 text-center">
                <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
                  Government of Assam · Citizen Proforma
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-stone-900">
                  {form.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-stone-600 tabular-nums">
                  Form {form.formCode} · Submit at: {form.submissionDesk}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  'District',
                  'Development Block / Circle Office',
                  'Gram Panchayat / Ward / Mouza',
                  'Revenue Village & PIN Code',
                  'Applicant Full Name',
                  'Father / Mother / Spouse Name',
                  'Mobile Number (10 Digits)',
                  'Aadhaar Number (Last 4 Digits)',
                ].map((label) => (
                  <div key={label} className="border-b border-stone-200 pb-2">
                    <span className="block text-xs text-stone-500">{label}</span>
                    <span className="mt-2 block h-4" />
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold text-stone-800">
                  Form Particulars to Complete
                </p>
                <div className="mt-3 space-y-3">
                  {form.formFields.map((field, index) => (
                    <div key={field} className="border-b border-stone-200 pb-2">
                      <span className="block text-sm text-stone-700">
                        <span className="font-mono text-stone-400 tabular-nums">
                          {String(index + 1).padStart(2, '0')}.
                        </span>{' '}
                        {field}
                      </span>
                      <span className="mt-2 block h-4" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-stone-800">
                  <FileText className="h-4 w-4 text-[#14532D]" />
                  <span>Mandatory Supporting Enclosures</span>
                </p>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {form.enclosures.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-stone-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-stone-200 pt-5 text-xs text-stone-500 sm:grid-cols-2">
                <div>
                  <p className="h-8 border-b border-dashed border-stone-300" />
                  <p className="mt-1.5">Applicant Signature / Thumb Impression &amp; Date</p>
                </div>
                <div>
                  <p className="h-8 border-b border-dashed border-stone-300" />
                  <p className="mt-1.5">Gaon Burah / GP Secretary &amp; BDO / Circle Seal</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-white px-6 py-4 no-print">
          <div className="flex flex-wrap items-center gap-2.5">
            {form.pdfUrl ? (
              <a
                href={form.pdfUrl}
                download={form.downloadFileName ?? true}
                onClick={handleDownloadOriginalPdf}
                className="inline-flex min-h-10 items-center gap-2 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <Download className="h-4 w-4" />
                <span>Download Original PDF</span>
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-10 items-center gap-2 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print Blank Form</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex min-h-10 items-center gap-2 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Proforma (.txt)</span>
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => onFillOnline(form)}
            className="inline-flex min-h-10 items-center gap-2 bg-[#14532D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <span>Fill &amp; Submit Online</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
