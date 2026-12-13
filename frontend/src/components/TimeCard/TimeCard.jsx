import { useEffect, useState } from "react";
import { formatTime, getGMTOffset, getDifference } from "./timeUtils";

const MY_TIMEZONE = "Asia/Kolkata";
const MY_LOCATION = "India";

export default function TimeCard({ compact = false }) {
  const [, setNow] = useState(new Date());
  const [is24, setIs24] = useState(false);

  const visitorTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    let interval;
    const delay = 60_000 - (Date.now() % 60_000);
    const timeout = setTimeout(() => {
      setNow(new Date());
      interval = setInterval(() => setNow(new Date()), 60_000);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className={`flex h-full flex-col justify-between ${compact ? "p-3" : "p-4"}`}
    >
      {/* Your Time */}

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500 pulse-dim" />

            <span
              className={`${compact ? "text-[9px]" : "text-[9px]"} uppercase tracking-[0.18em] text-zinc-500`}
            >
              In {MY_LOCATION}
            </span>
          </div>

          <button
            onClick={() => setIs24((v) => !v)}
            className="rounded border border-zinc-700 px-1.5 py-0.5 text-[9px] text-zinc-500 hover:bg-zinc-800 cursor-pointer"
          >
            {is24 ? "12 H" : "24 H"}
          </button>
        </div>

        <h2
          className={`mt-1 font-bold leading-none ${compact ? "text-3xl" : "text-4xl"}`}
        >
          {formatTime(MY_TIMEZONE, !is24)}
        </h2>

        <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-500">
          <span>{getGMTOffset(MY_TIMEZONE)}</span>

          <span className="text-zinc-600">•</span>

          <span>{MY_LOCATION}</span>
        </div>
      </div>

      {/* Difference */}

      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-zinc-800" />

        <span
          className={`whitespace-nowrap ${compact ? "text-[9px]" : "text-[9px]"} text-zinc-500`}
        >
          {getDifference(MY_TIMEZONE, visitorTZ)}
        </span>

        <div className="h-px flex-1 bg-zinc-800" />
      </div>

      {/* Visitor */}

      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`${compact ? "text-[9px]" : "text-[9px]"} uppercase tracking-[0.18em] text-zinc-500`}
            >
              Back at Your Place
            </span>
          </div>
        </div>

        <h2
          className={`mt-1 font-bold leading-none ${compact ? "text-3xl" : "text-4xl"}`}
        >
          {formatTime(visitorTZ, !is24)}
        </h2>

        <div
          className={`mt-0.5 flex items-center gap-2 ${compact ? "text-[11px]" : "text-xs"} text-zinc-500`}
        >
          <span>{getGMTOffset(visitorTZ)}</span>
        </div>
      </div>
    </div>
  );
}
