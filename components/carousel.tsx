"use client"

import type React from "react"

import useEmblaCarousel from "embla-carousel-react"
import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CarouselProps {
  children: React.ReactNode
  options?: any // Embla options
  className?: string
  withDots?: boolean
  withArrows?: boolean
  // New props to allow external control
  emblaApi?: any
  emblaRef?: React.Ref<HTMLDivElement>
}

export function Carousel({
  children,
  options,
  className,
  withDots = true,
  withArrows = true,
  emblaApi: externalEmblaApi,
  emblaRef: externalEmblaRef,
}: CarouselProps) {
  // Conditionally use internal or external Embla API/Ref
  const [internalEmblaRef, internalEmblaApi] = useEmblaCarousel(options)
  const emblaRef = externalEmblaRef || internalEmblaRef
  const emblaApi = externalEmblaApi || internalEmblaApi

  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi])

  const onSelect = useCallback((api: any) => {
    // Use 'api' parameter to ensure it's the correct instance
    setSelectedIndex(api.selectedScrollSnap())
    setPrevBtnDisabled(!api.canScrollPrev())
    setNextBtnDisabled(!api.canScrollNext())
  }, [])

  const onInit = useCallback((api: any) => {
    // Use 'api' parameter
    setScrollSnaps(api.scrollSnapList())
  }, [])

  useEffect(() => {
    if (!emblaApi) return

    onSelect(emblaApi)
    onInit(emblaApi)
    emblaApi.on("reInit", onInit)
    emblaApi.on("reInit", onSelect)
    emblaApi.on("select", onSelect)

    // Cleanup function for event listeners
    return () => {
      emblaApi.off("reInit", onInit)
      emblaApi.off("reInit", onSelect)
      emblaApi.off("select", onSelect)
    }
  }, [emblaApi, onInit, onSelect])

  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Changed to use gap-x-4 for spacing */}
        <div className="flex gap-x-4">{children}</div>
      </div>

      {withArrows && (
        <>
          <Button
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-card/50 hover:bg-card/70 text-gold rounded-full p-2 z-10 hidden md:flex"
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
            variant="ghost"
            size="icon"
          >
            <ChevronLeft size={24} />
          </Button>
          <Button
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-card/50 hover:bg-card/70 text-gold rounded-full p-2 z-10 hidden md:flex"
            onClick={scrollNext}
            disabled={nextBtnDisabled}
            variant="ghost"
            size="icon"
          >
            <ChevronRight size={24} />
          </Button>
        </>
      )}

      {withDots && scrollSnaps.length > 1 && (
        <div className="flex justify-center mt-4 space-x-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-colors duration-200",
                index === selectedIndex ? "bg-gold" : "bg-warm-white/30 hover:bg-warm-white/50",
              )}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
