import Image from "next/image";
import React from "react";

import Img1 from "../../public/homepage-assets/section-two/amazon.png";
import Img2 from "../../public/homepage-assets/section-two/ibookstore.png";
import Img3 from "../../public/homepage-assets/section-two/kobo.png";
import Img4 from "../../public/homepage-assets/section-two/playstore.png";
import Img5 from "../../public/homepage-assets/section-two/scribd.png";

import Img6 from "../../public/homepage-assets/section-two/1.svg";
import Img7 from "../../public/homepage-assets/section-two/2.svg";
import Img8 from "../../public/homepage-assets/section-two/3.svg";
import Img9 from "../../public/homepage-assets/section-two/4.svg";

const HomeSectionTwo = () => {
  return (
    <section className="py-4 bg-[#f7f7f7]">
      <div className="global-container">
        <div className="flex md:flex-row flex-col items-center justify-between gap-3 mb-5 px-8">
          <Image
            className="w-[124px] h-[52px] object-contain"
            src={Img1}
            alt=""
          />
          <Image
            className="w-[124px] h-[52px] object-contain"
            src={Img2}
            alt=""
          />
          <Image
            className="w-[124px] h-[52px] object-contain"
            src={Img3}
            alt=""
          />
          <Image
            className="w-[124px] h-[52px] object-contain"
            src={Img4}
            alt=""
          />
          <Image
            className="w-[124px] h-[52px] object-contain"
            src={Img5}
            alt=""
          />
        </div>
        <div className="flex md:flex-row flex-col items-center justify-center gap-3 w-full pt-3 border-t border-[#cecece]">
            <div className="flex items-center gap-2 md:w-1/4">
                <Image className="w-[75px] h-[75px] object-contain" src={Img6} alt="" />
                <p className="poppins-semibold text-[#696969] text-sm">100% guaranteed customer satisfaction</p>
            </div>
            <div className="flex items-center gap-2 md:w-1/4">
                <Image className="w-[75px] h-[75px] object-contain" src={Img7} alt="" />
                <p className="poppins-semibold text-[#696969] text-sm">More than 250 customers spread around the globe in 100+ countries</p>
            </div>
            <div className="flex items-center gap-2 md:w-1/4">
                <Image className="w-[75px] h-[75px] object-contain" src={Img8} alt="" />
                <p className="poppins-semibold text-[#696969] text-sm">Reasonable pricing, get the best value for your money</p>
            </div>
            <div className="flex items-center gap-2 md:w-1/4">
                <Image className="w-[75px] h-[75px] object-contain" src={Img9} alt="" />
                <p className="poppins-semibold text-[#696969] text-sm">100+ profitability, boost returns with smart solutions</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSectionTwo;
