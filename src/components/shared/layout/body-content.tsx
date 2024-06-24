import * as React from "react";

type BodyContentProps = {
  children: React.ReactNode;
  headerRight?: React.ReactNode;
  title: string;
};

function BodyContent(props: BodyContentProps) {
  return (
    <main className="p-5 grow">
      <div className="flex justify-between mb-5">
        <p className="text-2xl font-bold">{props.title}</p>
        {props.headerRight}
      </div>
      {props.children}
    </main>
  );
}

export default BodyContent;
