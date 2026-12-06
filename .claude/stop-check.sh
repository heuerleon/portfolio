#!/bin/sh
input=$(cat)
case "$input" in *'"stop_hook_active":true'*|*'"stop_hook_active": true'*) exit 0 ;; esac
cat <<'J'
{"decision":"block","reason":"Before finishing: if you changed anything that affects the site, (1) look at how the page renders (start the dev server and check it in a browser or screenshot, at desktop and mobile widths), and (2) run `bun run build`, which runs `astro check` (typecheck) and `astro build`. Both must pass. Fix any failure and re-run. If nothing visual or code-related changed, say so and stop."}
J
