import React from "react";
import { accentLastWords } from "@/lib/text";

const HomeSectionThree = () => {
  return (
    <section className="home-section-three relative py-10 bg-cover bg-no-repeat bg-fixed">
      <div className="global-container">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h2 className="poppins-semibold md:text-4xl text-3xl text-white leading-snug">
            <span className="text-sage">Book Writing Services </span>
             for Every Genre - Infinite Possibilities
          </h2>
          <p className="mt-4 text-base text-white">
            Our book writing service is extensive, which means you are free to
            choose a genre of your choice, as we have a team of dedicated
            writers serving specifically in each one of them.
          </p>
        </div>
        <div className="md:w-2/3 md:ml-auto">
          <div className="flex items-start gap-4 w-full md:flex-row flex-col">
            <div className="md:w-1/2 rounded-4xl py-6 px-6 bg-gradient-to-br from-[#fb86003a] to-transparent">
              <div className="flex items-start justify-between">
                <h3 className="text-3xl text-white poppins-semibold">
                  {accentLastWords("Fiction")}
                </h3>{" "}
                <span className="md:text-3xl text-2xl text-mustard poppins-semibold">
                  01
                </span>
              </div>
              <p className="text-white mt-2">
                We make the characters live and breathe with plots that will
                urge your readers to hold their breath till the last page. If
                you have dreamt about it, we will bring it into writing.
              </p>
            </div>
            <div className="md:w-1/2 rounded-4xl py-6 px-6 bg-gradient-to-br from-[#f3c37752] to-transparent">
              <div className="flex items-start justify-between">
                <h3 className="text-3xl text-white poppins-semibold">
                  {accentLastWords("Non-Fiction")}
                </h3>{" "}
                <span className="md:text-3xl text-2xl text-mustard poppins-semibold">
                  02
                </span>
              </div>
              <p className="text-white mt-2">
                It’s all in the facts and what really happened, but it’s the
                voice that moves your readers. We combine research and
                storytelling so your message echoes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 w-full md:flex-row flex-col mt-6">
            <div className="md:w-1/2 rounded-4xl py-6 px-6 bg-gradient-to-br from-[#f3c37752] to-transparent">
              <div className="flex items-start justify-between">
                <h3 className="text-3xl text-white poppins-semibold">
                  {accentLastWords("Autobiography")}
                </h3>{" "}
                <span className="md:text-3xl text-2xl text-mustard poppins-semibold">
                  03
                </span>
              </div>
              <p className="text-white mt-2">
                We write about your life raw, unfiltered. Our writers honor your
                story without losing your voice so generations can learn from
                your journey.
              </p>
            </div>
            <div className="md:w-1/2 rounded-4xl py-6 px-6 bg-gradient-to-br from-[#fb86003a] to-transparent">
              <div className="flex items-start justify-between">
                <h3 className="text-3xl text-white poppins-semibold">
                  {accentLastWords("Ghost Writing")}
                </h3>{" "}
                <span className="md:text-3xl text-2xl text-mustard poppins-semibold">
                  04
                </span>
              </div>
              <p className="text-white mt-2">
                The voice is yours, but the pen will be ours. Our ghostwriting
                services are all built on trust and utmost respect for the story
                you have in mind.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 w-full md:flex-row flex-col mt-6">
            <div className="md:w-1/2 rounded-4xl py-6 px-6 bg-gradient-to-br from-[#fb86003a] to-transparent">
              <div className="flex items-start justify-between">
                <h3 className="text-3xl text-white poppins-semibold">
                  {accentLastWords("Ebook Writing")}
                </h3>{" "}
                <span className="md:text-3xl text-2xl text-mustard poppins-semibold">
                  05
                </span>
              </div>
              <p className="text-white mt-2">
                We write attention-grabbing ebooks that flow on Kindle, tablets,
                and smartphones. Just name the genre, and we are ready to make
                your ebook stand out in a crowded market.
              </p>
            </div>
            <div className="md:w-1/2 rounded-4xl py-6 px-6 bg-gradient-to-br from-[#f3c37752] to-transparent">
              <div className="flex items-start justify-between">
                <h3 className="text-3xl text-white poppins-semibold">
                  {accentLastWords("Children’s Book Writing")}
                </h3>{" "}
                <span className="md:text-3xl text-2xl text-mustard poppins-semibold">
                  06
                </span>
              </div>
              <p className="text-white mt-2">
                Writing for young minds is beyond cute animals or rhymes, and we
                understand that. We blend vivid storytelling with meaningful
                language and the right amount of imagination.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSectionThree;
