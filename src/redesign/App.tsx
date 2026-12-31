import { useEffect, useState } from 'react';
import AuthView from './components/AuthView';
import LandingView from './components/LandingView';
import WorkspaceShell from './components/WorkspaceShell';
import ChatView from './components/views/ChatView';
import DashboardView from './components/views/DashboardView';
import DiseaseLabView from './components/views/DiseaseLabView';
import FarmPlanView from './components/views/FarmPlanView';
import FinanceView from './components/views/FinanceView';
import JournalView from './components/views/JournalView';
import LocalSupportView from './components/views/LocalSupportView';
import MarketView from './components/views/MarketView';
import RentalsView from './components/views/RentalsView';
import SchemesView from './components/views/SchemesView';
import SettingsView from './components/views/SettingsView';
import SoilLabView from './components/views/SoilLabView';
import WeatherView from './components/views/WeatherView';
import {
  DISTRICTS,
  DEFAULT_FINANCE,
  DEFAULT_PROFILE,
  INITIAL_CROP_PLANS,
  INITIAL_JOURNAL,
  LANGUAGE_OPTIONS,
} from './data/krishiData';
import { CROP_CATALOG, createCropPlanFromTemplate } from './data/cropCatalog';
import { apiRequest } from './services/api';
import type { RegistrationDetails } from './components/AuthView';
import type {
  CropPlan,
  FarmTask,
  FarmerProfile,
  FinanceInputs,
  JournalEntry,
  Language,
  MandiRow,
  RentalDraftRequest,
  ThemeMode,
  ViewId,
} from './types';

const STORAGE_KEY = 'krishi_mithra_redesign_v1';
const ACCOUNT_KEY = 'farmer';

interface StoredState {
  profile: FarmerProfile;
  plans: Record<string, CropPlan>;
  activeCropId: string;
  journal: JournalEntry[];
  rentalDrafts: RentalDraftRequest[];
  finance: FinanceInputs;
  language: Language;
  theme: ThemeMode;
}

interface ApiUser {
  _id: string;
  name: string;
  phone?: string;
  email?: string;
  district?: string;
  taluk?: string;
  village?: string;
  soilType?: string;
  landSize?: string | number;
  activeCrop?: string;
  currentStage?: string;
  completedTasks?: Record<string, string[]>;
}

interface ApiJournalEntry {
  _id: string;
  date: string;
  activity: string;
  category: 'Expense' | 'Task' | 'Note' | 'Income';
  amount: number;
  notes?: string;
}

function currentAccountKey() {
  try {
    const farmer = JSON.parse(window.localStorage.getItem(ACCOUNT_KEY) ?? 'null') as { _id?: string } | null;
    return farmer?._id ?? 'guest';
  } catch {
    return 'guest';
  }
}

function loadInitialState(): StoredState {
  const defaults: StoredState = {
    profile: DEFAULT_PROFILE,
    plans: INITIAL_CROP_PLANS,
    activeCropId: 'paddy',
    journal: INITIAL_JOURNAL,
    rentalDrafts: [],
    finance: DEFAULT_FINANCE,
    language: 'en',
    theme: 'light',
  };

  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY}:${currentAccountKey()}`);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
      plans: parsed.plans ?? defaults.plans,
      activeCropId: parsed.activeCropId ?? defaults.activeCropId,
      journal: Array.isArray(parsed.journal) ? parsed.journal : defaults.journal,
      rentalDrafts: Array.isArray(parsed.rentalDrafts)
        ? parsed.rentalDrafts
        : defaults.rentalDrafts,
      finance: parsed.finance ?? defaults.finance,
      language: LANGUAGE_OPTIONS.some((opt) => opt.id === parsed.language)
        ? (parsed.language as Language)
        : 'en',
      theme:
        parsed.theme === 'dark' || parsed.theme === 'sunset'
          ? parsed.theme
          : 'light',
    };
  } catch {
    return defaults;
  }
}

function profileFromUser(user: ApiUser): FarmerProfile {
  const district = DISTRICTS.find((item) => item.name.toLowerCase() === user.district?.toLowerCase()) ?? DISTRICTS[0];
  const crop = CROP_CATALOG.find((item) => item.name.toLowerCase() === user.activeCrop?.toLowerCase())
    ?? CROP_CATALOG.find((item) => user.activeCrop && item.name.toLowerCase().startsWith(user.activeCrop.toLowerCase()));
  return {
    name: user.name,
    phone: user.phone ?? '',
    email: user.email ?? '',
    districtId: district.id,
    taluk: user.taluk ?? '',
    village: user.village ?? '',
    farmSizeAcres: Math.max(0.5, Number(user.landSize) || 1),
    primaryCropId: crop?.id ?? DEFAULT_PROFILE.primaryCropId,
    soilType: user.soilType ?? district.soilType,
  };
}

function journalEntryFromApi(entry: ApiJournalEntry): JournalEntry {
  let date = entry.date;
  let crop = entry.activity;
  let category: JournalEntry['category'] = entry.category;
  let notes = entry.notes ?? entry.activity;
  const metadataPrefix = 'KRISHI:';
  if (notes.startsWith(metadataPrefix)) {
    try {
      const metadata = JSON.parse(notes.slice(metadataPrefix.length)) as {
        date?: string;
        crop?: string;
        category?: JournalEntry['category'];
        notes?: string;
      };
      date = metadata.date ?? date;
      crop = metadata.crop ?? crop;
      category = metadata.category ?? category;
      notes = metadata.notes ?? notes;
    } catch {
      notes = entry.notes ?? entry.activity;
    }
  }
  return {
    id: entry._id,
    date: date.slice(0, 10),
    crop,
    category,
    amountInr: Number(entry.amount) || 0,
    notes,
  };
}

function progressPayload(plan: CropPlan) {
  const stageForTask: Record<FarmTask['stage'], 'Setup' | 'Cultivation' | 'Harvest'> = {
    'Land Prep': 'Setup',
    Sowing: 'Setup',
    Vegetative: 'Cultivation',
    Flowering: 'Cultivation',
    Harvest: 'Harvest',
  };
  const completedTasks: Record<string, string[]> = {};
  plan.tasks.filter((task) => task.completed).forEach((task) => {
    const stage = stageForTask[task.stage];
    completedTasks[stage] ??= [];
    completedTasks[stage].push(task.title.slice(0, 100));
  });
  const firstIncomplete = plan.tasks.find((task) => !task.completed);
  const currentStage = firstIncomplete ? stageForTask[firstIncomplete.stage] : 'Sale';
  return { activeCrop: plan.cropName, currentStage, completedTasks };
}

function stateForUser(user: ApiUser): StoredState {
  const base = loadInitialState();
  const profile = profileFromUser(user);
  let hasSavedAccountState = false;
  try {
    hasSavedAccountState = Boolean(window.localStorage.getItem(`${STORAGE_KEY}:${user._id}`));
  } catch {
    hasSavedAccountState = false;
  }
  const plans = hasSavedAccountState ? { ...base.plans } : {};
  const savedActiveCropId = plans[base.activeCropId]
    ? base.activeCropId
    : Object.keys(plans)[0] ?? '';
  const accountCrop = user.activeCrop?.trim();
  const template = (accountCrop
    ? CROP_CATALOG.find((item) => item.name.toLowerCase() === accountCrop.toLowerCase())
      ?? CROP_CATALOG.find((item) => item.name.toLowerCase().startsWith(accountCrop.toLowerCase()))
    : undefined)
    ?? CROP_CATALOG.find((item) => item.id === savedActiveCropId);
  let activeCropId = savedActiveCropId;
  if (template) {
    const savedTasks = user.completedTasks ?? {};
    const stageForTask: Record<FarmTask['stage'], string> = {
      'Land Prep': 'Setup',
      Sowing: 'Setup',
      Vegetative: 'Cultivation',
      Flowering: 'Cultivation',
      Harvest: 'Harvest',
    };
    const plan = plans[template.id]
      ? { ...plans[template.id], acreage: profile.farmSizeAcres }
      : createCropPlanFromTemplate(template, 'Land Prep', profile.farmSizeAcres);
    plan.tasks = plan.tasks.map((task) => ({
      ...task,
      completed: savedTasks[stageForTask[task.stage]]?.includes(task.title)
        ?? (hasSavedAccountState ? task.completed : false),
    }));
    plans[template.id] = plan;
    activeCropId = template.id;
  }
  return { ...base, profile, plans, activeCropId, journal: [] };
}

function hasFarmPlan(state: StoredState) {
  return Boolean(state.plans[state.activeCropId] ?? Object.values(state.plans)[0]);
}

export default function App() {
  const [view, setView] = useState<ViewId>('landing');
  const [planStartMode, setPlanStartMode] = useState<'active' | 'new'>('active');
  const [isDemo, setIsDemo] = useState(true);
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [authError, setAuthError] = useState('');
  const [serverNotice, setServerNotice] = useState('');
  const [marketRows, setMarketRows] = useState<MandiRow[] | null>(null);
  const [marketSource, setMarketSource] = useState('Sample data');

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = state.theme;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(`${STORAGE_KEY}:${currentAccountKey()}`, JSON.stringify(state));
    } catch {
      setServerNotice('Could not save local preferences in this browser.');
    }
  }, [state]);

  useEffect(() => {
    const token = window.localStorage.getItem('token');
    if (!token) return;
    let active = true;
    apiRequest<{ user: ApiUser }>('/user/me', { authenticated: true })
      .then(({ user }) => {
        if (!active) return;
        window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(user));
        const accountState = stateForUser(user);
        const hasPlan = hasFarmPlan(accountState);
        setIsDemo(false);
        setState(accountState);
        setPlanStartMode(hasPlan ? 'active' : 'new');
        void apiRequest<{ data: ApiJournalEntry[] }>('/user/journal', { authenticated: true })
          .then((result) => {
            if (active) {
              setState((prev) => ({ ...prev, journal: result.data.map(journalEntryFromApi) }));
            }
          })
          .catch((error: Error) => {
            if (active) {
              setServerNotice(`Could not load your field journal: ${error.message}`);
            }
          });
      })
      .catch((error: Error) => {
        if (active) {
          window.localStorage.removeItem('token');
          window.localStorage.removeItem(ACCOUNT_KEY);
          setIsDemo(true);
          setAuthError(`Your saved session could not be restored: ${error.message}`);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (view !== 'market' && view !== 'dashboard') return;
    let active = true;
    apiRequest<{
      prices: Array<{
        state: string;
        district: string;
        market: string;
        commodity: string;
        variety: string;
        minPrice: number;
        modalPrice: number;
        maxPrice: number;
        arrivalDate?: string;
      }>;
      source: string;
      isSimulated: boolean;
      fetchedAt?: string;
    }>('/features/marketplace?state=Karnataka')
      .then((result) => {
        if (!active) return;
        const rows = result.prices.filter((row) => (
          Number.isFinite(row.minPrice)
          && Number.isFinite(row.modalPrice)
          && Number.isFinite(row.maxPrice)
        )).map((row, index) => ({
          id: `${row.district}-${row.market}-${row.commodity}-${index}`,
          commodity: row.commodity,
          variety: row.variety,
          market: row.market,
          district: row.district,
          minPrice: row.minPrice,
          modalPrice: row.modalPrice,
          maxPrice: row.maxPrice,
          updatedDate: row.arrivalDate || result.fetchedAt?.slice(0, 10) || '',
        }));
        setMarketRows(rows);
        setMarketSource(result.isSimulated ? 'Sample prices · Simulated' : `Live prices · ${result.source}`);
        setServerNotice('');
      })
      .catch((error: Error) => {
        if (active) {
          setMarketRows(null);
          setMarketSource('Sample data · Live feed unavailable');
          setServerNotice(`Could not load mandi prices: ${error.message}`);
        }
      });
    return () => {
      active = false;
    };
  }, [view]);

  const acceptLogin = async (token: string, user: ApiUser) => {
    window.localStorage.setItem('token', token);
    window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(user));
    const accountState = stateForUser(user);
    const hasPlan = hasFarmPlan(accountState);
    setState(accountState);
    setIsDemo(false);
    setPlanStartMode(hasPlan ? 'active' : 'new');
    setAuthError('');
    setServerNotice('');
    setView(hasPlan ? 'dashboard' : 'plan');
    try {
      const result = await apiRequest<{ data: ApiJournalEntry[] }>('/user/journal', { authenticated: true });
      setState((prev) => ({ ...prev, journal: result.data.map(journalEntryFromApi) }));
    } catch (error) {
      setServerNotice(`Could not load your field journal: ${(error as Error).message}`);
    }
  };

  const handleLogin = async (identifier: string, password: string) => {
    setAuthError('');
    try {
      const result = await apiRequest<{ token: string; user: ApiUser }>('/auth/login', {
        method: 'POST',
        body: { identifier, password },
      });
      await acceptLogin(result.token, result.user);
    } catch (error) {
      setAuthError((error as Error).message);
    }
  };

  const handleRegister = async (details: RegistrationDetails) => {
    setAuthError('');
    try {
      await apiRequest('/auth/register', { method: 'POST', body: details });
      await handleLogin(details.phone, details.password);
    } catch (error) {
      setAuthError((error as Error).message);
    }
  };

  const handleSignOut = () => {
    window.localStorage.removeItem('token');
    window.localStorage.removeItem(ACCOUNT_KEY);
    setIsDemo(true);
    setState(loadInitialState());
    setAuthError('');
    setServerNotice('');
    handleNavigate('landing');
  };

  const activePlan =
    state.plans[state.activeCropId] ??
    Object.values(state.plans)[0];

  const saveProgress = async (plan: CropPlan) => {
    if (isDemo) return;
    try {
      await apiRequest('/user/update-progress', {
        method: 'POST',
        authenticated: true,
        body: progressPayload(plan),
      });
      setServerNotice('');
    } catch (error) {
      setServerNotice(`Could not save crop progress: ${(error as Error).message}`);
    }
  };

  const handleToggleTask = (cropId: string, taskId: string) => {
    const target = state.plans[cropId];
    if (!target) return;
    const changedPlan = {
      ...target,
      tasks: target.tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      ),
    };
    setState((prev) => ({ ...prev, plans: { ...prev.plans, [cropId]: changedPlan } }));
    void saveProgress(changedPlan);
  };

  const handleAddTask = (cropId: string, task: Omit<FarmTask, 'id'>) => {
    const target = state.plans[cropId];
    if (!target) return;
    const changedPlan = { ...target, tasks: [...target.tasks, { ...task, id: `task-${Date.now()}` }] };
    setState((prev) => ({ ...prev, plans: { ...prev.plans, [cropId]: changedPlan } }));
    void saveProgress(changedPlan);
  };

  const handleDeleteTask = (cropId: string, taskId: string) => {
    const target = state.plans[cropId];
    if (!target) return;
    const changedPlan = { ...target, tasks: target.tasks.filter((task) => task.id !== taskId) };
    setState((prev) => ({ ...prev, plans: { ...prev.plans, [cropId]: changedPlan } }));
    void saveProgress(changedPlan);
  };

  const handleAddJournal = async (entry: Omit<JournalEntry, 'id'>): Promise<boolean> => {
    if (!isDemo) {
      const category = entry.category === 'Observation'
        ? 'Note'
        : entry.category === 'Harvest' && entry.amountInr > 0
          ? 'Income'
          : entry.amountInr > 0
            ? 'Expense'
            : 'Task';
      const metadata = `KRISHI:${JSON.stringify({
        date: entry.date,
        crop: entry.crop,
        category: entry.category,
        notes: entry.notes.slice(0, 260),
      })}`;
      try {
        const result = await apiRequest<{ entry: ApiJournalEntry }>('/user/journal', {
          method: 'POST',
          authenticated: true,
          body: {
            activity: entry.crop,
            category,
            amount: entry.amountInr,
            notes: metadata,
          },
        });
        setState((prev) => ({ ...prev, journal: [journalEntryFromApi(result.entry), ...prev.journal] }));
        setServerNotice('');
      } catch (error) {
        setServerNotice(`Could not save journal entry: ${(error as Error).message}`);
        return false;
      }
      return true;
    }
    setState((prev) => ({
      ...prev,
      journal: [{ ...entry, id: `j-${Date.now()}` }, ...prev.journal],
    }));
    return true;
  };

  const handleDeleteJournal = async (id: string) => {
    if (!isDemo) {
      try {
        await apiRequest(`/user/journal/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          authenticated: true,
        });
        setServerNotice('');
      } catch (error) {
        setServerNotice(`Could not delete journal entry: ${(error as Error).message}`);
        return;
      }
    }
    setState((prev) => ({
      ...prev,
      journal: prev.journal.filter((entry) => entry.id !== id),
    }));
  };

  const handleSaveRentalDraft = (draft: Omit<RentalDraftRequest, 'id'>) => {
    setState((prev) => ({
      ...prev,
      rentalDrafts: [{ ...draft, id: `rd-${Date.now()}` }, ...prev.rentalDrafts],
    }));
  };

  const handleDeleteRentalDraft = (id: string) => {
    setState((prev) => ({
      ...prev,
      rentalDrafts: prev.rentalDrafts.filter((item) => item.id !== id),
    }));
  };

  const handleResetDemoData = () => {
    setState({
      profile: DEFAULT_PROFILE,
      plans: INITIAL_CROP_PLANS,
      activeCropId: 'paddy',
      journal: INITIAL_JOURNAL,
      rentalDrafts: [],
      finance: DEFAULT_FINANCE,
      language: state.language,
      theme: state.theme,
    });
  };

  const handleCreatePlan = (newPlan: CropPlan) => {
    setState((prev) => ({
      ...prev,
      plans: { ...prev.plans, [newPlan.cropId]: newPlan },
      activeCropId: newPlan.cropId,
      profile: { ...prev.profile, primaryCropId: newPlan.cropId },
    }));
    setPlanStartMode('active');
    void saveProgress(newPlan);
  };

  const handleNavigate = (next: ViewId) => {
    const target = !activePlan && next !== 'plan' && next !== 'landing' && next !== 'auth'
      ? 'plan'
      : next;
    if (target === 'plan') setPlanStartMode(activePlan ? 'active' : 'new');
    setView(target);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenNewPlan = () => {
    setPlanStartMode('new');
    setView('plan');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (view === 'landing') {
    return (
      <LandingView
        language={state.language}
        onNavigate={(next) => {
          if (next === 'dashboard') {
            window.localStorage.removeItem('token');
            window.localStorage.removeItem(ACCOUNT_KEY);
            setIsDemo(true);
            setState(loadInitialState());
          }
          handleNavigate(next);
        }}
      />
    );
  }

  if (view === 'auth') {
    return (
      <AuthView
        error={authError}
        onStartDemo={() => {
          window.localStorage.removeItem('token');
          window.localStorage.removeItem(ACCOUNT_KEY);
          setAuthError('');
          setIsDemo(true);
          setState(loadInitialState());
          setPlanStartMode('active');
          setView('dashboard');
        }}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onBack={() => handleNavigate('landing')}
      />
    );
  }

  const cycleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme:
        prev.theme === 'light'
          ? 'dark'
          : prev.theme === 'dark'
            ? 'sunset'
            : 'light',
    }));
  };

  return (
    <WorkspaceShell
      activeView={view}
      onNavigate={handleNavigate}
      language={state.language}
      onSelectLanguage={(language) => setState((prev) => ({ ...prev, language }))}
      theme={state.theme}
      onToggleTheme={cycleTheme}
      profile={state.profile}
      activeCropName={activePlan?.cropName ?? 'Choose your first crop'}
      isDemo={isDemo}
      onExitDemo={() => handleNavigate('landing')}
      onSignOut={handleSignOut}
    >
      {serverNotice && (
        <p role="alert" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
          {serverNotice}
        </p>
      )}
      {view === 'dashboard' && activePlan && (
        <DashboardView
          language={state.language}
          profile={state.profile}
          onChangeDistrict={(districtId) =>
            setState((prev) => ({
              ...prev,
              profile: {
                ...prev.profile,
                districtId,
                taluk:
                  prev.profile.districtId === districtId
                    ? prev.profile.taluk
                    : '',
              },
            }))
          }
          activePlan={activePlan}
          journal={state.journal}
          onNavigate={handleNavigate}
          onStartNewPlan={handleOpenNewPlan}
          marketRows={marketRows ?? undefined}
          marketSource={marketSource}
        />
      )}

      {view === 'weather' && (
        <WeatherView
          language={state.language}
          profile={state.profile}
          isDemo={isDemo}
          onChangeDistrict={(districtId) =>
            setState((prev) => ({
              ...prev,
              profile: {
                ...prev.profile,
                districtId,
                taluk:
                  prev.profile.districtId === districtId
                    ? prev.profile.taluk
                    : '',
              },
            }))
          }
        />
      )}

      {view === 'plan' && (
        <FarmPlanView
          key={`${planStartMode}-${activePlan?.cropId ?? 'new'}`}
          plans={state.plans}
          activeCropId={activePlan?.cropId ?? ''}
          initialMode={planStartMode}
          onSelectCrop={(cropId) => {
            setState((prev) => ({ ...prev, activeCropId: cropId }));
            const selectedPlan = state.plans[cropId];
            if (selectedPlan) void saveProgress(selectedPlan);
          }}
          onCreatePlan={handleCreatePlan}
          onToggleTask={handleToggleTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      )}

      {view === 'journal' && (
        <JournalView
          entries={state.journal}
          isDemo={isDemo}
          onAddEntry={handleAddJournal}
          onDeleteEntry={handleDeleteJournal}
        />
      )}

      {view === 'market' && (
        <MarketView
          marketRows={marketRows ?? undefined}
          sourceLabel={marketSource}
        />
      )}

      {view === 'disease' && <DiseaseLabView />}

      {view === 'soil' && <SoilLabView />}

      {view === 'support' && <LocalSupportView profile={state.profile} />}

      {view === 'rentals' && (
        <RentalsView
          drafts={state.rentalDrafts}
          onSaveDraft={handleSaveRentalDraft}
          onDeleteDraft={handleDeleteRentalDraft}
        />
      )}

      {view === 'schemes' && <SchemesView />}

      {view === 'finance' && (
        <FinanceView
          finance={state.finance}
          onChangeFinance={(finance) => setState((prev) => ({ ...prev, finance }))}
        />
      )}

      {view === 'chat' && <ChatView profile={state.profile} language={state.language} isDemo={isDemo} />}

      {view === 'settings' && (
        <SettingsView
          profile={state.profile}
          onUpdateProfile={(profile) => setState((prev) => ({ ...prev, profile }))}
          language={state.language}
          onSetLanguage={(language) => setState((prev) => ({ ...prev, language }))}
          theme={state.theme}
          onSetTheme={(theme) => setState((prev) => ({ ...prev, theme }))}
          onResetDemoData={handleResetDemoData}
          isDemo={isDemo}
        />
      )}
    </WorkspaceShell>
  );
}
