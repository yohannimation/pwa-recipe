'use client'

import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'

import { RecipeFormPrimary } from '@/components/custom/form/recipe/recipe-form-primary'
import { RecipeFormSteps } from '@/components/custom/form/recipe/recipe-form-steps'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { FieldError } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'

import { api } from '@/lib/api/client'

import { CategoryInterface } from '@/types/categories'
import { RecipeInterface } from '@/types/recipes'
import { RecipeFormIngredients } from './recipe-form-ingredients'

const MAX_IMAGE_SIZE = 2 * 1024 * 1024
const STEP_DESCRIPTION_MAX = 8192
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
const stepSchema = yup.object({
  description: yup
    .string()
    .trim()
    .required("La description de l'étape est requise")
    .max(STEP_DESCRIPTION_MAX, 'La description ne doit pas dépasser 8192 caractères'),
})

const recipeSchema = yup.object({
  name: yup.string().trim().required('Le nom est requis'),
  image: yup
    .mixed<File>()
    .nullable()
    .optional()
    .test(
      'fileType',
      'Le fichier doit être une image',
      (file) => !file || file.type.startsWith('image/')
    )
    .test(
      'fileSize',
      "L'image ne doit pas dépasser 5 Mo",
      (file) => !file || file.size <= MAX_IMAGE_SIZE
    ),
  preparationTime: positiveInt('Le temps de préparation').min(1, 'Il faut au moins 1 minute'),
  cookTime: positiveInt('Le temps de cuisson'),
  numberPeople: positiveInt('Le nombre de personnes').min(1, 'Il faut au moins 1 personne'),
  categoryIds: yup.array().of(yup.number().integer().required()).optional(),
  ingredients: yup.array().of(ingredientSchema).min(1, 'Il faut au moins un ingrédient').required(),
  steps: yup.array().of(stepSchema).min(1, 'Il faut au moins une étape').required(),
})

export type RecipeFormValues = yup.InferType<typeof recipeSchema>
type RecipeFormProps =
  | {
      edit: true
      recipe: RecipeInterface
      categories: CategoryInterface[]
    }
  | {
      edit?: false
      recipe?: never
      categories: CategoryInterface[]
    }

function RecipeForm({ edit, recipe, categories }: RecipeFormProps) {
  const router = useRouter()
  const form = useForm<RecipeFormValues>({
    resolver: yupResolver(recipeSchema),
    defaultValues: {
      name: edit ? recipe.name : '',
      image: edit ? null : null,
      preparationTime: edit ? recipe.preparationTime : 10,
      cookTime: edit ? recipe.cookTime : 25,
      numberPeople: edit ? recipe.numberPeople : 4,
      categoryIds: edit ? [] : [],
      ingredients: edit
        ? recipe.ingredients.map(({ name, quantity, unit, idApi, imgUrl }) => ({
            name,
            quantity,
            unit,
            idApi: idApi ?? null,
            imgUrl: imgUrl ?? null,
          }))
        : [
            { name: '', quantity: '', unit: '', idApi: null, imgUrl: null },
            { name: '', quantity: '', unit: '', idApi: null, imgUrl: null },
            { name: '', quantity: '', unit: '', idApi: null, imgUrl: null },
            { name: '', quantity: '', unit: '', idApi: null, imgUrl: null },
          ],
      steps: edit
        ? [...recipe.steps]
            .sort((a, b) => a.stepNumber - b.stepNumber)
            .map((step) => ({ description: step.description }))
        : [{ description: '' }],
    },
  })

  async function onSubmit(values: RecipeFormValues) {
    const { image, steps, ...recipeData } = values

    const stepsData = steps.map((step, index) => ({
      stepNumber: index + 1,
      description: step.description,
    }))

    try {
      if (edit) {
        // Update API call
      } else {
        const created = await api<RecipeInterface>('/recipes', {
          method: 'POST',
          body: { ...recipeData, steps: stepsData },
        })

        if (image instanceof File) {
          const formData = new FormData()
          formData.append('file', image)

          await api(`/recipes/${created.id}/image`, {
            method: 'POST',
            body: formData,
          })
        }

        router.replace('/')
      }
    } catch {
      form.setError('root', { message: "La création de recette s'est mal passé" })
    }
  }

  const headingStyle = 'font-heading text-xl leading-snug font-semibold mb-2'

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex w-full flex-col items-center justify-center gap-8"
      noValidate
    >
      <Card className="w-full max-w-[800px] md:w-[80%] lg:w-[75%]">
        <CardContent className="flex flex-col gap-5">
          <div>
            <p className={headingStyle}>
              {edit ? `Modification : ${recipe.name}` : 'Ajouter une recette'}
            </p>
            <RecipeFormPrimary categories={categories} control={form.control} />
          </div>
          <div>
            <p className={headingStyle}>Ingrédients</p>
            <RecipeFormIngredients control={form.control} />
          </div>
          <div>
            <p className={headingStyle}>Étapes de préparation</p>
            <RecipeFormSteps control={form.control} />
          </div>

          {form.formState.errors.root && (
            <FieldError>{form.formState.errors.root.message}</FieldError>
          )}
        </CardContent>

        <CardFooter className="flex justify-end gap-2">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting && <Spinner data-icon="inline-start" />}
            <span className="truncate">{edit ? 'Mettre à jour' : 'Créer la recette'}</span>
          </Button>
        </CardFooter>
      </Card>
    </form>
  )
}

export { RecipeForm }
