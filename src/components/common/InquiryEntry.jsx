'use client';
import { useEffect } from 'react';
import { captureEntry } from '@/lib/inquiry-attribution.mjs';

export default function InquiryEntry() {
  useEffect(() => { captureEntry(); }, []);
  return null;
}
