export type TestimonialId =
  | 'amadeo'
  | 'marquez'
  | 'paul'
  | 'cesar'
  | 'norma'

export type Testimonial = {
  id: TestimonialId
  initials: string
  name: string
  quoteKey: `testimonials.items.${TestimonialId}.quote`
  roleKey: `testimonials.items.${TestimonialId}.role`
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'amadeo',
    initials: 'AF',
    name: 'Amadeo Flores',
    quoteKey: 'testimonials.items.amadeo.quote',
    roleKey: 'testimonials.items.amadeo.role',
  },
  {
    id: 'marquez',
    initials: 'MM',
    name: 'Marquez Manzo',
    quoteKey: 'testimonials.items.marquez.quote',
    roleKey: 'testimonials.items.marquez.role',
  },
  {
    id: 'paul',
    initials: 'PC',
    name: 'Paul Cieza',
    quoteKey: 'testimonials.items.paul.quote',
    roleKey: 'testimonials.items.paul.role',
  },
  {
    id: 'cesar',
    initials: 'CC',
    name: 'Cesar Cancino',
    quoteKey: 'testimonials.items.cesar.quote',
    roleKey: 'testimonials.items.cesar.role',
  },
  {
    id: 'norma',
    initials: 'NH',
    name: 'Norma Hidalgo',
    quoteKey: 'testimonials.items.norma.quote',
    roleKey: 'testimonials.items.norma.role',
  },
]
