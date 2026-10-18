import questions from '@/assets/questions/data.json'
import { createQuestion } from '@/types/question'

function loadQuestions() {
  return questions.map((question) => createQuestion(question))
}

export const QuizService = {
  loadQuestions,
}
