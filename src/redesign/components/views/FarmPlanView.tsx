import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CROP_CATALOG,
  CROP_CATEGORIES,
  createCropPlanFromTemplate,
} from '../../data/cropCatalog';
import type { CropCategoryId, StartingStage } from '../../data/cropCatalog';
import type { CropPlan, FarmTask } from '../../types';
import { CropGrowthGraphic } from '../AgriScenes';
import { CropCategoryAvatar, CropItemAvatar } from '../CropAvatar';

interface FarmPlanViewProps {
  plans: Record<string, CropPlan>;
  activeCropId: string;
  initialMode?: 'active' | 'new';
  onSelectCrop: (cropId: string) => void;
  onCreatePlan: (plan: CropPlan) => void;
  onToggleTask: (cropId: string, taskId: string) => void;
  onAddTask: (cropId: string, task: Omit<FarmTask, 'id'>) => void;
  onDeleteTask: (cropId: string, taskId: string) => void;
}

const STAGES: FarmTask['stage'][] = [
  'Land Prep',
  'Sowing',
  'Vegetative',
  'Flowering',
  'Harvest',
];

const START_STAGES: Array<{ id: StartingStage; label: string; hint: string }> = [
  { id: 'Land Prep', label: 'Starting Fresh', hint: 'From ploughing & soil prep' },
  { id: 'Sowing', label: 'Ready to Sow', hint: 'Land ready, start at seed' },
  { id: 'Vegetative', label: 'Already Growing', hint: 'Skip prep & sowing tasks' },
  { id: 'Harvest', label: 'Near Harvest', hint: 'Jump to harvest & mandi' },
];

export default function FarmPlanView({
  plans,
  activeCropId,
  initialMode = 'active',
  onSelectCrop,
  onCreatePlan,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}: FarmPlanViewProps) {
  const plan = plans[activeCropId] ?? Object.values(plans)[0];
  const [mode, setMode] = useState<'active' | 'new'>(initialMode);
  const [selectedCategory, setSelectedCategory] = useState<CropCategoryId | null>(null);
  const [startingStage, setStartingStage] = useState<StartingStage>('Land Prep');
  const [newAcres, setNewAcres] = useState<number>(2);

  const [stageFilter, setStageFilter] = useState<'All' | FarmTask['stage']>('All');
  const [newTitle, setNewTitle] = useState('');
  const [newStage, setNewStage] = useState<FarmTask['stage']>('Vegetative');
  const [newDue, setNewDue] = useState('Week 6');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!plan || !trimmed) return;
    onAddTask(plan.cropId, {
      stage: newStage,
      title: trimmed,
      dueLabel: newDue.trim() || 'Upcoming',
      completed: false,
    });
    setNewTitle('');
  };

  const handleChooseCrop = (templateId: string) => {
    const template = CROP_CATALOG.find((item) => item.id === templateId);
    if (!template) return;
    const created = createCropPlanFromTemplate(template, startingStage, newAcres || template.defaultAcres);
    onCreatePlan(created);
    setSelectedCategory(null);
    setStageFilter('All');
    setMode('active');
  };

  if (mode === 'new') {
    const activeCat = CROP_CATEGORIES.find((c) => c.id === selectedCategory);
    const varieties = selectedCategory
      ? CROP_CATALOG.filter((item) => item.category === selectedCategory)
      : [];

    return (
      <div className="space-y-7">
        {/* New Plan Header */}
        <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#261810] via-[#2C4A2B] to-[#1B5E3A] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <CropGrowthGraphic progressPct={20} />
            <div>
              <p className="text-xs font-medium text-[#F0CB4E]">
                Discover Your Best Crop · Step-by-step setup
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                {activeCat ? `Varieties of ${activeCat.label}` : 'Start a New Farming Plan'}
              </h1>
            </div>
          </div>

          {(selectedCategory || plan) && (
            <button
              type="button"
              onClick={() => {
                if (selectedCategory) {
                  setSelectedCategory(null);
                } else {
                  setMode('active');
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-white/15 border border-white/25 hover:bg-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{selectedCategory ? 'All Categories' : 'Resume Active Plan'}</span>
            </button>
          )}
        </div>

        {/* Category Picker (Matches original PDF page 20!) */}
        {!selectedCategory && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                Choose a crop category
              </h2>
              <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                {CROP_CATALOG.length} crops ready · Vegetables, Cereals, Fruits &amp; Flowers
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {CROP_CATEGORIES.map((cat) => {
                const count = CROP_CATALOG.filter((c) => c.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`group text-left rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-gradient-to-br ${cat.gradient} p-6 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer flex items-start gap-4`}
                  >
                    <CropCategoryAvatar category={cat.id} size="lg" />
                    <div className="min-w-0">
                      <h3 className={`text-xl font-bold ${cat.accent}`}>
                        {cat.label}
                      </h3>
                      <p className="text-xs font-medium opacity-80 mt-0.5">
                        {cat.labelKn} · {count} options
                      </p>
                      <p className="mt-2 text-sm text-[#3F3B36] dark:text-[#C5CFC8]">
                        {cat.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Variety Selection List (Matches original PDF page 21!) */}
        {selectedCategory && (
          <div className="space-y-6">
            {/* Starting Stage & Acreage Bar */}
            <section className="rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-semibold text-[#17211B] dark:text-[#ECF1EE]">
                    Where are you starting from?
                  </h2>
                  <p className="text-xs text-[#55635A] dark:text-[#9AA89E]">
                    Earlier stages are marked complete automatically so you can jump right in.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor="new-plan-acres" className="text-xs font-medium text-[#55635A] dark:text-[#9AA89E]">
                    Acres
                  </label>
                  <input
                    id="new-plan-acres"
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={newAcres}
                    onChange={(e) => setNewAcres(Math.max(0.5, Number(e.target.value) || 0.5))}
                    className="w-20 h-9 px-2.5 text-sm font-mono tabular-nums rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                {START_STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStartingStage(st.id)}
                    className={`p-3 text-left rounded-xl border transition-colors cursor-pointer ${
                      startingStage === st.id
                        ? 'border-[#1B5E3A] bg-[#EAF5EC] text-[#144A2D] dark:border-[#49B178] dark:bg-[#193022] dark:text-[#8BE0AE]'
                        : 'border-[#DCE2DA] dark:border-[#2A3730] bg-[#FAFBF9] dark:bg-[#17201B] text-[#45534A] dark:text-[#B1BFB5]'
                    }`}
                  >
                    <p className="text-xs font-semibold">{st.label}</p>
                    <p className="text-[11px] opacity-80 mt-0.5">{st.hint}</p>
                  </button>
                ))}
              </div>
            </section>

            {/* Variety Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {varieties.map((item) => {
                const alreadyActive = Boolean(plans[item.id]);
                return (
                  <article
                    key={item.id}
                    className="group rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-5 flex flex-col justify-between gap-4 hover:border-[#1B5E3A] dark:hover:border-[#49B178] hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div>
                      <div className="flex items-start gap-3.5">
                        <CropItemAvatar cropId={item.id} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-bold text-[#17211B] dark:text-[#ECF1EE] leading-snug">
                              {item.name}
                            </h3>
                            {alreadyActive && (
                              <span className="text-[11px] font-semibold text-[#1B5E3A] dark:text-[#66D195] shrink-0">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-[#55635A] dark:text-[#9AA89E] leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-[#EEF1EC] dark:border-[#1F2A24] grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[#647369] dark:text-[#88988E]">Duration</span>
                          <p className="font-semibold tabular-nums text-[#17211B] dark:text-[#ECF1EE]">
                            {item.duration}
                          </p>
                        </div>
                        <div>
                          <span className="text-[#647369] dark:text-[#88988E]">Profit potential</span>
                          <p className="font-semibold text-[#1B5E3A] dark:text-[#66D195]">
                            {item.profitPotential}
                          </p>
                        </div>
                        <div>
                          <span className="text-[#647369] dark:text-[#88988E]">Season</span>
                          <p className="font-medium text-[#17211B] dark:text-[#ECF1EE]">
                            {item.season}
                          </p>
                        </div>
                        <div>
                          <span className="text-[#647369] dark:text-[#88988E]">Water need</span>
                          <p className="font-medium text-[#1E5288] dark:text-[#7CC0F2]">
                            {item.waterNeed}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChooseCrop(item.id)}
                      className="w-full py-2.5 text-xs font-semibold rounded-xl bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors cursor-pointer"
                    >
                      {alreadyActive ? `Resume / Restart ${item.name.split(' (')[0]}` : `Choose ${item.name.split(' (')[0]}`}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (!plan) {
    return (
      <section className="rounded-2xl border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16] p-6">
        <h1 className="text-xl font-bold text-[#17211B] dark:text-[#ECF1EE]">
          Start your first farming plan
        </h1>
        <p className="mt-2 text-sm text-[#55635A] dark:text-[#9AA89E]">
          Choose a crop and set up your farm step by step.
        </p>
        <button
          type="button"
          onClick={() => setMode('new')}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-[#E8C547] text-[#261810] hover:bg-[#F2D362] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Start setup</span>
        </button>
      </section>
    );
  }

  const doneCount = plan.tasks.filter((t) => t.completed).length;
  const pct = Math.round((doneCount / Math.max(plan.tasks.length, 1)) * 100);
  const visibleTasks =
    stageFilter === 'All'
      ? plan.tasks
      : plan.tasks.filter((t) => t.stage === stageFilter);

  return (
    <div className="space-y-7">
      {/* Top Switcher + New Farming Plan Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DCE2DA] dark:border-[#24302A]">
        <div className="flex flex-wrap items-center gap-1.5">
          {Object.values(plans).map((item) => (
            <button
              key={item.cropId}
              type="button"
              onClick={() => onSelectCrop(item.cropId)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                plan.cropId === item.cropId
                  ? 'border-[#1B5E3A] bg-[#EAF5EC] text-[#144A2D] dark:border-[#49B178] dark:bg-[#193022] dark:text-[#8BE0AE]'
                  : 'border-[#DCE2DA] dark:border-[#2A3730] bg-white dark:bg-[#131A16] text-[#55635A] dark:text-[#9AA89E]'
              }`}
            >
              {item.cropName.split(' (')[0]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMode('new')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-[#E8C547] text-[#261810] hover:bg-[#F2D362] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Start New Farming Plan</span>
        </button>
      </div>

      {/* Warm Seed-to-Sale Roadmap Banner */}
      <div className="rounded-2xl overflow-hidden border border-[#DCE2DA] dark:border-[#24302A] bg-white dark:bg-[#131A16]">
        <div className="bg-gradient-to-r from-[#261810] to-[#1B5E3A] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <CropItemAvatar cropId={plan.cropId} />
            <div>
              <p className="text-xs text-[#F0CB4E] font-medium">
                Active Farming Plan · {plan.season}
              </p>
              <h1 className="mt-0.5 text-2xl font-bold text-white">
                {plan.cropName}
              </h1>
              <p className="text-xs text-white/80 mt-0.5">
                {pct >= 85
                  ? 'Golden harvest stage — ready to pick'
                  : pct >= 55
                    ? 'Flowering & grain-fill stage'
                    : pct >= 25
                      ? 'Active leafy growth stage'
                      : 'Early sprout & preparation stage'}
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-lg font-semibold tabular-nums text-[#F0CB4E]">
              {pct}% complete
            </p>
            <p className="text-xs text-white/80 tabular-nums">
              {doneCount}/{plan.tasks.length} tasks · {plan.acreage} acres
            </p>
          </div>
        </div>

        <div className="p-6">
          <div className="h-2.5 rounded-full bg-[#E6ECE4] dark:bg-[#233029] overflow-hidden">
            <div
              className="h-full bg-[#1B5E3A] dark:bg-[#49B178] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {(['All', ...STAGES] as const).map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setStageFilter(stage)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  stageFilter === stage
                    ? 'border-[#1B5E3A] bg-[#E6F2EA] text-[#144A2D] dark:border-[#49B178] dark:bg-[#1D3528] dark:text-[#8BE0AE]'
                    : 'border-[#DCE2DA] dark:border-[#2A3730] text-[#55635A] dark:text-[#9AA89E] hover:bg-[#F6F7F5] dark:hover:bg-[#1A241E]'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add Task Form */}
      <form
        onSubmit={handleSubmit}
        className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-5 grid sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-5">
          <label htmlFor="task-title" className="block text-xs font-medium text-[#55635A] dark:text-[#9AA89E] mb-1">
            Add new field task
          </label>
          <input
            id="task-title"
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="e.g. Check bund seepage after canal release"
            className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
          />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="task-stage" className="block text-xs font-medium text-[#55635A] dark:text-[#9AA89E] mb-1">
            Stage
          </label>
          <select
            id="task-stage"
            value={newStage}
            onChange={(e) => setNewStage(e.target.value as FarmTask['stage'])}
            className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
          >
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="task-due" className="block text-xs font-medium text-[#55635A] dark:text-[#9AA89E] mb-1">
            Timing
          </label>
          <input
            id="task-due"
            type="text"
            value={newDue}
            onChange={(e) => setNewDue(e.target.value)}
            className="w-full h-10 px-3 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-[#F6F7F5] dark:bg-[#0E1411]"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full h-10 inline-flex items-center justify-center gap-1.5 px-4 text-sm font-medium rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </form>

      {/* Task List */}
      <div className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] divide-y divide-[#EEF1EC] dark:divide-[#1F2A24]">
        {visibleTasks.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#55635A] dark:text-[#9AA89E]">
            No tasks in this stage yet. Add one above to track it.
          </div>
        ) : (
          visibleTasks.map((task) => (
            <div
              key={task.id}
              className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F9FAF8] dark:hover:bg-[#17201B]"
            >
              <button
                type="button"
                onClick={() => onToggleTask(plan.cropId, task.id)}
                className="flex items-start gap-3.5 text-left flex-1 min-w-0 cursor-pointer"
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                    task.completed
                      ? 'bg-[#1B5E3A] border-[#1B5E3A] text-white dark:bg-[#2F7D52] dark:border-[#2F7D52]'
                      : 'border-[#BFC9BE] dark:border-[#3A4A41]'
                  }`}
                >
                  {task.completed && <Check className="w-3.5 h-3.5" />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      task.completed
                        ? 'line-through text-[#7B887F] dark:text-[#738278]'
                        : 'text-[#17211B] dark:text-[#ECF1EE]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-[#55635A] dark:text-[#9AA89E] mt-0.5">
                    {task.stage} · {task.dueLabel}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onDeleteTask(plan.cropId, task.id)}
                aria-label={`Delete task ${task.title}`}
                className="p-2 rounded-md text-[#7B887F] hover:text-[#B91C1C] hover:bg-[#FDECEC] dark:hover:bg-[#3A1E1E] transition-colors shrink-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
