import React from 'react';
import { getLocalizedPlaceText, Language, UI_STRINGS } from '../data/translationsRu';
import { getPlaceImageUrl } from '../utils/placeImages';
import { EnrichedPlaceItem, SortMode } from '../utils/placesLogic';
import { Bookmark, Info } from 'lucide-react';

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
      aria-label={loc.displayName}
      className={`group rounded-2xl bg-white overflow-hidden border transition-all duration-200 flex items-center gap-3.5 p-2 cursor-pointer select-none active:scale-[0.99] ${
        isSelected
          ? 'border-slate-900 ring-1 ring-slate-900/15 shadow-sm'
          : 'border-stone-200/80 hover:border-stone-300 hover:shadow-[0_8px_24px_-12px_rgba(15,23,42,0.16)]'
      }`}
    >
      {/* Large, clean visual thumbnail */}
      <div className="relative w-24 h-20 sm:w-28 sm:h-22 rounded-xl overflow-hidden shrink-0 bg-stone-100">
        <img
          src={imageUrl}
          alt={loc.displayName}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {stopIndex !== undefined ? (
          <span className="absolute top-1.5 left-1.5 w-6 h-6 rounded-full bg-slate-900/85 text-white font-mono-num text-[11px] font-bold flex items-center justify-center">
            {stopIndex}
          </span>
        ) : sortBy === 'nearest' && place.distanceRank !== undefined ? (
          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-slate-900/85 text-white font-mono-num text-[10px] font-bold">
            #{place.distanceRank}
          </span>
        ) : null}
      </div>

      {/* Minimal 2-line info: Title + District/Distance */}
      <div className="flex-1 min-w-0 py-1 pr-1">
        <h3 className="text-[15px] sm:text-base font-semibold text-slate-900 group-hover:text-amber-800 transition-colors leading-snug line-clamp-2">
          {loc.displayName}
        </h3>
        <p className="mt-1 text-xs sm:text-[13px] text-stone-500 truncate">
          {loc.districtLabel}
          <span className="mx-1.5 text-stone-300">·</span>
          <span className="font-mono-num">
            {place.distanceKm} {lang === 'ru' ? 'км' : 'km'}
          </span>
          {place.priceTier && (
            <>
              <span className="mx-1.5 text-stone-300">·</span>
              <span>{place.priceTier === 'Free' ? t.freePrice : place.priceTier}</span>
            </>
          )}
        </p>
      </div>

      {/* Action buttons: More Info + Save */}
      <div className="flex items-center gap-1 mr-1 shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectOnMap(place);
            onOpenDetails(place);
          }}
          title={lang === 'ru' ? 'Подробнее' : 'More info'}
          aria-label={lang === 'ru' ? 'Подробнее' : 'More info'}
          className={`px-2.5 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition-colors border ${
            isSelected
              ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
              : 'bg-stone-50 text-slate-700 border-stone-200 hover:bg-slate-900 hover:text-white hover:border-slate-900'
          }`}
        >
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">{lang === 'ru' ? 'Инфо' : 'Info'}</span>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(place.id);
          }}
          title={isSaved ? t.savedBtn : t.saveBtn}
          aria-label={isSaved ? t.savedBtn : t.saveBtn}
          className={`p-2 rounded-full transition-colors shrink-0 ${
            isSaved
              ? 'text-amber-600 bg-amber-50'
              : 'text-stone-300 hover:text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>
    </article>
  );
};
