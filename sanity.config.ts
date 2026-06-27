import { visionTool } from '@sanity/vision'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './src/sanity/schemaTypes'
import { structure } from './src/sanity/structure'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!
const isDevelopment = process.env.NODE_ENV === 'development'

export default defineConfig({
  name: 'portefolio-fusion',
  title: 'Portefolio Fusion',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({ structure }),
    ...(isDevelopment ? [visionTool()] : []),
  ],
  schema: { types: schemaTypes },
})
