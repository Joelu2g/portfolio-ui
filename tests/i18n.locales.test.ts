import { describe, expect, it } from 'vitest'
import en from '../src/i18n/locales/en.json'
import fr from '../src/i18n/locales/fr.json'

type JsonRecord = Record<string, unknown>

function flattenKeys(obj: JsonRecord, prefix = ''): string[] {
  const keys: string[] = []
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...flattenKeys(value as JsonRecord, path))
    } else {
      keys.push(path)
    }
  }
  return keys.sort()
}

function getValueAtPath(obj: JsonRecord, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, segment) => {
    if (acc !== null && typeof acc === 'object' && segment in (acc as JsonRecord)) {
      return (acc as JsonRecord)[segment]
    }
    return undefined
  }, obj)
}

describe('i18n locale files (FR / EN)', () => {
  const frRecord = fr as JsonRecord
  const enRecord = en as JsonRecord

  it('keeps identical key structures between fr.json and en.json', () => {
    expect(flattenKeys(frRecord)).toEqual(flattenKeys(enRecord))
  })

  it('has non-empty string values for all translation keys', () => {
    for (const key of flattenKeys(frRecord)) {
      const frValue = getValueAtPath(frRecord, key)
      const enValue = getValueAtPath(enRecord, key)
      expect(typeof frValue, `fr.${key} must be a string`).toBe('string')
      expect(typeof enValue, `en.${key} must be a string`).toBe('string')
      expect((frValue as string).trim().length, `fr.${key} must not be empty`).toBeGreaterThan(0)
      expect((enValue as string).trim().length, `en.${key} must not be empty`).toBeGreaterThan(0)
    }
  })

  it('defines labels for all backend domain enums', () => {
    const requiredKeys = [
      'projects.categories.PROFESSIONAL',
      'projects.categories.OPEN_SOURCE_HEALTH',
      'projects.categories.DATA_AI',
      'projects.categories.CONCEPTS_ANALYSIS',
      'projects.categories.ACADEMIC',
      'projects.status.IN_PRODUCTION',
      'projects.status.ONLINE',
      'projects.status.IN_PROGRESS',
      'projects.status.IN_ANALYSIS',
      'projects.status.OPEN_SOURCE',
      'projects.status.COMPLETED',
      'projects.status.CONCEPT',
      'skills.categories.BACKEND',
      'skills.categories.FRONTEND',
      'skills.categories.DATABASE',
      'skills.categories.INTEGRATIONS_AI',
      'skills.categories.TESTING_QUALITY',
      'skills.categories.TOOLS',
      'background.experienceTypes.FULL_TIME',
      'background.experienceTypes.CONTRACT',
      'background.experienceTypes.INTERNSHIP',
      'background.experienceTypes.FIELD_MISSION',
      'background.experienceTypes.FREELANCE',
    ]

    for (const key of requiredKeys) {
      expect(getValueAtPath(frRecord, key), `Missing French label for ${key}`).toBeTruthy()
      expect(getValueAtPath(enRecord, key), `Missing English label for ${key}`).toBeTruthy()
    }
  })

  it('does not embed hardcoded personal portfolio entries in UI translation files', () => {
    expect(getValueAtPath(frRecord, 'projects.items')).toBeUndefined()
    expect(getValueAtPath(enRecord, 'projects.items')).toBeUndefined()
    expect(getValueAtPath(frRecord, 'background.experiences')).toBeUndefined()
    expect(getValueAtPath(enRecord, 'background.experiences')).toBeUndefined()
    expect(getValueAtPath(frRecord, 'background.educations')).toBeUndefined()
    expect(getValueAtPath(enRecord, 'background.educations')).toBeUndefined()
  })
})
