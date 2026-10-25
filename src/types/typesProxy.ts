import type { InferOutput } from 'valibot'

import { QuestionBaseSchema, QuestionSchema } from './question'

export type RawQuestion = InferOutput<typeof QuestionBaseSchema>
export type Question = InferOutput<typeof QuestionSchema>
