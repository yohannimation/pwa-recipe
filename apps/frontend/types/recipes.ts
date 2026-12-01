import type { CategoryInterface } from '@/types/categories'
import type { SortInterface } from '@/types/sort'
import type { StepInterface } from '@/types/steps'
import type { UserInterface } from '@/types/users'
import type { IngredientsInterface } from '@/types/ingredients'

export type RecipeInterface = {
  id: number
  name: string
  imageName?: string
  preparationTime: number
  cookTime: number
  numberPeople: number
  categories: CategoryInterface[]
  steps: StepInterface[]
  ingredients: IngredientsInterface[]
  user: UserInterface
  createdAt: string
  updatedAt: string
}

export type RecipeFilterInterface = {
  sort: SortInterface
  name?: string
  categories?: string[]
}
