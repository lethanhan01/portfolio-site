const RAW_CV_URL =
    'https://raw.githubusercontent.com/lethanhan01/My-CV/main/LeThanhAn_CV.pdf';
const FALLBACK_CV_URL =
    'https://github.com/lethanhan01/My-CV/blob/main/LeThanhAn_CV.pdf';

// shortcut: relies on public GitHub raw endpoint (~5m upstream cache); add auth token or switch to GitHub Pages if repo becomes private
export async function GET(request: Request): Promise<Response> {
    const isDownload =
        new URL(request.url).searchParams.get('download') === '1';

    try {
        const upstream = await fetch(RAW_CV_URL);
        if (!upstream.ok || !upstream.body) {
            return Response.redirect(FALLBACK_CV_URL, 302);
        }

        const disposition = isDownload ? 'attachment' : 'inline';

        return new Response(upstream.body, {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `${disposition}; filename="LeThanhAn_CV.pdf"`,
                'Cache-Control':
                    'public, max-age=0, s-maxage=60, stale-while-revalidate=300',
                'X-Content-Type-Options': 'nosniff',
            },
        });
    } catch {
        return Response.redirect(FALLBACK_CV_URL, 302);
    }
}
