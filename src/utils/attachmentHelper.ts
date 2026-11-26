export interface ProcessedAttachment {
  attachmentName: string;
  attachmentMime: string;
  attachmentSize: number;
  attachmentData?: string;
  copiedText?: string;
  notice?: string;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(blob);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('Invalid image'));
    img.onload = () => resolve(img);
    img.src = src;
  });
}

export async function compressImageToDataUrl(
  file: Blob,
  maxChars = 75000
): Promise<string> {
  const rawUrl = await readBlobAsDataUrl(file);
  const img = await loadImageElement(rawUrl);

  const attempts: Array<{ maxDim: number; quality: number }> = [
    { maxDim: 560, quality: 0.78 },
    { maxDim: 440, quality: 0.68 },
    { maxDim: 340, quality: 0.56 },
    { maxDim: 260, quality: 0.48 },
    { maxDim: 200, quality: 0.42 },
  ];

  for (const { maxDim, quality } of attempts) {
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;
    ctx.drawImage(img, 0, 0, width, height);
    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (dataUrl.length <= maxChars) {
      return dataUrl;
    }
  }

  // Final guaranteed ultra-compact fallback
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = Math.max(1, Math.round((img.height / Math.max(1, img.width)) * 160));
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.35).slice(0, maxChars);
  }
  throw new Error('Could not compress image');
}

const TEXT_EXTENSIONS = /\.(txt|csv|json|md|html|htm|xml|log|yaml|yml|tsv)$/i;

export async function processSelectedFile(file: File): Promise<ProcessedAttachment> {
  const cleanName = (file.name || `photo_${Date.now()}.jpg`).trim().slice(0, 140);
  const cleanMime = (file.type || 'application/octet-stream').trim().slice(0, 80);
  const cleanSize = Math.min(5242880, Math.max(0, Math.round(file.size)));

  if (cleanMime.startsWith('image/')) {
    const compressedUrl = await compressImageToDataUrl(file, 75000);
    return {
      attachmentName: cleanName,
      attachmentMime: 'image/jpeg',
      attachmentSize: cleanSize,
      attachmentData: compressedUrl,
    };
  }

  const isTextLike = cleanMime.startsWith('text/') || TEXT_EXTENSIONS.test(cleanName);
  let copiedText: string | undefined;

  if (isTextLike) {
    try {
      const textContent = await file.text();
      const trimmed = textContent.trim().slice(0, 1450);
      if (trimmed) {
        copiedText = trimmed;
      }
    } catch {
      // ignore
    }
  }

  if (file.size <= 55000) {
    const dataUrl = await readBlobAsDataUrl(file);
    if (dataUrl.length <= 78000) {
      return {
        attachmentName: cleanName,
        attachmentMime: cleanMime,
        attachmentSize: cleanSize,
        attachmentData: dataUrl,
        copiedText,
      };
    }
  }

  return {
    attachmentName: cleanName,
    attachmentMime: cleanMime,
    attachmentSize: cleanSize,
    copiedText:
      copiedText ||
      `ফাইল সংযুক্ত: ${cleanName} (${formatBytes(file.size)})`,
    notice:
      'ফাইলটি ৫৫KB-এর বড় হওয়ায় এর তথ্য/টেক্সট শেয়ার করা হচ্ছে (৫৫KB-এর ছোট ফাইল বা যেকোনো ছবি সরাসরি পাঠানো যাবে)।',
  };
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function copyImageDataUrlToClipboard(dataUrl: string): Promise<boolean> {
  try {
    if (navigator.clipboard && 'write' in navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      const img = await loadImageElement(dataUrl);
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const pngBlob: Blob | null = await new Promise((res) =>
          canvas.toBlob((b) => res(b), 'image/png')
        );
        if (pngBlob) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })]);
          return true;
        }
      }
    }
  } catch {
    // Fallback to copying data URL or notice
  }
  return false;
}

export async function extractFilesFromDataTransfer(
  dataTransfer: DataTransfer | null
): Promise<{ file: File | null; text: string }> {
  if (!dataTransfer) return { file: null, text: '' };

  if (dataTransfer.files && dataTransfer.files.length > 0) {
    return { file: dataTransfer.files[0], text: '' };
  }

  if (dataTransfer.items) {
    for (let i = 0; i < dataTransfer.items.length; i++) {
      const item = dataTransfer.items[i];
      if (item.kind === 'file') {
        const f = item.getAsFile();
        if (f) return { file: f, text: '' };
      }
    }
  }

  const pastedText = dataTransfer.getData('text/plain') || '';
  return { file: null, text: pastedText };
}
