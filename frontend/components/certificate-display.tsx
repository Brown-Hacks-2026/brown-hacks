import { Certificate } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Award, CheckCircle } from "lucide-react"

interface CertificateDisplayProps {
  certificate: Certificate
  className?: string
}

export function CertificateDisplay({ certificate, className }: CertificateDisplayProps) {
  return (
    <div className={cn("relative w-full max-w-4xl mx-auto p-1 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl shadow-2xl", className)}>
      <div className="bg-background rounded-[10px] p-8 md:p-12 text-center border-4 border-double border-muted">
        {/* Header Branding */}
        <div className="mb-8">
            <div className="uppercase tracking-[0.3em] text-xs font-semibold text-muted-foreground mb-2">
                Virtual Accelerator
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                SEQUOIA LAUNCHPAD
            </h1>
        </div>

        {/* Title */}
        <div className="mb-8">
            <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-primary" />
                </div>
            </div>
            <h2 className="text-xl md:text-2xl font-medium text-foreground uppercase tracking-widest">
                Certificate of Completion
            </h2>
        </div>

        {/* Recipient */}
        <div className="mb-8">
            <p className="text-muted-foreground mb-4 font-serif italic text-lg">
                This certifies that
            </p>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2 font-serif">
                {certificate.founderName}
            </h3>
            <p className="text-muted-foreground font-serif italic text-lg">
                has successfully completed the requirements for
            </p>
        </div>

        {/* Course Name */}
        <div className="mb-12">
            <h4 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {certificate.courseTitle}
            </h4>
            <p className="text-sm text-muted-foreground uppercase tracking-widest">
                Issued on {new Date(certificate.issueDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
        </div>

        {/* Honors / Badges */}
        {certificate.badges && certificate.badges.length > 0 && (
            <div className="mb-8">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="h-px w-12 bg-border" />
                    <span className="text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                        Honors & Distinctions
                    </span>
                    <div className="h-px w-12 bg-border" />
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                    {certificate.badges.map((badge, idx) => (
                        <div
                            key={idx}
                            className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 border border-border rounded-full text-sm font-medium text-foreground"
                        >
                            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                            {badge}
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Footer / Signature */}
        <div className="mt-12 flex justify-center items-end gap-16">
            <div className="text-center">
                <div className="w-48 border-b border-foreground/20 mb-2"></div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Sequoia Capital</p>
            </div>
        </div>
      </div>
    </div>
  )
}
