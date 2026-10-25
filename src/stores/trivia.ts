import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { Question } from '@/types/question'

export const useTriviaStore = defineStore('trivia', () => {
  const questions = ref(new Map<string, Question>())

  function loadTrivia(questionsToLoad: Question[]) {
    const questionEntries = questionsToLoad.map((question) => [question.id, question])
    // @ts-expect-error compiler error
    questions.value = new Map(questionEntries)
  }

  function getQuestion(questionId: string) {
    return questions.value.get(questionId)
  }

  function init() {
    questions.value = new Map()
  }

  return {
    init,
    questions,
    loadTrivia,
    getQuestion,
  }
})
