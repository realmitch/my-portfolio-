import { useId } from "react";
import PropTypes from "prop-types";

const SpinningBadge = ({
  label = "MY WORKS",
  href = "#work",
  icon = "arrow_forward",
  classes = ""
}) => {
  const uid = useId().replace(/:/g, "");
  const pathId = "badge-" + uid;

  // repeat the label so it fills the circle evenly
  const repeats = Math.max(2, Math.round(32 / (label.length + 3)));
  const text = (label + " • ").repeat(repeats);

  const vertical = icon.includes("upward") || icon.includes("downward");

  return (
    <a
      href={href}
      aria-label={label}
      className={
        "group grid place-items-center w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 rounded-full " +
        classes
      }
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
          />
        </defs>
        <text className="fill-zinc-50" fontSize="11" fontWeight="500">
          <textPath href={"#" + pathId} textLength="289" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>

      <span
        className={
          "material-symbols-rounded text-zinc-50 text-4xl " +
          (vertical ? "animate-nudge-y" : "animate-nudge")
        }
        aria-hidden="true"
      >
        {icon}
      </span>
    </a>
  );
};

SpinningBadge.propTypes = {
  label: PropTypes.string,
  href: PropTypes.string,
  icon: PropTypes.string,
  classes: PropTypes.string
};

export default SpinningBadge;