// MyST 1.15 uses readFileSync(image).buffer, which can include other
// allocations for small files. Give each image its own ArrayBuffer.
// Preload only in the DOCX process. Remove once MyST respects byteOffset
// and byteLength, after checking the images in the resulting Word files.
Buffer.poolSize = 0;
