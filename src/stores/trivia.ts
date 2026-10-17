import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { Question, QuestionId } from '@/types/question'

export const triviaStore = defineStore('trivia', () => {
  const questions = ref(new Map<QuestionId, Question>())

  function loadTrivia(questionsToLoad: Question[]) {
    const questionEntries = questionsToLoad.map((question) => [question.id, question])
    questions.value = new Map(questionEntries)
  }

  function init() {
    questions.value = new Map()
  }

  return {
    init,
    questions,
    loadTrivia,
  }
})
