"use client";

import { validateImage } from "@/components/shared/upload-photo";
import axiosConfigProgram from "@/configs/axios.program";
import errorResponse from "@/lib/error";
import { ResponseMockupDto } from "@/types/mockup.type";
import { Loader2Icon, Upload } from "lucide-react";
import React, { ChangeEvent, useEffect, useState } from "react";
import CertificateBuilder from "./certificate-builder";
import { useParams } from "next/navigation";
import CertificateService from "@/services/certificate/certificate.service";
import { useQuery } from "@tanstack/react-query";

function EditTemplate() {
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const { templateId } = useParams();

  const {
    data: template,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["TEMPLATE", templateId],
    queryFn: async () => {
      return await CertificateService.getOneTemplate(+templateId);
    },
  });

  useEffect(() => {
    if (template) {
      setImage(template.data.cover);
    }
  }, [template]);

  const uploadProcess = async (e: ChangeEvent<HTMLInputElement>) => {
    try {
      setLoading(true);
      if (e.target.files) {
        const fileImg = e.target.files[0];
        validateImage({
          img: fileImg,
          extPermissions: ["image/jpg", "image/jpeg", "image/png", "image/PNG"],
          maxSize: 5000000,
        });

        const formData = new FormData();
        formData.append("upload", fileImg);
        const response = await axiosConfigProgram.post<
          ResponseMockupDto<string>
        >("/upload", formData);
        setImage(response.data.data);
      }
    } catch (error) {
      errorResponse(error as any);
    } finally {
      setLoading(false);
    }
  };

  return loading || isLoading ? (
    <div className="py-20 flex justify-center">
      <Loader2Icon className="animate-spin w-20 h-20 text-blue-500" />
    </div>
  ) : !image ? (
    <div className="flex justify-center">
      <label
        htmlFor="template"
        className="cursor-pointer flex justify-center items-center py-20 flex-col mt-20 w-[80%] p-3 border border-dashed border-primary bg-white rounded-xl"
      >
        <Upload className="text-gray-500 w-10 h-10 mb-3" />
        <p className="text-gray-500">Upload Template Sertifikat</p>
        <p className="text-gray-500">2000 x 1400</p>
        <p className="text-gray-500">JPG, PNG, JPEG</p>
        <p className="text-gray-400 text-sm">Maksimal 5MB</p>
      </label>

      <input
        onChange={uploadProcess}
        className="hidden"
        type="file"
        id="template"
      />
    </div>
  ) : (
    <CertificateBuilder imageUrl={image} template={template?.data} />
  );
}

export default EditTemplate;
