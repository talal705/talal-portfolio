const projectDetails = {
  rawq: {
    name: 'رَوق', type: 'قائمة مقهى تفاعلية',
    copy: 'تصفّح قسم الساخن أو البارد، وافتح بطاقة مشروب لتشوف وصفه وتختار الحجم. السعر يتغيّر مع اختيارك، وبعدها تقدر تضيفه إلى السلة.',
    image: 'assets/rawq-menu.webp', alt: 'لقطة من قائمة رَوق المصوّرة تعرض المشروبات وأحجامها وأسعارها',
    position: 'center 24%', url: 'https://talal705.github.io/rawq-cafe/#menu', action: 'جرّب المنيو'
  },
  marr: {
    name: 'مُرّ', type: 'تجربة طلب للاستلام',
    copy: 'ابدأ بفرعك، خصّص مشروبك واختر وقت الاستلام. تنتهي التجربة بتذكرة فيها تفاصيل طلبك، وتقدر تجرّبها من جوالك من غير حساب.',
    image: 'assets/marr-brand.webp', alt: 'هوية مُرّ على جدار المقهى، مع كوب فيروزي وكيس قهوة يحملان الشعار على كاونتر فاتح',
    position: 'center', url: 'https://marr-cafe.pages.dev/', action: 'ابدأ طلبًا تجريبيًا'
  },
  tayf: {
    name: 'طَيْف', type: 'متجر عطور ومساعد هدايا',
    copy: 'جاوب عن طابع الرائحة والميزانية، وشاهد العطر المقترح والسبب وراء اختياره. بعدها تقدر تحدّد التغليف وتعاين بطاقة الإهداء.',
    image: 'assets/tayf-gift.webp', alt: 'واجهة مساعد طيف لاختيار طابع الهدية والميزانية',
    position: 'center', url: 'https://talal705.github.io/tayf-perfumes/#/gift', action: 'جرّب مساعد الهدايا'
  }
};

const choices = [...document.querySelectorAll('[data-choice]')];
const posters = [...document.querySelectorAll('[data-poster]')];
const displayOrder = ['tayf', 'marr', 'rawq'];
const positions = ['front', 'left', 'right'];
for (const button of choices) {
  button.addEventListener('click', () => {
    const selected = button.dataset.choice;
    const activeIndex = displayOrder.indexOf(selected);
    for (const poster of posters) {
      const offset = (displayOrder.indexOf(poster.dataset.poster) - activeIndex + 3) % 3;
      poster.dataset.place = positions[offset];
    }
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
  });
}

const dialog = document.querySelector('#details');
const detailImage = dialog.querySelector('.detail-img');
const detailLink = dialog.querySelector('.detail-link');
for (const button of document.querySelectorAll('[data-details]')) {
  button.addEventListener('click', () => {
    const project = projectDetails[button.dataset.details];
    dialog.querySelector('#detail-title').textContent = project.name;
    dialog.querySelector('.detail-type').textContent = project.type;
    dialog.querySelector('.detail-copy').textContent = project.copy;
    detailImage.src = project.image;
    detailImage.alt = project.alt;
    detailImage.style.objectPosition = project.position;
    detailLink.href = project.url;
    detailLink.textContent = project.action;
    dialog.showModal();
    dialog.querySelector('.close').focus({preventScroll:true});
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
