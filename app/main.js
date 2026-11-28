// Nusantara Data — bootstrap: render the route on load and on every hash change.
import { render } from "./views.js";

window.addEventListener("hashchange", render);
render();
