import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

// Image metadata
export const alt = 'Nexolance Kansas - Digital Growth Agency';
export const size = {
    width: 1200,
    height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(to bottom right, #0F172A, #1E3A8A)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 40,
                    }}
                >
                    {/* Logo Placeholder - You'd put an actual SVG or Image here */}
                    <div
                        style={{
                            width: 80,
                            height: 80,
                            background: '#10B981',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: 20,
                            fontSize: 40,
                            fontWeight: 'bold',
                        }}
                    >
                        N
                    </div>
                    <div style={{ fontSize: 60, fontWeight: 'bold' }}>Nexolance</div>
                </div>
                <div style={{ fontSize: 30, color: '#94A3B8', marginBottom: 20 }}>
                    #1 Digital Growth Partner in Kansas
                </div>
                <div
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        padding: '10px 30px',
                        borderRadius: 50,
                        fontSize: 24,
                        color: '#F59E0B',
                    }}
                >
                    SEO • Web Design • Branding
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
