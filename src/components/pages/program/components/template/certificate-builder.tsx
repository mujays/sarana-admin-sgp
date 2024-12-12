import { Button, Form, Input } from "antd";
import Image from "next/image";
import React from "react";

type Props = {
  imageUrl: string;
};

function CertificateBuilder({ imageUrl }: Props) {
  const [form] = Form.useForm();

  const handleSubmit = async (val: any) => {
    console.log({ val });
  };

  return (
    <div className="w-[90%] space-y-3 md:w-[80%] p-10 bg-white mx-auto mt-10 rounded-lg border">
      <div className="aspect-[20/14] border rounded-lg overflow-hidden">
        <Image
          alt="certificate-builder"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
          className="w-full h-full"
          src={imageUrl}
          width={500}
          height={300}
        />
      </div>

      <div className="border p-4 rounded-lg">
        <div className="flex justify-between">
          <p className="font-semibold text-lg">Konten</p>
          <div className="flex gap-2">
            <Button>Nama Peserta</Button>
            <Button>Nama Program</Button>
          </div>
        </div>

        <Form
          form={form}
          requiredMark
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item label="Teks Atas" name="contentTop">
            <Input.TextArea maxLength={255} placeholder="Tulis konten..." />
          </Form.Item>
          <Form.Item label="Teks Bawah" name="contentBottom">
            <Input.TextArea maxLength={255} placeholder="Tulis konten..." />
          </Form.Item>

          <div className="flex justify-end">
            <Button
              onClick={() => {
                form.submit();
              }}
              type="primary"
            >
              Tambah
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default CertificateBuilder;
