'use client'

import { yupResolver } from '@hookform/resolvers/yup'
import { Control, Controller, useFieldArray, useForm } from 'react-hook-form'
import * as yup from 'yup'

import { Button } from '@/components/ui/button'
import { FieldGroup } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'

import { api } from '@/lib/api/client'

import { Plus } from 'lucide-react'
import { SelectField } from '../../fields/select-field'

import units from '@/data/ingredient-units.json'
import { NumberField } from '../../fields/number-field'
import { ComboboxField } from '../../fields/combobox-field'
import { RecipeFormValues } from './recipe-form'

const positiveInt = (label: string) =>
  yup
    .number()
    .typeError(`${label} doit être un nombre`)
    .integer(`${label} doit être un nombre entier`)
    .min(0, `${label} ne peut pas être négatif`)
    .required(`${label} est requis`)

const ingredientSchema = yup.object({
  name: yup.string().trim().required("Le nom de l'ingrédient est requis"),
  quantity: positiveInt('La quantité').min(1, 'Il faut au moins une quantité de 1'),
  unit: yup.string().trim().required("L'unité est requise"),
  idApi: yup.string().nullable().optional(),
  imgUrl: yup.string().url().nullable().optional(),
})

export type IngredientFormValues = yup.InferType<typeof ingredientSchema>
type IngredientFormProps = {
  control: Control<RecipeFormValues>
}

function IngredientForm({ control }: IngredientFormProps) {
  const { append } = useFieldArray({
    control,
    name: 'ingredients',
  })
  // const form = useForm<IngredientFormValues>({
  //   resolver: yupResolver(ingredientSchema),
  //   defaultValues: {
  //     ingredient: '',
  //     quantity: 10,
  //     unit: 'gramme',
  //   },
  // })

  // async function triggerSubmit(values: IngredientFormValues) {
  //   append(values)
  // }

  // return (
  //   <FieldGroup className="mt-3 grid grid-cols-12 gap-3">
  //     <Controller
  //       control={form.control}
  //       name="name"
  //       render={({ field, fieldState }) => (
  //         <ComboboxField
  //           name={field.name}
  //           value={field.value}
  //           options={[
  //             {
  //               label: 'test label',
  //               value: 'test value',
  //             },
  //           ]}
  //           onValueChange={(values) => field.onChange(values)}
  //           label="Ajouter un ingrédient"
  //           placeholder="Rechercher un ingrédient"
  //           error={fieldState.error?.message}
  //           className="col-span-5"
  //         />
  //       )}
  //     />

  //     <Controller
  //       control={form.control}
  //       name="quantity"
  //       render={({ field, fieldState }) => (
  //         <NumberField
  //           ref={field.ref}
  //           name={field.name}
  //           value={field.value}
  //           onBlur={field.onBlur}
  //           onValueChange={field.onChange}
  //           label="Quantité"
  //           error={fieldState.error?.message}
  //           className="col-span-3"
  //         />
  //       )}
  //     />

  //     <Controller
  //       control={form.control}
  //       name="unit"
  //       render={({ field, fieldState }) => (
  //         <SelectField
  //           name={field.name}
  //           value={field.value}
  //           onValueChange={field.onChange}
  //           label="Unité"
  //           options={units}
  //           error={fieldState.error?.message}
  //           className="col-span-3"
  //         />
  //       )}
  //     />

  //     <Button
  //       size="icon-sm"
  //       onClick={form.handleSubmit(triggerSubmit)}
  //       className="col-span-1 rounded-lg"
  //     >
  //       <Plus />
  //     </Button>
  //   </FieldGroup>
  // )
}

export { IngredientForm }
