type SiteButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const VARIANTS = {
  primary: "border-transparent bg-sg-teal text-sg-white hover:bg-sg-teal-deep active:bg-sg-teal-press",
  secondary: "border-sg-teal bg-sg-white text-sg-teal hover:bg-sg-teal-soft active:bg-sg-teal-soft",
};
const SIZES = { sm: "min-h-8 px-4 text-[14px]", md: "min-h-11 px-[22px] text-[16px]", lg: "min-h-12 px-7 text-[16px]" };

/** Pill button of the home page (primary teal or outlined); renders a link when given `href`. */
export default function SiteButton({ children, href, onClick, variant = "primary", size = "md", className = "" }: SiteButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full border py-2 leading-none font-normal whitespace-nowrap transition-colors duration-160 ease-sg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sg-teal ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
  if (href)
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
