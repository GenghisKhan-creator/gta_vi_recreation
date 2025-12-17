import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Jason = () => {
  useGSAP(() => {
    gsap.set(".jason", { marginTop: "-80vh" });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".jason",
          start: "top 90%",
          end: "10% center",
          scrub: 2,
        },
      })
      .to(".first-vd", { opacity: 0, duration: 1, ease: "power1.inOut" });

    gsap.to(".jason .img-box", {
      scrollTrigger: {
        trigger: ".jason",
        start: "top center",
        end: "80% center",
        scrub: 2,
      },
      y: -200,
      duration: 1,
      ease: "power1.inOut",
    });
  });
  return (
    <section className="jason">
      <div className="max-w-lg jason-content">
        <h1>Jason Duval</h1>
        <h2>Jason wants an easy life, but things just keep getting harder.</h2>
        <p>
          Jason grew up around grifters and crooks. After a stink in the Army
          trying to shake off his trouble teens, he found himself in the keys
          doing what he knows best, working for the local drug runners. It might
          be time to try something new.
        </p>

        <div className="jason-2">
          <img src="/images/jason-2.webp" alt="" />
        </div>
      </div>

      <div className="space-y-5 mt-9 img-box">
        <div className="jason-1 mt-60">
          <img src="/images/jason-1.webp" alt="" />
        </div>
        <div className="jason-3">
          <img src="/images/jason-3.webp" alt="" />
        </div>
      </div>
    </section>
  );
};

export default Jason;
