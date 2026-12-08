import { lazy, Suspense, useEffect, useMemo, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Download,
  FileText,
  Menu,
  Printer,
  Search,
  X,
} from 'lucide-react';

const ApplyServiceModal = lazy(() =>
  import('./components/ApplyServiceModal').then((m) => ({ default: m.ApplyServiceModal }))
);
const FormPreviewModal = lazy(() =>
  import('./components/FormPreviewModal').then((m) => ({ default: m.FormPreviewModal }))
);
import {
  ASSAM_SERVICES,
  AVAILABLE_FORMS,
  FORM_CATEGORIES,
  INITIAL_APPLICATIONS,
  type ApplicationStatus,
  type AvailableForm,
  type BlockService,
  type CitizenApplication,
  type FormCategory,
} from './data/assamBlocksData';

const STORAGE_KEY = 'block_services_assam_applications_v1';

function loadStoredApplications(): CitizenApplication[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APPLICATIONS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fall back to initial seeded applications if storage is unavailable
  }
  return INITIAL_APPLICATIONS;
}

export default function App() {
  const [applications, setApplications] = useState<CitizenApplication[]>(loadStoredApplications);

  // Tracker state
  const [trackerQuery, setTrackerQuery] = useState('');
  const [trackerStatusFilter, setTrackerStatusFilter] = useState<'All' | ApplicationStatus>('All');

  // Available Forms state
  const [formCategory, setFormCategory] = useState<'All Forms' | FormCategory>('All Forms');
  const [formQuery, setFormQuery] = useState('');
  const [previewForm, setPreviewForm] = useState<AvailableForm | null>(null);

  // Modals & Mobile menu
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyInitialService, setApplyInitialService] = useState<BlockService | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    } catch {
      // Ignore storage quota errors
    }
  }, [applications]);

  const filteredForms = useMemo(() => {
    const q = formQuery.trim().toLowerCase();
    return AVAILABLE_FORMS.filter((frm) => {
      const matchesCategory = formCategory === 'All Forms' || frm.category === formCategory;
      const matchesQuery =
        !q ||
        frm.title.toLowerCase().includes(q) ||
        frm.formCode.toLowerCase().includes(q) ||
        frm.department.toLowerCase().includes(q) ||
        frm.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [formCategory, formQuery]);

  const openApplyModal = (service: BlockService | null = null) => {
    setPreviewForm(null);
    setApplyInitialService(service);
    setApplyModalOpen(true);
  };

  const handleFillFormOnline = (form: AvailableForm) => {
    const matchedService =
      ASSAM_SERVICES.find((srv) => srv.id === form.serviceId) ?? ASSAM_SERVICES[0];
    openApplyModal(matchedService);
  };

  const handleApplicationSubmitted = (newApp: CitizenApplication) => {
    setApplications((prev) => [newApp, ...prev]);
    setTrackerQuery('');
    setTrackerStatusFilter('All');
  };

  const handleDownloadOriginalPdf = async (
    event: MouseEvent<HTMLAnchorElement>,
    form: AvailableForm
  ) => {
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

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Bar Contract: Exactly 3 zones (Brand Wordmark, Nav Links, 1 Primary CTA) */}
      <header className="border-b border-stone-200 bg-[#FBF9F5] no-print">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4">
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
          >
            Block Services
          </a>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://edistrict.assam.gov.in/eDistrict/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[40px] w-[140px] items-center bg-[#af00ff] pt-[10px] pr-[20px] pb-[10px] pl-[20px] text-sm font-medium text-[#ffffff] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Track Status
            </a>
            <a
              href="https://eforms.assam.gov.in/SPP/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center bg-[#05c04d] px-4 py-2 text-sm font-medium text-[#ff0000] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              Apply for Service
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-stone-200 bg-white text-stone-800 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-stone-200 bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-stone-700">
              <a
                href="https://edistrict.assam.gov.in/eDistrict/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#14532D]"
              >
                Track Status
              </a>
              <a
                href="#forms"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#14532D]"
              >
                Available Forms
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Track Application Status & Verification */}
        <section id="track" className="border-b border-stone-200 bg-[#F3EFE7]/50 py-14 lg:py-16 no-print">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-stone-900 text-balance sm:text-3xl">
                  Track Application Status &amp; Verification
                </h2>
              </div>

              <div className="relative w-full lg:w-96">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="search"
                  value={trackerQuery}
                  onChange={(e) => setTrackerQuery(e.target.value)}
                  aria-label="Search by Reference ID or applicant name"
                  placeholder="Enter Reference ID (e.g. ASM-BDO-2026-41082)"
                  className="h-10 w-full border border-stone-300 bg-white pl-9 pr-3 font-mono text-sm text-stone-900 placeholder:font-sans placeholder:text-sm placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none"
                />
              </div>
            </div>

            {/* Status Filter Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Application status filter"
                className="flex flex-wrap items-center gap-1.5 border border-stone-200 bg-white p-1"
              >
                {(
                  [
                    'All',
                    'Submitted',
                    'Field Verification',
                    'Approved & Issued',
                    'Action Required',
                  ] as const
                ).map((st) => {
                  const active = trackerStatusFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTrackerStatusFilter(st)}
                      className={`min-h-9 px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#14532D] text-white'
                          : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Available Forms */}
        <section id="forms" className="py-14 lg:py-16 no-print">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-stone-900 text-balance sm:text-3xl">
                  Available Forms
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-stone-600">
                  Preview blank printable proformas, review mandatory enclosures, or submit
                  directly online to your Gram Panchayat and Block Development Office.
                </p>
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                />
                <input
                  type="search"
                  value={formQuery}
                  onChange={(e) => setFormQuery(e.target.value)}
                  aria-label="Search available forms by title or code"
                  placeholder="Search forms (e.g. PRD-FORM-A1, PRC, Ration)..."
                  className="h-10 w-full border border-stone-300 bg-white pl-9 pr-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none"
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Form categories"
                className="flex flex-wrap items-center gap-1.5 border border-stone-200 bg-[#F3EFE7] p-1.5"
              >
                {FORM_CATEGORIES.map((category) => {
                  const isActive = formCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFormCategory(category)}
                      className={`min-h-10 px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                        isActive
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono text-sm text-stone-500 tabular-nums">
                Showing {filteredForms.length} of {AVAILABLE_FORMS.length} Official Forms
              </p>
            </div>

            {filteredForms.length === 0 ? (
              <div className="mt-8 border border-stone-200 bg-white p-10 text-center">
                <p className="text-base font-medium text-stone-900">
                  No forms matched “{formQuery}”
                </p>
                <p className="mt-1 text-sm text-stone-600">
                  Reset filters or search by form code or title such as PRC, Caste, Income,
                  Bakijai, or Non Encumbrance.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormCategory('All Forms');
                    setFormQuery('');
                  }}
                  className="mt-4 min-h-10 border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 whitespace-nowrap shrink-0"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredForms.map((frm) => (
                  <article
                    key={frm.id}
                    className="flex flex-col justify-between border border-stone-200 bg-white p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono font-medium text-[#14532D] tabular-nums">
                          {frm.formCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{frm.department}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {frm.pages} {frm.pages === 1 ? 'Page' : 'Pages'}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-serif text-xl font-semibold text-stone-900">
                        {frm.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        {frm.description}
                      </p>

                      <dl className="mt-4 border-t border-stone-100 pt-3 text-sm text-stone-600">
                        <div className="flex flex-wrap gap-1.5">
                          <dt className="font-medium text-stone-800">Submission Desk:</dt>
                          <dd>{frm.submissionDesk}</dd>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          <dt className="font-medium text-stone-800">Enclosures:</dt>
                          <dd className="font-mono tabular-nums">
                            {frm.enclosures.length} required documents
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-stone-100 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {!frm.pdfUrl && (
                          <button
                            type="button"
                            onClick={() => setPreviewForm(frm)}
                            className="inline-flex min-h-10 items-center gap-2 border border-stone-300 bg-[#FBF9F5] px-3.5 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                          >
                            <Printer className="h-4 w-4" />
                            <span>Preview &amp; Print</span>
                          </button>
                        )}

                        {frm.pdfUrl && (
                          <a
                            href={frm.pdfUrl}
                            download={frm.downloadFileName ?? true}
                            onClick={(e) => handleDownloadOriginalPdf(e, frm)}
                            className="inline-flex min-h-10 items-center gap-1.5 border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                          >
                            <Download className="h-4 w-4" />
                            <span>Download</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleFillFormOnline(frm)}
                        className="inline-flex min-h-10 items-center gap-1.5 border border-[#14532D] bg-white px-4 py-2 text-sm font-medium text-[#14532D] transition-colors hover:bg-[#14532D] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                      >
                        <FileText className="h-4 w-4" />
                        <span>Fill Online</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Suspense fallback={null}>
        {previewForm && (
          <FormPreviewModal
            form={previewForm}
            onClose={() => setPreviewForm(null)}
            onFillOnline={handleFillFormOnline}
          />
        )}

        {applyModalOpen && (
          <ApplyServiceModal
            isOpen={applyModalOpen}
            initialService={applyInitialService}
            initialBlock={null}
            onClose={() => setApplyModalOpen(false)}
            onSubmitApplication={handleApplicationSubmitted}
          />
        )}
      </Suspense>
    </div>
  );
}
