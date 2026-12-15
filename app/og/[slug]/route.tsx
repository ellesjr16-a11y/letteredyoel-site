// Social sharing card for essays that set a featured quotation (1200 x 630, black on white).
import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getEssays } from '@/lib/content';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getEssays().filter((e) => e.quote).map((e) => ({ slug: e.slug }));
}

const font = (f: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules/geist/dist/fonts/geist-sans', f));

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEssays().find((x) => x.slug === slug && x.quote);
  if (!e) return new Response('Not found', { status: 404 });
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#fff', color: '#1d1d1f', padding: '72px 88px', fontFamily: 'Geist' }}>
        <div style={{ display: 'flex', fontSize: 26, fontWeight: 600, letterSpacing: '-0.01em' }}>Lettered Yoel</div>
        <div style={{ display: 'flex', fontSize: 64, fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.03em', maxWidth: 980 }}>{`“${e.quote}”`}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 26, color: '#6e6e73' }}>
          <div style={{ display: 'flex', color: '#1d1d1f', fontWeight: 600 }}>{`${e.title} · ${e.dek}`}</div>
          <div style={{ display: 'flex' }}>Joel Kwasi Asare-Apawu</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Geist', data: font('Geist-Regular.ttf'), weight: 400, style: 'normal' },
        { name: 'Geist', data: font('Geist-SemiBold.ttf'), weight: 600, style: 'normal' },
      ],
    },
  );
}
