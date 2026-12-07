import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, FileText, Printer, Upload, X } from 'lucide-react';
import {
  ASSAM_DISTRICTS_SUBDIVISIONS,
  ASSAM_SERVICES,
  type BlockService,
  type CitizenApplication,
  type DevelopmentBlock,
} from '../data/assamBlocksData';

interface ApplyServiceModalProps {
  isOpen: boolean;
  initialService: BlockService | null;
  initialBlock: DevelopmentBlock | null;
  onClose: () => void;
  onSubmitApplication: (application: CitizenApplication) => void;
}

interface UploadedDocument {
  id: string;
  name: string;
  sizeLabel: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ApplyServiceModal({
  isOpen,
  initialService,
  initialBlock,
  onClose,
  onSubmitApplication,
}: ApplyServiceModalProps) {
  const districts = useMemo(
    () => ASSAM_DISTRICTS_SUBDIVISIONS.map((d) => d.district),
    []
  );

  const [selectedServiceId, setSelectedServiceId] = useState(
    initialService?.id ?? ASSAM_SERVICES[0].id
  );
  const [selectedDistrict, setSelectedDistrict] = useState(
    initialBlock?.district ?? districts[0]
  );
  const [applicantName, setApplicantName] = useState('');
  const [mobile, setMobile] = useState('');
  const [remarks, setRemarks] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDocument[]>([]);
  const [confirmedDocs, setConfirmedDocs] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<CitizenApplication | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRecord(null);
    setFormError('');
    setApplicantName('');
    setMobile('');
    setRemarks('');
    setUploadedFiles([]);
    setConfirmedDocs(false);
    setSelectedServiceId(initialService?.id ?? ASSAM_SERVICES[0].id);
    if (initialBlock) {
      setSelectedDistrict(initialBlock.district);
    } else {
      setSelectedDistrict(districts[0]);
    }
  }, [isOpen, initialService, initialBlock, districts]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeService =
    ASSAM_SERVICES.find((s) => s.id === selectedServiceId) ?? ASSAM_SERVICES[0];

  const handleFilesSelected = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const nextFiles: UploadedDocument[] = Array.from(files).map((file, index) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${index}`,
      name: file.name,
      sizeLabel: formatFileSize(file.size),
    }));

    setUploadedFiles((prev) => [...prev, ...nextFiles]);
    e.target.value = '';
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = applicantName.trim();
    const cleanMobile = mobile.replace(/\D/g, '');

    if (cleanName.length < 3) {
      setFormError('Please enter the applicant’s full name (at least 3 characters).');
      return;
    }
    if (cleanMobile.length !== 10) {
      setFormError('Please enter a valid 10-digit mobile number for SMS status alerts.');
      return;
    }
    if (!confirmedDocs) {
      setFormError('Please confirm that you hold the listed supporting documents for inspection.');
      return;
    }

    const now = new Date();
    const formattedToday = now.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const slaDate = new Date(now.getTime() + activeService.slaDays * 86400000).toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }
    );
    const randomSuffix = Math.floor(10000 + Math.random() * 89999);
    const refId = `ASM-BDO-2026-${randomSuffix}`;

    const newApp: CitizenApplication = {
      refId,
      serviceId: activeService.id,
      serviceTitle: activeService.title,
      district: selectedDistrict,
      blockName: `${selectedDistrict} District Office`,
      gramPanchayat: selectedDistrict,
      applicantName: cleanName,
      mobile: `${cleanMobile.slice(0, 5)}-XX${cleanMobile.slice(7)}`,
      aadhaarLast4: 'XXXX',
      submittedDate: formattedToday,
      expectedSlaDate: slaDate,
      status: 'Submitted',
      remarks:
        remarks.trim() ||
        `Queued at ${selectedDistrict} Facilitation Desk for verification.`,
      uploadedDocuments: uploadedFiles.map((f) => f.name),
      timeline: [
        {
          stage: 'Application Logged',
          office: `${selectedDistrict} Portal Desk`,
          status: 'completed',
          date: formattedToday,
          note: `Logged under ${activeService.code} (${activeService.department}).`,
        },
        {
          stage: 'Field Verification',
          office: `${selectedDistrict} Verification Desk`,
          status: 'current',
          date: 'In Progress',
          note: 'Pending document & residency check.',
        },
        {
          stage: 'District Officer Endorsement',
          office: `District Office, ${selectedDistrict}`,
          status: 'pending',
          date: 'Pending',
          note: 'Awaiting verification report.',
        },
        {
          stage: 'Service Delivery',
          office: `${selectedDistrict} / Citizen Portal`,
          status: 'pending',
          date: `Est. ${slaDate}`,
          note: `Statutory SLA: ${activeService.slaDays} working days.`,
        },
      ],
    };

    onSubmitApplication(newApp);
    setSubmittedRecord(newApp);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-stone-200 bg-[#FBF9F5] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-stone-200 bg-[#FBF9F5] px-6 py-4 no-print">
          <div>
            <p className="font-mono text-xs text-stone-500">Assam Citizen Service Request</p>
            <h2 id="apply-modal-title" className="mt-0.5 font-serif text-xl font-semibold text-stone-900">
              {submittedRecord ? 'Application Acknowledgment Receipt' : 'Submit Block Service Application'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application form"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedRecord ? (
          <div className="space-y-6 p-6">
            <div className="flex items-start gap-3 border border-[#14532D]/25 bg-[#14532D]/5 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14532D]" />
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  Request Registered with {submittedRecord.blockName}
                </p>
                <p className="mt-1 text-sm text-stone-700">
                  Use Reference ID{' '}
                  <span className="font-mono font-semibold text-[#14532D] tabular-nums">
                    {submittedRecord.refId}
                  </span>{' '}
                  in the Track Status section anytime to follow field verification progress.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-4 border border-stone-200 bg-white p-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-stone-500">Reference Number</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-stone-900 tabular-nums">
                  {submittedRecord.refId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">Applicant Name</dt>
                <dd className="mt-1 text-sm font-medium text-stone-900">
                  {submittedRecord.applicantName}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-stone-500">Service Applied For</dt>
                <dd className="mt-1 text-sm font-medium text-stone-900">
                  {submittedRecord.serviceTitle}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">District</dt>
                <dd className="mt-1 text-sm text-stone-800">{submittedRecord.district}</dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">Mobile Number</dt>
                <dd className="mt-1 font-mono text-sm text-stone-800 tabular-nums">
                  {submittedRecord.mobile}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">Submitted Date</dt>
                <dd className="mt-1 font-mono text-sm text-stone-800 tabular-nums">
                  {submittedRecord.submittedDate}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-stone-500">Expected SLA Date</dt>
                <dd className="mt-1 font-mono text-sm text-stone-800 tabular-nums">
                  {submittedRecord.expectedSlaDate}
                </dd>
              </div>
              {submittedRecord.uploadedDocuments && submittedRecord.uploadedDocuments.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-stone-500">Uploaded Documents</dt>
                  <dd className="mt-1 text-sm text-stone-800">
                    {submittedRecord.uploadedDocuments.join(', ')}
                  </dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-10 items-center gap-2 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <Printer className="h-4 w-4" />
                <span>Print Receipt</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-10 bg-[#14532D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                Done &amp; Track Application
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 p-6">
            {formError && (
              <div
                role="alert"
                className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
              >
                {formError}
              </div>
            )}

            <div>
              <label htmlFor="service-select" className="block text-sm font-medium text-stone-900">
                Select Service
              </label>
              <select
                id="service-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="mt-1.5 w-full min-h-11 border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-[#14532D] focus:outline-none"
              >
                <option key={activeService.id} value={activeService.id}>
                  {activeService.code} — {activeService.title}
                </option>
              </select>
              <p className="mt-1.5 font-mono text-xs text-stone-500 tabular-nums">
                SLA: {activeService.slaDays} Working Days
              </p>
            </div>

            <div>
              <label htmlFor="district-select" className="block text-sm font-medium text-stone-900">
                District
              </label>
              <select
                id="district-select"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="mt-1.5 w-full min-h-11 border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-[#14532D] focus:outline-none"
              >
                {districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="applicant-name" className="block text-sm font-medium text-stone-900">
                  Applicant Full Name
                </label>
                <input
                  id="applicant-name"
                  type="text"
                  required
                  placeholder="e.g. Pranabjyoti Sarmah"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="mt-1.5 w-full min-h-11 border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="mobile-input" className="block text-sm font-medium text-stone-900">
                  Mobile Number (10 Digits)
                </label>
                <input
                  id="mobile-input"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  placeholder="98640XXXXX"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  className="mt-1.5 w-full min-h-11 border border-stone-300 bg-white px-3.5 py-2 font-mono text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="remarks-input" className="block text-sm font-medium text-stone-900">
                Application Purpose or Existing Scheme ID (Optional)
              </label>
              <textarea
                id="remarks-input"
                rows={2}
                placeholder="Mention existing Job Card / Ration Card / Awaas+ ID or grievance details"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="mt-1.5 w-full border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="upload-documents" className="block text-sm font-medium text-stone-900">
                Upload Documents
              </label>
              <label
                htmlFor="upload-documents"
                className="mt-1.5 flex cursor-pointer items-center justify-between gap-4 border border-dashed border-stone-300 bg-white px-4 py-3.5 transition-colors hover:border-[#14532D] hover:bg-[#14532D]/[0.02]"
              >
                <span className="flex items-center gap-3 text-sm text-stone-700">
                  <Upload className="h-4 w-4 shrink-0 text-[#14532D]" />
                  <span>
                    <span className="font-medium text-stone-900">Choose supporting files</span>{' '}
                    <span className="text-stone-500">(PDF, JPG, PNG)</span>
                  </span>
                </span>
                <span className="border border-stone-300 bg-[#FBF9F5] px-3 py-1.5 text-sm font-medium text-stone-800 whitespace-nowrap shrink-0">
                  Browse Files
                </span>
                <input
                  id="upload-documents"
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={handleFilesSelected}
                  className="sr-only"
                />
              </label>

              {uploadedFiles.length > 0 && (
                <ul className="mt-2.5 space-y-2">
                  {uploadedFiles.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center justify-between gap-3 border border-stone-200 bg-white px-3.5 py-2 text-sm"
                    >
                      <span className="flex min-w-0 items-center gap-2 text-stone-800">
                        <FileText className="h-4 w-4 shrink-0 text-[#14532D]" />
                        <span className="truncate font-medium">{file.name}</span>
                        <span className="font-mono text-xs text-stone-500 tabular-nums shrink-0">
                          ({file.sizeLabel})
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(file.id)}
                        aria-label={`Remove ${file.name}`}
                        className="flex h-7 w-7 shrink-0 items-center justify-center text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border border-stone-200 bg-white p-4">
              <p className="text-sm font-semibold text-stone-800">
                Documents Required for Counter / Field Verification:
              </p>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                {activeService.requiredDocuments.join(' · ')}
              </p>
              <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-sm text-stone-800">
                <input
                  type="checkbox"
                  checked={confirmedDocs}
                  onChange={(e) => setConfirmedDocs(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#14532D]"
                />
                <span>
                  I confirm that the details entered are accurate and I hold the listed supporting
                  documents for Gram Panchayat / Block inspection.
                </span>
              </label>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-stone-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-10 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-10 bg-[#14532D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
