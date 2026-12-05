/* ============================================================
   MYKEL — 404
   ============================================================ */

export function renderNotFound() {
  return `<div class="page">
    <section class="notfound">
      <div class="page-inner">
        <span class="eyebrow">Archive error / 404</span>
        <h1 class="h1">This room is not <em>on the plan</em>.</h1>
        <p class="lede">The corridor you followed does not exist, or it exists only after midnight. The archive has other doors.</p>
        <div class="notfound-actions">
          <a class="btn solid" href="#/">Return to the threshold</a>
          <a class="btn" href="#/works">Browse works</a>
          <a class="btn ghost" href="#/ideas">Open the vault</a>
        </div>
      </div>
    </section>
  </div>`;
}
