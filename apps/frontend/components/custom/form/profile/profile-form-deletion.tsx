'use client'

import { useState } from 'react'

import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Spinner } from '@/components/ui/spinner'

import { api } from '@/lib/api/client'
import { useMediaQuery } from '@/lib/useMediaQuery'

import { UserInterface } from '@/types/users'

type ProfileFormProps = {
  user: UserInterface
  logout: () => void
}

function ProfileFormDeletion({ user, logout }: ProfileFormProps) {
  const [open, setOpen] = useState<boolean>(false)
  const isDesktop = useMediaQuery('(min-width: 768px)')

  const handleOpenChange = (value: boolean) => {
    setOpen(value)
  }

  async function triggerDeleteUser() {
    try {
      await api(`/users/${user.id}`, {
        method: 'DELETE',
      })

      logout()
      toast.success('Suppression de compte réussi', { duration: 6000 })
    } catch {
      console.error('Une erreur est survenu lors de la suppression de compte')
    } finally {
    }
  }

  const trigger = (
    <Button variant={'destructive'} type="button" onClick={() => handleOpenChange}>
      <span className="truncate">Supprimer mon compte</span>
    </Button>
  )
  const title = <>Supprimer mon compte</>
  const main = (
    <>
      <p>
        Souhaitez-vous vraiment rendre votre tablier ?<br />
        Cette action est <span className="font-semibold">irreversible</span> et vos{' '}
        <span className="font-semibold">recettes seront supprimées</span>.
      </p>
    </>
  )
  const footer = (
    <div className="grid w-full grid-cols-2 gap-4">
      <Button
        variant={'destructive'}
        type="button"
        disabled={false}
        onClick={triggerDeleteUser}
        className="col-span-1"
      >
        {false && <Spinner data-icon="inline-start" />}
        <span className="truncate">Supprimer définitivement</span>
      </Button>
      <Button
        variant={'outline'}
        type="button"
        onClick={() => handleOpenChange(false)}
        className="col-span-1"
      >
        <span className="truncate">Annuler</span>
      </Button>
    </div>
  )

  return (
    <div className="flex w-full flex-col items-center justify-center gap-8">
      <Card className="w-full max-w-[800px] md:w-[80%] lg:w-[75%]">
        <CardHeader>
          <CardTitle>Suppression de compte</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <p>Vous souhaitez rendre votre tablier ?</p>

          {isDesktop ? (
            <>
              <Dialog open={open} onOpenChange={handleOpenChange}>
                <DialogTrigger asChild>{trigger}</DialogTrigger>
                <DialogContent className="min-w-170">
                  {/* Dialog header */}
                  <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                  </DialogHeader>

                  {/* Dialog main */}
                  {main}

                  {/* Dialog footer */}
                  <DialogFooter>{footer}</DialogFooter>
                </DialogContent>
              </Dialog>
            </>
          ) : (
            <>
              <Drawer open={open} onOpenChange={handleOpenChange}>
                <DrawerTrigger>{trigger}</DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>{title}</DrawerTitle>
                  </DrawerHeader>

                  {main}

                  <DrawerFooter>{footer}</DrawerFooter>
                </DrawerContent>
              </Drawer>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export { ProfileFormDeletion }
