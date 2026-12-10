/** Copies through a hidden textarea, for browsers without the Clipboard API. */
function copyWithCommand(text: string) {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  document.execCommand('copy');
  field.remove();
}

/** Writes text to the clipboard. The Clipboard API needs a secure context; fall back to the old copy command. */
export function copyToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => copyWithCommand(text));
    return;
  }

  copyWithCommand(text);
}
