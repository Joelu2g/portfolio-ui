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
          {groupedSkills.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-border-light bg-surface-light p-6 transition-colors dark:border-border-dark dark:bg-surface-dark"
            >
              <h3 className="text-sm font-bold tracking-wide text-ink-light uppercase dark:text-ink-dark">
                {t(`skills.categories.${group.category}`, { defaultValue: group.category })}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.id}
                    className="rounded-lg border border-border-light bg-canvas-light px-2.5 py-1 font-mono text-xs text-ink-light dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark"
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
