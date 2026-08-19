import React, { useState, useEffect } from 'react';
import { ASSETS } from '../data/appData';

interface BfLogoProps {
  className?: string;
  alt?: string;
  onClick?: () => void;
}

export const BfLogo: React.FC<BfLogoProps> = ({
  className = "h-9 w-auto",
  alt = "BF Education Logo",
  onClick
}) => {
  const [transparentSrc, setTransparentSrc] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = ASSETS.bf3dLogo || ASSETS.logo;
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imgData.data;

        // Turn white or near-white background transparent
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          if (r > 215 && g > 215 && b > 215) {
            // Calculate alpha for anti-aliased smooth edges
            const maxRGB = Math.max(r, g, b);
            const alpha = Math.max(0, Math.min(255, (255 - maxRGB) * 5));
            data[i + 3] = alpha;
          }
        }

        ctx.putImageData(imgData, 0, 0);
        if (isMounted) {
          setTransparentSrc(canvas.toDataURL("image/png"));
        }
      } catch (e) {
        console.warn("Transparency canvas conversion skipped", e);
      }
    };

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <img
      src={transparentSrc || ASSETS.bf3dLogo || ASSETS.logo}
      alt={alt}
      onClick={onClick}
      className={`object-contain transition-all duration-300 mix-blend-multiply ${className}`}
      referrerPolicy="no-referrer"
    />
  );
};
