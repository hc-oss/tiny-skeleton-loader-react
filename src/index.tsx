import { ElementType, ComponentPropsWithoutRef, CSSProperties } from "react";
import css from "./styles.css";

type SkeletonLoaderProps<T extends ElementType> = {
  width?: string;
  height?: string;
  background?: string;
  radius?: string;
  circle?: boolean;
  block?: boolean;
  style?: CSSProperties;
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof any>; // allow other props for Tag

export function SkeletonLoader<T extends ElementType = "div">({
  width = "100%",
  height = "1em",
  background = "#E9ECEF",
  radius = "4px",
  circle = false,
  block = true,
  style = {},
  as,
  ...restProps
}: SkeletonLoaderProps<T>) {
  const Tag = as || "div";

  return (
    <Tag
      className={css.skeleton}
      style={{
        width,
        height,
        background,
        borderRadius: circle ? "50%" : radius,
        display: block ? "block" : "inline-block",
        ...style,
      }}
      {...restProps}
    >
      &zwnj;
    </Tag>
  );
}
