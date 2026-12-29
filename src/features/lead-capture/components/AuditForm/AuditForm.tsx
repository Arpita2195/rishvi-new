'use client'

import { useEffect, useRef } from 'react'
import { topicFromAddress } from '@/shared/config/auditTopics'
import { auditEndpoint, auditText, auditTopics } from '../../data/audit'
import { Field, LeadForm, Select } from '../LeadForm'

const loadCheck = () => import('../../audit.schema').then(({ checkAudit }) => checkAudit)

/** The request for a Linnworks Efficiency Audit. An address with ?help= comes with its topic chosen. */
export function AuditForm() {
  const topics = useRef<HTMLSelectElement>(null)

  useEffect(() => {
    const topic = topicFromAddress(location.search)
    if (topic && topics.current && !topics.current.value) topics.current.value = topic
  }, [])

  return (
    <LeadForm id="audit" endpoint={auditEndpoint} loadCheck={loadCheck} text={auditText}>
      {state => (
        <>
          <Field name="company" label={auditText.company} state={state}>
            {input => <input {...input} type="text" autoComplete="organization" maxLength={150} />}
          </Field>
          <Field name="service" label={auditText.service} state={state} required wide>
            {input => <Select {...input} ref={topics} choose={auditText.chooseService} options={auditTopics} />}
          </Field>
        </>
      )}
    </LeadForm>
  )
}
