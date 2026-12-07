import Image from "next/image";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Img1 from "../../../public/homepage-assets/section-two/amazon.png";
import Img2 from "../../../public/homepage-assets/section-two/ibookstore.png";
import Img3 from "../../../public/homepage-assets/section-two/kobo.png";
import Img4 from "../../../public/homepage-assets/section-two/playstore.png";
import Img5 from "../../../public/homepage-assets/section-two/scribd.png";

const BookEditingSectionOne = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    speed: 600,
    pauseOnHover: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // small mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const logos = [Img1, Img2, Img3, Img4, Img5];

  return (
    <section className="py-4 bg-white">
      <div className="global-container">
        <Slider {...settings} className="px-8">
          {logos.map((logo, index) => (
            <div key={index} className="flex justify-center">
              <Image
                className="w-[124px] h-[52px] object-contain"
                src={logo}
                alt={`logo-${index}`}
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default BookEditingSectionOne;
