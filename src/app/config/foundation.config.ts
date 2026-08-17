export interface FoundationConfig {
  name: string;
  tagline: string;
  upiId: string;
  email: string;
  phone: string;
  address: string;
  demoMode: boolean;
}

/**
 * Replace the demo contact and UPI values below with verified official details
 * before publishing or accepting donations.
 */
export const FOUNDATION_CONFIG: FoundationConfig = {
  name: 'HopeHands Foundation',
  tagline: 'Your Help. Their Hope. Our Responsibility.',
  upiId: 'replace-with-official-upi@bank',
  email: 'hello@example.org',
  phone: '+91 00000 00000',
  address: 'Official foundation address to be added',
  demoMode: true,
};
