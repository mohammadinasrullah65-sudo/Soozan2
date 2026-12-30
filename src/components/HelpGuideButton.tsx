import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface HelpGuideButtonProps {
  label: string;
  steps: string[];
  note?: string;
  className?: string;
  defaultOpen?: boolean;
}

export function HelpGuideButton({
  label,
  steps,
  note,
  className = '',
  defaultOpen = false,
}: HelpGuideButtonProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
          open
            ? 'border-[#102A54] bg-[#102A54] text-white'
            : 'border-[#B58D45]/60 bg-white text-[#102A54] hover:border-[#102A54] hover:bg-[#FAF7F2]'
        }`}
      >
        <HelpCircle
          className={`h-4 w-4 shrink-0 ${open ? 'text-[#D9C398]' : 'text-[#B58D45]'}`}
          aria-hidden="true"
        />
        <span>{label}</span>
        {open ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="mt-3 rounded-2xl border border-[#E6DFD2] bg-white p-4 shadow-xs">
          <ol className="space-y-2.5 text-xs leading-relaxed text-[#57534E]">
            {steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[11px] font-bold text-[#102A54] ring-1 ring-[#B58D45]/50 tabular-nums">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          {note && (
            <p className="mt-3 border-t border-[#E6DFD2] pt-2.5 text-[11px] font-medium leading-relaxed text-[#102A54]">
              {note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
