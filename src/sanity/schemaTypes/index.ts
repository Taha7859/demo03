import { type SchemaTypeDefinition } from 'sanity'
import product from './product'
import characterDesign from './characterDesign'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product,characterDesign],
}

