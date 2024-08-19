"use client";

import { ChevronLeftIcon, ChevronRightIcon, Loader2Icon } from "lucide-react";
import { useState } from "react";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import { Button } from "./button";
import { Document, Page, pdfjs } from "react-pdf";

// pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.js", import.meta.url).toString();

const options = {
  cMapUrl: "/cmaps/",
  standardFontDataUrl: "/standard_fonts/",
};

export default function PDFViewer({ url }: { url: string }) {
  const [numPages, setNumPages] = useState(1);
  const [pageNumber, setPageNumber] = useState<number>(1);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
  }

  return (
    <div>
      <Document
        loading={
          <div className="h-10 flex justify-center items-center">
            <Loader2Icon className="w-8 h-8 text-blue-500 animate-spin" />
          </div>
        }
        file={url}
        onLoadSuccess={onDocumentLoadSuccess}
        options={options}
      >
        <Page className="bg-black flex justify-center" pageNumber={pageNumber} />
      </Document>
      <div className="flex justify-between">
        <p>
          Page {pageNumber} of {numPages}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant={"form"}
            onClick={() => {
              if (pageNumber > 1) {
                setPageNumber((prev) => prev - 1);
              }
            }}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            type="button"
            variant={"form"}
            onClick={() => {
              if (pageNumber < numPages) {
                setPageNumber((prev) => prev + 1);
              }
            }}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}
