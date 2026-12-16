import { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import type { AdventDay, TabId } from './types/advent';
import { ADVENT_DAYS } from './data/adventDays';
import {
  loadHasEntered,
  loadStoredNumberArray,
  saveHasEntered,
  saveStoredNumberArray,
} from './lib/advent';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CalendarScreen } from './components/CalendarScreen';
import { SurprisesScreen } from './components/SurprisesScreen';
import { NotesScreen } from './components/NotesScreen';
import { FloatingBottomNav } from './components/FloatingBottomNav';
import { SurpriseModal } from './components/SurpriseModal';

export function App() {
  const [hasEntered, setHasEntered] = useState<boolean>(() => loadHasEntered());
  const [activeTab, setActiveTab] = useState<TabId>('calendar');
  const [openedDays, setOpenedDays] = useState<number[]>(() =>
    loadStoredNumberArray('openedDays')
  );
  const [redeemedDays, setRedeemedDays] = useState<number[]>(() =>
    loadStoredNumberArray('redeemedDays')
  );
  const [devPreview, setDevPreview] = useState<boolean>(false);
  const [selectedDay, setSelectedDay] = useState<{
    item: AdventDay;
    justUnlocked: boolean;
  } | null>(null);

  const unredeemedCount = useMemo(
    () => openedDays.filter((day) => !redeemedDays.includes(day)).length,
    [openedDays, redeemedDays]
  );

  const handleStart = () => {
    saveHasEntered(true);
    setHasEntered(true);
  };

  const handleRevisitWelcome = () => {
    saveHasEntered(false);
    setHasEntered(false);
  };

  const handleOpenDay = (dayItem: AdventDay) => {
    const alreadyOpened = openedDays.includes(dayItem.day);
    if (!alreadyOpened) {
      const next = [...openedDays, dayItem.day].sort((a, b) => a - b);
      setOpenedDays(next);
      saveStoredNumberArray('openedDays', next);
    }
    setSelectedDay({ item: dayItem, justUnlocked: !alreadyOpened });
  };

  const handleToggleRedeem = (day: number) => {
    const exists = redeemedDays.includes(day);
    const next = exists
      ? redeemedDays.filter((d) => d !== day)
      : [...redeemedDays, day].sort((a, b) => a - b);
    setRedeemedDays(next);
    saveStoredNumberArray('redeemedDays', next);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Fondo exterior verde bosque con copos sutiles */}
      <div className="forest-snowflake-bg flex min-h-dvh w-full justify-center sm:items-center sm:px-4 sm:py-4">
        {/* Contenedor móvil centrado max-w-[430px] en papel crema */}
        <main className="paper-surface relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden sm:h-[min(852px,calc(100dvh-32px))] sm:rounded-[34px] sm:shadow-[0_28px_60px_-14px_rgba(7,25,16,0.65)] sm:ring-1 sm:ring-white/15">
          <div className="no-scrollbar flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {!hasEntered ? (
                <WelcomeScreen key="welcome" onStart={handleStart} />
              ) : activeTab === 'calendar' ? (
                <CalendarScreen
                  key="calendar"
                  days={ADVENT_DAYS}
                  openedDays={openedDays}
                  devPreview={devPreview}
                  onToggleDevPreview={() => setDevPreview((v) => !v)}
                  onOpenDay={handleOpenDay}
                />
              ) : activeTab === 'surprises' ? (
                <SurprisesScreen
                  key="surprises"
                  days={ADVENT_DAYS}
                  openedDays={openedDays}
                  redeemedDays={redeemedDays}
                  onToggleRedeem={handleToggleRedeem}
                  onPreviewDay={(dayItem) =>
                    setSelectedDay({ item: dayItem, justUnlocked: false })
                  }
                  onGoToCalendar={() => setActiveTab('calendar')}
                />
              ) : (
                <NotesScreen
                  key="notes"
                  openedCount={openedDays.length}
                  redeemedCount={redeemedDays.length}
                  totalDays={ADVENT_DAYS.length}
                  devPreview={devPreview}
                  onToggleDevPreview={() => setDevPreview((v) => !v)}
                  onRevisitWelcome={handleRevisitWelcome}
                />
              )}
            </AnimatePresence>
          </div>

          {hasEntered && (
            <FloatingBottomNav
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              unredeemedCount={unredeemedCount}
            />
          )}

          <SurpriseModal
            dayItem={selectedDay?.item ?? null}
            justUnlocked={selectedDay?.justUnlocked ?? false}
            onClose={() => setSelectedDay(null)}
            onGoToSurprises={() => {
              setSelectedDay(null);
              setActiveTab('surprises');
            }}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
