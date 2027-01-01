import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { Skill } from '../../types/portfolio'
import { groupSkillsByCategory } from '../../utils/portfolio'

interface SkillsSectionProps {
  skills: readonly Skill[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const { t } = useTranslation()
  const groupedSkills = useMemo(() => groupSkillsByCategory(skills), [skills])

  return (
    <section id="skills" className="scroll-mt-24">
      <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
        {t('skills.eyebrow')}
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
        {t('skills.title')}
      </h2>

      {groupedSkills.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border-light bg-surface-light p-8 text-center text-sm text-muted-light dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark">
          {t('skills.empty')}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groupedSkills.map((group, index) => (
            <div
              key={group.category}
              style={{ animationDelay: `${index * 80}ms` }}
              className="card-float animate-reveal group relative overflow-hidden rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/85 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/60 dark:to-subtle-dark dark:hover:border-emerald-accent"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-petrol-600 via-emerald-accent to-petrol-400"
              />
              <h3 className="text-sm font-bold tracking-wide text-petrol-800 uppercase dark:text-emerald-accent">
                {t(`skills.categories.${group.category}`, { defaultValue: group.category })}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-lg border border-petrol-200/80 bg-white/90 px-2.5 py-1 font-mono text-xs text-petrol-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-accent hover:text-petrol-600 dark:border-petrol-700/60 dark:bg-canvas-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
