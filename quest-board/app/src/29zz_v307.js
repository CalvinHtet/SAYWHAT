/* ---------- QA 12-02 (LOW, rule 20): the crawl return scene's badge clipped a tall lone figure ----------
   On a narrow phone the "Turned back" badge (top left) reached the hat of a single tall ally (Mara's chef hat). The scene is its own
   size container, and the figures are capped at the height left under the badge row, so they shrink a little instead of meeting it. */
htabCss("qb-v307-css",".v284sc{container-type:size}.v284pp img{height:auto;width:auto;max-height:calc(94cqh - 54px)}.v284ppl{padding:0 4px}.v284pp{min-width:0}.v284pp small{font-size:clamp(8px,3.9cqw,11px)}");
