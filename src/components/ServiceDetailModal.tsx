import { useEffect } from 'react';
import { ArrowRight, Check, Clock, FileText, X } from 'lucide-react';
import type { BlockService } from '../data/assamBlocksData';

interface ServiceDetailModalProps {
  service: BlockService | null;
  onClose: () => void;
  onApply: (service: BlockService) => void;
}

export function ServiceDetailModal({ service, onClose, onApply }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-stone-200 bg-[#FBF9F5] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-stone-200 bg-[#FBF9F5] px-6 py-5">
          <div>
            <p className="font-mono text-xs text-stone-500 tabular-nums">
              {service.code} · {service.category} · {service.department}
            </p>
            <h2
              id="service-modal-title"
              className="mt-1.5 font-serif text-2xl font-semibold text-stone-900 text-balance"
            >
              {service.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <p className="text-base leading-relaxed text-stone-700">{service.summary}</p>

          <dl className="grid grid-cols-1 gap-4 border-y border-stone-200 py-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-stone-500">Statutory SLA</dt>
              <dd className="mt-1 flex items-center gap-1.5 font-mono text-sm font-medium text-stone-900 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#14532D]" />
                {service.slaDays} Working Days
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">Official Fee</dt>
              <dd className="mt-1 font-mono text-sm font-medium text-stone-900 tabular-nums">
                {service.feeInr === 0 ? '₹0 (Free Service)' : `₹${service.feeInr} Statutory Fee`}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-stone-500">Delivery Channel</dt>
              <dd className="mt-1 text-sm font-medium text-stone-900">{service.deliveryMode}</dd>
            </div>
          </dl>

          <div>
            <h3 className="text-sm font-semibold text-stone-900">Eligibility Criteria</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-700">{service.eligibility}</p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-900">
              <FileText className="h-4 w-4 text-[#14532D]" />
              Required Supporting Documents
            </h3>
            <ul className="mt-2.5 divide-y divide-stone-200 border border-stone-200 bg-white">
              {service.requiredDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-3 px-4 py-2.5 text-sm text-stone-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-stone-900">Block Verification Workflow</h3>
            <ol className="mt-2.5 space-y-2.5">
              {service.workflowSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm text-stone-700">
                  <span className="mt-0.5 font-mono text-xs font-medium text-[#14532D] tabular-nums">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 bg-white px-6 py-4">
          <span className="text-xs text-stone-500">
            Endorsed under Assam Right to Public Services (ARTPS) guidelines
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-10 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onApply(service)}
              className="inline-flex min-h-10 items-center gap-2 bg-[#14532D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#166534] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <span>Apply for Service</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
