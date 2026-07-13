import Frame from "@/components/ui/Frame";
import Logo from "@/components/brand/Logo";
import Tagline from "@/components/brand/Tagline";
import Divider from "@/components/ui/Divider";

interface PageHeaderProps {
  tagline?: string;
}

/** Shared logo + frame + tagline header, reused by the home page and every inner route. */
export default function PageHeader({ tagline }: PageHeaderProps) {
  return (
    <Frame>
      <Logo />
      <Tagline text={tagline} />
      <Divider />
    </Frame>
  );
}
