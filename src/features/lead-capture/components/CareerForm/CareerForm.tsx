'use client'

import { careerEndpoint, careerText, cvEndings } from '../../data/career'
import { Field, LeadForm } from '../LeadForm'

const loadCheck = () => import('../../career.schema').then(({ checkCareer }) => checkCareer)

/** The job application, with a CV as a file. */
export function CareerForm() {
  return (
    <LeadForm id="career" endpoint={careerEndpoint} loadCheck={loadCheck} text={careerText} nameRequired upload>
      {state => (
        <Field name="cv" label={careerText.cv} hint={careerText.cvHint} state={state} required wide>
          {input => <input {...input} type="file" accept={cvEndings.join(',')} />}
        </Field>
      )}
    </LeadForm>
  )
}
