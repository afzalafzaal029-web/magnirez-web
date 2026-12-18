import { cliFlags, type CliFlagGroup } from "@/lib/content";

const groupOrder: CliFlagGroup[] = [
  "Core",
  "Resolution",
  "Encoding",
  "Audio & subtitles",
  "Output & logging",
];

export function CliReference() {
  return (
    <div className="mt-14 min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold tracking-tight">Flag reference</h3>
        <span className="font-mono text-[11px] text-muted">22 options</span>
      </div>

      <div className="mt-4 hidden overflow-x-auto rounded-lg border border-border sm:block">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <caption className="sr-only">
            Complete command-line flag reference
          </caption>
          <thead>
            <tr className="border-b border-border bg-surface-2">
              <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Option
              </th>
              <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Argument
              </th>
              <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Default
              </th>
              <th className="px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                Behavior
              </th>
            </tr>
          </thead>
          {groupOrder.map((group) => {
            const flags = cliFlags.filter((flag) => flag.group === group);
            if (flags.length === 0) {
              return null;
            }
            return (
              <tbody key={group} className="border-b border-border last:border-0">
                <tr className="border-b border-border bg-surface-2/50">
                  <th
                    colSpan={4}
                    scope="colgroup"
                    className="px-4 py-2 text-left font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-muted"
                  >
                    {group}
                  </th>
                </tr>
                {flags.map((flag) => (
                  <tr
                    key={flag.flag}
                    className="border-b border-border/70 last:border-0"
                  >
                    <td className="whitespace-nowrap px-4 py-2.5 align-top font-mono text-[12.5px] font-medium text-foreground">
                      {flag.flag}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 align-top font-mono text-[11.5px] text-muted">
                      {flag.argument}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 align-top font-mono text-[11.5px] text-muted">
                      {flag.defaultValue}
                    </td>
                    <td className="px-4 py-2.5 align-top text-[13px] leading-5 text-muted">
                      {flag.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>

      <div className="mt-4 space-y-6 sm:hidden">
        {groupOrder.map((group) => {
          const flags = cliFlags.filter((flag) => flag.group === group);
          if (flags.length === 0) {
            return null;
          }
          return (
            <section key={group}>
              <h4 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-muted">
                {group}
              </h4>
              <ul className="mt-2 space-y-2">
                {flags.map((flag) => (
                  <li
                    key={flag.flag}
                    className="rounded-lg border border-border bg-surface p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <code className="break-words font-mono text-[12.5px] font-medium text-foreground">
                        {flag.flag}
                      </code>
                      <span className="break-words font-mono text-[11px] text-muted">
                        {flag.argument}
                      </span>
                    </div>
                    <p className="mt-1 break-words font-mono text-[11px] leading-4 text-muted">
                      default: {flag.defaultValue}
                    </p>
                    <p className="mt-2 text-[12.5px] leading-5 text-muted">
                      {flag.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <p className="mt-3 text-[12.5px] leading-6 text-muted">
        Defaults: H.264 · encoder auto · CRF 18 · speed slow · threads 0 · audio
        auto at 192000 bit/s · subtitles copied · overwrite off · faststart on.
      </p>
    </div>
  );
}
