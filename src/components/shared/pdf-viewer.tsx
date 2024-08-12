import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Button } from "./button";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

export default function PDFViewer({ url }: { url: string }) {
  const [numPages, setNumPages] = useState(1);
  const [pageNumber, setPageNumber] = useState<number>(1);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
  }

  return (
    <div>
      <Document file={url} onLoadSuccess={onDocumentLoadSuccess}>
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
