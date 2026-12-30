import { RotateCcw } from 'lucide-react';
import { CROP_OPTIONS, DISTRICTS, LANGUAGE_OPTIONS } from '../../data/krishiData';
import type { FarmerProfile, Language, ThemeMode } from '../../types';

interface SettingsViewProps {
  profile: FarmerProfile;
  onUpdateProfile: (next: FarmerProfile) => void;
  language: Language;
  onSetLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onSetTheme: (mode: ThemeMode) => void;
  onResetDemoData: () => void;
  isDemo: boolean;
}

export default function SettingsView({
  profile,
  onUpdateProfile,
  language,
  onSetLanguage,
  theme,
  onSetTheme,
  onResetDemoData,
  isDemo,
}: SettingsViewProps) {
  const district =
    DISTRICTS.find((d) => d.id === profile.districtId) ?? DISTRICTS[0];

  const handleDistrictChange = (districtId: string) => {
    const nextDistrict =
      DISTRICTS.find((d) => d.id === districtId) ?? DISTRICTS[0];
    onUpdateProfile({
      ...profile,
      districtId: nextDistrict.id,
      taluk: nextDistrict.taluks[0] ?? nextDistrict.name,
    });
  };

  return (
    <div className="space-y-7 max-w-2xl">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#2E221A] via-[#3A352A] to-[#48634E] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#FCE394]">
            Preferences stay in this browser · Passwords and API keys are never stored here
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
            Profile &amp; Preferences
          </h1>
        </div>
        <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5 shrink-0">
          <p className="text-xs text-white/80">Active theme</p>
          <p className="text-sm font-semibold capitalize text-[#FDE08D]">{theme}</p>
        </div>
      </div>

      <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
          Farmer profile
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label htmlFor="p-name" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Display name
            </label>
            <input
              id="p-name"
              type="text"
              value={profile.name}
              onChange={(e) => onUpdateProfile({ ...profile, name: e.target.value })}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            />
          </div>

          <div>
            <label htmlFor="p-phone" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Mobile (Demo)
            </label>
            <input
              id="p-phone"
              type="text"
              value={profile.phone}
              onChange={(e) => onUpdateProfile({ ...profile, phone: e.target.value })}
              className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            />
          </div>

          <div>
            <label htmlFor="p-village" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Village
            </label>
            <input
              id="p-village"
              type="text"
              value={profile.village}
              onChange={(e) => onUpdateProfile({ ...profile, village: e.target.value })}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            />
          </div>

          <div>
            <label htmlFor="p-district" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              District
            </label>
            <select
              id="p-district"
              value={profile.districtId}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            >
              {DISTRICTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.nameKn})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="p-taluk" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Taluk (Subdivision)
            </label>
            <select
              id="p-taluk"
              value={profile.taluk}
              onChange={(e) => onUpdateProfile({ ...profile, taluk: e.target.value })}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            >
              {district.taluks.map((taluk) => (
                <option key={taluk} value={taluk}>
                  {taluk}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="p-acres" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Farm size (acres)
            </label>
            <input
              id="p-acres"
              type="number"
              min="0.5"
              step="0.5"
              value={profile.farmSizeAcres}
              onChange={(e) =>
                onUpdateProfile({
                  ...profile,
                  farmSizeAcres: Math.max(0.5, Number(e.target.value) || 0.5),
                })
              }
              className="w-full h-10 px-3 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            />
          </div>

          <div>
            <label htmlFor="p-crop" className="block text-xs text-[#55635A] dark:text-[#9AA89E] mb-1">
              Primary crop
            </label>
            <select
              id="p-crop"
              value={profile.primaryCropId}
              onChange={(e) => onUpdateProfile({ ...profile, primaryCropId: e.target.value })}
              className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
            >
              {CROP_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
          Appearance &amp; language
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#17211B] dark:text-[#ECF1EE]">Display theme</p>
            <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
              Matches your original Light, Dark, and Sunset themes
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#E9EDE7] dark:bg-[#19221D]">
            {(['light', 'dark', 'sunset'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onSetTheme(mode)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize cursor-pointer ${
                  theme === mode
                    ? mode === 'dark'
                      ? 'bg-[#27362E] text-[#ECF1EE] shadow-sm'
                      : 'bg-white text-[#17211B] shadow-sm'
                    : 'text-[#55635A] dark:text-[#9AA89E]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#E7ECE6] dark:border-[#222D27] space-y-3">
          <div>
            <p className="text-sm font-medium text-[#17211B] dark:text-[#ECF1EE]">
              Preferred language (6 supported)
            </p>
            <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
              Updates navigation and voice assistant language code
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetLanguage(opt.id)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  language === opt.id
                    ? 'border-[#1B5E3A] bg-[#E6F2EA] text-[#144A2D] dark:border-[#49B178] dark:bg-[#1D3528] dark:text-[#8BE0AE]'
                    : 'border-[#DCE2DA] dark:border-[#2A3730] text-[#45534A] dark:text-[#B1BFB5]'
                }`}
              >
                {opt.native}
              </button>
            ))}
          </div>
        </div>
      </section>

      {isDemo && (
        <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#17211B] dark:text-[#ECF1EE]">
              Reset local sample data
            </p>
            <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
              Restores default crop plans, journal entries, finance inputs, and profile.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetDemoData}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] hover:bg-[#EEF1EC] dark:hover:bg-[#1A241E] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset preview</span>
          </button>
        </section>
      )}
    </div>
  );
}
