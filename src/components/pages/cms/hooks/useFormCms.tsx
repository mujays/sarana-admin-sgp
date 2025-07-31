/* eslint-disable react-hooks/exhaustive-deps */
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import ArticleService from "@/services/article/article.service";
import { FormCmsProps } from "../artikel/form-cms";
import BannerService from "@/services/banner/banner.service";

function useFormCms(props: FormCmsProps) {
  const { articleId, bannerId } = useParams();
  const validateActive = (type: string[]) => type.includes(props.type);

  const formCmsSchema = z.object({
    title: z.string().refine(
      (val) => {
        if (validateActive(["ARTICLE", "NEWS", "SOCMED", "PROJECT"])) {
          return val;
        } else {
          return true;
        }
      },
      { message: "title harus diisi" }
    ),
    description: z
      .string()
      .max(200, "deskripsi terlalu panjang, maksimal 200 karakter")
      .refine(
        (val) => {
          if (validateActive(["ARTICLE", "NEWS", "PROJECT"])) {
            return val;
          } else {
            return true;
          }
        },
        { message: "deskripsi singkat harus diisi" }
      ),

    metaTag: z
      .string()
      .array()
      .refine(
        (val) => {
          if (validateActive(["ARTICLE", "NEWS"])) {
            return val.length;
          } else {
            return true;
          }
        },
        { message: "tambah meta minimal 1" }
      ),
    url: z.string().refine(
      (val) => {
        if (validateActive(["ARTICLE", "NEWS", "BANNER"])) {
          return val;
        } else {
          return true;
        }
      },
      { message: "gambar belum diupload" }
    ),
    body: z.string().refine(
      (val) => {
        if (validateActive(["ARTICLE", "NEWS"])) {
          return val;
        } else {
          return true;
        }
      },
      { message: "body masih kosong" }
    ),
    // pages: z.string().refine(
    //   (val) => {
    //     if (validateActive(["BANNER"])) {
    //       return val;
    //     } else {
    //       return true;
    //     }
    //   },
    //   { message: "halaman harus diisi" }
    // ),
  });

  const form = useForm<z.infer<typeof formCmsSchema>>({
    resolver: zodResolver(formCmsSchema),
    defaultValues: {
      title: "",
      description: "",
      url: "",
      body: "",
      metaTag: [],
    },
  });

  const {
    data: article,
    isLoading: isLoadingArticle,
    isError: isErrorArticle,
    isFetching: isFetchingArticle,
    refetch: refetchArticle,
  } = useQuery({
    queryKey: ["article", articleId],
    enabled: !!articleId,
    queryFn: async () => {
      return await ArticleService.getOne(parseInt(articleId as string), {
        with: "meta",
      });
    },
  });

  const {
    data: banner,
    isLoading: isLoadingBanner,
    isError: isErrorBanner,
    isFetching: isFetchingBanner,
    refetch: refetchBanner,
  } = useQuery({
    queryKey: ["banner", bannerId],
    enabled: !!bannerId,
    queryFn: async () => {
      return await BannerService.getOne(parseInt(bannerId as string));
    },
  });

  useEffect(() => {
    if (!!articleId && article) {
      const metaDesc = article.data.meta?.find(
        (meta) => meta.name === "description"
      );
      const metaKeyword = article.data.meta
        ?.filter((meta) => meta.name == "keyword")
        .map((v) => v.value);

      form.setValue("title", article.data.title);
      form.setValue("url", article.data.url);
      form.setValue("body", article.data.body);
      if (metaKeyword) {
        form.setValue("metaTag", metaKeyword);
      }
      if (metaDesc) {
        form.setValue("description", metaDesc.value);
      }
    }

    if (!!bannerId && banner) {
      console.log({ banner });
      form.setValue("url", banner.data.url);
    }
  }, [article, banner]);

  return {
    formCmsSchema,
    form,
    article: {
      data: article,
      isLoading: isLoadingArticle,
      isError: isErrorArticle,
      isFetching: isFetchingArticle,
      refetch: refetchArticle,
    },
    banner: {
      data: banner,
      isLoading: isLoadingBanner,
      isError: isErrorBanner,
      isFetching: isFetchingBanner,
      refetch: refetchBanner,
    },
  };
}

export default useFormCms;
