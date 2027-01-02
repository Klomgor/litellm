import type { KeyboardEvent } from "react";

export const keepEnterFromSubmitting = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key === "Enter" && !event.nativeEvent.isComposing && event.target instanceof HTMLInputElement) {
    event.preventDefault();
  }
};
