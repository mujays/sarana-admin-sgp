import axiosConfigCore from "@/configs/axios.program";
import { CommentLMSType, CommentType, MediaType, PostType, RequestBodyPostDto, RequestParamsGetPostDetailDto, RequestParamsGetPostDto } from "./types";
import { ResponseMockupDto, ResponseMockupPaginateDto } from "@/types/mockup.type";

const PostService = {
  getAll: async (params: RequestParamsGetPostDto) => {
    const response = await axiosConfigCore.get<ResponseMockupPaginateDto<PostType[]>>("/post", {
      params,
    });
    return response.data;
  },
  getOne: async (id: number, params: RequestParamsGetPostDetailDto) => {
    const response = await axiosConfigCore.get<ResponseMockupDto<PostType>>(`/post/${id}`, {
      params,
    });
    return response.data;
  },
  getComments: async (params: { post: number; with?: string }) => {
    const response = await axiosConfigCore.get<ResponseMockupPaginateDto<CommentType[]>>(`/comment`, {
      params,
    });
    return response.data;
  },
  getCommentsLMS: async (params: { tugas_member: number; with?: string }) => {
    const response = await axiosConfigCore.get<ResponseMockupPaginateDto<CommentLMSType[]>>(`/comment-lms`, {
      params,
    });
    return response.data;
  },
  delete: async (id: number) => {
    const response = await axiosConfigCore.delete<ResponseMockupDto<PostType>>(`/post/${id}`);
    return response.data;
  },
  update: async (id: number, payload: RequestBodyPostDto) => {
    const response = await axiosConfigCore.put<ResponseMockupDto<PostType>>(`/post/${id}`, payload);
    return response.data;
  },
  updateComment: async (
    id: number,
    payload: {
      comment: string;
    }
  ) => {
    const response = await axiosConfigCore.put<ResponseMockupDto<CommentType>>(`/comment/${id}`, payload);
    return response.data;
  },
  updateCommentLMS: async (
    id: number,
    payload: {
      comment: string;
    }
  ) => {
    const response = await axiosConfigCore.put<ResponseMockupDto<CommentLMSType>>(`/comment-lms/${id}`, payload);
    return response.data;
  },
  add: async (payload: RequestBodyPostDto) => {
    const response = await axiosConfigCore.post<ResponseMockupDto<PostType>>("/post", payload);
    return response.data;
  },
  addComment: async (payload: { comment: string; post_id: number }) => {
    const response = await axiosConfigCore.post<ResponseMockupDto<CommentType>>("/comment", payload);
    return response.data;
  },
  addCommentLMS: async (payload: { comment: string; tugas_member_id: number }) => {
    const response = await axiosConfigCore.post<ResponseMockupDto<CommentLMSType>>("/comment-lms", payload);
    return response.data;
  },
  addLike: async (postId: number) => {
    const response = await axiosConfigCore.post<ResponseMockupDto<{ post_id: number }>>(`/post/${postId}/like`);
    return response.data;
  },

  addMedia: async (payload: { post_id: number; url: string }) => {
    const response = await axiosConfigCore.post<ResponseMockupDto<MediaType>>("/media", payload);
    return response.data;
  },
  deleteMedia: async (id: number) => {
    const response = await axiosConfigCore.delete<ResponseMockupDto<MediaType>>(`/media/${id}`);
    return response.data;
  },
  deleteComment: async (id: number) => {
    const response = await axiosConfigCore.delete<ResponseMockupDto<CommentType>>(`/comment/${id}`);
    return response.data;
  },
  deleteCommentLMS: async (id: number) => {
    const response = await axiosConfigCore.delete<ResponseMockupDto<CommentLMSType>>(`/comment-lms/${id}`);
    return response.data;
  },
  deleteLike: async (postId: number) => {
    const response = await axiosConfigCore.delete<ResponseMockupDto<null>>(`/post/${postId}/like`);
    return response.data;
  },
};

export default PostService;
