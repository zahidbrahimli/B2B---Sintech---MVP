import * as React from "react"
import { Dialog, DialogContent } from "./ui/dialog"
import { Drawer, DrawerContent } from "./ui/drawer"
import { useMediaQuery } from "../hooks/use-media-query"

export function ResponsiveModal({ children, className, ...props }) {
  const isDesktop = useMediaQuery("(min-width: 768px)")

  if (isDesktop) {
    return (
      <Dialog {...props}>
        <DialogContent className={className}>{children}</DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer {...props}>
      <DrawerContent className={className}>{children}</DrawerContent>
    </Drawer>
  )
}
