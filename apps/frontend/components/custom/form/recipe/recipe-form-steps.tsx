'use client'

import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react'
import { Control, Controller, useFieldArray, useFormState } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { FieldError, FieldGroup } from '@/components/ui/field'

import { TextareaField } from '../../fields/textarea-field'
import type { RecipeFormValues } from './recipe-form'

type RecipeFormStepsProps = {
  control: Control<RecipeFormValues>
}

function RecipeFormSteps({ control }: RecipeFormStepsProps) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: 'steps',
  })
  const { errors } = useFormState({ control, name: 'steps' })

  const arrayError = errors.steps?.root?.message ?? errors.steps?.message

  return (
    <div>
      <p className="mb-2 text-lg">Étapes de préparation</p>

      <FieldGroup className="flex flex-col gap-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex min-h-27.5 gap-3">
            <Controller
              control={control}
              name={`steps.${index}.description`}
              render={({ field, fieldState }) => (
                <TextareaField
                  ref={field.ref}
                  name={field.name}
                  value={field.value}
                  onBlur={field.onBlur}
                  onValueChange={field.onChange}
                  label={`Étape ${index + 1}`}
                  error={fieldState.error?.message}
                  className="w-full"
                />
              )}
            />

            {fields.length !== 1 && (
              <div className="flex flex-col justify-end gap-1">
                {index !== 0 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => move(index, index - 1)}
                    aria-label="Monter l'étape"
                    className="p-1"
                  >
                    <ChevronUp className="size-5" />
                  </Button>
                )}
                {index !== fields.length - 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => move(index, index + 1)}
                    aria-label="Descendre l'étape"
                    className="p-1"
                  >
                    <ChevronDown className="size-5" />
                  </Button>
                )}
                {fields.length !== 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon-sm"
                    onClick={() => remove(index)}
                    aria-label="Supprimer l'étape"
                  >
                    <Trash2 />
                  </Button>
                )}
              </div>
            )}
          </div>
        ))}

        {arrayError && <FieldError>{arrayError}</FieldError>}

        <Button
          type="button"
          variant="outline"
          onClick={() => append({ description: '' })}
          className="self-start"
        >
          <Plus data-icon="inline-start" />
          Ajouter une étape
        </Button>
      </FieldGroup>
    </div>
  )
}

export { RecipeFormSteps }
