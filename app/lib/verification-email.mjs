export function maskEmailAddress(value) {
  const [localPart, domain] = String(value || "").split("@");
  if (!localPart || !domain) return "";

  const visible = localPart.slice(0, Math.min(2, localPart.length));
  const hiddenLength = Math.min(Math.max(localPart.length - visible.length, 3), 8);
  return `${visible}${"*".repeat(hiddenLength)}@${domain}`;
}
