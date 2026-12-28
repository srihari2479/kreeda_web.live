import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";

export default function NotFound() {
  return <PageHero lead="Out of the ground." accent="Page not found." actions={<Button href="/">Back to home</Button>} />;
}
