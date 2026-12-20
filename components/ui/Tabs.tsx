"use client";

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

type TabsContextType = {
  activeTab: string;
  setActiveTab: (value: string) => void;
};

const TabsContext = createContext<TabsContextType | undefined>(undefined);

// ARIA ids from the tab value, so trigger and panel point at each other
const tabId = (value: string) => `tab-${value}`;
const panelId = (value: string) => `tabpanel-${value}`;

// Read/set the active tab from a child (used by TabsQuerySync for ?tab= links)
export function useTabs() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('useTabs must be used within Tabs');
  return ctx;
}

/* ---- TabsQuerySync: opens the tab named in ?tab=. Wrap in <Suspense> ---- */
export function TabsQuerySync({ values }: { values: string[] }) {
  const tab = useSearchParams().get('tab');
  const { setActiveTab } = useTabs();

  useEffect(() => {
    if (tab && values.includes(tab)) setActiveTab(tab);
  }, [tab, values, setActiveTab]);

  return null;
}

export function Tabs({
  defaultValue,
  children,
  className = '',
}: {
  defaultValue: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [activeTab, setActiveTab] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={`w-full ${className}`}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsList must be used within Tabs');

  const { activeTab, setActiveTab } = context;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Extract value + label from each TabsTrigger child for the dropdown
  const options = React.Children.toArray(children).flatMap(child => {
    if (React.isValidElement(child) && (child.props as { value?: string }).value) {
      const props = child.props as { value: string; children: React.ReactNode };
      return [{ value: props.value, label: props.children }];
    }
    return [];
  });

  const activeLabel = options.find(o => o.value === activeTab)?.label ?? activeTab;

  return (
    <>
      {/* ── Mobile: custom dropdown ───────────────────── */}
      <div ref={containerRef} className="relative md:hidden mb-10 w-full">
        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          className="flex items-center justify-between w-full px-5 py-3 bg-base border border-[var(--border)] rounded-[var(--radius-btn)] cursor-pointer"
        >
          <span className="text-label-sm font-medium uppercase text-[var(--text-primary)]">
            {activeLabel}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {/* Open state — styled to match ServicePicker */}
        {isOpen && (
          <div className="absolute z-50 mt-2 w-full bg-base border border-[var(--border)] shadow-lg">
            {options.map(o => {
              const isSelected = o.value === activeTab;
              return (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => { setActiveTab(o.value); setIsOpen(false); }}
                  className={`
                    w-full text-left px-4 py-3
                    text-label-sm font-medium uppercase
                    border-b border-[var(--border)] last:border-b-0
                    transition-colors duration-[var(--transition-fast)]
                    ${isSelected
                      ? 'bg-bg-fifth text-[var(--text-primary)]'
                      : 'bg-bg-third text-[var(--text-secondary)] hover:bg-bg-fifth hover:text-[var(--text-primary)]'
                    }
                  `}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Desktop: tab buttons. role="tablist" required for screen readers; arrow keys switch tabs ── */}
      <div
        role="tablist"
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          const i = options.findIndex(o => o.value === activeTab);
          if (i === -1) return;
          const next = e.key === 'ArrowRight'
            ? (i + 1) % options.length
            : (i - 1 + options.length) % options.length;
          setActiveTab(options[next].value);
          document.getElementById(tabId(options[next].value))?.focus();
        }}
        className={`
          hidden md:flex flex-wrap items-center justify-start
          gap-2 md:gap-3
          mb-14
          ${className}
        `}
      >
        {children}
      </div>
    </>
  );
}

export function TabsTrigger({
  value,
  children,
  className = '',
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsTrigger must be used within Tabs');

  const isActive = context.activeTab === value;

  return (
    <button
      onClick={() => context.setActiveTab(value)}
      role="tab"
      id={tabId(value)}
      aria-selected={isActive}
      aria-controls={panelId(value)}
      tabIndex={isActive ? 0 : -1}
      className={`
        px-6 py-3
        rounded-[var(--radius-btn)]
        text-label-sm font-medium uppercase
        transition-all duration-[var(--transition-base)]
        focus-visible:outline-2 focus-visible:outline-[var(--color-black)] focus-visible:outline-offset-2
        ${isActive
          ? 'bg-[var(--bg-dark)] text-[var(--text-inverse)]'
          : 'bg-base text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--color-white)] hover:text-[var(--text-primary)]'
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}

/* ---- Panel fade-up: CSS, replays each time `hidden` is removed ---- */
const PANEL_IN =
  'transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] ' +
  'starting:opacity-0 motion-safe:starting:translate-y-4';

export function TabsContent({
  value,
  children,
  className = '',
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsContent must be used within Tabs');

  const isActive = context.activeTab === value;

  // Keep every panel in the DOM with `hidden` (not return null): aria-controls must point at a real element
  return (
    <div
      role="tabpanel"
      id={panelId(value)}
      aria-labelledby={tabId(value)}
      hidden={!isActive}
      tabIndex={isActive ? 0 : -1}
      className={`${PANEL_IN} ${className}`}
    >
      {children}
    </div>
  );
}
