"use client"

import { PageHeader } from "@/components/shared/page-header"
import { PersonCell } from "@/components/shared/person"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useInstitution } from "@/features/institutions/institution-provider"
import { useLookups } from "@/features/institutions/use-lookups"

export function DepartmentsView() {
  const { data, terms } = useInstitution()
  const { staffName } = useLookups()

  return (
    <div className="space-y-6">
      <PageHeader
        title={terms.departments}
        description={`Academic ${terms.departments.toLowerCase()}, their heads, ${terms.staff.toLowerCase()} and ${terms.subjects.toLowerCase()}.`}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.departments.map((dep) => {
          const members = data.staff.filter((s) => s.departmentId === dep.id)
          const courses = data.subjects.filter((s) => s.departmentId === dep.id)
          const groupCount = data.groups.filter((g) => g.departmentId === dep.id).length
          return (
            <Card key={dep.id}>
              <CardHeader>
                <CardTitle>{dep.name}</CardTitle>
                <CardDescription>{dep.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="mb-1.5 text-xs text-muted-foreground">Head</p>
                  <PersonCell name={staffName(dep.headId)} />
                </div>
                <dl className="grid grid-cols-3 gap-2 text-center">
                  {[
                    [terms.staff, members.length],
                    [terms.subjects, courses.length],
                    [terms.groups, groupCount],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="flex flex-col-reverse rounded-lg bg-muted/60 px-2 py-2">
                      <dt className="truncate text-xs text-muted-foreground">{label}</dt>
                      <dd data-numeric className="text-lg font-semibold">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-wrap gap-1.5">
                  {courses.map((c) => (
                    <Badge key={c.id} variant="outline">
                      {c.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
