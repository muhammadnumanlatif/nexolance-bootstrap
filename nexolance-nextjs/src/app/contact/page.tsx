
import QuotePage, { metadata as quoteMetadata } from '../quote/page';

export const metadata = {
    ...quoteMetadata,
    title: 'Contact Us | Nexolance Kansas',
};

export default function ContactPage() {
    return <QuotePage />;
}
