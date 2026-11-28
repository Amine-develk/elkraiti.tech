import { type Route } from "./+types/blog-project-redirect";
import { LegacyProjectRedirect } from "../components/LegacyProjectRedirect";

export default function LegacyProjectPageRedirect({
  params,
}: Route.ComponentProps) {
  return <LegacyProjectRedirect to={`/projects/${params.slug}`} />;
}
