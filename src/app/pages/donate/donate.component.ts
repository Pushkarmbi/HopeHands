import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as QRCode from 'qrcode';
import { FOUNDATION_CONFIG } from '../../config/foundation.config';
import { ContactService } from '../../services/contact.service';

interface DonationForm {
  name: string;
  amount: string;
  utr: string;
  date: string;
  purpose: string;
  screenshotName: string;
}

@Component({
  selector: 'app-donate',
  imports: [FormsModule],
  templateUrl: './donate.component.html',
  styleUrl: './donate.component.css',
})
export class DonateComponent implements OnInit {
  readonly foundation = FOUNDATION_CONFIG;
  readonly amounts = [100, 500, 1000, 2500, 5000];
  selectedAmount = 500;
  customAmount: number | null = null;
  qrCodeUrl = '';
  copyStatus = '';
  acknowledgement = '';
  form: DonationForm = {
    name: '',
    amount: '500',
    utr: '',
    date: new Date().toISOString().slice(0, 10),
    purpose: 'General support',
    screenshotName: '',
  };

  constructor(private readonly contactService: ContactService) {}

  ngOnInit(): void {
    void this.updateQrCode();
  }

  selectAmount(amount: number): void {
    this.selectedAmount = amount;
    this.customAmount = null;
    this.form.amount = String(amount);
    void this.updateQrCode();
  }

  setCustomAmount(value: number | null): void {
    this.customAmount = value;
    this.selectedAmount = 0;
    this.form.amount = value && value > 0 ? String(value) : '';
    void this.updateQrCode();
  }

  async copyUpiId(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.foundation.upiId);
      this.copyStatus = 'UPI ID copied';
    } catch {
      this.copyStatus = 'Select and copy the UPI ID manually';
    }
    window.setTimeout(() => (this.copyStatus = ''), 2500);
  }

  onScreenshot(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.form.screenshotName = input.files?.[0]?.name ?? '';
  }

  submitDetails(): void {
    this.acknowledgement = 'Thank you for supporting HopeHands Foundation. Your donation details will be verified manually.';
    this.contactService.openEmail('Donation details for manual verification', [
      `Name: ${this.form.name}`,
      `Amount: ₹${this.form.amount}`,
      `UTR / transaction ID: ${this.form.utr}`,
      `Payment date: ${this.form.date}`,
      `Purpose: ${this.form.purpose}`,
      this.form.screenshotName ? `Screenshot selected on device: ${this.form.screenshotName} (please attach it to this email manually)` : '',
      '',
      'I understand that these details are subject to manual verification.',
    ]);
  }

  private async updateQrCode(): Promise<void> {
    const amount = this.customAmount ?? this.selectedAmount;
    const params = new URLSearchParams({
      pa: this.foundation.upiId,
      pn: this.foundation.name,
      cu: 'INR',
    });
    if (amount > 0) params.set('am', String(amount));
    this.qrCodeUrl = await QRCode.toDataURL(`upi://pay?${params.toString()}`, {
      width: 320,
      margin: 1,
      color: { dark: '#073d6f', light: '#ffffff' },
    });
  }
}
