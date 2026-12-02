import type { ReactNode, CSSProperties } from "react";
import Container from "./Container";
import { SectionBackgroundContext } from "../../data/SectionBackgroundContext";

const backgrounds = {
  white: "",
  light: "mx-2 rounded-[20px] bg-light",
  navy: "mx-[20px] rounded-[20px] bg-navy p-2 sm:p-3",
};

type Props = {
  children: ReactNode;
  bg?: keyof typeof backgrounds;
  id?: string;
  className?: string;
  style?: CSSProperties;
};

export default function Section({
  children,
  bg = "white",
  id,
  className = "",
  style,
}: Props) {
  return (
    <SectionBackgroundContext.Provider value={bg}>
      <section
        id={id}
        className={`pt-[50px] lg:pt-[110px] ${backgrounds[bg]} ${className}`}
        style={style}
      >
        <Container>{children}</Container>
      </section>
    </SectionBackgroundContext.Provider>
  );
}