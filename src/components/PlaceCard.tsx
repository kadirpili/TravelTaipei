import React from 'react';
import { getLocalizedPlaceText, Language, UI_STRINGS } from '../data/translationsRu';
import { getPlaceImageUrl } from '../utils/placeImages';
import { EnrichedPlaceItem, SortMode } from '../utils/placesLogic';
import {
  Bookmark,
  ChevronRight,
} from 'lucide-react';

interface PlaceCardProps {
  place: EnrichedPlaceItem;
  allPlaces?: EnrichedPlaceItem[];
  isSelected: boolean;
  isSaved: boolean;
  onSelectOnMap: (place: EnrichedPlaceItem) => void;
  onOpenDetails: (place: EnrichedPlaceItem) => void;
  onToggleSave: (id: string) => void;
  stopIndex?: number;
  sortBy?: SortMode;
  baseLocationName?: string;
  lang: Language;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  isSelected,
  isSaved,
  onSelectOnMap,
  onOpenDetails,
  onToggleSave,
  stopIndex,
  sortBy,
  lang,
}) => {
  const t = UI_STRINGS[lang];
  const loc = getLocalizedPlaceText(place, lang);
  const imageUrl = getPlaceImageUrl(place.id);

  const handleRowClick = () => {
    onSelectOnMap(place);
    onOpenDetails(place);
  };

  return (
    <article
      onClick={handleRowClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleRowClick();
        }
      }}
      aria-label={`${loc.displayName} (${place.chineseName})`}
      className={`group rounded-2xl bg-white border transition-all duration-200 p-3 flex items-center gap-3.5 cursor-pointer select-none active:scale-[0.99] ${
        isSelected
          ? 'border-slate-900 ring-1 ring-slate-900/15 bg-stone-50/70 shadow-sm'
          : 'border-stone-200/80 hover:border-stone-300 hover:shadow-[0_6px_20px_-10px_rgba(15,23,42,0.14)]'
      }`}
    >
      {/* Left Compact Thumbnail Photo */}
      <div className="relative w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] rounded-xl overflow-hidden shrink-0 bg-stone-100">
        <img
          src={imageUrl}
          alt={loc.displayName}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Rank or Stop Badge on Thumbnail */}
        {sortBy === 'nearest' && place.distanceRank !== undefined ? (
          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-slate-900/85 backdrop-blur-xs text-white font-mono-num text-[10px] font-bold">
            #{place.distanceRank}
          </span>
        ) : stopIndex !== undefined ? (
          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-slate-900/85 backdrop-blur-xs text-white font-mono-num text-[10px] font-bold">
            {String(stopIndex).padStart(2, '0')}
          </span>
        ) : null}

        {/* Minimal Price Tier Pill */}
        {place.priceTier && (
          <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-white/90 backdrop-blur-xs text-slate-900 font-mono-num text-[9px] font-bold shadow-xs">
            {place.priceTier === 'Free' ? t.freePrice : place.priceTier}
          </span>
        )}
      </div>

      {/* Center Minimal Info Column */}
      <div className="flex-1 min-w-0 space-y-1">
        {/* Line 1: Title + Distance */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[14px] sm:text-[15px] font-semibold text-slate-900 group-hover:text-amber-800 transition-colors leading-snug line-clamp-2 sm:line-clamp-1">
            {loc.displayName}
          </h3>
          <span
            className={`font-mono-num text-[11px] font-medium shrink-0 pt-0.5 ${
              sortBy === 'nearest' ? 'text-emerald-700 font-semibold' : 'text-slate-400'
            }`}
          >
            {place.distanceKm} {lang === 'ru' ? 'км' : 'km'}
          </span>
        </div>

        {/* Line 2: Category · District · Travel Estimate */}
        <div className="flex items-center gap-1.5 text-[12px] text-slate-500 truncate">
          <span className="text-stone-600 truncate">{loc.districtLabel}</span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span className="truncate">{loc.subCategoryLabel}</span>
        </div>

        {/* Line 3: Chinese Name + Travel Estimate */}
        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
          <span className="text-slate-500 shrink-0">{place.chineseName}</span>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <span className="truncate">{place.travelEstimate}</span>
        </div>
      </div>

      {/* Right Compact Save & Chevron */}
      <div
        className="flex items-center gap-1 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onToggleSave(place.id)}
          title={isSaved ? t.savedBtn : t.saveBtn}
          aria-label={
            isSaved
              ? `Remove ${place.name} from saved list`
              : `Save ${place.name} to list`
          }
          className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors ${
            isSaved
              ? 'bg-amber-700 border-amber-700 text-white'
              : 'bg-slate-50 hover:bg-slate-100 border-slate-200/80 text-slate-500'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        <ChevronRight
          className="w-4 h-4 text-slate-400 group-hover:text-amber-700 transition-colors"
          aria-hidden="true"
        />
      </div>
    </article>
  );
};
