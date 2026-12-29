'use client'

import { contactEndpoint, contactServices, contactText } from '../../data/contact'
import { Field, LeadForm, Select } from '../LeadForm'

const loadCheck = () => import('../../contact.schema').then(({ checkContact }) => checkContact)

export function ContactForm() {
  return (
    <LeadForm id="contact" endpoint={contactEndpoint} loadCheck={loadCheck} text={contactText}>
      {state => (
        <Field name="service" label={contactText.service} state={state} required>
          {input => <Select {...input} choose={contactText.chooseService} options={contactServices} />}
        </Field>
      )}
    </LeadForm>
  )
}
