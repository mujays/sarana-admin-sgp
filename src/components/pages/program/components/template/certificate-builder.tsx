import errorResponse from "@/lib/error";
import { cn, generateRandomAlphaNumeric } from "@/lib/utils";
import CertificateService from "@/services/certificate/certificate.service";
import { TemplateCertificateType } from "@/services/certificate/type";
import { Button, Form, Input, Select, Switch } from "antd";
import { AxiosError } from "axios";
import {
  BoldIcon,
  ItalicIcon,
  Minimize,
  Minus,
  Plus,
  PlusIcon,
  UnderlineIcon,
} from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type TextElement = {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  isBold: boolean;
  isItalic: boolean;
  isCentered: boolean;
  color: string;
  fontFamily: string;
  isUnderline: boolean;
};

type Props = {
  imageUrl: string;
  template?: TemplateCertificateType | null;
};

function CertificateBuilder({ imageUrl, template }: Props) {
  const [generatedImage, setGeneratedImage] = useState("");
  const [selectedText, setSelectedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [withQR, setWithQR] = useState(false);
  const [xSize, setXSize] = useState(0);
  const [ySize, setYSize] = useState(0);
  const [qrPositionX, setQrPositionX] = useState(200);
  const [qrPositionY, setQrPositionY] = useState(200);
  const [textElements, setTextElements] = useState<TextElement[]>([]);

  const router = useRouter();
  const [form] = Form.useForm();

  const { programId } = useParams();

  const addTextElement = (values: any) => {
    setTextElements((prev) => [
      ...prev,
      {
        id: generateRandomAlphaNumeric(6),
        text: values.text,
        x: 100,
        y: 100,
        fontSize: 30,
        isBold: false,
        isItalic: false,
        color: "#000000",
        isUnderline: false,
        fontFamily: "Arial",
        isCentered: false,
      },
    ]);
  };

  const generateCertificate = () => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const imageObject = document.createElement("img") as HTMLImageElement;
    imageObject.src = imageUrl;
    imageObject.crossOrigin = "anonymous";

    imageObject.onload = () => {
      canvas.width = imageObject.width;
      canvas.height = imageObject.height;
      setXSize(imageObject.width);
      setYSize(imageObject.height);

      if (context) {
        context.drawImage(imageObject, 0, 0);

        textElements.forEach((element) => {
          context.font = `${element.isBold ? "bold" : ""} ${
            element.isItalic ? "italic" : ""
          } ${element.fontSize}px ${element.fontFamily}`;
          context.fillStyle = element.color;
          const textWidth = context.measureText(element.text).width;

          const centeredX = canvas.width / 2 - textWidth / 2;

          context.fillText(
            element.text,
            element.isCentered ? centeredX : element.x,
            element.y
          );

          // Draw underline if needed
          if (element.isUnderline) {
            context.strokeStyle = element.color;
            context.lineWidth = 2;
            context.beginPath();
            context.moveTo(
              element.isCentered ? centeredX : element.x,
              element.y + 2
            );
            context.lineTo(
              (element.isCentered ? centeredX : element.x) + textWidth,
              element.y + 2
            );
            context.stroke();
          }
        });

        if (withQR) {
          // BARCODE
          const boxX = qrPositionX;
          const boxY = qrPositionY;
          const boxWidth = 200;
          const boxHeight = 200;
          context.strokeStyle = "black";
          context.lineWidth = 2;
          context.strokeRect(boxX, boxY, boxWidth, boxHeight);

          const text = "QRCODE";
          context.font = "16px Arial";
          context.fillStyle = "black";
          const textWidth = context.measureText(text).width;
          const textX = boxX + (boxWidth - textWidth) / 2;
          const textY = boxY + boxHeight / 2 + 8;
          context.fillText(text, textX, textY);
        }

        setGeneratedImage(canvas.toDataURL("image/png"));
      }
    };
  };

  const handleSubmit = async (val: any) => {
    addTextElement(val || "");
    form.resetFields();
  };

  const submitTemplate = async () => {
    try {
      setLoading(true);
      if (!template) {
        await CertificateService.addTemplate({
          content: JSON.stringify(textElements),
          program_id: +programId,
          is_barcode: withQR,
          cover: imageUrl,
          position_barcode: withQR
            ? JSON.stringify({
                x: qrPositionX,
                y: qrPositionY,
              })
            : null,
        });

        toast.success("Template Berhasil Dibuat!");
      } else {
        await CertificateService.updateTemplate(template.id, {
          content: JSON.stringify(textElements),
          program_id: +programId,
          is_barcode: withQR,
          cover: imageUrl,
          position_barcode: withQR
            ? JSON.stringify({
                x: qrPositionX,
                y: qrPositionY,
              })
            : null,
        });

        toast.success("Template Berhasil Diubah!");
      }
      router.replace(`/program/list/${programId}/template-sertifikat`);
    } catch (error) {
      errorResponse(error as AxiosError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateCertificate();
  }, [textElements, imageUrl, withQR, qrPositionX, qrPositionY]);

  useEffect(() => {
    if (template) {
      setTextElements(JSON.parse(template.content));
      setWithQR(Boolean(template.is_barcode));
      setQrPositionX(JSON.parse(template?.position_barcode || "").x);
      setQrPositionY(JSON.parse(template?.position_barcode || "").y);
    }
  }, [template]);

  return (
    <div className="w-[90%] mb-3 space-y-3 md:w-[80%] p-4 bg-white mx-auto mt-10 rounded-lg border">
      <Image
        alt="certificate-builder"
        style={{
          objectFit: "cover",
          objectPosition: "center",
        }}
        className="w-full h-full"
        src={generatedImage}
        width={500}
        height={300}
      />
      <div className="space-y-3">
        {textElements.map((text, i) => {
          const currentText = textElements.find((t) => t.id === selectedText);
          return (
            <div
              key={text.id}
              className="p-3 rounded-lg border cursor-pointer"
              onClick={() => {
                setSelectedText(text.id);
              }}
            >
              <span>Teks {i + 1}</span>

              {selectedText === text.id && (
                <div className="mt-3 space-y-2">
                  <div className="pb-2 flex items-center flex-wrap gap-x-4 gap-y-2 border-b">
                    <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          const newValue = textElements.map((textEl) => {
                            if (selectedText === textEl.id) {
                              return {
                                ...textEl,
                                fontSize: textEl.fontSize - 1,
                              };
                            }
                            return textEl;
                          });

                          setTextElements(newValue);
                        }}
                        size="small"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <div>
                        <span>{currentText?.fontSize}</span>
                        <span>px</span>
                      </div>
                      <Button
                        onClick={() => {
                          const newValue = textElements.map((textEl) => {
                            if (selectedText === textEl.id) {
                              return {
                                ...textEl,
                                fontSize: textEl.fontSize + 1,
                              };
                            }
                            return textEl;
                          });

                          setTextElements(newValue);
                        }}
                        size="small"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <div
                      className={cn(
                        "p-1 rounded",
                        text.isBold && "bg-gray-200"
                      )}
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              isBold: !text.isBold,
                            };
                          }
                          return textEl;
                        });
                        setTextElements(newValue);
                      }}
                    >
                      <BoldIcon className={`w-4 h-4`} />
                    </div>
                    <div
                      className={cn(
                        "p-1 rounded",
                        text.isItalic && "bg-gray-200"
                      )}
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              isItalic: !text.isItalic,
                            };
                          }
                          return textEl;
                        });
                        setTextElements(newValue);
                      }}
                    >
                      <ItalicIcon className={`w-4 h-4`} />
                    </div>
                    <div
                      className={cn(
                        "p-1 rounded",
                        text.isUnderline && "bg-gray-200"
                      )}
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              isUnderline: !text.isUnderline,
                            };
                          }
                          return textEl;
                        });
                        setTextElements(newValue);
                      }}
                    >
                      <UnderlineIcon className={`w-4 h-4`} />
                    </div>
                    <Button
                      type={text.isCentered ? "primary" : "default"}
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              isCentered: !textEl.isCentered,
                            };
                          }
                          return textEl;
                        });
                        setTextElements(newValue);
                      }}
                    >
                      Center
                    </Button>

                    <Select
                      value={currentText?.fontFamily}
                      style={{
                        width: 180,
                      }}
                      options={[
                        {
                          label: "Arial",
                          value: "Arial",
                        },
                        {
                          label: "Times New Roman",
                          value: "Times New Roman",
                        },
                        {
                          label: "Courier New",
                          value: "Courier New",
                        },
                      ]}
                      onChange={(val) => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              fontFamily: val,
                            };
                          }
                          return textEl;
                        });

                        setTextElements(newValue);
                      }}
                    />

                    <Button
                      icon={<PlusIcon className="w-3 h-3" />}
                      size="small"
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              text: textEl?.text || "" + "[NAMA_PROGRAM]",
                            };
                          }
                          return textEl;
                        });

                        setTextElements(newValue);
                      }}
                    >
                      Nama Program
                    </Button>
                    <Button
                      icon={<PlusIcon className="w-3 h-3" />}
                      size="small"
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              text: textEl?.text || "" + "[NAMA_PESERTA]",
                            };
                          }
                          return textEl;
                        });

                        setTextElements(newValue);
                      }}
                    >
                      Nama Peserta
                    </Button>
                    <Button
                      icon={<PlusIcon className="w-3 h-3" />}
                      size="small"
                      onClick={() => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              text: textEl?.text || "" + "[NOMOR_SERTIFIKAT]",
                            };
                          }
                          return textEl;
                        });

                        setTextElements(newValue);
                      }}
                    >
                      Nomor Sertifikat
                    </Button>
                  </div>
                  <Input.TextArea
                    value={currentText?.text || ""}
                    onChange={(e) => {
                      const newValue = textElements.map((textEl) => {
                        if (selectedText === textEl.id) {
                          return {
                            ...textEl,
                            text: e.target.value,
                          };
                        }
                        return textEl;
                      });

                      setTextElements(newValue);
                    }}
                    maxLength={255}
                    placeholder="Tulis teks..."
                  />

                  <div className="flex flex-col">
                    <label htmlFor={`nameX-${text.id}`}>
                      Posisi Horizontal
                    </label>
                    <input
                      disabled={text.isCentered}
                      type="range"
                      id={`nameX-${text.id}`}
                      min="0"
                      max={xSize}
                      value={currentText?.x || ""}
                      onChange={(e) => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              x: +e.target.value,
                            };
                          }
                          return textEl;
                        });

                        setTextElements(newValue);
                      }}
                    />
                    <label htmlFor={`nameY-${text.id}`}>Posisi Vertikal</label>
                    <input
                      type="range"
                      id={`nameY-${text.id}`}
                      min="0"
                      max={ySize}
                      value={currentText?.y || ""}
                      onChange={(e) => {
                        const newValue = textElements.map((textEl) => {
                          if (selectedText === textEl.id) {
                            return {
                              ...textEl,
                              y: +e.target.value,
                            };
                          }
                          return textEl;
                        });
                        setTextElements(newValue);
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="border rounded-lg p-3">
        <div className="flex gap-2 items-center">
          <Switch
            value={withQR}
            onChange={(val) => {
              setWithQR(val);
            }}
            id="barcode"
          />
          <label htmlFor="barcode">Barcode</label>
        </div>
        {withQR && (
          <div className="flex flex-col mt-3">
            <label htmlFor={`nameX-barcode`}>Posisi Horizontal</label>
            <input
              type="range"
              id={`nameX-barcode`}
              min="0"
              max={xSize}
              value={qrPositionX || ""}
              onChange={(e) => {
                setQrPositionX(+e.target.value);
              }}
            />
            <label htmlFor={`nameY-barcode`}>Posisi Vertikal</label>
            <input
              type="range"
              id={`nameY-barcode`}
              min="0"
              max={ySize}
              value={qrPositionY}
              onChange={(e) => {
                setQrPositionY(+e.target.value);
              }}
            />
          </div>
        )}
      </div>
      <Form form={form} requiredMark layout="vertical" onFinish={handleSubmit}>
        <div className="border p-4 rounded-lg">
          <div className="flex justify-between">
            <p className="font-semibold text-lg">Konten</p>
          </div>

          <Form.Item label="Teks Baru" name="text">
            <Input.TextArea maxLength={255} placeholder="Tulis teks..." />
          </Form.Item>

          <div className="flex justify-end mt-4">
            <Button
              onClick={() => {
                form.submit();
              }}
            >
              Tambah Teks
            </Button>
          </div>
        </div>
      </Form>

      <div>
        <Button
          loading={loading}
          onClick={submitTemplate}
          type="primary"
          className="w-full"
        >
          Save Template
        </Button>
      </div>
    </div>
  );
}

export default CertificateBuilder;
