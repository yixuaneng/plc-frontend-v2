import React from "react";

interface Props {
  title?: string;
  children: React.ReactNode;
  light?: boolean;
}

const Section: React.FC<Props> = ({ title, children, light }) => {
  return (
    <section className={`${light ? "bg-lightBlue" : "bg-white"} py-20`}>
      <div className="container">
        {title && (
          <h2 className="text-3xl font-bold text-primary mb-10 text-center">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;