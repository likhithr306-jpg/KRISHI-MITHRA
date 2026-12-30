import { useState } from 'react';
import type { FormEvent } from 'react';
import { Droplets, Sprout, Tractor, Trash2, Wrench, X } from 'lucide-react';
import { IMAGES, RENTAL_ITEMS } from '../../data/krishiData';
import type { RentalDraftRequest, RentalItem } from '../../types';
import { TractorSceneGraphic } from '../AgriScenes';
import SafeImage from '../SafeImage';

interface RentalsViewProps {
  drafts: RentalDraftRequest[];
  onSaveDraft: (draft: Omit<RentalDraftRequest, 'id'>) => void;
  onDeleteDraft: (id: string) => void;
}

const CATEGORIES: Array<'All' | RentalItem['category']> = [
  'All',
  'Tractor',
  'Tiller',
  'Sprayer',
  'Harvester',
  'Irrigation',
];

const RENTAL_MEDIA: Record<string, string | undefined> = {
  eq1: IMAGES.tractor,
  eq2: IMAGES.tiller,
  eq3: IMAGES.sprayer,
  eq4: IMAGES.harvester,
  eq5: IMAGES.solarPump,
};

function RentalHeaderVisual({ item }: { item: RentalItem }) {
  const imageSrc = RENTAL_MEDIA[item.id];
  if (imageSrc) {
    return (
      <div className="aspect-[4/3] overflow-hidden border-b border-[#E7ECE6] dark:border-[#222D27] bg-[#EEF1EC] dark:bg-[#19221D]">
        <SafeImage
          src={imageSrc}
          alt={item.name}
          className="w-full h-full object-cover"
          fallbackLabel={item.name}
        />
      </div>
    );
  }

  const Icon =
    item.category === 'Irrigation'
      ? Droplets
      : item.category === 'Sprayer'
        ? Sprout
        : item.category === 'Harvester'
          ? Tractor
          : Wrench;

  return (
    <div className="aspect-[4/3] border-b border-[#E7ECE6] dark:border-[#222D27] bg-gradient-to-br from-[#F2EEE3] to-[#E6EFE5] dark:from-[#1B241E] dark:to-[#17211A] flex flex-col items-center justify-center gap-2 text-[#1B5E3A] dark:text-[#66D195]">
      <Icon className="w-9 h-9" />
      <span className="text-xs font-medium text-[#526057] dark:text-[#9AA89E]">
        {item.category} · Sample listing
      </span>
    </div>
  );
}

export default function RentalsView({
  drafts,
  onSaveDraft,
  onDeleteDraft,
}: RentalsViewProps) {
  const [category, setCategory] = useState<'All' | RentalItem['category']>('All');
  const [selected, setSelected] = useState<RentalItem | null>(null);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [hours, setHours] = useState(4);
  const [note, setNote] = useState('');

  const visibleItems =
    category === 'All'
      ? RENTAL_ITEMS
      : RENTAL_ITEMS.filter((item) => item.category === category);

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    onSaveDraft({
      itemId: selected.id,
      itemName: selected.name,
      date,
      hours,
      estimatedInr: hours * selected.ratePerHour,
      note: note.trim(),
    });
    setNote('');
    setSelected(null);
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#0F3340] via-[#14505C] to-[#1D7A72] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <TractorSceneGraphic />
          <div>
            <p className="text-xs font-medium text-[#AEEFE6]">
              Equipment only · Sample inventory (booking saves a local draft)
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Equipment Rentals
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/14 border border-white/20 px-4 py-2.5 text-left sm:text-right shrink-0">
          <p className="text-xs text-white/80">Saved drafts</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-[#F4C948]">
            {drafts.length} {drafts.length === 1 ? 'request' : 'requests'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              category === cat
                ? 'border-[#14505C] bg-[#E3F4F3] text-[#0F3F49] dark:border-[#49C2B6] dark:bg-[#143336] dark:text-[#9BEAE2]'
                : 'border-[#DCE2DA] dark:border-[#2A3730] text-[#55635A] dark:text-[#9AA89E] hover:bg-[#F2F7F7] dark:hover:bg-[#162122]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <RentalHeaderVisual item={item} />
              <div className="p-5">
                <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                  {item.category} · {item.location}
                </p>
                <h2 className="mt-1 text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                  {item.name}
                </h2>
                <p className="mt-1 text-xs text-[#647369] dark:text-[#88988E]">
                  {item.ownerLabel}
                </p>
                <p
                  className={`mt-2 text-xs font-medium ${
                    item.availability === 'Available'
                      ? 'text-[#1B5E3A] dark:text-[#57C287]'
                      : 'text-[#B45309] dark:text-[#E59C47]'
                  }`}
                >
                  {item.availability}
                </p>
              </div>
            </div>

            <div className="px-5 py-4 border-t border-[#E7ECE6] dark:border-[#222D27] flex items-center justify-between gap-3">
              <div className="font-mono text-sm tabular-nums">
                <span className="font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                  ₹{item.ratePerHour}
                </span>
                <span className="text-xs text-[#55635A] dark:text-[#9AA89E]"> / hr</span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#14505C] text-white hover:bg-[#0F3F49] dark:bg-[#23857C] dark:hover:bg-[#2C9C92] transition-colors whitespace-nowrap cursor-pointer"
              >
                Save demo draft
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Saved Draft Requests */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
          Local draft requests ({drafts.length})
        </h2>
        <div className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] divide-y divide-[#EEF1EC] dark:divide-[#1F2A24]">
          {drafts.length === 0 ? (
            <p className="p-6 text-sm text-[#55635A] dark:text-[#9AA89E]">
              No draft booking requests saved yet.
            </p>
          ) : (
            drafts.map((draft) => (
              <div
                key={draft.id}
                className="px-5 py-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#17211B] dark:text-[#ECF1EE] truncate">
                    {draft.itemName}
                  </p>
                  <p className="text-xs text-[#55635A] dark:text-[#9AA89E] tabular-nums">
                    Draft for {draft.date} · {draft.hours} hrs
                    {draft.note ? ` · ${draft.note}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-sm tabular-nums">
                    ₹{draft.estimatedInr.toLocaleString('en-IN')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteDraft(draft.id)}
                    aria-label="Delete draft request"
                    className="p-1.5 rounded-md text-[#7B887F] hover:text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Draft Request Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55">
          <div className="w-full max-w-md rounded-xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#B45309] dark:text-[#E59C47]">
                  Demo draft only — no real vendor is booked
                </p>
                <h3 className="mt-0.5 text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close dialog"
                className="p-1 rounded-md hover:bg-[#EEF1EC] dark:hover:bg-[#1A241E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleBook} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rent-date" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                    Preferred date
                  </label>
                  <input
                    id="rent-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
                  />
                </div>
                <div>
                  <label htmlFor="rent-hrs" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                    Hours
                  </label>
                  <input
                    id="rent-hrs"
                    type="number"
                    min="1"
                    max="24"
                    value={hours}
                    onChange={(e) => setHours(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="rent-note" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
                  Plot / task note (optional)
                </label>
                <input
                  id="rent-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. North plot puddling"
                  className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
                />
              </div>

              <div className="pt-2 flex items-center justify-between text-sm">
                <span className="text-[#55635A] dark:text-[#9AA89E]">Estimated cost</span>
                <span className="font-mono font-semibold tabular-nums">
                  ₹{(hours * selected.ratePerHour).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] cursor-pointer"
                >
                  Save Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
