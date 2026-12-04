import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero">
      <div className="heroInner">
        <div className="heroContent">
          <p className="eyebrow">BACKEND ENGINEER</p>
          <h1 id="hero-heading" className="title">
            Peace Onma Oigoga
          </h1>
          <p className="statement">
            I build small, working software — and I can show you how it works.
            My work spans backend systems in Python and Go, with interests in
            AI engineering.
          </p>
          <div className="ctaRow">
            <Link href="/projects" className="primaryButton">
              View projects
            </Link>
            <Link href="/contact" className="secondaryButton">
              Contact me
            </Link>
          </div>
        </div>

        <div className="profileWrapper">
          <div className="profileGlow"></div>
          <div className="profileCard">
            <Image
              src="/profile.jpg"
              alt="Peace Onma Oigoga — Software Developer"
              width={320}
              height={320}
              className="profilePhoto"
              loading="lazy"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}