import * as v from 'valibot'

import { QuestionDifficulty } from './questionDifficulty'
import { parseRawQuestion, type RawQuestion } from './rawQuestion'

export const QuestionSchema = v.object({
  id: v.string(),
  coverSrc: v.string(),
  originalSrc: v.string(),
  dificulty: v.nullable(v.enum(QuestionDifficulty)),
})

export type Question = v.InferOutput<typeof QuestionSchema>

export function parseQuestion(rawQuestion: unknown) {
  return v.parse(QuestionSchema, rawQuestion)
}

function extendRawQuestion(rawQuestion: RawQuestion): Question {
  const { id, coverSrc, originalSrc } = rawQuestion

  return {
    id,
    coverSrc,
    originalSrc,
    dificulty: null,
  }
}

export function createQuestion(rawQuestion: unknown) {
  try {
    const parsedRawQuestion = parseRawQuestion(rawQuestion)
    return extendRawQuestion(parsedRawQuestion)
  } catch (e) {
    throw e
  }
}
