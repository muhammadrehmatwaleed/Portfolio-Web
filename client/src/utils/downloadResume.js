/**
 * Triggers a direct file download for the portfolio CV (both local /resume.pdf
 * and Cloudinary-hosted PDF/DOCX URLs), falling back to opening in a new tab.
 */
export async function triggerResumeDownload(e, resumeUrl) {
  const url = resumeUrl || '/resume.pdf';
  if (e?.preventDefault) {
    e.preventDefault();
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const extMatch = url.split('?')[0].match(/\.(pdf|docx?|txt)$/i);
    const ext = extMatch ? extMatch[1].toLowerCase() : 'pdf';

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = `Muhammad_Rehmat_Waleed_CV.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
