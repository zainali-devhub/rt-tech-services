"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CpuIcon,
  EyeIcon,
  LayersIcon,
  LayoutGridIcon,
  ListIcon,
  MinusIcon,
  PlusIcon,
  RotateCcwIcon,
  ShoppingBagIcon,
  TerminalIcon,
  Trash2Icon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  techCatalogProducts,
  techCategoryTabs,
  type TechCatalogProduct,
  type TechCategorySlug,
  type TechStockStatus,
} from "@/data/products-data"
import { cn } from "@/lib/utils"

type StatusFilter = "all" | TechStockStatus
type ScaleFilter = "all" | "single-unit" | "multi-seat" | "networking"
type SortOption = "featured" | "name-asc" | "moq-asc"

const PAGE_SIZE = 6

const statusChipList: { label: string; value: StatusFilter }[] = [
  { label: "All Status", value: "all" },
  { label: "Available Now", value: "Available" },
  { label: "To Order", value: "To Order" },
  { label: "Rollout Kit", value: "Rollout Kit" },
]

const scaleChipList: { label: string; value: ScaleFilter }[] = [
  { label: "Any Scale", value: "all" },
  { label: "MOQ 1 Unit", value: "single-unit" },
  { label: "Team Rollout (2+)", value: "multi-seat" },
  { label: "Network / Rack", value: "networking" },
]

const sortOptions: { label: string; value: SortOption }[] = [
  { label: "Featured Order", value: "featured" },
  { label: "Name (A–Z)", value: "name-asc" },
  { label: "Lowest MOQ", value: "moq-asc" },
]

const validCategories = new Set<string>(techCategoryTabs.map((t) => t.id))

function stockBadgeStyle(status: TechStockStatus): string {
  if (status === "Available") {
    return "border-cyber/35 bg-cyber/15 text-foreground dark:text-cyber"
  }
  if (status === "Rollout Kit") {
    return "border-primary/30 bg-primary/12 text-primary"
  }
  return "border-border bg-muted text-muted-foreground"
}

interface TechProductsCatalogueProps {
  products?: TechCatalogProduct[]
  data?: Record<string, unknown>
}

export function TechProductsCatalogue({ products }: TechProductsCatalogueProps) {
  const catalogItems = products ?? techCatalogProducts
  const searchParams = useSearchParams()
  const rawCategory = searchParams.get("category")
  const initialCategory: TechCategorySlug =
    rawCategory && validCategories.has(rawCategory)
      ? (rawCategory as TechCategorySlug)
      : "all"

  const [category, setCategory] =
    React.useState<TechCategorySlug>(initialCategory)
  const [prevRawCat, setPrevRawCat] = React.useState(rawCategory)
  const [query, setQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all")
  const [scaleFilter, setScaleFilter] = React.useState<ScaleFilter>("all")
  const [sortBy, setSortBy] = React.useState<SortOption>("featured")
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid")
  const [currentPage, setCurrentPage] = React.useState(1)
  const [activeProduct, setActiveProduct] =
    React.useState<TechCatalogProduct | null>(null)
  const [basket, setBasket] = React.useState<Record<string, number>>({})

  if (rawCategory !== prevRawCat) {
    setPrevRawCat(rawCategory)
    setCategory(
      rawCategory && validCategories.has(rawCategory)
        ? (rawCategory as TechCategorySlug)
        : "all"
    )
    setCurrentPage(1)
  }

  const hasFilters =
    category !== "all" ||
    query.trim() !== "" ||
    statusFilter !== "all" ||
    scaleFilter !== "all" ||
    sortBy !== "featured"

  function resetFilters() {
    setCategory("all")
    setQuery("")
    setStatusFilter("all")
    setScaleFilter("all")
    setSortBy("featured")
    setCurrentPage(1)
  }

  function updateBasket(product: TechCatalogProduct, delta: number) {
    setBasket((prev) => {
      const current = prev[product.id] ?? 0
      const next =
        current === 0 && delta > 0
          ? product.moqUnits
          : Math.max(0, current + delta)
      if (next === 0) {
        const rest = { ...prev }
        delete rest[product.id]
        return rest
      }
      return { ...prev, [product.id]: next }
    })
  }

  function removeItem(productId: string) {
    setBasket((prev) => {
      const rest = { ...prev }
      delete rest[productId]
      return rest
    })
  }

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = catalogItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false
      if (statusFilter !== "all" && item.availability !== statusFilter) {
        return false
      }
      if (scaleFilter === "single-unit" && item.moqUnits > 1) return false
      if (scaleFilter === "multi-seat" && item.moqUnits < 2) return false
      if (scaleFilter === "networking" && item.category !== "networking") {
        return false
      }

      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.unitFormat.toLowerCase().includes(q) ||
        item.compatibility.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      )
    })

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === "moq-asc") {
      return [...list].sort((a, b) => a.moqUnits - b.moqUnits)
    }
    return list
  }, [catalogItems, category, query, statusFilter, scaleFilter, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  const basketEntries = React.useMemo(() => {
    return Object.entries(basket)
      .map(([id, qty]) => ({
        product: catalogItems.find((p) => p.id === id),
        qty,
      }))
      .filter(
        (entry): entry is { product: TechCatalogProduct; qty: number } =>
          Boolean(entry.product && entry.qty > 0)
      )
  }, [basket, catalogItems])

  const totalUnits = basketEntries.reduce((sum, item) => sum + item.qty, 0)

  const consultationHref = React.useMemo(() => {
    if (basketEntries.length === 0) return "/consultation?track=supplies"
    const lines = basketEntries.map(
      (e) =>
        `• ${e.product.sku} | ${e.product.name} (${e.product.unitFormat}) — ${e.qty} unit(s)`
    )
    const params = new URLSearchParams()
    params.set("track", "supplies")
    params.set("brief", `Selected Hardware & Licensing:\n${lines.join("\n")}`)
    return `/consultation?${params.toString()}`
  }, [basketEntries])

  return (
    <section className="section-pad bg-background">
      <div className="site-container flex flex-col gap-8">
        {/* Command-Bar Toolbar (Style #3 — Sleek Split Search + Monospace Spec Chips, No Big Rounded Box) */}
        <div className="flex flex-col gap-4 border-y py-5">
          {/* Row 1: Terminal Command Search + Sort + Grid/Matrix Switcher */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-xl">
              <TerminalIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-primary" />
              <Input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder="Filter specs, SKU (RT-WKS-101), Thunderbolt, PoE+, OS license..."
                aria-label="Search IT hardware and software catalog"
                className="border-primary/25 bg-background pl-10 font-mono text-xs sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Select
                value={sortBy}
                onValueChange={(val) => {
                  setSortBy((val ?? "featured") as SortOption)
                  setCurrentPage(1)
                }}
                items={sortOptions}
              >
                <SelectTrigger
                  aria-label="Sort tech products"
                  size="sm"
                  className="w-44 font-mono text-xs"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {sortOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <div className="inline-flex rounded-lg border bg-muted/50 p-0.5">
                <Button
                  type="button"
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="xs"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGridIcon data-icon="inline-start" />
                  Cards
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="xs"
                  onClick={() => setViewMode("table")}
                >
                  <ListIcon data-icon="inline-start" />
                  Spec Matrix
                </Button>
              </div>
            </div>
          </div>

          {/* Row 2: Numbered Monospace Category Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {techCategoryTabs.map((tab, idx) => {
              const count =
                tab.id === "all"
                  ? catalogItems.length
                  : catalogItems.filter((p) => p.category === tab.id)
                      .length
              const active = category === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setCategory(tab.id)
                    setCurrentPage(1)
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-foreground hover:border-primary/40"
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[11px]",
                      active ? "text-cyber" : "text-muted-foreground"
                    )}
                  >
                    0{idx}
                  </span>
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] opacity-75",
                      active ? "text-white" : "text-muted-foreground"
                    )}
                  >
                    ({count})
                  </span>
                </button>
              )
            })}
          </div>

          {/* Row 3: Dual Monospace Spec Toggle Strips (Status + Scale) */}
          <div className="flex flex-col gap-3 pt-1 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[10px] font-semibold text-muted-foreground uppercase">
                Availability:
              </span>
              {statusChipList.map((chip) => {
                const active = statusFilter === chip.value
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => {
                      setStatusFilter(chip.value)
                      setCurrentPage(1)
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors",
                      active
                        ? "bg-obsidian text-white dark:bg-cyber dark:text-cyber-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {chip.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[10px] font-semibold text-muted-foreground uppercase">
                Scale:
              </span>
              {scaleChipList.map((chip) => {
                const active = scaleFilter === chip.value
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => {
                      setScaleFilter(chip.value)
                      setCurrentPage(1)
                    }}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors",
                      active
                        ? "bg-primary/15 font-semibold text-primary ring-1 ring-primary/30"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {chip.label}
                  </button>
                )
              })}

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="ml-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-primary hover:underline"
                >
                  <RotateCcwIcon className="size-3" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Status Meta Line */}
        <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span>
            TELEMETRY:{" "}
            <strong className="text-foreground">
              {filteredProducts.length === 0
                ? 0
                : (safePage - 1) * PAGE_SIZE + 1}
              –{Math.min(safePage * PAGE_SIZE, filteredProducts.length)}
            </strong>{" "}
            OF {filteredProducts.length} SPECS
          </span>
          <span>SIC 46510 · SIC 47410</span>
        </div>

        {/* Empty State vs Cards / Matrix */}
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-3xl border bg-card px-6 py-16 text-center">
            <p className="type-h3 text-foreground">
              No Hardware or Licensing Specs Matched Your Search
            </p>
            <p className="max-w-lg text-sm text-muted-foreground">
              Reset active spec chips or describe bespoke hardware/software SKU
              needs directly at our Consultation Desk.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={resetFilters}>
                Clear Filters
              </Button>
              <Button
                variant="default"
                render={<Link href="/consultation?track=supplies" />}
                nativeButton={false}
              >
                Request Custom Hardware Quote
              </Button>
            </div>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {paginatedProducts.map((product) => {
              const queued = basket[product.id] ?? 0
              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge
                          variant="outline"
                          className="border-white/25 bg-obsidian/85 font-mono text-[11px] text-white backdrop-blur-xs"
                        >
                          {product.sku}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge
                          variant="outline"
                          className={cn(
                            "bg-card/95 text-[11px] font-semibold backdrop-blur-xs",
                            stockBadgeStyle(product.availability)
                          )}
                        >
                          {product.availability}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 p-6">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-primary uppercase">
                          {product.categoryLabel}
                        </span>
                        <span className="font-mono text-muted-foreground">
                          {product.sicCode}
                        </span>
                      </div>

                      <h2 className="type-h3 text-foreground">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left transition-colors hover:text-primary"
                        >
                          {product.name}
                        </button>
                      </h2>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {product.description}
                      </p>

                      <dl className="grid grid-cols-2 gap-2.5 rounded-xl border bg-tech-surface p-3.5 text-xs">
                        <div>
                          <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                            Core Spec
                          </dt>
                          <dd className="mt-0.5 font-semibold text-foreground">
                            {product.unitFormat}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                            Min Qty / Fit
                          </dt>
                          <dd className="mt-0.5 font-semibold text-foreground">
                            {product.moqUnits} min · {product.seatTier}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/30 px-6 py-4">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setActiveProduct(product)}
                    >
                      <EyeIcon data-icon="inline-start" />
                      Full Spec
                    </Button>

                    {queued === 0 ? (
                      <Button
                        type="button"
                        variant="default"
                        size="sm"
                        onClick={() => updateBasket(product, 1)}
                      >
                        <PlusIcon data-icon="inline-start" />
                        Add {product.moqUnits} Unit{product.moqUnits > 1 ? "s" : ""}
                      </Button>
                    ) : (
                      <div className="inline-flex items-center gap-1 rounded-lg border bg-card p-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => updateBasket(product, -1)}
                        >
                          <MinusIcon />
                        </Button>
                        <span className="min-w-14 text-center font-mono text-xs font-bold text-primary">
                          {queued} qty
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => updateBasket(product, 1)}
                        >
                          <PlusIcon />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border bg-card shadow-xs">
            <Table>
              <TableHeader>
                <TableRow className="bg-tech-surface hover:bg-tech-surface">
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    SKU
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Hardware / License Item
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Specification
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Min Qty
                  </TableHead>
                  <TableHead className="px-4 py-3.5 font-mono text-xs uppercase">
                    Status
                  </TableHead>
                  <TableHead className="px-4 py-3.5 text-right font-mono text-xs uppercase">
                    Scope Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedProducts.map((product) => {
                  const queued = basket[product.id] ?? 0
                  return (
                    <TableRow key={product.id}>
                      <TableCell className="px-4 py-4 font-mono text-xs font-semibold text-primary">
                        {product.sku}
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-left font-semibold text-foreground hover:text-primary hover:underline"
                        >
                          {product.name}
                        </button>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {product.categoryLabel} · {product.compatibility}
                        </p>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-xs font-medium text-foreground">
                        {product.unitFormat}
                      </TableCell>
                      <TableCell className="px-4 py-4 font-mono text-xs text-muted-foreground">
                        {product.moqUnits} unit{product.moqUnits > 1 ? "s" : ""}
                      </TableCell>
                      <TableCell className="px-4 py-4">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[11px] font-semibold",
                            stockBadgeStyle(product.availability)
                          )}
                        >
                          {product.availability}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4 py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => setActiveProduct(product)}
                          >
                            <EyeIcon />
                          </Button>
                          {queued === 0 ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => updateBasket(product, 1)}
                            >
                              <PlusIcon data-icon="inline-start" />
                              Add ({product.moqUnits})
                            </Button>
                          ) : (
                            <div className="inline-flex items-center gap-1 rounded-lg border bg-background p-0.5">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => updateBasket(product, -1)}
                              >
                                <MinusIcon />
                              </Button>
                              <span className="min-w-12 text-center font-mono text-xs font-bold text-primary">
                                {queued}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => updateBasket(product, 1)}
                              >
                                <PlusIcon />
                              </Button>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Monospace Telemetry Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 font-mono">
            <span className="text-xs text-muted-foreground">
              PAGE 0{safePage} / 0{totalPages}
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeftIcon data-icon="inline-start" />
                Prev
              </Button>
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1
                return (
                  <Button
                    key={pageNum}
                    type="button"
                    variant={pageNum === safePage ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="min-w-9 font-mono"
                  >
                    0{pageNum}
                  </Button>
                )
              })}
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
              >
                Next
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Technical Spec Dialog */}
      <Dialog
        open={Boolean(activeProduct)}
        onOpenChange={(open) => {
          if (!open) setActiveProduct(null)
        }}
      >
        {activeProduct && (
          <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-2xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {activeProduct.sku}
                </Badge>
                <Badge variant="cyber" className="font-mono text-xs">
                  {activeProduct.sicCode}
                </Badge>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs font-semibold",
                    stockBadgeStyle(activeProduct.availability)
                  )}
                >
                  {activeProduct.availability}
                </Badge>
              </div>
              <DialogTitle className="pt-2 font-heading text-2xl text-foreground">
                {activeProduct.name}
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed">
                {activeProduct.description}
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-2 sm:grid-cols-12">
              <div className="relative aspect-16/10 overflow-hidden rounded-2xl border bg-muted sm:col-span-5 sm:aspect-square">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-7">
                <dl className="grid grid-cols-2 gap-3 rounded-2xl border bg-tech-surface p-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Build Specification
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.unitFormat}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Compatibility
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.compatibility}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Minimum Quantity
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.moqUnits} Unit(s)
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted-foreground uppercase">
                      Deployment Fit
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {activeProduct.seatTier}
                    </dd>
                  </div>
                </dl>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                    <LayersIcon className="size-3.5" />
                    Procurement &amp; Integration Notes
                  </h4>
                  <ul className="mt-2.5 flex flex-col gap-2 text-sm text-foreground/90">
                    {activeProduct.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-cyber" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-2 border-t pt-4 sm:justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <CpuIcon className="size-4 text-primary" />
                {activeProduct.categoryLabel}
              </span>
              <Button
                type="button"
                variant="default"
                onClick={() => {
                  updateBasket(activeProduct, 1)
                  setActiveProduct(null)
                }}
              >
                <PlusIcon data-icon="inline-start" />
                Add to Consultation Scope (
                {basket[activeProduct.id]
                  ? `${basket[activeProduct.id] + 1} qty`
                  : `${activeProduct.moqUnits} qty`}
                )
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Sticky Hardware Procurement Basket Bar */}
      {basketEntries.length > 0 && (
        <div className="sticky bottom-4 z-30 mt-8">
          <div className="site-container">
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-obsidian p-4 text-obsidian-foreground shadow-2xl sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyber text-cyber-foreground">
                  <ShoppingBagIcon className="size-5" />
                </div>
                <div>
                  <p className="font-heading text-base font-semibold text-white">
                    {basketEntries.length} Item
                    {basketEntries.length === 1 ? "" : "s"} in Procurement List (
                    {totalUnits} Unit{totalUnits === 1 ? "" : "s"})
                  </p>
                  <p className="text-xs text-obsidian-foreground/75">
                    Transfer specs directly to our London Consultation &amp;
                    Quote Builder
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Sheet>
                  <SheetTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        size="default"
                        className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                      />
                    }
                  >
                    Review Hardware List
                  </SheetTrigger>
                  <SheetContent side="right" className="w-full sm:max-w-md">
                    <SheetHeader className="text-left">
                      <SheetTitle>Procurement Specification List</SheetTitle>
                      <SheetDescription>
                        Adjust unit or license counts before starting your
                        consultation brief.
                      </SheetDescription>
                    </SheetHeader>

                    <div className="flex-1 overflow-y-auto px-4 py-2">
                      <div className="flex flex-col gap-3">
                        {basketEntries.map(({ product, qty }) => (
                          <div
                            key={product.id}
                            className="flex items-start justify-between gap-3 rounded-xl border bg-card p-3.5"
                          >
                            <div className="flex flex-col gap-1">
                              <span className="font-mono text-[10px] font-semibold text-primary">
                                {product.sku}
                              </span>
                              <p className="text-sm font-semibold text-foreground">
                                {product.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {product.unitFormat}
                              </p>
                              <div className="mt-2 inline-flex w-fit items-center gap-1 rounded-lg border bg-muted/40 p-0.5">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => updateBasket(product, -1)}
                                >
                                  <MinusIcon />
                                </Button>
                                <span className="min-w-12 text-center font-mono text-xs font-bold">
                                  {qty} qty
                                </span>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon-xs"
                                  onClick={() => updateBasket(product, 1)}
                                >
                                  <PlusIcon />
                                </Button>
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove ${product.name}`}
                              onClick={() => removeItem(product.id)}
                            >
                              <Trash2Icon className="text-destructive" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <SheetFooter className="border-t">
                      <Button
                        variant="default"
                        size="lg"
                        className="w-full"
                        render={<Link href={consultationHref} />}
                        nativeButton={false}
                      >
                        Send {totalUnits} Units to Consultation
                        <ArrowRightIcon data-icon="inline-end" />
                      </Button>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>

                <Button
                  variant="cyber"
                  size="default"
                  render={<Link href={consultationHref} />}
                  nativeButton={false}
                >
                  Open Scope Builder
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
