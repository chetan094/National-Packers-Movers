/**
 * Client-side Crisp-KB WebP Image Compressor.
 * Downscales oversized images cleanly and steps WebP quality down to fit a KB
 * budget while enforcing a clarity floor (default 0.76) so visuals stay sharp.
 */

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err || new Error('Failed to decode image file.'));
    };
    img.src = objectUrl;
  });
}

function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

function stripExtension(name) {
  const idx = name.lastIndexOf('.');
  return idx !== -1 ? name.slice(0, idx) : name;
}

export async function compressImageToWebP(
  file,
  {
    maxWidth = 1200,
    targetMaxKB = 220,
    qualitySteps = [0.88, 0.84, 0.80, 0.76],
  } = {}
) {
  const img = await loadImageElement(file);
  const originalWidth = img.naturalWidth || img.width;
  const originalHeight = img.naturalHeight || img.height;

  let outputWidth = originalWidth;
  let outputHeight = originalHeight;
  if (outputWidth > maxWidth) {
    const ratio = maxWidth / outputWidth;
    outputWidth = maxWidth;
    outputHeight = Math.max(1, Math.round(outputHeight * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = outputWidth;
  canvas.height = outputHeight;

  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, outputWidth, outputHeight);

  const targetBytes = targetMaxKB * 1024;
  let bestBlob = null;
  let qualityUsed = qualitySteps[0];
  let mimeUsed = 'image/webp';

  for (const q of qualitySteps) {
    const candidate = await canvasToBlob(canvas, 'image/webp', q);
    if (!candidate || candidate.type !== 'image/webp') {
      break;
    }
    bestBlob = candidate;
    qualityUsed = q;
    if (candidate.size <= targetBytes) {
      break;
    }
  }

  // Fallback to JPEG only if the browser cannot encode WebP natively
  if (!bestBlob) {
    mimeUsed = 'image/jpeg';
    for (const q of qualitySteps) {
      const candidate = await canvasToBlob(canvas, 'image/jpeg', q);
      if (!candidate) continue;
      bestBlob = candidate;
      qualityUsed = q;
      if (candidate.size <= targetBytes) break;
    }
  }

  if (!bestBlob) {
    throw new Error('Browser canvas compression failed for this image.');
  }

  // Never inflate an already tiny optimized WebP/JPEG beyond what was uploaded
  const alreadySmallSameOrModern =
    file.size <= targetBytes &&
    (file.type === 'image/webp' || (bestBlob.size >= file.size && outputWidth === originalWidth));

  const baseName = stripExtension(file.name || 'image');
  let finalFile;
  let format;

  if (alreadySmallSameOrModern && bestBlob.size >= file.size) {
    finalFile = file;
    format = (file.type.split('/')[1] || 'webp').toUpperCase();
  } else {
    const ext = mimeUsed === 'image/webp' ? 'webp' : 'jpg';
    format = ext.toUpperCase();
    finalFile = new File([bestBlob], `${baseName}.${ext}`, {
      type: mimeUsed,
      lastModified: Date.now(),
    });
  }

  const savedPercent =
    file.size > 0
      ? Math.max(0, Math.round(((file.size - finalFile.size) / file.size) * 1000) / 10)
      : 0;

  return {
    file: finalFile,
    originalSize: file.size,
    compressedSize: finalFile.size,
    originalWidth,
    originalHeight,
    outputWidth,
    outputHeight,
    format,
    qualityUsed,
    savedPercent,
  };
}
