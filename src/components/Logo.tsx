import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = 'h-10', iconOnly = false }: LogoProps) {
  // A beautiful, highly-engineered SVG replica of the Honey Lenz logo
  // It features the camera outline, dripping aperture "O", and premium serif/sans-serif design.
  if (iconOnly) {
    return (
      <svg 
        viewBox="0 0 100 100" 
        className={className}
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Honey Lenz Icon"
      >
        {/* Shutter / Aperture circle with honey dripping */}
        <circle cx="50" cy="45" r="28" stroke="#E5A93B" strokeWidth="4.5" fill="none" />
        
        {/* Shutter blades inside aperture */}
        <path d="M50 17 L56 35 M56 35 L74 38 M74 38 L62 54 M62 54 L68 72 M68 72 L50 63 M50 63 L32 72 M32 72 L38 54 M38 54 L26 38 M26 38 L44 35 Z" stroke="#E5A93B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Honey drips at bottom of circular lens */}
        <path d="M38 65 C38 72, 40 76, 42 76 C44 76, 44 70, 45 68 C46 66, 48 78, 50 78 C52 78, 53 72, 54 69 C55 66, 57 82, 60 82 C63 82, 62 72, 62 65" stroke="#E5A93B" strokeWidth="4" strokeLinecap="round" fill="none" />
        
        {/* Mini camera icon base line spanning the top */}
        <path d="M35 25 L42 25 C45 22, 55 22, 58 25 L65 25 M45 25 L45 21 L55 21 L55 25" stroke="#E5A93B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <div className={`flex items-center select-none ${className}`}>
      {/* 
        This inline SVG utilizes a highly optimized coordinate matrix.
        It draws:
          - The uppercase "HONEY LENZ" lettering
          - The camera skeletal frame sitting above 'O' and 'N'
          - The vector lens with six mechanical blades (aperture shutter)
          - The organic dripping honey droplets descending from the lens
          - The subtext "PHOTOGRAPHY" with custom tracking/kerning
      */}
      <svg 
        viewBox="0 0 540 145" 
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>{`
            .logo-text-bold {
              font-family: 'Inter', 'Space Grotesk', 'Montserrat', sans-serif;
              font-weight: 800;
              text-transform: uppercase;
              font-size: 64px;
            }
            .logo-text-light {
              font-family: 'Inter', 'JetBrains Mono', sans-serif;
              font-weight: 300;
              text-transform: uppercase;
              font-size: 19px;
              letter-spacing: 0.44em;
            }
          `}</style>
        </defs>

        {/* Text HONEY LENZ */}
        {/* Letter "H" */}
        <text x="10" y="85" fill="#E5A93B" className="logo-text-bold">H</text>
        
        {/* Camera outline framework above O & N */}
        <path 
          d="M86 42 L94 42 C98 33, 110 33, 114 42 L172 42" 
          stroke="#E5A93B" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="none" 
        />
        <path 
          d="M102 33 L108 33" 
          stroke="#E5A93B" 
          strokeWidth="3" 
          strokeLinecap="round" 
          fill="none" 
        />

        {/* Custom Aperture 'O' vector (centered around x = 118, y = 62) */}
        <g id="camera-lens-o">
          {/* Main Shutter circular outer frame */}
          <circle cx="118" cy="62" r="23.5" stroke="#E5A93B" strokeWidth="4.5" fill="none" />
          
          {/* Internal Shutter iris leaves */}
          <path d="M118 38.5 L123 53.5 M123 53.5 L138 56 M138 56 L128 69 M128 69 L133 83.5 M133 83.5 L118 76.5 M118 76.5 L103 83.5 M103 83.5 L108 69 M108 69 L98 56 M98 56 L113 53.5 Z" stroke="#E5A93B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          
          {/* Drooping honey drips at the bottom of letter 'O' */}
          <path d="M106 78 C106 84, 107.5 88, 109 88 C110.5 88, 110.5 81, 111.5 79 C112.5 77, 114 90, 116.5 90 C119 90, 119.5 81, 120.5 79 C121.5 77, 123.5 95, 126.5 95 C129.5 95, 128.5 84, 128.5 78" stroke="#E5A93B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>

        {/* Letters "NEY" */}
        <text x="156" y="85" fill="#E5A93B" className="logo-text-bold">NEY</text>

        {/* Letters "LENZ" */}
        <text x="312" y="85" fill="#E5A93B" className="logo-text-bold">LENZ</text>

        {/* Subtitle "PHOTOGRAPHY" (white color/light gray, or matches text-color via classes) */}
        {/* We make it fill-current or white to stand out like the logo */}
        <text 
          x="270" 
          y="126" 
          fill="currentColor" 
          className="logo-text-light text-zinc-900 dark:text-zinc-100"
        >
          PHOTOGRAPHY
        </text>
      </svg>
    </div>
  );
}
