import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Layers, PackageCheck, X } from 'lucide-react'
import { Button } from './Button'
import { Badge } from './Badge'
import { MOTION_EASE } from '../utils/animations'

const SAMPLE_DIAMETERS = ['1/4" (6.35 mm)', '3/8" (9.52 mm)', 'Dual OEM Pack']
const SAMPLE_COLORS = [
  { id: 'white', label: 'Pure White', hex: '#FFFFFF', border: '#CBD5E1' },
  { id: 'blue', label: 'RO Blue', hex: '#1769D2', border: '#1769D2' },
  { id: 'cyan', label: 'Aqua Cyan', hex: '#52B8FF', border: '#52B8FF' },
  { id: 'navy', label: 'UV Navy', hex: '#082D68', border: '#082D68' },
]

export function SamplePreviewModal({ isOpen, onClose }) {
  const [selectedSize, setSelectedSize] = useState(SAMPLE_DIAMETERS[0])
  const [selectedColor, setSelectedColor] = useState(SAMPLE_COLORS[1].id)
  const [previewConfirmed, setPreviewConfirmed] = useState(false)

  const handleClose = () => {
    setPreviewConfirmed(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sample-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-novaflow-navy/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-novaflow-border bg-white shadow-card-elevated"
          >
            <div className="flex items-start justify-between border-b border-novaflow-border bg-novaflow-bg/70 px-6 py-5">
              <div>
                <Badge variant="blue" className="mb-2">
                  STATIC CLIENT DEMO PREVIEW
                </Badge>
                <h3
                  id="sample-modal-title"
                  className="font-display text-xl font-bold text-novaflow-navy"
                >
                  OEM Tubing Sample Kit Configurator
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close sample kit preview"
                className="rounded-xl border border-novaflow-border bg-white p-2 text-novaflow-muted transition hover:text-novaflow-navy cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <p className="text-sm leading-relaxed text-novaflow-muted">
                Preview how OEM engineers configure a NovaFlow evaluation box
                (3m cut lengths + laser-measured wall test certificate). This
                demo runs entirely in-browser without form submission or storage.
              </p>

              {/* Size Selector */}
              <div>
                <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
                  1. Outer Diameter Spec
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {SAMPLE_DIAMETERS.map((size) => {
                    const active = selectedSize === size
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size)
                          setPreviewConfirmed(false)
                        }}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'border-novaflow-blue bg-novaflow-blue/10 text-novaflow-navy'
                            : 'border-novaflow-border bg-white text-novaflow-muted hover:border-novaflow-blue/40'
                        }`}
                      >
                        {size}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Color Selector */}
              <div>
                <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
                  2. Resin Color Coding
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SAMPLE_COLORS.map((c) => {
                    const active = selectedColor === c.id
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedColor(c.id)
                          setPreviewConfirmed(false)
                        }}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                          active
                            ? 'border-novaflow-blue bg-novaflow-bg text-novaflow-navy shadow-sm'
                            : 'border-novaflow-border bg-white text-novaflow-muted hover:border-novaflow-blue/35'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border"
                          style={{ backgroundColor: c.hex, borderColor: c.border }}
                        />
                        <span className="truncate">{c.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Kit summary box */}
              <div className="rounded-2xl border border-novaflow-border bg-novaflow-bg/75 p-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-novaflow-navy">
                  <Layers className="h-4 w-4 text-novaflow-blue" />
                  <span>Selected Demo Configuration</span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-novaflow-muted">
                  SPEC: {selectedSize} • COLOR:{' '}
                  {SAMPLE_COLORS.find((c) => c.id === selectedColor)?.label} •
                  BATCH QA SHEET INCLUDED
                </p>
              </div>

              {previewConfirmed ? (
                <div className="flex items-center gap-3 rounded-2xl border border-novaflow-cyan/50 bg-novaflow-cyan-soft/70 p-4 text-sm font-medium text-novaflow-navy">
                  <Check className="h-5 w-5 shrink-0 text-novaflow-blue" />
                  <span>
                    Demo configuration previewed locally. Full interactive RFQ
                    flow can be connected in the next phase if needed.
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  <Button variant="secondary" size="md" onClick={handleClose}>
                    Close
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    icon={PackageCheck}
                    onClick={() => setPreviewConfirmed(true)}
                  >
                    Preview Kit Selection
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
