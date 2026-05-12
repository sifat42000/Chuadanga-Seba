import * as React from "react"

export function useToast() {
  const toast = ({ title, description, variant }: { title: string, description?: string, variant?: string }) => {
    console.log(`Toast: ${title} - ${description} (${variant})`)
    // In a real app we'd trigger a UI change here
  }
  return { toast }
}
