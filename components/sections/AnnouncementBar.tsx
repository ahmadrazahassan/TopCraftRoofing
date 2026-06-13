import { announcementItems } from "@/lib/data";

export function AnnouncementBar() {
  return (
    <div className="flex h-11 w-full items-center bg-dark text-sm font-medium text-white">
      {/* Desktop: spaced row */}
      <div className="hidden w-full items-center justify-between px-6 md:flex">
        {announcementItems.map(({ icon: Icon, text }) => (
          <span key={text} className="inline-flex items-center gap-2">
            <Icon className="h-4 w-4 text-yellow" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>

      {/* Mobile: single marquee row */}
      <div className="marquee-group w-full overflow-hidden md:hidden">
        <div
          className="flex w-max animate-marquee-left gap-8 px-4"
          style={{ ["--marquee-duration" as string]: "22s" }}
        >
          {[...announcementItems, ...announcementItems].map(
            ({ icon: Icon, text }, i) => (
              <span
                key={`${text}-${i}`}
                className="inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Icon className="h-4 w-4 text-yellow" aria-hidden="true" />
                {text}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
