import { z } from 'zod';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const ObraSchema = z.object({
  id: z.number().int().positive(),
  slug: z.string().regex(slugRegex, 'Slug debe ser kebab-case'),
  nombre: z.string().min(3),
  categoria: z.string().min(3),
  sector: z.string().min(3),
  estado: z.string().min(3),
  ejecutor: z.string().min(3),
  inversion: z.string().min(3),
  beneficiarios: z.string().min(3),
  coords: z.tuple([z.number(), z.number()]),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  structureType: z.string().min(2),
  resumen: z.string().min(15),
  detalle: z.string().min(20),
  imagenPrincipal: z.string().startsWith('/media/').optional(),
  imagenReferencial: z.boolean().optional(),
  antesImagenes: z.array(z.string().startsWith('/media/')).optional(),
  galeria: z.array(z.string().startsWith('/media/')).default([]),
  videos: z.array(z.string().startsWith('/media/')).default([]),
  videosExternos: z
    .array(z.object({ titulo: z.string().min(3), url: z.string().url() }))
    .default([]),
  fuentes: z.array(z.object({ label: z.string().min(3), url: z.string().url() })).default([]),
  fechas: z.string().min(5).optional(),
  resumenCorto: z.string().min(3).optional(),
  queSeHizo: z.string().min(10).optional(),
  porQue: z.string().min(10).optional(),
  aQuienBeneficia: z.string().min(10).optional(),
  destacada: z.boolean().optional(),
  enEjecucion: z.boolean().optional()
});

export const MedioSchema = z.object({
  id: z.string().min(2),
  slug: z.string().regex(slugRegex, 'Slug debe ser kebab-case'),
  tipo: z.string().min(2),
  medio: z.string().min(2),
  fecha: z.string().min(4),
  titulo: z.string().min(10),
  resumen: z.string().min(15),
  imagen: z.string().refine((v) => v.startsWith('/media/') || v.startsWith('https://'), 'Imagen local o HTTPS'),
  enlace: z.string().url()
});

export const CifraServicioSchema = z.object({
  id: z.string().min(2),
  label: z.string().min(2),
  resumen: z.string().min(10),
  metricas: z
    .array(
      z.object({
        titulo: z.string().min(3),
        valor: z.string().min(1),
        detalle: z.string().min(5)
      })
    )
    .min(1)
});

export const ContactoInputSchema = z.object({
  nombre: z.string().trim().min(2, 'Ingresa tu nombre completo').max(120),
  contacto: z
    .string()
    .trim()
    .min(6, 'Ingresa un correo electrónico o celular válido')
    .max(120),
  mensaje: z.string().trim().max(1000).optional().default(''),
  aceptaTerminos: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar los Términos de Uso.' })
  }),
  aceptaPrivacidad: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar el Aviso de Privacidad (Ley N° 29733).' })
  })
});
