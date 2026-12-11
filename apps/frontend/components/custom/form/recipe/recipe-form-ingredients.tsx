'use client'

import { X } from 'lucide-react'
import { Control, Controller, useFieldArray, useFormState } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import type { RecipeFormValues } from './recipe-form'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
import Image from 'next/image'
import { FieldError } from '@/components/ui/field'
import { IngredientForm } from '@/components/custom/form/recipe/ingredient-form'

type RecipeFormIngredientsProps = {
  control: Control<RecipeFormValues>
}

function RecipeFormIngredients({ control }: RecipeFormIngredientsProps) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: 'ingredients',
  })
  const { errors } = useFormState({ control, name: 'ingredients' })

  const arrayError = errors.ingredients?.root?.message ?? errors.ingredients?.message

  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {fields.length === 0 ? (
          <Item variant="muted" className="col-span-3">
            <ItemContent>
              <ItemDescription>Ajoutez un ingrédient</ItemDescription>
            </ItemContent>
          </Item>
        ) : (
          fields.map((field, index) => (
            <Item variant="outline" key={field.id}>
              <ItemMedia variant="image" className="relative size-8">
                <Image src={field.imgUrl} alt={field.name} fill />
              </ItemMedia>
              <ItemContent className="gap-0">
                <ItemTitle>{field.name}</ItemTitle>
                <ItemDescription>
                  {field.quantity} {field.unit}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button size="icon-sm" variant="destructive" onClick={() => remove(index)}>
                  <X />
                </Button>
              </ItemActions>
            </Item>
          ))
        )}
      </div>

      {arrayError && <FieldError>{arrayError}</FieldError>}

      {/* <IngredientForm recipeControl={control} /> */}
    </>
  )
}

export { RecipeFormIngredients }
