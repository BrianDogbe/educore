"use client"

import {
  INSTITUTION_CATEGORIES,
  INSTITUTION_TYPES,
  isInstitutionCategory,
} from "@/config/institution-types"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getSampleDataset } from "@/lib/sample-data"

import { useInstitution } from "./institution-provider"

/** Lets the viewer switch between the three sample institutions. */
export function InstitutionSwitcher() {
  const { category, setCategory } = useInstitution()

  return (
    <Select
      value={category}
      onValueChange={(value) => {
        if (isInstitutionCategory(value)) setCategory(value)
      }}
    >
      <SelectTrigger aria-label="Sample institution" className="w-[13.5rem] max-w-full">
        <SelectValue>{getSampleDataset(category).institution.name}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end">
        {INSTITUTION_CATEGORIES.map((id) => (
          <SelectItem key={id} value={id}>
            <span className="flex flex-col items-start">
              <span>{getSampleDataset(id).institution.name}</span>
              <span className="text-xs text-muted-foreground">{INSTITUTION_TYPES[id].label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
