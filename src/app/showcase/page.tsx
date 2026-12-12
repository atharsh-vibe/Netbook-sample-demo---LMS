import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NetbookWordmark } from "@/components/brand";
import { FlowBar } from "@/components/flow-bar";
import { LearnShell } from "@/components/shells";

/**
 * The closing slide of the walkthrough.
 *
 * Figma 15:14235 "Demo sampler - page" (1440 x 952). The learner-app chrome
 * stays in place — dark sidebar, "Classes" in the header — and the main area
 * holds one big white card with the netbook wordmark, the "Learn and grow"
 * line and the note that what the client just saw is sample UI.
 *
 * The card is sized to the space the shell leaves over (viewport minus the
 * 62px header, the main padding and the flow bar) so it fills the frame the
 * way the design does.
 */
export default function ShowcasePage() {
  return (
    <>
      <LearnShell active={null} title="Classes">
        <div className="flex min-h-[calc(100vh_-_170px)] items-stretch justify-center">
          <div className="flex w-full flex-col items-center justify-center rounded-card border border-line bg-white px-6 py-14 shadow-card sm:px-12">
            <NetbookWordmark size="text-[52px] sm:text-[72px]" />

            <p className="mt-5 text-[19px] font-bold tracking-[0.2em] text-body sm:text-[24px]">
              LEARN AND GROW
            </p>

            <p className="mt-6 max-w-[780px] text-center text-[13.5px] leading-6 tracking-[0.03em] text-muted sm:text-[14px]">
              THIS IS A SAMPLE DEMO OF OUR PREVIOUS WORK. FOR ANY FURTHER
              ENQUIRIES OR PROJECT REQUESTS, PLEASE CONTACT LEVITATION PVT.
            </p>

            <span className="mt-9 inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-[12.5px] font-semibold text-white">
              Sample UI screens only
            </span>

            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-1.5 text-[13px] font-semibold text-muted transition hover:text-brand"
            >
              <ArrowLeft size={14} strokeWidth={2.2} />
              Back to the start
            </Link>
          </div>
        </div>
      </LearnShell>

      <FlowBar />
    </>
  );
}
