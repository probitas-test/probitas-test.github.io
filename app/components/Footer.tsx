/**
 * Global footer component
 */
import { basePath } from "../lib/path.js";

export function Footer() {
  return (
    <footer class="global-footer">
      <a href={basePath("/docs/privacy")}>Privacy</a>
    </footer>
  );
}
