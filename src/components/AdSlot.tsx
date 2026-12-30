import React from 'react';

const ENABLE_AD_SLOTS = false;

interface AdSlotProps {
  slotId: string;
  label?: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ slotId, label = 'Sponsored' }) => {
  if (!ENABLE_AD_SLOTS) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      className="w-full my-8 flex flex-col items-center justify-center bg-[#F4F1EA] border border-stone-200 rounded-xl min-h-[100px] sm:min-h-[120px] px-4 py-3"
    >
      <span className="text-[11px] text-stone-500 mb-1">{label}</span>
      <div
        id={`adsense-slot-${slotId}`}
        className="w-full max-w-[728px] min-h-[90px] flex items-center justify-center"
      />
    </aside>
  );
};
