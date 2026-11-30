import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0EA5E9',
          border: '10px solid #0F2942',
        }}
      >
        <svg
          width="132"
          height="132"
          viewBox="0 0 16 16"
          shapeRendering="crispEdges"
        >
          <rect x="7" y="1" width="2" height="14" fill="#FFFFFF" />
          <rect x="1" y="7" width="14" height="2" fill="#FFFFFF" />
          <rect x="3" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="11" y="3" width="2" height="2" fill="#FFFFFF" />
          <rect x="3" y="11" width="2" height="2" fill="#FFFFFF" />
          <rect x="11" y="11" width="2" height="2" fill="#FFFFFF" />
          <rect x="5" y="2" width="1" height="2" fill="#BAE6FD" />
          <rect x="10" y="2" width="1" height="2" fill="#BAE6FD" />
          <rect x="5" y="12" width="1" height="2" fill="#BAE6FD" />
          <rect x="10" y="12" width="1" height="2" fill="#BAE6FD" />
          <rect x="2" y="5" width="2" height="1" fill="#BAE6FD" />
          <rect x="2" y="10" width="2" height="1" fill="#BAE6FD" />
          <rect x="12" y="5" width="2" height="1" fill="#BAE6FD" />
          <rect x="12" y="10" width="2" height="1" fill="#BAE6FD" />
          <rect x="6" y="6" width="4" height="4" fill="#FACC15" />
          <rect x="7" y="7" width="2" height="2" fill="#FEF08A" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
