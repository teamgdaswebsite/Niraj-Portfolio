"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NIRAJ } from "@/data/niraj";

const WEATHER_LABELS: Record<number, string> = {
  0: "Clear",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Drizzle",
  53: "Drizzle",
  55: "Drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Snow",
  73: "Snow",
  75: "Snow",
  80: "Showers",
  81: "Showers",
  82: "Heavy showers",
  95: "Thunderstorm",
  96: "Thunderstorm",
  99: "Thunderstorm",
};

function LiveWeatherClock() {
  const [weather, setWeather] = useState<{ temp: number; code: number } | null>(
    null
  );
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    let active = true;
    const loadWeather = () => {
      fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${NIRAJ.latitude}&longitude=${NIRAJ.longitude}&current=temperature_2m,weather_code`
      )
        .then((r) => r.json())
        .then((d) => {
          if (active && d?.current) {
            setWeather({
              temp: Math.round(d.current.temperature_2m),
              code: d.current.weather_code,
            });
          }
        })
        .catch(() => {});
    };
    loadWeather();
    const wInterval = setInterval(loadWeather, 600000);

    const tickTime = () => {
      try {
        setTimeStr(
          new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: NIRAJ.timeZone,
          })
        );
      } catch {
        setTimeStr("");
      }
    };
    tickTime();
    const tInterval = setInterval(tickTime, 30000);

    return () => {
      active = false;
      clearInterval(wInterval);
      clearInterval(tInterval);
    };
  }, []);

  const tempLabel = weather ? `${weather.temp}°C` : "--°";
  const condLabel = weather ? WEATHER_LABELS[weather.code] ?? "" : "Loading";

  return (
    <div className="flex items-center gap-[10px] whitespace-nowrap text-[#0E0E0E] uppercase tracking-[0.02em] text-[12px] leading-[1.3] font-medium">
      <span className="w-[8px] h-[8px] rounded-full bg-[#FF4D17] inline-block shrink-0" />
      <span>{NIRAJ.city}</span>
      <span className="opacity-35">/</span>
      <span className="tabular-nums">{tempLabel}</span>
      <span className="opacity-60">{condLabel}</span>
      {timeStr && (
        <>
          <span className="opacity-35">/</span>
          <span className="tabular-nums">{timeStr}</span>
        </>
      )}
    </div>
  );
}

export default function Navbar() {
  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky top-0 z-50 w-full flex flex-col md:flex-row items-center justify-start gap-5 px-6 md:px-10 py-[18px] md:py-[22px] backdrop-blur-[12px]"
      style={{ backgroundColor: "rgba(235, 235, 232, 0.82)" }}
    >
      {/* Left Name Wordmark */}
      <div className="flex-none">
        <Link
          href="/"
          className="link-accent font-display text-[18px] font-medium uppercase tracking-[-0.03em] leading-none whitespace-nowrap"
        >
          {NIRAJ.name}
        </Link>
      </div>

      {/* Center Live Bangalore Weather + Clock */}
      <div className="hidden md:flex flex-1 items-center justify-center">
        <LiveWeatherClock />
      </div>

      {/* Right Navigation Links */}
      <div className="flex items-center gap-6">
        <a
          href="/#work"
          className="link-accent text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] whitespace-nowrap"
        >
          WORK
        </a>
        <a
          href="/#about"
          className="link-accent text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] whitespace-nowrap"
        >
          ABOUT
        </a>
        <a
          href="/#contact"
          className="link-accent text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] whitespace-nowrap"
        >
          CONTACT
        </a>
      </div>
    </nav>
  );
}
