import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const dynamic = 'force-static'

export const alt = 'SurfacePro — Professional Surface Measurement for iOS'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  const logoData = await readFile(join(process.cwd(), 'public/logo.png'))
  const logoSrc = `data:image/png;base64,${logoData.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#09090b',
        }}
      >
        <img
          src={logoSrc}
          width={120}
          height={120}
          style={{ borderRadius: 24, marginBottom: 32 }}
        />
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: '#ffffff',
            marginBottom: 16,
          }}
        >
          SurfacePro
        </div>
        <div
          style={{
            fontSize: 24,
            color: '#a1a1aa',
            marginBottom: 16,
          }}
        >
          Professional Surface Measurement for iOS
        </div>
        <div
          style={{
            fontSize: 18,
            color: '#71717a',
          }}
        >
          AR Mode · GPS Mode · LiDAR Enhanced
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
