"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Only slide (and show dots) when there are more slides than fit on screen.
// With `pageDots` a long list moves a screenful at a time (one dot per page) and hides the dots on phones.
const visibility = (count, visible, pageDots) => {
  const scrolls = count > visible;
  return {
    slidesToShow: visible,
    slidesToScroll: pageDots ? visible : 1,
    infinite: scrolls,
    autoplay: scrolls,
    dots: scrolls && !(pageDots && visible === 1),
  };
};

const buildSettings = (count, slidesToShow, pageDots) => ({
  arrows: false,
  autoplaySpeed: 4000,
  speed: 600,
  pauseOnHover: true,
  ...visibility(count, slidesToShow, pageDots),
  responsive: [
    { breakpoint: 1024, settings: visibility(count, Math.min(2, slidesToShow), pageDots) },
    { breakpoint: 640, settings: visibility(count, 1, pageDots) },
  ],
});

export default function Carousel({ children, slidesToShow = 3, pageDots = false }) {
  const count = React.Children.count(children);

  return (
    <div className="carousel">
      <Slider {...buildSettings(count, slidesToShow, pageDots)}>
        {React.Children.map(children, (child) => (
          <div className="h-full px-3 pb-2">{child}</div>
        ))}
      </Slider>
    </div>
  );
}
