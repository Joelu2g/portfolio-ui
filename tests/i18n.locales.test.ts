import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

type JsonRecord = Record<string, unknown>

function loadLocale(relativePath: string): JsonRecord {
  const fileUrl = new URL(relativePath, import.meta.url)
  return JSON.parse(readFileSync(fileUrl, 'utf8')) as JsonRecord
}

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
  const fr = loadLocale('../src/i18n/locales/fr.json')
  const en = loadLocale('../src/i18n/locales/en.json')

  it('keeps identical key structures between fr.json and en.json', () => {
    const frKeys = flattenKeys(fr)
    const enKeys = flattenKeys(en)
    assert.deepEqual(frKeys, enKeys)
  })

  it('has non-empty string values for all translation keys', () => {
    for (const key of flattenKeys(fr)) {
      const frValue = getValueAtPath(fr, key)
      const enValue = getValueAtPath(en, key)
      assert.equal(typeof frValue, 'string', `fr.${key} must be a string`)
      assert.equal(typeof enValue, 'string', `en.${key} must be a string`)
      assert.ok((frValue as string).trim().length > 0, `fr.${key} must not be empty`)
      assert.ok((enValue as string).trim().length > 0, `en.${key} must not be empty`)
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
      assert.ok(getValueAtPath(fr, key), `Missing French label for ${key}`)
      assert.ok(getValueAtPath(en, key), `Missing English label for ${key}`)
    }
  })

  it('does not embed hardcoded personal portfolio entries in UI translation files', () => {
    assert.equal(getValueAtPath(fr, 'projects.items'), undefined)
    assert.equal(getValueAtPath(en, 'projects.items'), undefined)
    assert.equal(getValueAtPath(fr, 'background.experiences'), undefined)
    assert.equal(getValueAtPath(en, 'background.experiences'), undefined)
    assert.equal(getValueAtPath(fr, 'background.educations'), undefined)
    assert.equal(getValueAtPath(en, 'background.educations'), undefined)
  })
})
