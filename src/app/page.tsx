import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import WorkingApproach from "@/components/WorkingApproach";
import AboutTeaser from "@/components/AboutTeaser";
import ContactBand from "@/components/ContactBand";
import styles from "./Home.module.css";

/**
 * Home page — section order (design direction §4.2):
 *  1. Hero
 *  2. Featured work
 *  3. Working approach
 *  4. About teaser
 *  5. Contact band
 *
 * All sections are server-rendered. No client components needed here;
 * the disclosure menu in Navigation is the only client island.
 */
export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <FeaturedWork />
      <WorkingApproach />
      <AboutTeaser />
      <ContactBand />
    </div>
  );
}
