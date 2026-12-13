// blog.js
// Renders the blog index from assets/data/blog.json (newest first, as listed).
// To add a post: put the page in blog/<slug>.html and add one entry to blog.json.
document.addEventListener('DOMContentLoaded', () => {
  const ul = document.getElementById('blog-list');
  if (!ul) return;

  const esc = s => String(s || '').replace(/[&<>"]/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]
  ));

  fetch('../assets/data/blog.json')
    .then(res => res.json())
    .then(posts => {
      ul.innerHTML = posts.map(p => `
        <li>
          <a class="blog-card" href="${esc(p.slug)}.html">
            ${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : '<span></span>'}
            <div>
              <span class="blog-meta">${esc(p.date)}${p.read_time ? ' &middot; ' + esc(p.read_time) : ''}</span>
              <h2>${esc(p.title)}</h2>
              <p>${esc(p.summary)}</p>
              <div class="blog-tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
          </a>
        </li>`).join('');
    })
    .catch(() => {
      ul.innerHTML = '<li>The post list did not load. Refresh the page to try again.</li>';
    });
});
