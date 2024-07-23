import { UserType } from "../auth/auth.type";

export type PostType = {
  id: number;
  tugas_id: number;
  member_id: number;
  post_id: number;
  post: string;
  status: string;
  views: number;
  member?: UserType;
  sub_post?: PostType[];
  media?: MediaType[];
  like_count?: number;
  comment_count?: number;
  comment?: CommentType[];
  like?: {
    id: number;
    post_id: number;
    member_id: number;
    status: string;
  }[];
  created_at: Date;
  updated_at: Date;
};

export type MediaType = {
  id: number;
  post_id: number;
  thumbnail?: null;
  url: string;
  created_at: Date;
  updated_at: Date;
};

export type CommentType = {
  id: number;
  post_id: number;
  comment_id: null | number;
  commentable_type: string;
  commentable_id: number;
  comment: string;
  commentable: UserType;
  created_at: Date;
  updated_at: Date;
};
export type CommentLMSType = {
  id: number;
  tugas_member_id: number;
  comment_id: null | number;
  commentable_type: string;
  commentable_id: number;
  comment: string;
  commentable: UserType;
  created_at: Date;
  updated_at: Date;
};

export type RequestParamsGetPostDto = {
  page: number;
  page_size: number;
  with?: string;
  parent?: number;
  tugas?: number;
  only_parent?: boolean;
};

export type RequestParamsGetPostDetailDto = {
  with?: string;
};

export type RequestBodyPostDto = {
  post_id?: number;
  tugas_id: number;
  post: string;
  sub_post?: {
    media?: {
      nama: string;
      url: string;
      ext: string;
    }[];
    post: string;
  }[];
  media?: {
    nama: string;
    url: string;
    ext: string;
  }[];
};
