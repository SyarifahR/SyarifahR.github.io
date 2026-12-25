declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function gtag(..._args: unknown[]) {
  window.dataLayer?.push(arguments);
}

export function trackPreview(name: string, type: "website" | "app") {
  gtag("event", "project_preview", { content_type: type, content_id: name });
}
