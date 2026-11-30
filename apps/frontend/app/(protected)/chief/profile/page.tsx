'use client'

import { PasswordForm } from '@/components/custom/form/profile/password-form'
import { ProfileFormDeletion } from '@/components/custom/form/profile/profile-form-deletion'
import { Blobatar } from '@/components/ui/blobatar'
import { Card, CardContent } from '@/components/ui/card'

import { useAuth } from '@/providers/auth-provider'

export default function Profile() {
  const { user, isLoading, logout } = useAuth()

  if (isLoading || !user) return <p>Chargement</p>

  return (
    <div className="flex flex-col gap-5">
      <div className="flex w-full flex-col items-center justify-center gap-8">
        <Card className="w-full max-w-[800px] md:w-[80%] lg:w-[75%]">
          <CardContent>
            <div className="mb-3 flex items-center gap-3">
              <Blobatar name={user.username} blobatar={{ animate: 'always' }} className="size-14" />
              <p>
                <span className="font-heading text-xl leading-snug font-semibold">
                  {user.username}
                </span>
                <br />
                <span>Désigné en tant que {user.role}</span>
              </p>
            </div>
            <p>Vous êtes chef de 15 recettes</p>
          </CardContent>
        </Card>
      </div>

      <PasswordForm user={user} />
      <ProfileFormDeletion user={user} logout={logout} />
    </div>
  )
}
