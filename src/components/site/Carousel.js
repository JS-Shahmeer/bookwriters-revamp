"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Only slide (and show dots) when there are more slides than fit on screen.
const visibility = (count, visible) => {
  const scrolls = count > visible;
  return { slidesToShow: visible, infinite: scrolls, autoplay: scrolls, dots: scrolls };
};

const buildSettings = (count, slidesToShow) => ({
  arrows: false,
  autoplaySpeed: 4000,
  speed: 600,
  pauseOnHover: true,
  slidesToScroll: 1,
  ...visibility(count, slidesToShow),
  responsive: [
    { breakpoint: 1024, settings: visibility(count, Math.min(2, slidesToShow)) },
    { breakpoint: 640, settings: visibility(count, 1) },
  ],
});

export default function Carousel({ children, slidesToShow = 3 }) {
  const count = React.Children.count(children);

  return (
    <div className="carousel [&_.slick-slide>div]:h-full [&_.slick-slide]:h-auto [&_.slick-track]:flex">
      <Slider {...buildSettings(count, slidesToShow)}>
        {React.Children.map(children, (child) => (
          <div className="h-full px-3 pb-2">{child}</div>
        ))}
      </Slider>
    </div>
  );
}
