import "../styles/brand-logo.css";

type BrandLogoProps = {
  variant?: "horizontal" | "stacked";
};

function BrandLogo({ variant = "horizontal" }: BrandLogoProps) {
  return (
    <img
      className={`brand-logo brand-logo--${variant}`}
      src={`${import.meta.env.BASE_URL}spaciq-logo.svg`}
      alt="Spaciq Interiors"
      width="520"
      height="160"
    />
  );
}

export default BrandLogo;
