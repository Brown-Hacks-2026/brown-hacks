"use client"

import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { Download, FileText, AlertCircle, Printer, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function InvestorMemoPage() {
  const { vcReport, founder, idea } = useAppStore()
  const router = useRouter()

  if (!vcReport) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto">
             <AlertCircle className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold">Memo Not Available</h2>
          <p className="text-muted-foreground">
            Complete the VC Pitch Call to generate your Investment Memo.
          </p>
          <Button onClick={() => router.push("/dashboard")}>
            Return to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  const memo = vcReport.investmentMemo

  // Fallback if report exists but memo part is missing (legacy report)
  if (!memo) {
     return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto">
             <FileText className="w-8 h-8 text-yellow-600" />
          </div>
          <h2 className="text-xl font-semibold">Generating Memo...</h2>
          <p className="text-muted-foreground">
            Your report exists, but the detailed memo hasn't been generated yet. Try retaking the pitch call.
          </p>
          <Button onClick={() => router.push("/dashboard")}>
            Return to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pb-20 print:bg-white print:pb-0">
      {/* Navigation - Hidden in print */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border print:hidden">
        <div className="h-16 px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
             </Button>
             <BreadcrumbNav currentStep="investor-memo" />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="w-4 h-4 mr-2" />
              Print / Save PDF
            </Button>
          </div>
        </div>
      </nav>

      {/* Document Container */}
      <div className="mt-24 max-w-4xl mx-auto bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 rounded-none md:rounded-lg p-8 md:p-12 min-h-[calc(100vh-8rem)] print:mt-0 print:shadow-none print:border-none print:p-0">

        {/* Header */}
        <div className="border-b-2 border-zinc-900 dark:border-zinc-100 pb-6 mb-8">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                        Investment Recommendation
                    </h1>
                    <p className="text-sm font-mono text-zinc-500 mt-1 uppercase tracking-wider">
                        Sequoia Capital • Confidential
                    </p>
                </div>
                <div className="text-right">
                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{new Date().toLocaleDateString()}</div>
                    <div className="text-xs text-zinc-500 uppercase">Date</div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                    <span className="block text-xs uppercase tracking-wider text-zinc-500 mb-1">Company</span>
                    <span className="font-semibold text-lg">{founder.name}'s Startup</span>
                </div>
                <div>
                    <span className="block text-xs uppercase tracking-wider text-zinc-500 mb-1">Founder</span>
                    <span className="font-semibold text-lg">{founder.name}</span>
                </div>
            </div>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 font-serif text-lg leading-relaxed text-zinc-800 dark:text-zinc-300">

            <section>
                <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Executive Summary</h3>
                <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-sm border-l-4 border-zinc-900 dark:border-zinc-100">
                    <p className="font-medium italic">{memo.executiveSummary}</p>
                </div>
            </section>

            <section>
                <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Company Overview</h3>
                <p>{memo.companyOverview}</p>
            </section>

            <section>
                <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Market Opportunity</h3>
                <p>{memo.marketOpportunity}</p>
            </section>

            <section>
                <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Competition & Moat</h3>
                <p>{memo.competitionAndMoat}</p>
            </section>

            <section>
                <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Team & Founder-Market Fit</h3>
                <p>{memo.team}</p>
            </section>

            <section>
                 <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Key Risks</h3>
                 <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-sm text-red-900 dark:text-red-200 text-base">
                    <p>{memo.keyRisks}</p>
                 </div>
            </section>

             <section>
                <h3 className="font-sans text-sm font-bold uppercase tracking-widest text-zinc-400 mb-3">Deal Dynamics & Recommendation</h3>
                <p className="font-semibold">{memo.dealDynamics}</p>
            </section>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
             <div className="inline-block px-4 py-1 border border-zinc-200 rounded-full text-xs font-mono text-zinc-400">
                Generated by Sequoia Launchpad Agent
             </div>
        </div>

      </div>
    </main>
  )
}
