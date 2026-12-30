import { useState } from 'react';
import { ArrowRight, Mic, X } from 'lucide-react';
import type { Language, ViewId } from '../types';
import MithraMascot from './MithraMascot';

interface MithraFloatingAvatarProps {
  language: Language;
  farmerName: string;
  activeCropName: string;
  showGreetingOnHome: boolean;
  onNavigate: (view: ViewId) => void;
}

/**
 * Interactive floating Mithra character shown in the workspace after login/demo.
 * Replaces the old boxed "Mithra AI" card with direct tap-to-chat interaction.
 */
export default function MithraFloatingAvatar({
  language,
  farmerName,
  activeCropName,
  showGreetingOnHome,
  onNavigate,
}: MithraFloatingAvatarProps) {
  const [open, setOpen] = useState(false);
  const [dismissedBubble, setDismissedBubble] = useState(false);
  const shortCrop = activeCropName.split(' (')[0];
  const firstName = farmerName.split(' ')[0];

  const quickPrompts =
    language === 'kn'
      ? [
          { label: 'ಇಂದಿನ ಹವಾಮಾನ ಸಲಹೆ', view: 'weather' as ViewId },
          { label: `${shortCrop} ಬೆಳೆ ಯೋಜನೆ`, view: 'plan' as ViewId },
          { label: 'ಎಲೆ ರೋಗ ಪರೀಕ್ಷೆ', view: 'disease' as ViewId },
        ]
      : [
          { label: "Today's weather & spray cue", view: 'weather' as ViewId },
          { label: `Check ${shortCrop} next step`, view: 'plan' as ViewId },
          { label: 'Leaf disease photo guide', view: 'disease' as ViewId },
        ];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Direct Interaction Popover */}
      {open && (
        <div className="pointer-events-auto w-[290px] sm:w-[320px] rounded-2xl border border-[#C7DFCB] dark:border-[#24432D] bg-white dark:bg-[#131A16] shadow-2xl overflow-hidden km-page-in">
          <div className="bg-gradient-to-r from-[#174A4E] via-[#1B5E3A] to-[#2B7B4D] text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-11 h-12 shrink-0 flex items-center justify-center">
                <MithraMascot size="sm" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-tight">
                  {language === 'kn' ? 'ಮಿತ್ರ ಸಹಾಯಕ' : 'Mithra Buddy'}
                </p>
                <p className="text-[11px] text-[#CBEFD8] truncate">
                  {language === 'kn' ? 'ನೇರ ಸಹಾಯ ಮತ್ತು ಧ್ವನಿ' : 'Preview companion · Tap to go'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Mithra quick menu"
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            <p className="text-xs text-[#3D4B42] dark:text-[#C5D1C9] leading-relaxed">
              {language === 'kn'
                ? `ನಮಸ್ಕಾರ ${firstName}! ${shortCrop} ಬಗ್ಗೆ ಅಥವಾ ಇಂದಿನ ಕೃಷಿ ಕೆಲಸಕ್ಕೆ ನೇರವಾಗಿ ಕೇಳಿ.`
                : `Hi ${firstName}! Need help with your ${shortCrop} plan, weather, or a crop question?`}
            </p>

            <div className="space-y-1.5">
              {quickPrompts.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate(item.view);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium rounded-xl border border-[#DCE2DA] dark:border-[#24302A] bg-[#F8FAF7] dark:bg-[#19221D] text-[#17211B] dark:text-[#ECF1EE] hover:border-[#1B5E3A] hover:bg-[#EAF5EC] dark:hover:border-[#49B178] dark:hover:bg-[#1D3528] transition-colors cursor-pointer text-left"
                >
                  <span className="truncate">{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1B5E3A] dark:text-[#66D195] shrink-0" />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate('chat');
                }}
                className="col-span-4 inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold rounded-xl bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors cursor-pointer"
              >
                <span>{language === 'kn' ? 'ಮಿತ್ರ ಜೊತೆ ಮಾತನಾಡಿ' : 'Chat with Mithra'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onNavigate('chat');
                }}
                aria-label="Open voice assistant"
                title="Voice chat"
                className="col-span-1 flex items-center justify-center py-2.5 rounded-xl bg-[#E8C547] text-[#261810] hover:bg-[#F2D362] transition-colors cursor-pointer"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Avatar Row with optional Greeting Speech Bubble on Home */}
      <div className="flex items-center gap-2.5 pointer-events-auto">
        {!open && showGreetingOnHome && !dismissedBubble && (
          <div className="hidden sm:flex items-center gap-2 rounded-2xl rounded-br-sm border border-[#C7DFCB] dark:border-[#2C4F38] bg-white dark:bg-[#15201A] px-3.5 py-2 shadow-lg">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-left text-xs font-semibold text-[#17211B] dark:text-[#ECF1EE] hover:text-[#1B5E3A] dark:hover:text-[#66D195] cursor-pointer"
            >
              {language === 'kn' ? 'ನಮಸ್ಕಾರ! ಮಿತ್ರ ಸಹಾಯ ಬೇಕೇ?' : `Ask Mithra about ${shortCrop}`}
            </button>
            <button
              type="button"
              onClick={() => setDismissedBubble(true)}
              aria-label="Dismiss greeting"
              className="text-[#88968D] hover:text-[#35443B] dark:hover:text-[#ECF1EE] cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open Mithra farming buddy"
          className="group relative flex flex-col items-center cursor-pointer focus-visible:rounded-2xl transition-transform duration-300 hover:scale-105 active:scale-95 bg-transparent border-0 p-0"
        >
          <MithraMascot size="md" className="drop-shadow-[0_10px_18px_rgba(20,56,42,0.3)]" />
          <span className="-mt-1 px-2.5 py-0.5 rounded-lg bg-[#1B5E3A] text-white text-[10px] font-bold tracking-wide shadow-md border border-white/80">
            {language === 'kn' ? 'ಮಿತ್ರ' : 'Mithra'}
          </span>
        </button>
      </div>
    </div>
  );
}
