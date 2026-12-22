export const SEO_TITLE_MAX_LENGTH = 70;
export const SEO_DESCRIPTION_MAX_LENGTH = 160;

export function normalizeSeoText(text: string, maxLength: number) {
  const normalizedText = text.replace(/\s+/g, " ").trim();
  if (normalizedText.length <= maxLength) {
    return normalizedText;
  }

  const truncatedText = normalizedText.slice(0, Math.max(0, maxLength + 1));
  const lastWordBoundary = truncatedText.lastIndexOf(" ");
  const maxSliceLength = lastWordBoundary > 0 ? lastWordBoundary : maxLength;
  return truncatedText.slice(0, maxSliceLength).trim();
}
