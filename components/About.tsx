import Reveal from "./Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-black px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">

          {/* LEFT — SECTION INFO */}
          <div className="md:col-span-4">
            <Reveal>
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-cream/55">
                <span className="h-1.5 w-1.5 rounded-full bg-cream" />
                <span>About Me</span>
              </div>

              <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-cream/30">
                02 / About
              </p>
            </Reveal>
          </div>

          {/* RIGHT — CONTENT */}
          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.1}>
              <p className="text-lg font-light leading-[1.45] tracking-tight text-cream/90 sm:text-xl md:text-2xl">
               "I’m passionate about using technology to turn ideas into practical solutions. As an AI & Data Science developer, I enjoy exploring data, building machine learning models, and developing applications that make intelligent systems useful in real-world situations. I’m curious by nature and enjoy learning by building, experimenting with different approaches, and improving my work along the way. My goal is to continue growing as an AI engineer while creating reliable and meaningful applications that combine data, intelligence, and good software design.".
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-7 max-w-2xl text-sm font-light leading-relaxed tracking-tight text-soft-gray sm:text-base">
                
              </p>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}