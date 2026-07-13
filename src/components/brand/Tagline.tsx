interface TaglineProps {
  text?: string;
}

/** Script-font signature line displayed beneath the logo. */
export default function Tagline({
  text = "Tradição, estilo & arte",
}: TaglineProps) {
  return (
    <p className="mt-2 text-center font-script text-2xl leading-none tracking-wide text-gold-light">
      {text}
    </p>
  );
}
