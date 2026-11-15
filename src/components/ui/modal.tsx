"use client";
import { useMemo, useRef, type DialogHTMLAttributes } from "react";

export function useModal() {
  const ref = useRef<HTMLDialogElement>(null);
  return useMemo(() => ({ ref, open: () => ref.current?.showModal(), close: () => ref.current?.close() }), []);
}

export type ModalHandle = ReturnType<typeof useModal>;

export function Modal({ modal, children, ...rest }: { modal: ModalHandle } & DialogHTMLAttributes<HTMLDialogElement>) {
  const { ref } = modal;
  return (
    <dialog ref={ref} onClick={(e) => e.target === e.currentTarget && modal.close()} {...rest}>
      {children}
    </dialog>
  );
}
