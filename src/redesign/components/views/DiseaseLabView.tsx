import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Upload, Volume2, VolumeX, X } from 'lucide-react';
import { DISEASE_SCENARIOS, IMAGES } from '../../data/krishiData';
import { LeafScanGraphic } from '../AgriScenes';
import SafeImage from '../SafeImage';

export default function DiseaseLabView() {
  const [selectedId, setSelectedId] = useState(DISEASE_SCENARIOS[0].id);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const scenario =
    DISEASE_SCENARIOS.find((item) => item.id === selectedId) ?? DISEASE_SCENARIOS[0];

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  const toggleSpeak = () => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const text = `${scenario.crop}: ${scenario.condition}. Risk level ${scenario.severity}. Immediate steps: ${scenario.immediateSteps.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-IN';
    utterance.rate = 0.92;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
        setUploadedName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#143D30] via-[#194D3B] to-[#257355] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <LeafScanGraphic />
          <div>
            <p className="text-xs font-medium text-[#FDE08D]">
              Prototype preview · Not ML-backed diagnosis — confirm with your local RSK or KVK
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Crop Disease Lab
            </h1>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5 shrink-0">
          <p className="text-xs text-white/80">Reference guides</p>
          <p className="font-mono text-lg font-semibold tabular-nums text-[#BDF2D8]">
            {DISEASE_SCENARIOS.length} crops
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Upload & Preview Column */}
        <section className="lg:col-span-5 border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Leaf photo preview
            </h2>
            <p className="text-xs text-[#55635A] dark:text-[#9AA89E] mt-1">
              Upload stays inside your browser. Connect a vision model on your backend to run real diagnosis.
            </p>
          </div>

          <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#DCE2DA] dark:border-[#24302A] bg-[#EEF1EC] dark:bg-[#18211C] relative">
            {uploadedPreview ? (
              <>
                <img
                  src={uploadedPreview}
                  alt={uploadedName || 'Uploaded leaf sample'}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setUploadedPreview(null);
                    setUploadedName('');
                  }}
                  aria-label="Clear uploaded photo"
                  className="absolute top-3 right-3 p-1.5 rounded-md bg-black/70 text-white hover:bg-black/85 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </>
            ) : (
              <SafeImage
                src={IMAGES.disease}
                alt="Sample crop leaf inspection"
                className="w-full h-full object-cover object-bottom"
                fallbackLabel="Upload leaf photo"
              />
            )}
          </div>

          <label className="w-full h-11 inline-flex items-center justify-center gap-2 px-4 text-sm font-medium rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] hover:bg-[#EEF1EC] dark:hover:bg-[#1A241E] transition-colors cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>{uploadedPreview ? 'Replace leaf photo' : 'Upload leaf photo'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
          {uploadedName && (
            <p className="text-xs text-[#55635A] dark:text-[#9AA89E] truncate">
              Selected: {uploadedName} (preview only — no automated analysis ran)
            </p>
          )}
        </section>

        {/* Reference Advisory Panel */}
        <section className="lg:col-span-7 border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#55635A] dark:text-[#9AA89E]">
              Inspect sample reference guide
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DISEASE_SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    scenario.id === item.id
                      ? 'border-[#1B5E3A] bg-[#E6F2EA] text-[#144A2D] dark:border-[#49B178] dark:bg-[#1D3528] dark:text-[#8BE0AE]'
                      : 'border-[#DCE2DA] dark:border-[#2A3730] text-[#55635A] dark:text-[#9AA89E]'
                  }`}
                >
                  {item.crop} · {item.condition.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7ECE6] dark:border-[#222D27] space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                  {scenario.crop} · Risk level:{' '}
                  <span
                    className={
                      scenario.severity === 'High'
                        ? 'font-semibold text-[#B91C1C] dark:text-[#F07171]'
                        : 'font-semibold text-[#B45309] dark:text-[#E59C47]'
                    }
                  >
                    {scenario.severity}
                  </span>
                </p>
                <h3 className="mt-1 text-xl font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                  {scenario.condition}
                </h3>
              </div>
              <button
                type="button"
                onClick={toggleSpeak}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#E6F2EA] text-[#144A2D] hover:bg-[#D5EAD9] dark:bg-[#1D3528] dark:text-[#8BE0AE] transition-colors cursor-pointer shrink-0"
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? 'Stop Audio' : 'Listen Guide'}</span>
              </button>
            </div>
            <div className="h-2 w-full rounded-full bg-[#ECEFE9] dark:bg-[#222D27] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  scenario.severity === 'High' ? 'bg-[#D64545] w-[86%]' : 'bg-[#E59C47] w-[56%]'
                }`}
              />
            </div>
          </div>

          <div className="space-y-5 text-sm">
            <div>
              <h4 className="font-semibold text-[#17211B] dark:text-[#ECF1EE] mb-2">
                Common field symptoms
              </h4>
              <ul className="space-y-1.5 text-[#45534A] dark:text-[#B1BFB5] list-disc pl-5">
                {scenario.symptoms.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#17211B] dark:text-[#ECF1EE] mb-2">
                Immediate steps
              </h4>
              <ul className="space-y-1.5 text-[#45534A] dark:text-[#B1BFB5] list-disc pl-5">
                {scenario.immediateSteps.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-[#17211B] dark:text-[#ECF1EE] mb-2">
                Long-term prevention
              </h4>
              <ul className="space-y-1.5 text-[#45534A] dark:text-[#B1BFB5] list-disc pl-5">
                {scenario.prevention.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
