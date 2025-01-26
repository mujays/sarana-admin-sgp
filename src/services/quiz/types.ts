import { UserType } from "../user/types";

export type QuizType = {
  id: number;
  module_id: number;
  name: string;
  created_at: string;
  updated_at: string;
  question_count?: number;
  question: QuestionType[];
};

export type QuestionType = {
  id: number;
  quiz_id: number;
  questions: string;
  answer: AnswerType[];
};

export type AnswerType = {
  id: number | string;
  question_id: number;
  answers: string;
  is_true: boolean;
};

export type RequestBodyQuizDto = {
  module_id: number;
  name: string;
  question: {
    questions: string;
    answer: {
      answers: string;
      is_true: boolean;
    }[];
  }[];
};

export type RequestParamsGetQuizDto = {
  module?: number;
  with?: string;
  count?: string;
  page: number;
  page_size: number;
};

export type FillQuizType = {
  id: number;
  member_id: number;
  quiz_id: number;
  start_at: Date;
  end_at: Date;
  right_answer: number;
  wrong_answer: number;
  member: UserType;
  answer_quiz: {
    id: number;
    fill_quiz_id: number;
    question_id: number;
    answer_id: number;
    answer: null | string;
    question: QuestionType;
  }[];
};
