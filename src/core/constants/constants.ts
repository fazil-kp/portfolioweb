export const PortfolioConst = {
  appName: 'Fazil',
  resumeFileId: '1OBnsRq_eEJjZqEhiAfiUYKTg6GZv3KLU',
  medizintekUrl: 'https://medizintek.com',
  wazbulkUrl: 'https://wazbulk.vercel.app',
  vijayajalakamAdminUrl: 'https://vijayajalakam.vercel.app/admin',
  shazvajewelsUrl: 'https://shazvajewels.com',
  emailAddress: 'mfazilkp7@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/fazil-kp/',
  gitHubUrl: 'https://github.com/fazil-kp',
  instagramUrl: 'https://www.instagram.com/fazill.kp/',
  pubUrl: 'https://pub.dev/publishers/fazilkp.in/packages',
  flutterIssueUrl: 'https://github.com/flutter/flutter/issues/168365',
} as const;

export const DESKTOP_BREAKPOINT = 900;
export const MOBILE_BREAKPOINT = 640;

export function getDesktopHorizontalPadding(width: number): number {
  if (width >= 1200) return 100;
  if (width >= 1024) return 40;
  return 24;
}

export function openExternalUrl(url: string): void {
  if (!url) return;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openGmailCompose(
  customSubject = "Your Portfolio Caught My Eye – Let's Talk!",
  customBody = 'Hi Fazil,\n\n' +
    'I came across your portfolio and was really impressed by your work. ' +
    'I’d love to discuss a potential opportunity to collaborate or connect further.\n\n' +
    'Looking forward to hearing from you!\n\n' +
    'Best regards,\n' +
    '[Your Name]'
): void {
  const email = PortfolioConst.emailAddress;
  const subject = encodeURIComponent(customSubject);
  const body = encodeURIComponent(customBody);
  openExternalUrl(
    `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`
  );
}

export function mixWithWhite(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mr = Math.round(255 + (r - 255) * amount);
  const mg = Math.round(255 + (g - 255) * amount);
  const mb = Math.round(255 + (b - 255) * amount);
  return `rgb(${mr}, ${mg}, ${mb})`;
}

export function hexWithAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
