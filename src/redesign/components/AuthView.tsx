import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, ArrowRight, MapPin, PlayCircle } from 'lucide-react';
import { DISTRICTS, IMAGES } from '../data/krishiData';
import { apiRequest } from '../services/api';
import SafeImage from './SafeImage';

export interface RegistrationDetails {
  name: string;
  phone: string;
  email: string;
  password: string;
  district: string;
  taluk: string;
  village: string;
  soilType: string;
  landSize: string;
}

interface AuthViewProps {
  error: string;
  onStartDemo: () => void;
  onLogin: (identifier: string, password: string) => Promise<void>;
  onRegister: (details: RegistrationDetails) => Promise<void>;
  onBack: () => void;
}

export default function AuthView({
  error,
  onStartDemo,
  onLogin,
  onRegister,
  onBack,
}: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [taluk, setTaluk] = useState('');
  const [village, setVillage] = useState('');
  const [soilType, setSoilType] = useState('');
  const [landSize, setLandSize] = useState('');
  const [busy, setBusy] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  const selectedDistrict = DISTRICTS.find((district) => district.id === districtId);

  const useCurrentLocation = () => {
    setLocationNotice('');
    if (!navigator.geolocation) {
      setLocationNotice('Location detection is not available in this browser.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const params = new URLSearchParams({
            lat: String(coords.latitude),
            lon: String(coords.longitude),
          });
          const result = await apiRequest<{ district?: string; state?: string }>(
            `/features/location/geo?${params.toString()}`
          );
          const normalizedName = result.district
            ?.trim()
            .toLowerCase()
            .replace(/\s+district$/, '')
            .replace(/\s+urban$/, '');
          const districtAliases: Record<string, string> = {
            bangalore: 'bengaluru',
            mysore: 'mysuru',
          };
          const districtName = normalizedName ? districtAliases[normalizedName] ?? normalizedName : '';
          const detectedDistrict = DISTRICTS.find(
            (district) => district.name.toLowerCase() === districtName
          );
          if (!detectedDistrict) {
            setLocationNotice(
              result.district
                ? `${result.district} is not in the supported district list. Please choose your district.`
                : 'Could not match your location to a supported district. Please choose one.'
            );
            return;
          }
          setDistrictId(detectedDistrict.id);
          setTaluk('');
          setLocationNotice(
            `Detected ${detectedDistrict.name}${result.state ? `, ${result.state}` : ''}. Confirm or change it if needed.`
          );
        } catch (error) {
          setLocationNotice(`Could not determine your district: ${(error as Error).message}`);
        } finally {
          setLocating(false);
        }
      },
      (error) => {
        setLocationNotice(
          error.code === error.PERMISSION_DENIED
            ? 'Location permission was denied. Allow access in your browser settings and try again.'
            : error.code === error.TIMEOUT
              ? 'Location detection timed out. Please try again.'
              : 'Your current location could not be detected.'
        );
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (mode === 'register' && !selectedDistrict) {
      setAuthMessage('Please select a district or use your current location.');
      return;
    }
    setBusy(true);
    setAuthMessage('');
    try {
      if (mode === 'login') {
        await onLogin(identifier.trim(), password);
      } else if (mode === 'register') {
        await onRegister({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          password,
          district: selectedDistrict.name,
          taluk,
          village: village.trim(),
          soilType,
          landSize,
        });
      } else if (!otpSent) {
        const result = await apiRequest<{ message: string }>('/auth/send-otp', {
          method: 'POST',
          body: { identifier: identifier.trim() },
        });
        setOtpSent(true);
        setAuthMessage(result.message);
      } else if (!otpVerified) {
        await apiRequest('/auth/verify-otp', {
          method: 'POST',
          body: { identifier: identifier.trim(), otp },
        });
        setOtpVerified(true);
        setAuthMessage('Code verified. Choose a new password.');
      } else {
        const result = await apiRequest<{ message: string }>('/auth/reset-password', {
          method: 'POST',
          body: { identifier: identifier.trim(), otp, newPassword },
        });
        setMode('login');
        setPassword('');
        setOtp('');
        setNewPassword('');
        setOtpSent(false);
        setOtpVerified(false);
        setAuthMessage(result.message);
      }
    } catch (error) {
      setAuthMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EE] dark:bg-[#0E1411] text-[#261810] dark:text-[#ECF1EE] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[920px] rounded-2xl overflow-hidden border border-[#E5DDD0] dark:border-[#24302A] bg-white dark:bg-[#131A16] shadow-xl grid md:grid-cols-12">
        <div className="md:col-span-5 relative bg-[#261810] text-white p-8 flex flex-col justify-between min-h-[260px]">
          <SafeImage
            src={IMAGES.hero}
            alt="Karnataka green terraced paddy fields"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            fallbackLabel="Krishi Mithra"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#261810]/85 via-[#261810]/70 to-[#1B5E3A]/85" aria-hidden="true" />
          <div className="relative z-10">
            <p className="font-display text-2xl font-bold tracking-tight">
              <span className="text-[#F0CB4E]">Krishi</span>{' '}
              <span className="text-[#B8DFC0] font-medium">Mithra</span>
            </p>
            <p className="mt-2 text-sm text-white/85">The Future of Smart Farming</p>
          </div>
          <div className="relative z-10 mt-8">
            <p className="text-xs font-medium text-[#F0CB4E]">Your farm, your progress</p>
            <p className="mt-1 text-sm text-white/85 leading-relaxed">
              Sign in to sync farm tasks and field journal entries, or explore the local demo.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#261810] dark:text-[#ECF1EE]">
                {mode === 'login' ? 'Welcome back' : 'Create your farmer account'}
              </h1>
              <p className="mt-1 text-xs text-[#5C4E44] dark:text-[#9AA89E]">
                Your account is securely managed by the Krishi Mithra backend.
              </p>
            </div>
            <button type="button" onClick={onBack} className="inline-flex items-center gap-1 text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E] shrink-0 cursor-pointer">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {error}
            </p>
          )}
          {authMessage && (
            <p role="status" className="rounded-lg border border-[#DCE2DA] bg-[#F6F7F5] px-3 py-2 text-sm text-[#35443B] dark:border-[#24302A] dark:bg-[#17201B] dark:text-[#C5D1C9]">
              {authMessage}
            </p>
          )}

          <button type="button" onClick={onStartDemo} className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-[#E8C547] text-[#261810] font-semibold text-sm hover:bg-[#F2D362] transition-colors cursor-pointer">
            <PlayCircle className="w-5 h-5" />
            <span>Continue as Guest / Demo</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-[#7E7065] dark:text-[#7E8E84]">
            <span className="flex-1 h-px bg-[#E5DDD0] dark:bg-[#24302A]" />
            <span>{mode === 'login' ? 'or sign in to your account' : mode === 'register' ? 'your account details' : 'reset your password'}</span>
            <span className="flex-1 h-px bg-[#E5DDD0] dark:bg-[#24302A]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 max-h-[58vh] overflow-y-auto pr-1">
            {mode === 'register' ? (
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    Farmer name
                    <input required minLength={2} value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                  </label>
                  <label className="text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    Phone number
                    <input required inputMode="numeric" pattern="[0-9]{10}" value={phone} onChange={(event) => setPhone(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                  </label>
                </div>
                <label className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                  Email (optional)
                  <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    District
                    <select required value={districtId} onChange={(event) => { setDistrictId(event.target.value); setTaluk(''); setLocationNotice(''); }} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]">
                      <option value="">Select district</option>
                      {DISTRICTS.map((district) => <option key={district.id} value={district.id}>{district.name}</option>)}
                    </select>
                  </label>
                  <label className="text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    Taluk
                    <select value={taluk} onChange={(event) => setTaluk(event.target.value)} disabled={!selectedDistrict} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]">
                      <option value="">Select taluk</option>
                      {selectedDistrict?.taluks.map((item) => <option key={item} value={item}>{item}</option>)}
                    </select>
                  </label>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={useCurrentLocation}
                    disabled={locating}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] px-3 text-xs font-medium text-[#1B5E3A] dark:text-[#8BE0AE] disabled:opacity-60 cursor-pointer"
                  >
                    <MapPin className="h-4 w-4" />
                    {locating ? 'Finding your district…' : 'Use current location'}
                  </button>
                  {locationNotice && (
                    <p role="status" aria-live="polite" className="mt-1.5 text-xs text-[#55635A] dark:text-[#9AA89E]">
                      {locationNotice}
                    </p>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    Village
                    <input value={village} onChange={(event) => setVillage(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                  </label>
                  <label className="text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    Soil type
                    <input placeholder="e.g., Red loam" value={soilType} onChange={(event) => setSoilType(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                  </label>
                </div>
                <label className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                  Farm size (acres)
                  <input required type="number" min="0.1" step="0.1" value={landSize} onChange={(event) => setLandSize(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                </label>
              </>
            ) : (
              <label className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                Phone or email
                <input required autoComplete="username" value={identifier} onChange={(event) => { setIdentifier(event.target.value); setOtpSent(false); setOtpVerified(false); }} className="mt-1 w-full h-11 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
              </label>
            )}
            {mode === 'reset' && (
              <>
                <label className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                  Six-digit reset code
                  <input required inputMode="numeric" pattern="[0-9]{6}" value={otp} onChange={(event) => { setOtp(event.target.value); setOtpVerified(false); }} className="mt-1 w-full h-11 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                </label>
                {otpVerified && (
                  <label className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                    New password
                    <input required minLength={8} type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="mt-1 w-full h-11 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                  </label>
                )}
              </>
            )}
            {(mode === 'login' || mode === 'register') && (
              <label className="block text-xs font-medium text-[#5C4E44] dark:text-[#9AA89E]">
                Password
                <input required minLength={mode === 'register' ? 8 : 1} type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} className="mt-1 w-full h-11 px-3 rounded-lg border border-[#D4CBBF] dark:border-[#2C3A33] bg-[#FAF6EE] dark:bg-[#0E1411]" />
                {mode === 'register' && <span className="mt-1 block text-[11px]">Use at least 8 characters.</span>}
              </label>
            )}
            <button disabled={busy} type="submit" className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B5E3A] text-white font-semibold text-sm hover:bg-[#144A2D] disabled:opacity-60 transition-colors cursor-pointer">
              <span>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : !otpSent ? 'Send reset code' : !otpVerified ? 'Verify code' : 'Reset password'}</span>
              {!busy && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {mode === 'login' ? (
            <div className="flex justify-between gap-3 text-sm">
              <button type="button" onClick={() => { setMode('register'); setAuthMessage(''); }} className="text-[#1B5E3A] dark:text-[#8BE0AE] underline underline-offset-2 cursor-pointer">New farmer? Create an account</button>
              <button type="button" onClick={() => { setMode('reset'); setAuthMessage(''); }} className="text-[#1B5E3A] dark:text-[#8BE0AE] underline underline-offset-2 cursor-pointer">Forgot password?</button>
            </div>
          ) : mode === 'register' ? (
            <button type="button" onClick={() => { setMode('login'); setAuthMessage(''); }} className="text-sm text-[#1B5E3A] dark:text-[#8BE0AE] underline underline-offset-2 cursor-pointer">Already registered? Sign in</button>
          ) : (
            <button type="button" onClick={() => { setMode('login'); setAuthMessage(''); }} className="text-sm text-[#1B5E3A] dark:text-[#8BE0AE] underline underline-offset-2 cursor-pointer">Back to sign in</button>
          )}
        </div>
      </div>
    </div>
  );
}
