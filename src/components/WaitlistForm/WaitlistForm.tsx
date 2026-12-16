"use client";

/*
 * WaitlistForm: one e-mail field and the white button, side by side on every screen.
 *  - Field: round (radius `field`), fill white-4, 1px line white-8 (white-24 while typing), type-field,
 *    placeholder text-muted, height `field`, sides `field-x`.
 *  - Button: the white Button (width `submit`), with its hover (starry picture, label roll), label in S Bold. Loading: a spinner
 *    instead of the label. Sent: the success label, then the visitor goes to `successHref`. E-mail app opened
 *    instead (no form service yet): the prepared label. Failed: red with a white label; typing again resets it.
 * Sending: see useStaticForm (form service address, or the visitor's e-mail app as a fallback).
 */
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button/Button";
import { spamTrap, useStaticForm } from "./useStaticForm";
import styles from "./WaitlistForm.module.css";

export type WaitlistFormContent = {
  /** Address from your form service (Formspree, Basin, ...). Empty = the button opens the visitor's e-mail app instead. */
  action: string;
  /** Where that e-mail goes when `action` is empty. */
  fallbackEmail: string;
  /** Subject of that e-mail. */
  subject: string;
  /** The field: its name in the message, the hint inside it, and a label for screen readers. */
  field: { name: string; placeholder: string; label: string };
  /** Button words: normal, while sending (screen readers), sent, e-mail app opened, failed. */
  button: { idle: string; loading: string; success: string; prepared: string; error: string };
  /** Page the visitor goes to once the address is sent. */
  successHref: string;
};

export function WaitlistForm({ content }: { content: WaitlistFormContent }) {
  const router = useRouter();
  const { state, onSubmit, reset } = useStaticForm({
    action: content.action,
    fallbackEmail: content.fallbackEmail,
    subject: content.subject,
    onSuccess: () => router.push(content.successHref),
  });
  const label = state === "loading" ? content.button.idle : content.button[state];

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-form items-center gap-form-gap">
      <input {...spamTrap} />
      <label className="flex min-w-0 flex-1 flex-col">
        <span className="sr-only">{content.field.label}</span>
        <input
          type="email"
          name={content.field.name}
          required
          autoComplete="email"
          placeholder={content.field.placeholder}
          onInput={() => state === "error" && reset()}
          className="h-field w-full rounded-field border border-white-8 bg-white-4 px-field-x type-field outline-none placeholder:text-text-muted focus:border-white-24"
        />
      </label>
      <Button
        submit
        look="white"
        content={{ label, href: "" }}
        disabled={state === "loading"}
        error={state === "error"}
        labelType="type-s-bold"
        className={`${state === "loading" ? styles.loading : ""} h-field w-submit shrink-0 px-field-x!`}
      >
        {state === "loading" && (
          <span className={`${styles.spinner} absolute inset-0 m-auto size-spinner`} role="status" aria-label={content.button.loading} />
        )}
      </Button>
    </form>
  );
}
