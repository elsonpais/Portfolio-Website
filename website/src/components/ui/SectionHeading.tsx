import clsx from "clsx";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <RevealOnScroll
      className={clsx(
        "mb-12 flex max-w-2xl flex-col gap-4 md:mb-16",
        align === "center" && "mx-auto items-center text-center"
      )}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="heading">{title}</h2>
      {description && <p className="text-base leading-relaxed text-muted md:text-lg">{description}</p>}
    </RevealOnScroll>
  );
}
