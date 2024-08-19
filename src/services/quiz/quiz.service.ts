import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";
import { QuizType, RequestBodyQuizDto, RequestParamsGetQuizDto } from "./types";
import axiosConfigProgram from "@/configs/axios.program";

const QuizService = {
  getAllQuiz: async (params: RequestParamsGetQuizDto) => {
    const response = await axiosConfigProgram.get<ResponseMockupPaginateDto<QuizType[]>>("/quiz", {
      params,
    });
    return response.data;
  },
  addQuiz: async (payload: RequestBodyQuizDto) => {
    const response = await axiosConfigProgram.post<ResponseMockupDto<QuizType>>("/quiz", payload);
    return response.data;
  },
  deleteQuiz: async (id: number) => {
    const response = await axiosConfigProgram.delete<ResponseMockupDto<QuizType>>(`/quiz/${id}`);
    return response.data;
  },
  updateQuiz: async (id: number, payload: { name: string }) => {
    const response = await axiosConfigProgram.put<ResponseMockupDto<QuizType>>(`/quiz/${id}`, payload);
    return response.data;
  },
};

export default QuizService;
