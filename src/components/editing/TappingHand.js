import React from "react";

// Each finger taps at a different size/brightness, offset by 0.1s, to read as a drumming hand.
const FINGERS = [
  { scale: 0.4, brightness: 70 },
  { scale: 0.6, brightness: 80 },
  { scale: 0.8, brightness: 90 },
  { scale: 1, brightness: 100 },
];

export default function TappingHand() {
  return (
    <div aria-hidden="true" className="relative h-[60px] w-[80px] animate-float">
      <span className="absolute right-[20%] top-[70%] h-[75%] w-[180%] rounded-[40px_10px] bg-black opacity-30 blur-[10px]" />
      {FINGERS.map(({ scale, brightness }, index) => (
        <span
          key={scale}
          className="absolute bottom-[32%] right-[64%] h-[35px] w-[80%] origin-[100%_20px] animate-finger-tap bg-navy before:absolute before:bottom-[8%] before:right-[65%] before:h-[30px] before:w-[140%] before:origin-[calc(100%-20px)_20px] before:-rotate-60 before:rounded-[20px] before:bg-navy before:content-['']"
          style={{
            "--finger-scale": scale,
            animationDelay: `${index * 0.1}s`,
            filter: `brightness(${brightness}%)`,
          }}
        />
      ))}
      <span className="absolute inset-0 rounded-[10px_40px] bg-navy" />
      <span className="absolute -bottom-[18%] right-[1%] h-[38px] w-[120%] origin-[calc(100%-20px)_20px] -rotate-20 rounded-[30px_20px_20px_10px] border-b-2 border-l-2 border-black/10 bg-navy" />
    </div>
  );
}
