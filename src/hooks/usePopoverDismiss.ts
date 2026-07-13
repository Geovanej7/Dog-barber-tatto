"use client";

import { useEffect, type RefObject } from "react";

/** Closes an open popover on outside click or Escape — shared by DatePicker/TimePicker. */
export function usePopoverDismiss(
  isOpen: boolean,
  containerRef: RefObject<HTMLElement>,
  onDismiss: () => void,
) {
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onDismiss();
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onDismiss();
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, containerRef, onDismiss]);
}
