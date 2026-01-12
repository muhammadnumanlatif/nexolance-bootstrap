
import QuotePage, { metadata as quoteMetadata } from '../quote/page';

import { generateSmartMetadata } from '@/lib/seo-config';
import { Metadata } from 'next';

export const metadata: Metadata = generateSmartMetadata({ path: '/contact' });

export default function ContactPage() {
    return <QuotePage />;
}
