import { phases } from "@/data/phases";
import type { Innovation } from "@/data/phases";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Sparkles, Lightbulb, MapIcon } from "lucide-react";

interface InnovationCommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectInnovation: (phaseId: string, innovation: Innovation) => void;
}

export function InnovationCommandPalette({
  open,
  onOpenChange,
  onSelectInnovation,
}: InnovationCommandPaletteProps) {
  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Jump to any innovation"
      description="Search across phases and innovations."
      className="max-w-xl"
    >
      <CommandInput placeholder="Search innovations, phases, or capabilities..." />
      <CommandList>
        <CommandEmpty>No innovations found.</CommandEmpty>

        <CommandGroup heading="Overview">
          <CommandItem
            onSelect={() => {
              // noop for now – reserved for future global actions
              onOpenChange(false);
            }}
          >
            <MapIcon className="mr-2" />
            <span>Overview of all phases</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        {phases.map((phase) => (
          <CommandGroup
            key={phase.id}
            heading={`Phase ${phase.number} – ${phase.title}`}
          >
            {phase.innovations.map((innovation) => (
              <CommandItem
                key={innovation.id}
                onSelect={() => {
                  onSelectInnovation(phase.id, innovation);
                  onOpenChange(false);
                }}
              >
                <Lightbulb className="mr-2 text-amber-500" />
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">
                    {innovation.name}
                  </span>
                  <span className="text-xs text-muted-foreground line-clamp-1">
                    {innovation.purpose}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
