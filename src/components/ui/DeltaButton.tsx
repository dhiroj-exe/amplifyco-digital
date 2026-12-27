"use client";

import React from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type DeltaButtonVariant = "primary" | "secondary" | "accent" | "subtle" | "custom";
export type DeltaButtonSize = "xs" | "sm" | "md" | "lg";
export type DeltaButtonIcon = "arrowRight" | "arrowUpRight" | "arrowDown" | "play";

interface DeltaButtonBaseProps {
  children: React.ReactNode;
  variant?: DeltaButtonVariant;
  size?: DeltaButtonSize;
  icon?: DeltaButtonIcon;
  fullWidth?: boolean;
  className?: string;
  /** Custom palette overrides when variant="custom" */
  pillBg?: string;
  textColor?: string;
  orbBg?: string;
  orbTextColor?: string;
  pillBorder?: string;
}

type DeltaButtonAsButton = DeltaButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

type DeltaButtonAsAnchor = DeltaButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type DeltaButtonProps = DeltaButtonAsButton | DeltaButtonAsAnchor;

const VARIANT_STYLES: Record<
  Exclude<DeltaButtonVariant, "custom">,
  {
    pillBg: string;
    textColor: string;
    orbBg: string;
    orbTextColor: string;
    pillBorder: string;
  }
> = {
  primary: {
    pillBg: "#EDEBE6",
    textColor: "#09090B",
    orbBg: "#202331",
    orbTextColor: "#F4F4F5",
    pillBorder: "rgba(237, 235, 230, 0.14)",
  },
  secondary: {
    pillBg: "#171923",
    textColor: "#EDEBE6",
    orbBg: "#2563EB",
    orbTextColor: "#FFFFFF",
    pillBorder: "rgba(237, 235, 230, 0.18)",
  },
  accent: {
    pillBg: "#6366F1",
    textColor: "#FFFFFF",
    orbBg: "#1E1B4B",
    orbTextColor: "#F4F4F5",
    pillBorder: "rgba(165, 180, 252, 0.3)",
  },
  subtle: {
    pillBg: "#252838",
    textColor: "#F4F4F5",
    orbBg: "#12131B",
    orbTextColor: "#EDEBE6",
    pillBorder: "rgba(237, 235, 230, 0.14)",
  },
};

const SIZE_CLASSES: Record<
  DeltaButtonSize,
  { px: number; root: string; label: string; icon: string }
> = {
  xs: {
    px: 34,
    root: "text-[10px]",
    label: "pl-4 pr-3",
    icon: "w-3 h-3",
  },
  sm: {
    px: 40,
    root: "text-[11px]",
    label: "pl-5 pr-3.5",
    icon: "w-3.5 h-3.5",
  },
  md: {
    px: 46,
    root: "text-xs",
    label: "pl-6 pr-4",
    icon: "w-3.5 h-3.5",
  },
  lg: {
    px: 52,
    root: "text-xs",
    label: "pl-7 pr-5",
    icon: "w-4 h-4",
  },
};

function renderIcon(icon: DeltaButtonIcon, iconClass: string) {
  switch (icon) {
    case "arrowUpRight":
      return <ArrowUpRight className={iconClass} />;
    case "arrowDown":
      return <ArrowDown className={iconClass} />;
    case "play":
      return <Play className={cn(iconClass, "fill-current ml-0.5")} />;
    case "arrowRight":
    default:
      return <ArrowRight className={iconClass} />;
  }
}

export default function DeltaButton(props: DeltaButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    icon = "arrowRight",
    fullWidth = false,
    className,
    pillBg,
    textColor,
    orbBg,
    orbTextColor,
    pillBorder,
    ...rest
  } = props;

  const palette =
    variant === "custom"
      ? {
          pillBg: pillBg ?? VARIANT_STYLES.primary.pillBg,
          textColor: textColor ?? VARIANT_STYLES.primary.textColor,
          orbBg: orbBg ?? VARIANT_STYLES.primary.orbBg,
          orbTextColor: orbTextColor ?? VARIANT_STYLES.primary.orbTextColor,
          pillBorder: pillBorder ?? "rgba(255, 255, 255, 0.12)",
        }
      : {
          ...VARIANT_STYLES[variant],
          ...(pillBg ? { pillBg } : {}),
          ...(textColor ? { textColor } : {}),
          ...(orbBg ? { orbBg } : {}),
          ...(orbTextColor ? { orbTextColor } : {}),
          ...(pillBorder ? { pillBorder } : {}),
        };

  const sizeCfg = SIZE_CLASSES[size];

  const cssVars = {
    "--db-size": `${sizeCfg.px}px`,
    "--db-pill-bg": palette.pillBg,
    "--db-text": palette.textColor,
    "--db-orb-bg": palette.orbBg,
    "--db-orb-text": palette.orbTextColor,
    "--db-border": palette.pillBorder,
  } as React.CSSProperties;

  const rootClasses = cn(
    "delta-btn relative inline-flex items-center rounded-full select-none cursor-pointer font-mono font-medium uppercase tracking-[0.14em] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]",
    sizeCfg.root,
    fullWidth && "w-full",
    className
  );

  const innerContent = (
    <>
      <span className="delta-btn-pill" aria-hidden="true" />
      <span
        className={cn(
          "delta-btn-label relative z-10 h-full inline-flex items-center justify-center",
          fullWidth ? "flex-1 pl-6 pr-2" : sizeCfg.label
        )}
      >
        {children}
      </span>
      <span className="delta-btn-orb relative z-10 shrink-0" aria-hidden="true">
        {renderIcon(icon, cn("delta-btn-arrow", sizeCfg.icon))}
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
      external?: boolean;
    };

    return (
      <a
        href={href}
        target={external ? "_blank" : anchorRest.target}
        rel={external ? "noopener noreferrer" : anchorRest.rel}
        style={cssVars}
        className={rootClasses}
        {...anchorRest}
      >
        {innerContent}
      </a>
    );
  }

  const buttonRest = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonRest.type ?? "button"}
      style={cssVars}
      className={cn(
        rootClasses,
        buttonRest.disabled && "opacity-50 pointer-events-none"
      )}
      {...buttonRest}
    >
      {innerContent}
    </button>
  );
}
