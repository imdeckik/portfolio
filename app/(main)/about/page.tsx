import Container from "@/app/components/Container";
import PhotoCard from "@/app/components/PhotoCard";
import Image from "next/image";
import type { Metadata } from "next";

const description =
  "About Declan Kikyanto, a UI/UX designer in Melbourne who designs products end to end and is learning to build them.";

export const metadata: Metadata = {
  title: "About", // becomes "About — Declan Kikyanto" (see app/layout.tsx)
  description,
  // images: page-level openGraph replaces the layout one, so the share image is repeated here
  openGraph: {
    title: "About — Declan Kikyanto",
    description,
    url: "/about",
    images: "/opengraph-image",
  },
};

export default function About() {
  const cookingPhotos = [
    { src: "/images/food_1.png", label: "Salmon w/ roasted sliced potatoes" },
    {
      src: "/images/food_2.png",
      label: "Steak with eggplant w/ caramelised bacon",
    },
    {
      src: "/images/food_3.png",
      label: "Gnocchi alla Vodka w/ italian sausage",
    },
  ];

  const hobbyPhotos = [
    { src: "/images/hobby_1.png", label: "Watching the GOAT play" },
    { src: "/images/hobby_2.png", label: "Bouldering and gym" },
    { src: "/images/hobby_3.png", label: "Going to concerts" },
    { src: "/images/hobby_4.png", label: "Drinking coffee, good coffee" },
    { src: "/images/hobby_5.png", label: "The gang" },
    { src: "/images/hobby_6.png", label: "Family gathering and good food" },
  ];

  return (
    <Container>
      <section
        className="min-h-screen flex flex-col justify-center items-center"
        style={{ minHeight: "calc(100vh - 76px)" }}
      >
        <div className="grid grid-cols-12 gap-4">
          <div
            className="col-span-12 md:col-span-8 md:col-start-3 lg:col-span-6 lg:col-start-4 flex flex-col gap-24 md:gap-40"
            style={{ paddingTop: "calc(30%)" }}
          >
            {/* 1st part - About me */}
            <div className="flex flex-col gap-10">
              {/* Profile Picture */}
              <div className="relative w-full max-w-120 aspect-3/2 mx-auto mb-8 overflow-hidden border border-gray-200 hover:scale-105 hover:-rotate-1 transition-all duration-500">
                <Image
                  src="/images/profile_picture.JPG"
                  alt="A photo of myself"
                  fill
                  sizes="50vw   "
                  className="object-cover scale-110"
                  preload
                />
              </div>
              {/* Bio */}
              <h2 className="text-base font-medium text-gray-900 tracking-tight text-center">
                Hey, I’m Declan, a product designer who codes. I’ve designed for
                a software startup, led UX on a client capstone and built an iOS
                app.
              </h2>
              {/* Paragraph 1 */}
              <p className="text-body text-text-body">
                I’ve worked on mobile and desktop applications end-to-end, from
                research and wireframes to final handoff. I enjoy working on
                products from the ground up, where there’s still room to figure
                out what something could be. In the past few months, I’ve been
                learning to code, so I can bridge the gap between design and
                build and bring my own work to life without waiting on a
                developer.
              </p>
              {/* Paragraph 2 */}
              <p className="text-body text-text-body">
                Startups and software excite me. The pace, the ownership, the
                chance to work closely with engineers on products that solve
                real problems, that’s what I’m drawn to. I’m a firm believer
                that good software should work well and look good. That balance
                is what got me into this, and it’s what keeps me here.
              </p>
              {/* Tool icons */}
              <div className="flex flex-col gap-2">
                <p className="text-body text-text-body">My current toolkit:</p>
                <div className="flex items-center justify-start gap-2">
                  <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center p-2">
                    <Image
                      src="/images/tools/figma.svg"
                      alt="Figma"
                      width={18}
                      height={18}
                    />
                  </div>
                  <div className="w-10 h-10 bg-[#D97757] rounded-xl flex items-center justify-center p-2">
                    <Image
                      src="/images/tools/claude-ai-icon.svg"
                      alt="Claude"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div className="w-10 h-10 bg-[#00005B] rounded-xl flex items-center justify-center overflow-hidden">
                    <Image
                      src="/images/tools/after-effects.svg"
                      alt="After Effects"
                      width={40}
                      height={40}
                    />
                  </div>
                </div>
              </div>

              {/* Tool icons */}
              <div className="flex flex-col gap-2">
                <p className="text-body text-text-body">Currently learning:</p>
                <div className="flex items-center justify-start gap-2">
                  <div className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center overflow-hidden">
                    <Image
                      src="/images/tools/react_light.svg"
                      alt="React"
                      width={28}
                      height={28}
                    />
                  </div>
                  <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center overflow-hidden">
                    <Image
                      src="/images/tools/nextjs_icon_dark.svg"
                      alt="Next.js"
                      width={40}
                      height={40}
                    />
                  </div>
                </div>
              </div>
              {/* Paragraph 3 */}
              <p className="text-body text-text-body">
                I truly love to expand my knowledge and be part of a team that
                delivers valuable products. So if you’re working on something
                cool or looking to hire, please don’t hesitate to contact me at{" "}
                <a
                  href="mailto:declankikyanto27@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-900 hover:text-blue-500 transition-colors duration-300"
                >
                  declankikyanto27@gmail.com
                </a>
              </p>
            </div>
            {/* 2nd part - Interests */}
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-3">
                <h2 className="text-base font-medium text-gray-900 tracking-tight">
                  My interests
                </h2>
                <p className="text-body text-text-body">
                  Outside of design, I like to spend my time playing sports like
                  tennis and bouldering. I also enjoy cooking, and yes, I try to
                  make the food look good too!
                </p>
              </div>
              {/* Photo grid label */}
              <div className="flex flex-col gap-2">
                <span className="uppercase text-[13px] font-medium text-gray-400">
                  Cooking
                </span>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cookingPhotos.map((photo) => (
                    <PhotoCard
                      key={photo.label}
                      src={photo.src}
                      label={photo.label}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className="uppercase text-[13px] font-medium text-gray-400">
                  More of life
                </span>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {hobbyPhotos.map((photo) => (
                    <PhotoCard
                      key={photo.label}
                      src={photo.src}
                      label={photo.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
