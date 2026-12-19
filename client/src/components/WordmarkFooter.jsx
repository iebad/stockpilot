import React from "react";
import { Plus } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const tap =
  "max-md:inline-flex max-md:min-h-11 max-md:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center";
  
const scrollToTop = () => {
  const startPosition = window.scrollY;
  const duration = 1200;
  const startTime = performance.now();

  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-in-out animation
    const ease = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

    window.scrollTo(0, startPosition * (1 - ease));

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
};

export function WordmarkFooter({
  name,
  legalName,
  year,
  description,
  email,
  navLabel = "Footer",
  columns = [],
  credit,
  className,
  ...props
}) {
  return (
    <footer
      className={cn(
        "relative overflow-hidden bg-[#f1f1f1] dark:bg-[#050505] text-foreground border-t border-gray-200 dark:border-gray-950",
        className
      )}
      {...props}
    >
      <div className="mx-auto grid w-full max-w-300 gap-12 px-6 pt-16 pb-10 max-md:gap-6 max-md:pt-12 max-md:pb-6 md:grid-cols-12 md:px-10">

        {/* Brand information */}
        <div className="md:col-span-5">
            <div className="flex gap-2 items-center">
                <img className="size-12" src="/images/stockpilot-icon.png" alt="" />
                <span
                  className="block stockpilot text-[25px] font-semibold dark:text-[#f1f1f1] text-[#050505] leading-none tracking-[-0.02em]"
                  >
                  {name}
                </span>
              </div>

          {description && (
            <p className="mt-4 max-w-75 text-[14px] leading-5.5 text-gray-500">
              {description}
            </p>
          )}

        </div>

        {/* Desktop navigation */}
        <nav
          aria-label={navLabel}
          className="grid grid-cols-2 gap-8 max-md:hidden md:col-span-6 md:col-start-7 lg:grid-cols-3"
        >
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] tracking-[0.14em] dark:text-[#f1f1f1] text-[#050505] uppercase">
                {col.title}
              </p>

              <ul className="mt-4 grid gap-2.5 pointer-coarse:mt-2 pointer-coarse:gap-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        "text-[14px] text-[#050505] dark:text-[#f1f1f1] transition-all hover:opacity-75",
                        tap
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Mobile accordion navigation */}
        <nav aria-label={navLabel} className="-mx-4 grid gap-1 md:hidden">
          {columns.map((col) => (
            <details
              key={col.title}
              className="group rounded-2xl open:bg-foreground/[0.03]"
            >
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between px-4 [&::-webkit-details-marker]:hidden">
                <span className="text-[12px] tracking-[0.14em] text-[#050505] dark:text-[#f1f1f1] uppercase">
                  {col.title}
                </span>

                <Plus
                  className="size-4 text-[#050505] dark:text-[#f1f1f1] transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>

              <ul className="px-4 pb-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="block py-3 text-[13px] text-[#050505] dark:text-[#f1f1f1]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>
      </div>

      {/* Copyright and contact */}
      <div className="mx-auto flex w-full max-w-300 flex-col gap-2 px-6 pb-6 text-[13px] text-muted-foreground/80 sm:flex-row sm:items-center sm:gap-6 md:px-10">
        <p className="font-mono tabular-nums dark:text-[#f1f1f1] text-[#050505]">
          © {year} {legalName ?? name}
        </p>

        {email && (
          <a
            href={`mailto:${email}`}
            className={cn`("hover:text-foreground", tap) dark:text-[#f1f1f1] text-[#050505]`}
          >
            {email}
          </a>
        )}

        {credit && (
          <a
            onClick={scrollToTop}
            className={cn(
              "hover:text-foreground cursor-pointer sm:ml-auto dark:text-[#f1f1f1] text-[#050505]",
              tap
            )}
          >
            {credit.label}
          </a>
        )}
      </div>

    <div className="w-full">
      {/* Large background wordmark */}
      <p
        aria-hidden="true"
        className="pointer-events-none mb-[-0.2em] stockpilot text-center w-full leading-[0.9] tracking-[-0.07em] text-transparent select-none bg-clip-text bg-linear-to-b from-[#050505] to-[#f1f1f1] mt-20 dark:from-[#f1f1f1] dark:to-[#050505] from-30% text-[13.5vw] xl:text-[11rem]"
        >
        {name}
      </p>
    </div>
    </footer>
  );
}

export default WordmarkFooter;