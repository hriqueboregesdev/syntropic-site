// Hero-only showcase: these controls demonstrate destinations, not live ordering.
const dialog = document.querySelector('.info-dialog');
const content = document.querySelector('#panel-content');
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('#primary-navigation');
const mobileNavigation = matchMedia('(max-width:600px), (min-width:601px) and (max-width:900px) and (min-height:551px)');
let returnFocus = null;

function setNavigationOpen(open, focusToggle = false) {
  const expanded = mobileNavigation.matches && open;
  navToggle.setAttribute('aria-expanded', String(expanded));
  navToggle.setAttribute('aria-label', expanded ? 'Fechar menu' : 'Abrir menu');
  primaryNav.classList.toggle('is-open', expanded);
  primaryNav.inert = mobileNavigation.matches && !expanded;
  if (focusToggle) navToggle.focus({ preventScroll: true });
}

const previews = {
  cardapio: ['SEU CARDÁPIO,\nSUA MARCA.', 'Este botão pode levar ao cardápio da sua hamburgueria.'],
  entrega: ['QUENTE\nNA SUA PORTA.', 'Aqui, seus clientes poderão conhecer as opções de entrega do seu negócio.'],
  lojas: ['A SUA LOJA\nEM DESTAQUE.', 'Este espaço pode apresentar o endereço e os horários da sua empresa.'],
  pedido: ['BORA PEDIR\nO SEU?', 'Personalizamos este botão para o canal de pedidos do seu negócio.']
};

document.querySelectorAll('[data-preview]').forEach(button => {
  button.addEventListener('click', () => {
    const preview = previews[button.dataset.preview];
    if (!preview) return;
    const isMobile = mobileNavigation.matches;
    setNavigationOpen(false);
    returnFocus = isMobile && primaryNav.contains(button) ? navToggle : button;
    content.replaceChildren();
    const title = document.createElement('h2');
    title.id = 'panel-title';
    title.textContent = preview[0];
    const description = document.createElement('p');
    description.textContent = preview[1];
    const note = document.createElement('p');
    note.className = 'notice';
    note.textContent = 'Prévia de template · somente a capa do site. Nenhum pedido é enviado nesta demonstração.';
    content.append(title, description, note);
    if (!dialog.open) dialog.showModal();
  });
});

document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
  returnFocus = null;
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});

navToggle.addEventListener('click', () => setNavigationOpen(navToggle.getAttribute('aria-expanded') !== 'true'));
primaryNav.addEventListener('click', event => {
  if (event.target.closest('a') && mobileNavigation.matches) setNavigationOpen(false, true);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') setNavigationOpen(false, true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header') && navToggle.getAttribute('aria-expanded') === 'true') setNavigationOpen(false);
});
mobileNavigation.addEventListener('change', () => setNavigationOpen(false));
setNavigationOpen(false);
