import { useCallback, useMemo, useState } from 'react';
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
import { LockedDayModal } from './components/LockedDayModal';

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
  const [lockedDay, setLockedDay] = useState<AdventDay | null>(null);

  const unredeemedCount = useMemo(
    () => openedDays.filter((day) => !redeemedDays.includes(day)).length,
    [openedDays, redeemedDays]
  );

  const handleStart = useCallback(() => {
    saveHasEntered(true);
    setHasEntered(true);
  }, []);

  const handleRevisitWelcome = useCallback(() => {
    saveHasEntered(false);
    setHasEntered(false);
  }, []);

  const handleToggleDevPreview = useCallback(() => {
    setDevPreview((v) => !v);
  }, []);

  const handleOpenDay = useCallback(
    (dayItem: AdventDay) => {
      const alreadyOpened = openedDays.includes(dayItem.day);
      if (!alreadyOpened) {
        const next = [...openedDays, dayItem.day].sort((a, b) => a - b);
        setOpenedDays(next);
        saveStoredNumberArray('openedDays', next);
      }
      setSelectedDay({ item: dayItem, justUnlocked: !alreadyOpened });
    },
    [openedDays]
  );

  const handleToggleRedeem = useCallback(
    (day: number) => {
      const exists = redeemedDays.includes(day);
      const next = exists
        ? redeemedDays.filter((d) => d !== day)
        : [...redeemedDays, day].sort((a, b) => a - b);
      setRedeemedDays(next);
      saveStoredNumberArray('redeemedDays', next);
    },
    [redeemedDays]
  );

  const handlePreviewDay = useCallback((dayItem: AdventDay) => {
    setSelectedDay({ item: dayItem, justUnlocked: false });
  }, []);

  const handleGoToCalendar = useCallback(() => {
    setActiveTab('calendar');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Fondo exterior verde bosque con copos sutiles */}
      <div className="forest-snowflake-bg flex min-h-dvh w-full justify-center sm:items-center sm:px-4 sm:py-4">
        {/* Contenedor móvil centrado max-w-[430px] en papel crema */}
        <main className="paper-surface relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden sm:h-[min(852px,calc(100dvh-32px))] sm:rounded-[34px] sm:shadow-[0_28px_60px_-14px_rgba(7,25,16,0.65)] sm:ring-1 sm:ring-white/15">
          {/* Paneles persistentes para evitar parpadeos al cambiar de pestaña */}
          <div className="relative flex-1 overflow-hidden">
            <div
              aria-hidden={!hasEntered || activeTab !== 'calendar'}
              className={`no-scrollbar absolute inset-0 overflow-y-auto transition-opacity duration-150 ease-out ${
                hasEntered && activeTab === 'calendar'
                  ? 'visible pointer-events-auto z-10 opacity-100'
                  : 'invisible pointer-events-none z-0 opacity-0'
              }`}
            >
              <CalendarScreen
                days={ADVENT_DAYS}
                openedDays={openedDays}
                devPreview={devPreview}
                onToggleDevPreview={handleToggleDevPreview}
                onOpenDay={handleOpenDay}
                onLockedDay={setLockedDay}
              />
            </div>

            <div
              aria-hidden={!hasEntered || activeTab !== 'surprises'}
              className={`no-scrollbar absolute inset-0 overflow-y-auto transition-opacity duration-150 ease-out ${
                hasEntered && activeTab === 'surprises'
                  ? 'visible pointer-events-auto z-10 opacity-100'
                  : 'invisible pointer-events-none z-0 opacity-0'
              }`}
            >
              <SurprisesScreen
                days={ADVENT_DAYS}
                openedDays={openedDays}
                redeemedDays={redeemedDays}
                onToggleRedeem={handleToggleRedeem}
                onPreviewDay={handlePreviewDay}
                onGoToCalendar={handleGoToCalendar}
              />
            </div>

            <div
              aria-hidden={!hasEntered || activeTab !== 'notes'}
              className={`no-scrollbar absolute inset-0 overflow-y-auto transition-opacity duration-150 ease-out ${
                hasEntered && activeTab === 'notes'
                  ? 'visible pointer-events-auto z-10 opacity-100'
                  : 'invisible pointer-events-none z-0 opacity-0'
              }`}
            >
              <NotesScreen
                openedCount={openedDays.length}
                redeemedCount={redeemedDays.length}
                totalDays={ADVENT_DAYS.length}
                onRevisitWelcome={handleRevisitWelcome}
              />
            </div>
          </div>

          {hasEntered && (
            <FloatingBottomNav
              activeTab={activeTab}
              onSelectTab={setActiveTab}
              unredeemedCount={unredeemedCount}
            />
          )}

          {/* Portada superpuesta para revelar el calendario sin pantalla en blanco */}
          <AnimatePresence>
            {!hasEntered && (
              <WelcomeScreen key="welcome" onStart={handleStart} />
            )}
          </AnimatePresence>

          <SurpriseModal
            dayItem={selectedDay?.item ?? null}
            justUnlocked={selectedDay?.justUnlocked ?? false}
            onClose={() => setSelectedDay(null)}
            onGoToSurprises={() => {
              setSelectedDay(null);
              setActiveTab('surprises');
            }}
          />

          <LockedDayModal
            dayItem={lockedDay}
            onClose={() => setLockedDay(null)}
          />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
