import { useCreateEditOrganization } from '../hooks'
import CtPlainFormLayout from '#/components/molecules/forms/CtPlainFormLayout'
import { CtButton } from '#/components/atoms'

const CtCreateOrganizationForm = ({ id }: { id?: string }) => {
  const { fields, form, handleSubmit, isFormValid, loading, goBack } = useCreateEditOrganization({id})
  return (
    <div>
      <CtPlainFormLayout fields={fields} form={form} />
      <div className="flex justify-between gap-2 items-center mt-4">
        <CtButton variant='outline' onClick={goBack}>Back</CtButton>
        <CtButton
        loading={loading}
        disabled={loading || !isFormValid}
        className="flex-1"
        onClick={handleSubmit}
      >
        {id ? 'Update Organization' : 'Create Organization'}
      </CtButton>
      </div>
      
    </div>
  )
}

export default CtCreateOrganizationForm
