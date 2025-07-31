/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Input } from "@/components/shared/input";
import { InputTag } from "@/components/shared/input-tag";
import { Button } from "@/components/shared/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shared/form";
import errorResponse from "@/lib/error";
import { z } from "zod";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Textarea } from "@/components/shared/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/shared/skeleton";
import { LuRefreshCw } from "react-icons/lu";
import RichText from "@/components/shared/richtext/text-editor";
import useFormCms from "../hooks/useFormCms";
import ArticleService from "@/services/article/article.service";
import UploadPhotoCms from "@/components/shared/upload-photo-cms";
import BannerService from "@/services/banner/banner.service";

export type FormCmsProps = {
  title: string;
  type: "ARTICLE" | "NEWS" | "PROJECT" | "BANNER" | "SOCMED";
  action: "EDIT" | "ADD";
};

function FormCms(props: FormCmsProps) {
  const { formCmsSchema, form, article, banner } = useFormCms(props);

  const { articleId, bannerId } = useParams();

  const router = useRouter();
  const queryClient = useQueryClient();

  console.log({ form: form.formState.errors });

  async function onSubmit(values: z.infer<typeof formCmsSchema>) {
    try {
      const keyword = values.metaTag.map((meta) => ({
        name: "keyword",
        value: meta,
      }));
      switch (props.type) {
        case "ARTICLE":
          const payloadArticle = {
            title: values.title,
            body: values.body,
            meta: [
              ...keyword,
              {
                name: "description",
                value: values.description,
              },
              {
                name: "title",
                value: values.title,
              },
              {
                name: "slug",
                value: values.title.split(" ").join("-"),
              },
            ],
            url: values.url,
          };
          if (!articleId) {
            const response = await ArticleService.create(payloadArticle);
            if (response.success) {
              form.reset();
              router.push("/cms/artikel");
              toast.success("Artikel Berhasil Ditambahkan");
            }
          } else {
            const response = await ArticleService.update(
              parseInt(articleId as string),
              payloadArticle
            );
            if (response.success) {
              router.push("/cms/artikel");
              toast.success("Artikel Berhasil Diubah");
            }
            queryClient.invalidateQueries({ queryKey: ["article", articleId] });
          }
          break;
        case "BANNER":
          console.log("first");
          const payloadBanner = {
            url: values.url,
          };
          if (!bannerId) {
            const response = await BannerService.create(payloadBanner);
            if (response.success) {
              form.reset();
              router.push("/cms/banner");
              toast.success("Banner Berhasil Ditambahkan");
            }
          } else {
            const response = await BannerService.update(
              parseInt(bannerId as string),
              payloadBanner
            );
            if (response.success) {
              router.push("/cms/banner");
              toast.success("Banner Berhasil Diubah");
            }
            queryClient.invalidateQueries({ queryKey: ["banner", bannerId] });
          }
          break;
        default:
          break;
      }
    } catch (error: any) {
      errorResponse(error);
    }
  }

  const renderForm = () => (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        {["ARTICLE", "NEWS", "SOCMED", "PROJECT"].includes(props.type) && (
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder="Tulis Judul.."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {["ARTICLE", "NEWS", "PROJECT"].includes(props.type) && (
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Deskripsi Singkat</FormLabel>
                <FormControl>
                  <Textarea placeholder="tulis deskripsi..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        {["ARTICLE", "NEWS", "BANNER"].includes(props.type) && (
          <UploadPhotoCms
            onChange={(val) => {
              form.setValue("url", val);
            }}
            onDelete={() => {
              form.setValue("url", "");
            }}
            value={form.watch("url")}
            title={
              props.type === "BANNER"
                ? "Gambar Untuk Banner"
                : "Gambar Untuk Thumbnail"
            }
            label="Upload Foto"
            error={!form.watch("url") ? form.formState.errors.url?.message : ""}
          />
        )}

        {["ARTICLE", "NEWS", "PROJECT"].includes(props.type) && (
          <div className="w-full">
            <p className="mb-2">Konten</p>
            {form.watch("body") && articleId && (
              <RichText
                onChange={(val) => {
                  form.setValue("body", val);
                }}
                value={form.getValues("body")}
                error={
                  !form.watch("body") ? form.formState.errors.body?.message : ""
                }
              />
            )}
            {!articleId && (
              <RichText
                onChange={(val) => {
                  form.setValue("body", val);
                }}
                value={""}
                error={
                  !form.watch("body") ? form.formState.errors.body?.message : ""
                }
              />
            )}
            {!form.watch("body") && (
              <p className="text-destructive text-sm py-1">
                {form.formState.errors.body?.message}
              </p>
            )}
          </div>
        )}
        {["ARTICLE", "NEWS"].includes(props.type) && (
          <div className="w-full">
            <p className="mb-2">Keyword</p>
            <InputTag
              onChangeTag={(val) => {
                form.setValue("metaTag", val);
              }}
              placeholder="Type & enter to add meta..."
              valueTag={form.watch("metaTag")}
            />
            {!form.watch("metaTag").length && (
              <p className="text-destructive text-sm py-1">
                {form.formState.errors.metaTag?.message}
              </p>
            )}
          </div>
        )}
        <div className="flex">
          <Button
            disabled={form.formState.isSubmitting}
            type="submit"
            className="w-fit"
          >
            {form.formState.isSubmitting ? "Loading" : "Simpan"}
          </Button>
        </div>
      </form>
    </Form>
  );

  if (props.type === "BANNER") {
    return !bannerId ? (
      renderForm()
    ) : banner?.isLoading ? (
      <div className="space-y-3">
        <Skeleton className="h-16 w-full bg-gray-200" />
        <Skeleton className="h-20 w-full bg-gray-200" />
        <Skeleton className="h-40 w-full bg-gray-200" />
        <Skeleton className="h-20 w-full bg-gray-200" />
      </div>
    ) : banner.isError && !banner.isFetching ? (
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <p>Terjadi kesalahan</p>
          <Button
            size="sm"
            onClick={() => {
              banner.refetch();
            }}
          >
            <LuRefreshCw size={24} />
          </Button>
        </div>
      </div>
    ) : !banner?.data?.data ? (
      <div className="flex justify-center">
        <div className="text-center space-y-2">
          <p>Banner Tidak Ditemukan</p>
        </div>
      </div>
    ) : (
      renderForm()
    );
  }

  if (props.type === "ARTICLE") {
    return !articleId ? (
      renderForm()
    ) : article?.isLoading ? (
      <div className="space-y-3">
        <Skeleton className="h-16 w-full bg-gray-200" />
        <Skeleton className="h-20 w-full bg-gray-200" />
        <Skeleton className="h-40 w-full bg-gray-200" />
        <Skeleton className="h-20 w-full bg-gray-200" />
      </div>
    ) : article.isError && !article.isFetching ? (
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center gap-2">
          <p>Terjadi kesalahan</p>
          <Button
            size="sm"
            onClick={() => {
              article.refetch();
            }}
          >
            <LuRefreshCw size={24} />
          </Button>
        </div>
      </div>
    ) : !article?.data?.data ? (
      <div className="flex justify-center">
        <div className="text-center space-y-2">
          <p>Artikel Tidak Ditemukan</p>
        </div>
      </div>
    ) : (
      renderForm()
    );
  }
}

export default FormCms;
