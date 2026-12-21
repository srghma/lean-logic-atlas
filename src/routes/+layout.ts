// Prerender every page at build time: the server load reads the SQLite
// catalogue during the build and the payload is embedded into the static
// HTML, so the published site needs no backend.
export const prerender = true;
