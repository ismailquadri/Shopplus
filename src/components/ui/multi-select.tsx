import * as React from "react"
import { Check, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

/**
 * SprouX MultiSelect
 *
 * Searchable multi-select using Command + Popover composition.
 * Selected values shown as removable badges in the trigger.
 */
type MultiSelectOption = {
  value: string
  label: string
}

function MultiSelect({
  options,
  value = [],
  onValueChange,
  placeholder = "Select options...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  disabled,
  maxDisplay = 3,
  className,
}: {
  options: MultiSelectOption[]
  value?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  maxDisplay?: number
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<string[]>(value)

  React.useEffect(() => {
    setSelected(value)
  }, [value])

  const handleSelect = (currentValue: string) => {
    const newValue = selected.includes(currentValue)
      ? selected.filter((v) => v !== currentValue)
      : [...selected, currentValue]
    setSelected(newValue)
    onValueChange?.(newValue)
  }

  const handleRemove = (valueToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const newValue = selected.filter((v) => v !== valueToRemove)
    setSelected(newValue)
    onValueChange?.(newValue)
  }

  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation()
    setSelected([])
    onValueChange?.([])
  }

  const selectedLabels = selected
    .map((v) => options.find((opt) => opt.value === v))
    .filter(Boolean) as MultiSelectOption[]

  const displayBadges = selectedLabels.slice(0, maxDisplay)
  const remainingCount = selectedLabels.length - maxDisplay

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full min-w-[200px] h-auto min-h-9 pl-sm pr-xs py-[5px]",
            selected.length > 0 ? "items-start" : "items-center",
            className
          )}
          {...figma("Multi Select", { State: "Default" })}
        >
          <div className="flex-1">
            <span className={cn("flex flex-wrap gap-3xs min-w-0", selected.length > 0 ? "items-start" : "items-center")}>
              {selectedLabels.length === 0 ? (
                <span className="text-muted-foreground">{placeholder}</span>
              ) : (
                <>
                  {displayBadges.map((opt) => (
                    <Badge
                      key={opt.value}
                      variant="secondary"
                      className="shrink-0 gap-3xs pr-3xs"
                    >
                      {opt.label}
                      <span
                        role="button"
                        tabIndex={0}
                        className="rounded-full hover:bg-foreground/20 p-[1px] cursor-pointer"
                        onClick={(e) => handleRemove(opt.value, e)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            handleRemove(opt.value, e as unknown as React.MouseEvent)
                          }
                        }}
                      >
                        <X className="size-3" />
                      </span>
                    </Badge>
                  ))}
                  {remainingCount > 0 && (
                    <Badge variant="secondary" className="shrink-0">
                      +{remainingCount}
                    </Badge>
                  )}
                </>
              )}
            </span>
          </div>
          {selected.length > 0 && (
            <span
              role="button"
              tabIndex={0}
              className="shrink-0 ml-xs self-center rounded-full hover:bg-muted p-3xs cursor-pointer"
              onClick={handleClearAll}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleClearAll(e as unknown as React.MouseEvent)
                }
              }}
            >
              <X className="size-3.5 text-muted-foreground" />
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={() => handleSelect(option.value)}
                >
                  <div className={cn(
                    "mr-xs flex size-md shrink-0 items-center justify-center rounded-sm border border-border",
                    selected.includes(option.value) && "bg-primary border-primary text-primary-foreground"
                  )}>
                    {selected.includes(option.value) && <Check className="size-3" />}
                  </div>
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function MultiSelectSkeleton({ className }: { className?: string }) {
  return <div data-slot="multi-select" className={cn("h-9 w-full rounded-lg bg-muted animate-pulse", className)} />
}

export { MultiSelect, MultiSelectSkeleton, type MultiSelectOption }
