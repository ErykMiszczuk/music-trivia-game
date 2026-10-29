import { defineStore } from 'pinia'
import { ref } from 'vue'

import type { Question } from '@/types/question'

export const useTriviaStore = defineStore('trivia', () => {
  const currentQuestionNumber = ref(0)
  const questions = ref<Question[]>([])

  function loadTrivia(questionsToLoad: Question[]) {
    questions.value = questionsToLoad
  }

  function getQuestion(questionId: number) {
    return questions.value.at(questionId - 1)
  }

  function isNextQuestion(questionId: number): boolean {
    return questionId < questions.value.length
  }

  function init() {
    currentQuestionNumber.value = 0
    questions.value = []
  }

  return {
    init,
    questions,
    loadTrivia,
    getQuestion,
    isNextQuestion,
  }
})
