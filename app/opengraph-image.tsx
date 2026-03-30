import { ImageResponse } from 'next/og'

// Image metadata
export const alt = 'Shah Faisal Khalil - Full-Stack Web Developer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 60,
          color: '#ffffff',
          background: '#000000',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px',
        }}
      >
        {/* Name */}
        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Shah Faisal Khalil
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 40,
            color: '#94a3b8',
            marginBottom: '60px',
            textAlign: 'center',
          }}
        >
          Full-Stack Web Developer
        </div>

        {/* Tech Stack */}
        <div
          style={{
            display: 'flex',
            gap: '30px',
            fontSize: 32,
            color: '#60a5fa',
            fontFamily: 'monospace',
          }}
        >
          <span>Vue.js</span>
          <span>•</span>
          <span>React.js</span>
          <span>•</span>
          <span>Next.js</span>
          <span>•</span>
          <span>Node.js</span>
        </div>

        {/* Location */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            fontSize: 28,
            color: '#64748b',
          }}
        >
          📍 Peshawar, Pakistan
        </div>

        {/* Website */}
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            fontSize: 24,
            color: '#475569',
          }}
        >
          shahfaisalkhalil.com
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
