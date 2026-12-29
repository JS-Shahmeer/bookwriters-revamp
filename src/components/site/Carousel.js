"use client";
import React, { useSyncExternalStore } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// react-slick's own `responsive` option only reacts to a screen *changing* size, so a page
// opened on a phone would keep the desktop layout. The width is checked here instead.
const PHONE = "(max-width: 640px)";
const TABLET = "(max-width: 1024px)";

const subscribe = (onChange) => {
  const queries = [PHONE, TABLET].map((query) => window.matchMedia(query));
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
};

// The most slides that fit the current screen.
const getLimit = () => {
  if (window.matchMedia(PHONE).matches) return 1;
  return window.matchMedia(TABLET).matches ? 2 : Infinity;
};
const getServerLimit = () => Infinity;

// Only slide (and show dots) when there are more slides than fit on screen.
// With `pageDots` a long list moves a screenful at a time (one dot per page) and hides the dots on phones.
const buildSettings = (count, visible, pageDots) => {
  const scrolls = count > visible;
  return {
    arrows: false,
    autoplaySpeed: 4000,
    speed: 600,
    pauseOnHover: true,
    slidesToShow: visible,
    slidesToScroll: pageDots ? visible : 1,
    infinite: scrolls,
    autoplay: scrolls,
    dots: scrolls && !(pageDots && visible === 1),
  };
};

export default function Carousel({ children, slidesToShow = 3, pageDots = false }) {
  const count = React.Children.count(children);
  const limit = useSyncExternalStore(subscribe, getLimit, getServerLimit);
  const visible = Math.min(limit, slidesToShow);

  return (
    <div className="carousel">
      {/* The key restarts the slider cleanly when the number of visible slides changes. */}
      <Slider key={visible} {...buildSettings(count, visible, pageDots)}>
        {React.Children.map(children, (child) => (
          <div className="h-full px-3 pb-2">{child}</div>
        ))}
      </Slider>
    </div>
  );
}
