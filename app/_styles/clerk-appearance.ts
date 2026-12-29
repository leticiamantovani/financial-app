import { dark } from "@clerk/themes";

// O Clerk v5 interpreta `variables.color*` em JS e não aceita CSS vars, então
// as cores entram por classes Tailwind (que leem os tokens) em `elements`.
// O `!` vence o CSS-in-JS do Clerk.
export const clerkAppearance = {
  baseTheme: dark,
  variables: {
    borderRadius: "var(--radius)",
    fontFamily: "var(--font-sans)",
    fontFamilyButtons: "var(--font-sans)",
    fontSize: "0.9375rem",
  },
  elements: {
    rootBox: "font-sans",
    card: "!rounded-xl !border-hair !border-rule !bg-surface !shadow-none",
    cardBox: "!rounded-xl !shadow-none",
    modalContent: "!rounded-xl !shadow-none",
    modalBackdrop: "!bg-background/80",
    headerTitle: "!font-sans !text-title !font-medium !text-foreground",
    headerSubtitle: "!text-muted-foreground",
    socialButtonsBlockButton:
      "!rounded !border-hair !border-input !bg-transparent !shadow-none hover:!bg-accent",
    dividerLine: "!bg-rule",
    dividerText: "!text-caption !text-muted-foreground",
    formFieldLabel: "!text-caption !font-medium !text-muted-foreground",
    formFieldInput:
      "!rounded !border-hair !border-input !bg-surface !shadow-none !text-foreground focus:!ring-2 focus:!ring-ring",
    formButtonPrimary:
      "!rounded-lg !bg-primary !text-primary-foreground !shadow-none !font-medium hover:!bg-primary/85",
    footer: "!bg-surface !bg-none",
    footerActionText: "!text-muted-foreground",
    footerActionLink: "!text-primary underline underline-offset-4",
    identityPreviewEditButton: "!text-primary",
    formResendCodeLink: "!text-primary",
    otpCodeFieldInput: "!rounded !border-input",
    userButtonTrigger: "!rounded focus:!shadow-none",
    userButtonOuterIdentifier: "!text-caption !font-medium !text-foreground",
    userButtonPopoverCard:
      "!rounded-xl !border-hair !border-rule !bg-surface !shadow-none",
    userButtonPopoverActionButton: "hover:!bg-accent",
    userButtonPopoverFooter: "!bg-surface !bg-none",
  },
};
