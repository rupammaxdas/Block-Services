import type { ApplicationStatus, CitizenApplication } from '../data/assamBlocksData';

const SAFE_LOCAL_PDF_REGEX = /^\.\/assets\/aistudio\/[A-Za-z0-9_.-]+\.pdf$/;
const ALLOWED_UPLOAD_EXTENSIONS = new Set(['.pdf', '.jpg', '.jpeg', '.png']);
const ALLOWED_UPLOAD_MIME_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png']);
const MAX_UPLOAD_FILE_BYTES = 10 * 1024 * 1024; // 10 MB per file
const MAX_UPLOAD_FILE_COUNT = 10;
const MAX_STORAGE_BYTES = 512 * 1024; // 512 KB
const MAX_STORED_RECORDS = 100;

const VALID_STATUSES: ReadonlySet<ApplicationStatus> = new Set([
  'Submitted',
  'Field Verification',
  'Approved & Issued',
  'Action Required',
]);

export function isSafeLocalPdfPath(url: string | undefined | null): url is string {
  if (typeof url !== 'string') return false;
  if (url.includes('..') || url.includes('//')) return false;
  return SAFE_LOCAL_PDF_REGEX.test(url);
}

export function sanitizeDownloadFilename(filename: string | undefined, fallback = 'document.pdf'): string {
  const base = (filename ?? fallback)
    .replace(/[/\\]/g, '_')
    .replace(/\.\.+/g, '.')
    .replace(/[\u0000-\u001F\u007F<>:"|?*]/g, '')
    .trim();
  return base.length > 0 ? base.slice(0, 140) : fallback;
}

export async function downloadLocalPdfSafely(
  pdfUrl: string | undefined,
  downloadFileName?: string,
  fallbackCode = 'form'
): Promise<void> {
  if (!isSafeLocalPdfPath(pdfUrl)) {
    return;
  }

  const filename = sanitizeDownloadFilename(downloadFileName, `${fallbackCode}.pdf`);

  try {
    const response = await fetch(pdfUrl, {
      method: 'GET',
      credentials: 'same-origin',
      redirect: 'error',
    });
    if (!response.ok) {
      throw new Error('PDF fetch failed');
    }
    const contentType = (response.headers.get('content-type') ?? '').toLowerCase();
    if (
      contentType &&
      !contentType.includes('application/pdf') &&
      !contentType.includes('application/octet-stream')
    ) {
      throw new Error('Unexpected content type for PDF download');
    }

    const buffer = await response.arrayBuffer();
    const pdfBlob = new Blob([buffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    const fallbackLink = document.createElement('a');
    fallbackLink.href = pdfUrl;
    fallbackLink.download = filename;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener noreferrer';
    fallbackLink.referrerPolicy = 'no-referrer';
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
  }
}

export function sanitizeTextInput(value: string, maxLength = 300, allowNewlines = false): string {
  const cleaned = allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return cleaned.trim().slice(0, maxLength);
}

export interface ValidatedUploadFile {
  id: string;
  name: string;
  sizeLabel: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateUploadedFiles(
  files: FileList | File[],
  existingCount: number
): { accepted: ValidatedUploadFile[]; error: string | null } {
  const fileArray = Array.from(files);
  if (existingCount + fileArray.length > MAX_UPLOAD_FILE_COUNT) {
    return {
      accepted: [],
      error: `You can attach at most ${MAX_UPLOAD_FILE_COUNT} supporting documents per application.`,
    };
  }

  const accepted: ValidatedUploadFile[] = [];
  for (let i = 0; i < fileArray.length; i += 1) {
    const file = fileArray[i];
    const safeName = sanitizeDownloadFilename(file.name, `document_${i + 1}`);
    const dotIndex = safeName.lastIndexOf('.');
    const ext = dotIndex >= 0 ? safeName.slice(dotIndex).toLowerCase() : '';

    if (!ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
      return {
        accepted: [],
        error: `Unsupported file format for "${safeName}". Only PDF, JPG, and PNG files are allowed.`,
      };
    }

    if (file.type && !ALLOWED_UPLOAD_MIME_TYPES.has(file.type.toLowerCase())) {
      return {
        accepted: [],
        error: `Unsupported file content type for "${safeName}". Only PDF, JPG, and PNG files are allowed.`,
      };
    }

    if (file.size <= 0) {
      return {
        accepted: [],
        error: `File "${safeName}" appears to be empty.`,
      };
    }

    if (file.size > MAX_UPLOAD_FILE_BYTES) {
      return {
        accepted: [],
        error: `File "${safeName}" exceeds the 10 MB per-file limit.`,
      };
    }

    accepted.push({
      id: `${safeName}-${file.size}-${Date.now()}-${i}`,
      name: safeName,
      sizeLabel: formatFileSize(file.size),
    });
  }

  return { accepted, error: null };
}

export function generateSecureReferenceId(): string {
  let randomFiveDigits = 10000;
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    randomFiveDigits = 10000 + (arr[0] % 90000);
  } else {
    randomFiveDigits = 10000 + Math.floor(Math.random() * 90000);
  }
  return `ASM-BDO-2026-${randomFiveDigits}`;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function isValidCitizenApplication(item: unknown): item is CitizenApplication {
  if (!isPlainRecord(item)) return false;
  if (
    typeof item.refId !== 'string' ||
    typeof item.serviceId !== 'string' ||
    typeof item.serviceTitle !== 'string' ||
    typeof item.district !== 'string' ||
    typeof item.blockName !== 'string' ||
    typeof item.gramPanchayat !== 'string' ||
    typeof item.applicantName !== 'string' ||
    typeof item.mobile !== 'string' ||
    typeof item.aadhaarLast4 !== 'string' ||
    typeof item.submittedDate !== 'string' ||
    typeof item.expectedSlaDate !== 'string' ||
    typeof item.remarks !== 'string' ||
    typeof item.status !== 'string' ||
    !VALID_STATUSES.has(item.status as ApplicationStatus)
  ) {
    return false;
  }

  if (!Array.isArray(item.timeline)) return false;
  if (
    item.uploadedDocuments !== undefined &&
    (!Array.isArray(item.uploadedDocuments) ||
      !item.uploadedDocuments.every((doc) => typeof doc === 'string'))
  ) {
    return false;
  }

  return true;
}

export function parseStoredApplications(
  raw: string | null,
  fallback: CitizenApplication[]
): CitizenApplication[] {
  if (!raw || raw.length > MAX_STORAGE_BYTES) {
    return fallback;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return fallback;
    }
    const sanitized = parsed.filter(isValidCitizenApplication).slice(0, MAX_STORED_RECORDS);
    return sanitized.length > 0 ? sanitized : fallback;
  } catch {
    return fallback;
  }
}
