'use client'

import { Control, Controller } from 'react-hook-form'

import { FileField } from '@/components/custom/fields/file-field'
import { NumberField } from '@/components/custom/fields/number-field'
import { TextField } from '@/components/custom/fields/text-field'
import { FieldGroup } from '@/components/ui/field'

import { CategoryInterface } from '@/types/categories'

import { ComboboxField } from '@/components/custom/fields/combobox-field'
import type { RecipeFormValues } from './recipe-form'

type RecipeFormPrimaryProps = {
  categories: CategoryInterface[]
  control: Control<RecipeFormValues>
}

function RecipeFormPrimary({ categories, control }: RecipeFormPrimaryProps) {
  const categoriesOptions = categories.map((category) => ({
    value: category.name, // Group header
    items: category.children.map((childCategory) => ({
      value: String(childCategory.id), // Selectable value
      label: childCategory.name,
    })),
  }))

  return (
    <FieldGroup className="grid grid-cols-1 grid-rows-1 gap-3 sm:grid-cols-6">
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            name={field.name}
            value={field.value}
            onBlur={field.onBlur}
            onValueChange={field.onChange}
            label="Nom"
            type="text"
            placeholder="Crêpes"
            error={fieldState.error?.message}
            className="sm:col-span-3"
          />
        )}
      />

      <Controller
        control={control}
        name="image"
        render={({ field, fieldState }) => (
          <FileField
            ref={field.ref}
            name={field.name}
            value={field.value ?? null}
            onBlur={field.onBlur}
            onValueChange={field.onChange}
            label="Photo de la recette"
            accept="image/*"
            error={fieldState.error?.message}
            className="row-span-2 sm:col-span-3"
          />
        )}
      />

      <Controller
        control={control}
        name="categoryIds"
        render={({ field, fieldState }) => (
          <ComboboxField
            name={field.name}
            value={(field.value ?? []).map(String)}
            multiple
            groups={categoriesOptions}
            onValueChange={(values) => field.onChange(values.map(Number))}
            label="Catégories"
            placeholder="Rechercher une catégorie"
            error={fieldState.error?.message}
            className="sm:col-span-3"
          />
        )}
      />

      <Controller
        control={control}
        name="preparationTime"
        render={({ field, fieldState }) => (
          <NumberField
            ref={field.ref}
            name={field.name}
            value={field.value}
            onBlur={field.onBlur}
            onValueChange={field.onChange}
            label="Temps de préparation"
            placeholder="5"
            error={fieldState.error?.message}
            className="sm:col-span-2"
          />
        )}
      />

      <Controller
        control={control}
        name="cookTime"
        render={({ field, fieldState }) => (
          <NumberField
            ref={field.ref}
            name={field.name}
            value={field.value}
            onBlur={field.onBlur}
            onValueChange={field.onChange}
            label="Temps de cuisson"
            placeholder="25"
            error={fieldState.error?.message}
            className="sm:col-span-2"
          />
        )}
      />

      <Controller
        control={control}
        name="numberPeople"
        render={({ field, fieldState }) => (
          <NumberField
            ref={field.ref}
            name={field.name}
            value={field.value}
            onBlur={field.onBlur}
            onValueChange={field.onChange}
            label="Nombre de personne"
            placeholder="8"
            error={fieldState.error?.message}
            className="sm:col-span-2"
          />
        )}
      />
    </FieldGroup>
  )
}

export { RecipeFormPrimary }
