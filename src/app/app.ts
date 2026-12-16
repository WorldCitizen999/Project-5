const APP_ROOT_SELECTOR = '#app'

/**
 * Mounts the minimal Project 5 application shell.
 *
 * This only establishes the application entry point. No modules are wired up
 * and no Project 5 features are implemented yet.
 */
export function initApp(): void {
  const root = document.querySelector<HTMLDivElement>(APP_ROOT_SELECTOR)

  if (root === null) {
    throw new Error(
      `Project 5 could not start: no element matches "${APP_ROOT_SELECTOR}"`,
    )
  }

  root.innerHTML = `
    <header>
      <h1>Project 5</h1>
    </header>
    <main></main>
  `
}
