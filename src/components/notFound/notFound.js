import '../../styles/_not-found.scss';

export function renderNotFound({ onHome } = {}) {
  document.title = '404 – Sidan hittades inte';
  document.body.classList.add('is-404');

  document.body.innerHTML = `
    <section class="not-found">
      <div class="not-found__inner">
        <p class="not-found__code" aria-hidden="true">404</p>
        <h1 class="not-found__title">Sidan kunde inte hittas</h1>
        <p class="not-found__text">Den här sidan finns inte.</p>
        <a class="btn btn--primary" href="/" data-home>Till startsidan</a>
      </div>
    </section>
  `;

  document.querySelector('[data-home]').addEventListener('click', (event) => {
    event.preventDefault();
    history.replaceState({}, '', '/');
    onHome?.();
  });
}
