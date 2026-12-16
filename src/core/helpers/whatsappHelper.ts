import { PortfolioConst } from '../constants/constants';

export class WhatsAppLauncher {
  static launch(): void {
    const phone = PortfolioConst.phoneNumber;
    const encodedMessage = encodeURIComponent(
      "Hello Fazil, I came across your portfolio and would love to discuss a potential collaboration. Let's connect!"
    );
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile =
      userAgent.includes('iphone') ||
      userAgent.includes('android') ||
      userAgent.includes('ipad') ||
      userAgent.includes('mobile');
    const url = isMobile
      ? `https://wa.me/${phone}?text=${encodedMessage}`
      : `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
