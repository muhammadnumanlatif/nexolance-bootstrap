
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Nexolance | Kansas SEO & Digital Marketing Experts',
    description: 'Learn about Nexolance, the leading digital marketing agency in Kansas. We help B2B businesses grow through data-driven SEO and web design strategies.',
    openGraph: {
        title: 'About Nexolance | Kansas SEO & Digital Marketing Experts',
        description: 'Learn about Nexolance, the leading digital marketing agency in Kansas.',
        images: ['https://placehold.co/1200x630/0b1120/ffffff.png?text=About+Nexolance'],
    }
};

export default function AboutPage() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center mb-5">
                <div className="col-lg-8 text-center">
                    <h1 className="display-4 fw-bold mb-3">About Nexolance</h1>
                    <p className="lead text-muted">
                        We are a team of data-obsessed digital marketing experts dedicated to growing Kansas businesses.
                    </p>
                </div>
            </div>

            <div className="row mb-5">
                <div className="col-md-6">
                    <h2>Our Mission</h2>
                    <p>
                        To provide transparent, ROI-focused digital marketing solutions that help local Kansas businesses compete and win in the digital age. We believe in results, not buzzwords.
                    </p>
                    <p>
                        Founded in Kansas, we understand the local market better than national "big box" agencies. We know that a business in Leawood has different needs than one in Wichita.
                    </p>
                </div>
                <div className="col-md-6">
                    <img
                        src="https://placehold.co/600x400/0b1120/ffffff.png?text=Our+Team"
                        alt="Nexolance Team"
                        className="img-fluid rounded shadow"
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12 text-center mb-4">
                    <h2>Our Values</h2>
                </div>
                <div className="col-md-4 mb-4">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body text-center">
                            <h3 className="h5 fw-bold">Transparency</h3>
                            <p className="card-text">You'll always know where your budget is going and what results we're achieving.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-4">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body text-center">
                            <h3 className="h5 fw-bold">Local Focus</h3>
                            <p className="card-text">We are Kansas-first. We specialize in the local SEO nuances of our state.</p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-4">
                    <div className="card h-100 border-0 shadow-sm">
                        <div className="card-body text-center">
                            <h3 className="h5 fw-bold">Data-Driven</h3>
                            <p className="card-text">Every strategy is backed by analytics and real-world performance data.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
