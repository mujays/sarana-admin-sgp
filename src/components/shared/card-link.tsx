"use client";
import ModalConfirmAsync from "./modal-confirm-async";
import Link from "next/link";

type CardProps = {
  icon: React.ReactNode;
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
      <ModalConfirmAsync
        onConfirm={props.onConfirm}
        title={props.title}
        description={"Apakah yakin?"}
      >
        <div className="bg-background w-[20rem] cursor-pointer p-3 rounded-lg">
          <div className="aspect-video bg-[#c0eb1440] rounded-lg flex justify-center items-center text-[#83a400]">
            {props.icon}
          </div>
          <div className="py-2">
            <p className="text-center lg:text-2xl font-bold">{props.text}</p>
          </div>
        </div>
      </ModalConfirmAsync>
    );
  } else {
    return (
      <Link
        href={props.href || "/"}
        className="bg-background cursor-pointer p-3 rounded-lg"
      >
        <div className="bg-background w-[20rem] cursor-pointer p-3 rounded-lg">
          <div className="aspect-video bg-blue-50 rounded-lg flex justify-center items-center text-blue-400">
            {props.icon}
          </div>
          <div className="py-2">
            <p className="text-center lg:text-2xl font-bold">{props.text}</p>
          </div>
        </div>
        <div className="py-2">
          <p className="text-center lg:text-2xl font-bold">{props.text}</p>
        </div>
      </Link>
    );
  }
}

export default CardLink;
