import { ArticleType } from "@/services/article/type";
import Image from "next/image";

type Props = {
  src: string;
  type: string;
  title: string;
  description: string;
  data?: ArticleType;
};

function CardArticleCms({ description, src, title, type, data }: Props) {
  return (
    <div className="rounded-3xl w-full overflow-hidden">
      <div className="aspect-square rounded-3xl overflow-hidden">
        <Image
          width={500}
          height={300}
          priority
          alt="Articles"
          src={src || "images/no-thumbnail.png"}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
      <div className="flex flex-col items-center w-full py-3">
        <p className="text-sm mb-4 w-fit text-center">{title}</p>

        <span className="text-sm text-blue-500">{description}</span>
      </div>
    </div>
  );
}

export default CardArticleCms;
