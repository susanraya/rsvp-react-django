import type { SlotTheme } from "./types";

export const slotTheme: SlotTheme = {
  "AuthForm": {
    "error": "text-[13px] text-red-600",
    "field": "flex flex-col gap-[4px]",
    "form": "flex flex-col gap-[18px]",
    "input": "h-[40px] w-full px-[18px] rounded-full bg-[var(--brand-bg)] border border-[var(--brand-border)] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[13px] text-[var(--brand-fg-muted)]",
    "link": "text-[14px] text-[var(--brand-accent)] underline transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:text-[var(--brand-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "notice": "text-[13px] text-[var(--brand-fg-muted)] text-center mt-[10px]",
    "root": "w-full max-w-[420px] mx-auto bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-full p-[28px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "sso": "flex flex-col gap-[10px] pt-[18px] border-t border-[var(--brand-border)] mt-[18px]",
    "ssoButton": "h-[40px] w-full rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[14px] text-[var(--brand-fg)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-[40px] w-full rounded-full bg-[var(--brand-primary)] text-[var(--brand-surface)] text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "title": "text-[30px] text-center font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)] mb-[20px]"
  },
  "DataForm": {
    "actions": "flex items-center justify-end gap-[10px] pt-[18px] border-t border-[var(--brand-border)]",
    "checkbox": "h-[18px] w-[18px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-bg)] accent-[var(--brand-accent)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "error": "text-[13px] text-red-600",
    "field": "flex flex-col gap-[4px]",
    "input": "h-[40px] w-full px-[18px] rounded-full bg-[var(--brand-bg)] border border-[var(--brand-border)] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "label": "text-[13px] text-[var(--brand-fg-muted)]",
    "notice": "text-[13px] text-[var(--brand-fg-muted)]",
    "root": "w-full max-w-[420px] bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-full p-[28px] flex flex-col gap-[18px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "select": "h-[40px] w-full px-[18px] rounded-full bg-[var(--brand-bg)] border border-[var(--brand-border)] text-[15px] text-[var(--brand-fg)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "submit": "h-[40px] px-[28px] rounded-full bg-[var(--brand-primary)] text-[var(--brand-surface)] text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "textarea": "w-full min-h-[100px] px-[18px] py-[14px] rounded-full bg-[var(--brand-bg)] border border-[var(--brand-border)] text-[15px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
  },
  "DataList": {
    "action": "h-[40px] px-[18px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[14px] text-[var(--brand-fg)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "badge": "inline-flex items-center px-[10px] py-[4px] rounded-full bg-[var(--brand-accent)] text-[var(--brand-surface)] text-[13px]",
    "empty": "py-[28px] text-center text-[14px] text-[var(--brand-fg-muted)]",
    "error": "py-[20px] text-center text-[14px] text-red-600",
    "image": "w-full aspect-square object-cover rounded-full border border-[var(--brand-border)]",
    "item": "flex flex-col gap-[10px] p-[18px] rounded-full bg-[var(--brand-surface)] border border-[var(--brand-border)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "itemMeta": "text-[13px] text-[var(--brand-fg-muted)]",
    "itemSubtitle": "text-[14px] text-[var(--brand-fg-muted)]",
    "itemTitle": "text-[16px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-primary)]",
    "list": "grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-[20px]",
    "root": "w-full bg-[var(--brand-bg)] p-[28px] flex flex-col gap-[20px] font-[family-name:var(--brand-font-body)] text-[var(--brand-fg)]",
    "search": "h-[40px] w-full max-w-[420px] px-[18px] rounded-full bg-[var(--brand-surface)] border border-[var(--brand-border)] text-[14px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-[100px] rounded-full bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none"
  },
  "DataTable": {
    "cell": "px-[14px] py-[14px] text-[14px] text-[var(--brand-fg)]",
    "empty": "py-[28px] text-center text-[14px] text-[var(--brand-fg-muted)]",
    "error": "py-[20px] text-center text-[14px] text-red-600",
    "filter": "h-[40px] px-[18px] rounded-full bg-[var(--brand-bg)] border border-[var(--brand-border)] text-[14px] text-[var(--brand-fg)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "head": "border-b border-[var(--brand-border)]",
    "headCell": "px-[14px] py-[10px] text-left text-[13px] font-[family-name:var(--brand-font-heading)] text-[var(--brand-fg-muted)]",
    "pageButton": "h-[40px] min-w-[40px] px-[14px] rounded-full border border-[var(--brand-border)] bg-[var(--brand-surface)] text-[14px] text-[var(--brand-fg)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "pagination": "flex items-center justify-end gap-[10px] pt-[20px]",
    "root": "w-full bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-full p-[28px] text-[16px] text-[var(--brand-fg)] font-[family-name:var(--brand-font-body)]",
    "row": "border-b border-[var(--brand-border)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:bg-[var(--brand-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "search": "flex-1 min-w-[180px] h-[40px] px-[18px] rounded-full bg-[var(--brand-bg)] border border-[var(--brand-border)] text-[14px] text-[var(--brand-fg)] placeholder:text-[var(--brand-fg-muted)] transition-colors duration-300 ease-[cubic-bezier(0.5,0,0.1,1)] motion-reduce:transition-none hover:border-[var(--brand-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]",
    "skeleton": "h-[14px] my-[10px] rounded-full bg-[var(--brand-hover)] animate-pulse motion-reduce:animate-none",
    "table": "w-full border-collapse text-[14px]",
    "toolbar": "flex flex-wrap items-center gap-[10px] mb-[20px]"
  }
};
