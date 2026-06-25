/**
 * Safely calls browser window dialog APIs (confirm, alert, print)
 * that are frequently blocked within sandboxed iframe containers,
 * avoiding unhandled DOMException / "Script error" blockages.
 */

export function safeConfirm(message: string, fallbackValue: boolean = true): boolean {
  try {
    return window.confirm(message);
  } catch (err) {
    console.warn("window.confirm is sandboxed/blocked. Advancing with fallback:", fallbackValue, err);
    return fallbackValue;
  }
}

export function safeAlert(message: string): void {
  try {
    alert(message);
  } catch (err) {
    console.warn("window.alert is sandboxed/blocked. Message:", message, err);
    // Fallback log to help developers
    console.info(`[Notification Formatted]: ${message}`);
  }
}

export function safePrint(): void {
  try {
    window.print();
  } catch (err) {
    console.warn("window.print is sandboxed/blocked by iframe container:", err);
  }
}
