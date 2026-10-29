import * as v from 'valibot'

import { QuestionDifficulty } from './questionDifficulty'

export const QuestionBaseSchema = v.object({
  id: v.string(),
  coverSrc: v.string(),
  originalSrc: v.string(),
  title: v.string(),
  album: v.optional(v.string()),
  sprite: v.object({
    [QuestionDifficulty.HARD]: v.tuple([v.number(), v.number()]),
    [QuestionDifficulty.MEDIUM]: v.tuple([v.number(), v.number()]),
    [QuestionDifficulty.EASY]: v.tuple([v.number(), v.number()]),
  }),
})

// export type RawQuestionBase = v.InferOutput<typeof QuestionBaseSchema>
export type RawQuestion = {
  id: string
  coverSrc: string
  originalSrc: string
  title: string
  album?: string
  sprite: { HARD: [number, number]; MEDIUM: [number, number]; EASY: [number, number] }
}

export function parseRawQuestion(rawQuestion: unknown) {
  return v.parse(QuestionBaseSchema, rawQuestion)
}

export const QuestionSchema = v.object({
  ...QuestionBaseSchema.entries,
  difficulty: v.nullable(v.enum(QuestionDifficulty)),
})

// export type Question = v.InferOutput<typeof QuestionSchema>
export type Question = {
  id: string
  coverSrc: string
  originalSrc: string
  title: string
  album?: string
  sprite: { HARD: [number, number]; MEDIUM: [number, number]; EASY: [number, number] }
  difficulty: QuestionDifficulty | null
}

export function parseQuestion(rawQuestion: unknown) {
  return v.parse(QuestionSchema, rawQuestion)
}

function extendRawQuestion(rawQuestion: RawQuestion): Question {
  return {
    ...rawQuestion,
    difficulty: null,
  }
}

export function createQuestion(rawQuestion: unknown) {
  const parsedRawQuestion = parseRawQuestion(rawQuestion)
  return extendRawQuestion(parsedRawQuestion)
}
