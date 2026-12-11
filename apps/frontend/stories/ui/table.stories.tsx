import type { Meta, StoryObj } from '@storybook/react'
import { Pencil, Trash2 } from 'lucide-react'
import { type ComponentProps, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const meta: Meta<typeof Table> = {
  title: 'UI/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof Table>

// Common width to be legible
const base = 'w-full min-w-xl max-w-2xl'

// Images
const img = (seed: string, w = 80, h = 80) => `https://picsum.photos/seed/${seed}/${w}/${h}`

// Data
const trips = [
  {
    id: 'mountain',
    name: 'Aventure en montagne',
    place: 'Pyrénées',
    days: 3,
    price: 390,
    status: 'Disponible',
  },
  {
    id: 'coast',
    name: 'Week-end sur la côte',
    place: 'Biarritz',
    days: 2,
    price: 249,
    status: 'Dernières places',
  },
  {
    id: 'forest',
    name: 'Escalade en forêt',
    place: 'Fontainebleau',
    days: 1,
    price: 89,
    status: 'Disponible',
  },
  { id: 'night', name: 'Ville de nuit', place: 'Lyon', days: 2, price: 179, status: 'Complet' },
]

const statusVariant = (status: string) => {
  if (status === 'Complet') return 'destructive'
  if (status === 'Dernières places') return 'secondary'
  return 'default'
}

const formatPrice = (value: number) => `${value} €`

const total = trips.reduce((sum, trip) => sum + trip.price, 0)

/* -------------------------------------------------------------------- */
/*  Basics                                                              */
/* -------------------------------------------------------------------- */

export const FullTable: Story = {
  render: (args) => (
    <div className={base}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Séjour</TableHead>
            <TableHead>Lieu</TableHead>
            <TableHead>Durée</TableHead>
            <TableHead className="text-right">Prix</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip) => (
            <TableRow key={trip.id}>
              <TableCell className="font-medium">{trip.name}</TableCell>
              <TableCell>{trip.place}</TableCell>
              <TableCell>{trip.days} j</TableCell>
              <TableCell className="text-right">{formatPrice(trip.price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">{formatPrice(total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  ),
}

export const SimpleTable: Story = {
  render: (args) => (
    <div className={base}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Séjour</TableHead>
            <TableHead>Lieu</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip) => (
            <TableRow key={trip.id}>
              <TableCell>{trip.name}</TableCell>
              <TableCell>{trip.place}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}

export const EmptyTable: Story = {
  render: (args) => (
    <div className={base}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Séjour</TableHead>
            <TableHead>Lieu</TableHead>
            <TableHead className="text-right">Prix</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
              Aucun résultat.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
}

/* -------------------------------------------------------------------------- */
/*  With images                                                               */
/* -------------------------------------------------------------------------- */

export const WithImages: Story = {
  render: (args) => (
    <div className={base}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Séjour</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Prix</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip) => (
            <TableRow key={trip.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img src={img(trip.id)} alt="" className="size-10 rounded-md object-cover" />
                  <div>
                    <p className="font-medium">{trip.name}</p>
                    <p className="text-xs text-muted-foreground">{trip.place}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant(trip.status)}>{trip.status}</Badge>
              </TableCell>
              <TableCell className="text-right">{formatPrice(trip.price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}

/* -------------------------------------------------------------------------- */
/*  Cas d'usage                                                               */
/* -------------------------------------------------------------------------- */

export const WithActions: Story = {
  render: (args) => (
    <div className={base}>
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Séjour</TableHead>
            <TableHead>Lieu</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip) => (
            <TableRow key={trip.id}>
              <TableCell className="font-medium">{trip.name}</TableCell>
              <TableCell>{trip.place}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" aria-label={`Modifier ${trip.name}`}>
                  <Pencil />
                </Button>
                <Button variant="ghost" size="icon" aria-label={`Supprimer ${trip.name}`}>
                  <Trash2 />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
}

const SelectableTableDemo = (args: ComponentProps<typeof Table>) => {
  const [selected, setSelected] = useState<string[]>(['coast'])

  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    )

  return (
    <div className={base}>
      <Table {...args}>
        <TableCaption>
          {selected.length} séjour(s) sélectionné(s) sur {trips.length}.
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <input
                type="checkbox"
                aria-label="Tout sélectionner"
                checked={selected.length === trips.length}
                onChange={(e) => setSelected(e.target.checked ? trips.map((t) => t.id) : [])}
              />
            </TableHead>
            <TableHead>Séjour</TableHead>
            <TableHead className="text-right">Prix</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {trips.map((trip) => (
            <TableRow
              key={trip.id}
              data-state={selected.includes(trip.id) ? 'selected' : undefined}
            >
              <TableCell>
                <input
                  type="checkbox"
                  aria-label={`Sélectionner ${trip.name}`}
                  checked={selected.includes(trip.id)}
                  onChange={() => toggle(trip.id)}
                />
              </TableCell>
              <TableCell className="font-medium">{trip.name}</TableCell>
              <TableCell className="text-right">{formatPrice(trip.price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export const SelectableRows: Story = {
  render: (args) => <SelectableTableDemo {...args} />,
}

export const StickyHeader: Story = {
  render: (args) => (
    <div className={`${base} [&_[data-slot=table-container]]:max-h-72`}>
      <Table {...args}>
        <TableHeader className="sticky top-0 bg-background">
          <TableRow>
            <TableHead>Référence</TableHead>
            <TableHead>Séjour</TableHead>
            <TableHead>Prix</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 20 }, (_, i) => {
            const trip = trips[i % trips.length]
            return (
              <TableRow key={i}>
                <TableCell>REF-{String(i + 1).padStart(3, '0')}</TableCell>
                <TableCell>{trip.name}</TableCell>
                <TableCell className="text-right">{formatPrice(trip.price)}</TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  ),
}
