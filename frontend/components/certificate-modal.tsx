"use client"

import { X, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CertificateDisplay } from "./certificate-display"
import { Certificate } from "@/lib/store"

interface CertificateModalProps {
  isOpen: boolean
  onClose: () => void
  certificate: Certificate
}

export function CertificateModal({ isOpen, onClose, certificate }: CertificateModalProps) {
  if (!isOpen) return null

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-5xl animate-in zoom-in-95 duration-300 slide-in-from-bottom-5">
        <div className="flex flex-col gap-4">
            {/* Toolbar */}
            <div className="flex justify-end gap-2">
                <Button
                    variant="outline"
                    onClick={handlePrint}
                    className="bg-background/50 backdrop-blur-md border-border text-foreground hover:bg-background"
                >
                    <Download className="w-4 h-4 mr-2" />
                    Print / Save PDF
                </Button>
                <Button
                    variant="outline"
                    size="icon"
                    onClick={onClose}
                    className="rounded-full bg-background/50 backdrop-blur-md border-border text-foreground hover:bg-background"
                >
                    <X className="w-4 h-4" />
                </Button>
            </div>

            {/* Certificate */}
            <div className="print-certificate-container">
                <CertificateDisplay certificate={certificate} />
            </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-certificate-container, .print-certificate-container * {
            visibility: visible;
          }
          .print-certificate-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
            transform: scale(0.8); /* Scale down to fit page if needed */
            transform-origin: top center;
          }
        }
      `}</style>
    </div>
  )
}
