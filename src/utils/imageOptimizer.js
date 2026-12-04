/**
 * High-performance client-side image optimizer.
 * Uses off-thread createImageBitmap (when available) to decode and resize
 * high-resolution photos to crisp WebP without blocking the main UI thread.
 */
export const optimizeImageForUpload = async (file, maxDimension = 1920, quality = 0.85) => {
  if (!file || !file.type.startsWith('image/') || file.type === 'image/svg+xml') {
    return file;
  }

  // Skip if already a small WebP
  if (file.type === 'image/webp' && file.size <= 150 * 1024) {
    return file;
  }

  const encodeCanvasToWebP = (canvas) =>
    new Promise((resolve) => {
      const outputType = 'image/webp';
      canvas.toBlob(
        (blob) => {
          if (!blob || (file.type === outputType && blob.size >= file.size)) {
            resolve(file);
          } else {
            resolve(
              new File([blob], file.name.replace(/\.[^/.]+$/, '.webp'), {
                type: outputType,
                lastModified: Date.now(),
              })
            );
          }
        },
        outputType,
        quality
      );
    });

  // Fast off-main-thread decode path
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      let { width, height } = bitmap;
      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        bitmap.close();
        return file;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(bitmap, 0, 0, width, height);
      bitmap.close();
      return await encodeCanvasToWebP(canvas);
    } catch {
      // Fall back to HTMLImageElement path below
    }
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = async () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, width, height);
      resolve(await encodeCanvasToWebP(canvas));
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
};
