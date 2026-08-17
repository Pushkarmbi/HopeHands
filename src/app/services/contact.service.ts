import { Injectable } from '@angular/core';
import { FOUNDATION_CONFIG } from '../config/foundation.config';

@Injectable({ providedIn: 'root' })
export class ContactService {
  openEmail(subject: string, lines: string[]): void {
    const body = lines.filter(Boolean).join('\n');
    window.location.href = `mailto:${FOUNDATION_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
