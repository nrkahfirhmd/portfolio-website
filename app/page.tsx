import { CURRENT, PERSON } from "@/content/site";
import { FEATURED_PROJECTS } from "./featured-projects";
import { GalleryHome } from "./gallery-home";
import "./home.css";
import { PageTransition } from "./page-transition";
import { SOCIALS } from "./socials";

export default function Home() {
  return (
    <PageTransition>
      <GalleryHome
        name={PERSON.name}
        currentRole={
          CURRENT
            ? {
                company: "Apple Developer Academy @ BINUS, Bali",
                companyUrl: CURRENT.companyUrl,
              }
            : null
        }
        openToWork={PERSON.openToWork}
        items={FEATURED_PROJECTS}
        socials={SOCIALS.map((s) => ({ label: s.label, href: s.href, d: s.d }))}
      />
    </PageTransition>
  );
}
