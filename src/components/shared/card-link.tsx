"use client";
import Image from "next/image";
import ModalConfirmAsync from "./modal-confirm-async";
import Link from "next/link";

type CardProps = {
  src: string;
  alt?: string;
  text: string;
  title: string;
  href?: string;
  onConfirm: () => Promise<void>;
  isConfirm: boolean;
};

function CardLink(props: CardProps) {
  if (props.isConfirm) {
    return (
      <ModalConfirmAsync onConfirm={props.onConfirm} title={props.title} description={"Apakah yakin?"}>
        <div className="bg-background cursor-pointer p-3 rounded-lg">
          <Image
            width={500}
            height={300}
            priority
            alt={props.alt || "thumbnail"}
            src={props.src}
            style={{
              width: "100%",
              height: "auto",
            }}
          />
          <div className="py-2">
            <p className="text-center lg:text-2xl font-bold">{props.text}</p>
          </div>
        </div>
      </ModalConfirmAsync>
    );
  } else {
    return (
      <Link href={props.href || "/"} className="bg-background cursor-pointer p-3 rounded-lg">
        <Image
          width={500}
          height={300}
          priority
          alt={props.alt || "thumbnail"}
          src={props.src}
          style={{
            width: "100%",
            height: "auto",
          }}
        />
        <div className="py-2">
          <p className="text-center lg:text-2xl font-bold">{props.text}</p>
        </div>
      </Link>
    );
  }
}

export default CardLink;
