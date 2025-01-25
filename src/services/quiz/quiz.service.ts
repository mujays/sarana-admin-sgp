import {
  ResponseMockupDto,
  ResponseMockupPaginateDto,
} from "@/types/mockup.type";
import {
  AnswerType,
  FillQuizType,
  QuestionType,
  QuizType,
  RequestBodyQuizDto,
  RequestParamsGetQuizDto,
} from "./types";
import axiosConfigProgram from "@/configs/axios.program";

const QuizService = {
  getAllQuiz: async (params: RequestParamsGetQuizDto) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<QuizType[]>
    >("/quiz", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: { with: string }) => {
    const response = await axiosConfigProgram.get<ResponseMockupDto<QuizType>>(
      "/quiz/" + id,
      {
        params,
      }
    );
    return response.data;
  },
  getFill: async (params: {
    quiz: number;
    with: string;
    page: number;
    page_size: number;
  }) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<FillQuizType[]>
    >("/fill-quiz", {
      params,
    });
    return response.data;
  },
  getFillOne: async (id: number, withParams: string) => {
    const response = await axiosConfigProgram.get<
      ResponseMockupPaginateDto<FillQuizType>
    >(`/fill-quiz/${id}`, {
      params: {
        with: withParams,
      },
    });
    return response.data;
  },
  addQuiz: async (payload: RequestBodyQuizDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<QuizType>>(
      "/quiz",
      payload
    );
    return response.data;
  },
  addQuestion: async (payload: {
    quiz_id: number;
    questions: string;
    answer: AnswerType[];
  }) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<QuestionType>
    >("/question", payload);
    return response.data;
  },
  deleteQuiz: async (id: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<QuizType>
    >(`/quiz/${id}`);
    return response.data;
  },
  updateQuiz: async (id: number, payload: { name: string }) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<QuizType>>(
      `/quiz/${id}`,
      payload
    );
    return response.data;
  },
  addAnswer: async (payload: {
    question_id: number;
    answers: string;
    is_true: boolean;
  }) => {
    const response = await axiosConfigProgram.post<
      ResponseMockupDto<AnswerType>
    >("/answer", payload);
    return response.data;
  },
  updateAnswer: async (id: number, payload: { answers: string }) => {
    const response = await axiosConfigProgram.put<
      ResponseMockupDto<AnswerType>
    >(`/answer/${id}`, payload);
    return response.data;
  },
  deleteAnswer: async (id: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<AnswerType>
    >(`/answer/${id}`);
    return response.data;
  },
  updateQuestion: async (id: number, payload: { questions: string }) => {
    const response = await axiosConfigProgram.put<
      ResponseMockupDto<QuestionType>
    >(`/question/${id}`, payload);
    return response.data;
  },
  deleteQuestion: async (id: number) => {
    const response = await axiosConfigProgram.delete<
      ResponseMockupDto<QuestionType>
    >(`/question/${id}`);
    return response.data;
  },
};

export default QuizService;
