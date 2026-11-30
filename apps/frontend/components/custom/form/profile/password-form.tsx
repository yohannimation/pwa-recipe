'use client'

import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as yup from 'yup'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { FieldError, FieldGroup } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'

import { api } from '@/lib/api/client'

import { UserInterface } from '@/types/users'

import { PasswordField } from '@/components/custom/fields/password-field'

const passwordSchema = yup.object({
  password: yup
    .string()
    .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
    .matches(/[A-Z]/, 'Le mot de passe doit contenir au moins une majuscule')
    .matches(/[0-9]/, 'Le mot de passe doit contenir au moins un chiffre')
    .matches(
      /[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`;' ]/,
      'Le mot de passe doit contenir au moins un caractère spécial'
    )
    .required('Le mot de passe est requis'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Le mot de passe ne correspond pas')
    .required('La confirmation de mot de passe est requise'),
})

type PasswordFormValues = yup.InferType<typeof passwordSchema>
type PasswordFormProps = {
  user: UserInterface
}

function PasswordForm({ user }: PasswordFormProps) {
  const form = useForm<PasswordFormValues>({
    resolver: yupResolver(passwordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  async function onSubmit(values: PasswordFormValues) {
    const passwordUpdateData = {
      password: values.password,
    }

    try {
      await api(`/users/${user.id}`, {
        method: 'PATCH',
        body: passwordUpdateData,
      })

      toast.success('Modification du mot de passe réussi')
      form.reset()
    } catch {
      form.setError('root', { message: 'Modification du mot de passe impossible' })
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex w-full flex-col items-center justify-center gap-8"
      noValidate
    >
      <Card className="w-full max-w-[800px] md:w-[80%] lg:w-[75%]">
        <CardHeader>
          <CardTitle>Gestion de mot de passe</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup className="grid grid-cols-1 grid-rows-1 gap-3 sm:grid-cols-2">
            <Controller
              control={form.control}
              name="password"
              render={({ field, fieldState }) => (
                <PasswordField
                  ref={field.ref}
                  name={field.name}
                  description="Doit contenir au minimum : 8 caractères, 1 majuscule, 1 chiffre, 1 caractère spécial"
                  value={field.value}
                  onBlur={field.onBlur}
                  onValueChange={field.onChange}
                  label="Mot de passe"
                  error={fieldState.error?.message}
                  className="sm:col-span-1"
                />
              )}
            />

            <Controller
              control={form.control}
              name="confirmPassword"
              render={({ field, fieldState }) => (
                <PasswordField
                  ref={field.ref}
                  name={field.name}
                  value={field.value}
                  onBlur={field.onBlur}
                  onValueChange={field.onChange}
                  label="Confirmation de mot de passe"
                  error={fieldState.error?.message}
                  className="sm:col-span-1"
                />
              )}
            />
          </FieldGroup>

          {form.formState.errors.root && (
            <FieldError>{form.formState.errors.root.message}</FieldError>
          )}
        </CardContent>

        <CardFooter className="flex justify-end gap-2">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting && <Spinner data-icon="inline-start" />}
            <span className="truncate">Changer de mot de passe</span>
          </Button>
        </CardFooter>
      </Card>
    </form>
  )
}

export { PasswordForm }
