import React from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

export default function GradientBackground() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none opacity-80 dark:opacity-40" style={{ zIndex: -10 }}>
      <ShaderGradientCanvas
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <ShaderGradient
          control='query'
          color1='#4338ca'
          color2='#8b5cf6'
          color3='#ec4899'
          cDistance={3.5}
          cPolarAngle={115}
          cameraZoom={1}
          lightType='3d'
          type='waterPlane'
          animate='on'
          uSpeed={0.15}
          uDensity={1.2}
          uStrength={2.5}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
