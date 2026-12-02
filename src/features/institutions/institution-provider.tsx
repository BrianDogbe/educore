"use client"

import * as React from "react"

import {
  INSTITUTION_TYPES,
  isInstitutionCategory,
  type InstitutionCategory,
  type InstitutionType,
  type Terminology,
} from "@/config/institution-types"
import { getSampleDataset, type Dataset } from "@/lib/sample-data"

/**
 * The active (sample) institution for the workspace. Until authentication
 * and tenancy exist, the viewer picks which sample institution to explore;
 * the choice is remembered in localStorage. Later this context is filled
 * from the signed-in user's institution instead.
 */

const STORAGE_KEY = "educore-sample-institution"
const DEFAULT_CATEGORY: InstitutionCategory = "secondary"

const listeners = new Set<() => void>()
let memoryValue: InstitutionCategory | null = null

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onChange()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener("storage", onStorage)
  }
}

function getSnapshot(): InstitutionCategory {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isInstitutionCategory(stored)) return stored
  } catch {
    // localStorage unavailable; fall back to the in-memory choice.
  }
  return memoryValue ?? DEFAULT_CATEGORY
}

const getServerSnapshot = () => DEFAULT_CATEGORY

function setCategory(category: InstitutionCategory) {
  memoryValue = category
  try {
    window.localStorage.setItem(STORAGE_KEY, category)
  } catch {
    // Not persisted, but still applied for this visit.
  }
  listeners.forEach((listener) => listener())
}

interface InstitutionContextValue {
  category: InstitutionCategory
  type: InstitutionType
  terms: Terminology
  data: Dataset
  setCategory: (category: InstitutionCategory) => void
}

const InstitutionContext = React.createContext<InstitutionContextValue | null>(null)

export function InstitutionProvider({ children }: { children: React.ReactNode }) {
  const category = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const value = React.useMemo<InstitutionContextValue>(() => {
    const type = INSTITUTION_TYPES[category]
    return {
      category,
      type,
      terms: type.terms,
      data: getSampleDataset(category),
      setCategory,
    }
  }, [category])

  return (
    <InstitutionContext.Provider value={value}>{children}</InstitutionContext.Provider>
  )
}

/**
 * Remounts page content when the institution changes, so local state
 * (filters, selections, drafts) never points at another institution's records.
 */
export function InstitutionScope({ children }: { children: React.ReactNode }) {
  const { category } = useInstitution()
  return <React.Fragment key={category}>{children}</React.Fragment>
}

export function useInstitution() {
  const context = React.useContext(InstitutionContext)
  if (!context) {
    throw new Error("useInstitution must be used inside <InstitutionProvider>.")
  }
  return context
}
