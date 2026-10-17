import * as v from 'valibot'

export const RawQuestionSchema = v.object({
  id: v.string(),
  coverSrc: v.string(),
  originalSrc: v.string(),
})

export type RawQuestion = v.InferOutput<typeof RawQuestionSchema>

export function parseRawQuestion(rawQuestion: unknown) {
  return v.parse(RawQuestionSchema, rawQuestion)
}
