import { siteConfig } from "@/lib/site-config"

interface SicItem {
  code: string
  label: string
}

interface SicCapabilityBandProps {
  data?: Record<string, unknown>
}

export function SicCapabilityBand({ data }: SicCapabilityBandProps) {
  const items: SicItem[] =
    Array.isArray(data?.items) && data.items.length > 0
      ? (data.items as SicItem[])
      : siteConfig.sicCodes.map((s) => ({ ...s }))

  return (
    <section
      aria-label="Registered UK SIC Classifications"
      className="border-b bg-obsidian text-obsidian-foreground"
    >
      <div className="site-container">
        <div className="grid divide-y divide-white/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {items.map((sic) => (
            <div
              key={sic.code}
              className="flex flex-col gap-2 py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 lg:py-8"
            >
              <span className="font-mono text-sm font-bold text-cyber">
                SIC {sic.code}
              </span>
              <p className="text-sm leading-relaxed text-obsidian-foreground/85">
                {sic.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
