import { cn } from "../../utils/cn";

const Button = ({
  children,
  className,
  variant = "primary",
}) => {

  const variants = {
    primary:
      "bg-green-500 hover:bg-green-400 text-black",

    secondary:
      "border border-white/10 hover:border-green-500/30 hover:bg-green-500/10 text-white",
  };

  return (
    <button
      className={cn(
        "px-6 py-3 rounded-2xl font-medium transition-all duration-300",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;