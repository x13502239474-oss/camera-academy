import React, { useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
}

export const ZoomableImage: React.FC<ImageLightboxProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/10]',
}) => {
  const [open, setOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const cycleZoom = () => {
    setScale((prev) => (prev === 1 ? 1.65 : prev === 1.65 ? 2.2 : 1));
  };

  return (
    <>
      <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#131519]">
        <button
          type="button"
          onClick={() => {
            setScale(1);
            setOpen(true);
          }}
          className={`relative block w-full overflow-hidden text-left ${aspectClass}`}
          aria-label={`点击放大查看：${alt}`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
            <Maximize2 className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span>点击放大</span>
          </span>
        </button>
        {caption && (
          <figcaption className="border-t border-white/8 px-4 py-2.5 text-xs leading-relaxed text-[#A1A7B3]">
            {caption}
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/95 pt-safe pb-safe"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="truncate pr-3 text-xs text-[#A1A7B3]">{alt}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cycleZoom}
                className="flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-[#1B1E24] px-3 text-xs font-medium text-white"
              >
                {scale > 1 ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                <span className="font-mono-num">{scale.toFixed(1)}x</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="关闭大图"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#1B1E24] text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-4 flex items-center justify-center">
            <img
              src={src}
              alt={alt}
              onClick={cycleZoom}
              style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
              className="max-h-full max-w-full cursor-zoom-in rounded-lg object-contain transition-transform duration-200"
            />
          </div>

          {caption && (
            <div className="border-t border-white/10 px-4 py-3 text-center text-xs text-[#A1A7B3]">
              {caption}
            </div>
          )}
        </div>
      )}
    </>
  );
};
