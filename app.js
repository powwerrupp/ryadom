(() => {
  'use strict';

  const asset = name => `assets/${name}.webp`;
const demoListings = [
      {id:'demo-1',title:'Hyundai Accent, 2008 год',price:285000,category:'Транспорт',condition:'Хорошее',location:'Астрахань, Советский район',date:'Сегодня',seller:'Александр',description:'Практичный городской автомобиль. Двигатель и коробка работают штатно, салон аккуратный. Документы готовы к сделке. Осмотр по договорённости.',specs:['2008 год','1.5 л','Механика'],photos:[asset('car')]},
      {id:'demo-2',title:'iPhone 15 Pro, 256 ГБ',price:72900,category:'Электроника',condition:'Хорошее',location:'Астрахань, Центр',date:'Сегодня',seller:'Мария',description:'Смартфон в хорошем состоянии. Экран без трещин, все основные функции работают. Проверка при встрече.',specs:['256 ГБ','Pro','Face ID'],photos:[asset('phone')]},
      {id:'demo-3',title:'Двухкомнатная квартира, 54 м²',price:4200000,category:'Недвижимость',condition:'Хорошее',location:'Астрахань, Кировский район',date:'Сегодня',seller:'Елена',description:'Светлая квартира с удобной планировкой и аккуратным интерьером. Рядом магазины, остановка и школа. Подробности при просмотре.',specs:['54 м²','2 комнаты','5/9 этаж'],photos:[asset('apartment')]},
      {id:'demo-4',title:'Угловой диван в гостиную',price:18500,category:'Дом и интерьер',condition:'Хорошее',location:'Астрахань, Ленинский район',date:'Сегодня',seller:'Ирина',description:'Удобный диван с мягкой обивкой. Без серьёзных повреждений, подойдёт для гостиной или просторной комнаты. Самовывоз.',specs:['Угловой','Серый','Для гостиной'],photos:[asset('sofa')]},
      {id:'demo-5',title:'Городской велосипед Trek',price:24500,category:'Спорт и хобби',condition:'Хорошее',location:'Астрахань, Советский район',date:'Вчера',seller:'Дмитрий',description:'Лёгкий велосипед для города и прогулок. Переключатели работают, недавно проведено обслуживание. Можно осмотреть и проверить.',specs:['Алюминиевая рама','21 скорость','Размер M'],photos:[asset('bicycle')]},
      {id:'demo-6',title:'MacBook Air M2, 13 дюймов',price:78900,category:'Электроника',condition:'Хорошее',location:'Астрахань, Центр',date:'Сегодня',seller:'Никита',description:'Ноутбук для работы, учёбы и повседневных задач. Быстрый, тихий, держит заряд. Корпус в хорошем состоянии.',specs:['M2','8 / 256 ГБ','13.6 дюйма'],photos:[asset('laptop')]},
      {id:'demo-7',title:'Фотоаппарат Canon EOS',price:38500,category:'Электроника',condition:'Б/у',location:'Астрахань, Кировский район',date:'Вчера',seller:'Артём',description:'Камера для начинающих и любителей фотографии. Работает без нареканий. Подойдёт для путешествий, портретов и мероприятий.',specs:['Цифровая камера','Объектив','Проверка при встрече'],photos:[asset('camera')]},
      {id:'demo-8',title:'Акустическая гитара',price:14900,category:'Спорт и хобби',condition:'Хорошее',location:'Астрахань, Ленинский район',date:'Сегодня',seller:'Олег',description:'Акустическая гитара с приятным звучанием. Подойдёт для занятий и домашней игры. Осмотр и проверка при встрече.',specs:['6 струн','Натуральное дерево','Для начинающих'],photos:[asset('guitar')]},
      {id:'demo-9',title:'Кроссовки на каждый день, размер 42',price:4900,category:'Одежда',condition:'Хорошее',location:'Астрахань, Центр',date:'Вчера',seller:'Алина',description:'Удобные повседневные кроссовки. Состояние хорошее, без скрытых дефектов. Размер и посадку можно уточнить при встрече.',specs:['Размер 42','Унисекс','Повседневные'],photos:[asset('sneakers')]},
      {id:'demo-10',title:'Шуруповёрт с аккумулятором и кейсом',price:6500,category:'Дом и интерьер',condition:'Б/у',location:'Астрахань, Советский район',date:'Сегодня',seller:'Сергей',description:'Рабочий шуруповёрт для дома и ремонта. Аккумулятор держит заряд, в комплекте зарядное устройство и кейс.',specs:['18 В','Аккумулятор','Кейс'],photos:[asset('drill')]},
      {id:'demo-11',title:'Игровая приставка PlayStation 5',price:44900,category:'Электроника',condition:'Хорошее',location:'Астрахань, Центр',date:'Вчера',seller:'Владислав',description:'Игровая приставка в хорошем состоянии, работает стабильно. В комплекте геймпад и кабели. Проверка при встрече.',specs:['1 ТБ','Геймпад','Домашняя консоль'],photos:[asset('console')]},
      {id:'demo-12',title:'Комнатная монстера в горшке',price:1800,category:'Дом и интерьер',condition:'Хорошее',location:'Астрахань, Кировский район',date:'Вчера',seller:'Наталья',description:'Здоровое комнатное растение с крупными листьями. Хорошо прижилось и активно растёт. Можно забрать сегодня.',specs:['Высота 65 см','Укоренённая','Горшок'],photos:[asset('plant')]},
      {id:'demo-13',title:'Грузоперевозки по городу и области',price:1200,priceSuffix:'от',category:'Услуги',condition:'Новое',location:'Астрахань',date:'Сегодня',seller:'Руслан',description:'Помощь с переездом, доставкой мебели и перевозкой вещей. Аккуратная погрузка. Стоимость зависит от маршрута и объёма.',specs:['По городу и области','Подача по договорённости','От 1 200 ₽'],photos:[asset('van')]},
      {id:'demo-14',title:'Удалённая работа: помощник интернет-магазина',price:45000,priceSuffix:'в месяц',category:'Работа',condition:'Новое',location:'Астрахань / удалённо',date:'2 дня назад',seller:'HR команда',description:'Нужен внимательный специалист для обработки заказов и общения с покупателями. Обучение предусмотрено. График и детали обсуждаются.',specs:['Удалённо','Можно без опыта','Обучение'],photos:[asset('workspace')]},
      {id:'demo-15',title:'Зимняя куртка, размер L',price:6200,category:'Одежда',condition:'Новое',location:'Астрахань, Центр',date:'Сегодня',seller:'Полина',description:'Тёплая повседневная куртка с капюшоном. Лаконичный дизайн, удобные карманы, подходит для холодной погоды.',specs:['Размер L','Утеплённая','Капюшон'],photos:[asset('jacket')]},
      {id:'demo-16',title:'Литые диски R17, комплект 4 шт.',price:22000,category:'Транспорт',condition:'Б/у',location:'Астрахань, ул. Рождественского',date:'Вчера',seller:'Алексей',description:'Комплект литых дисков R17. Перед покупкой можно проверить состояние и параметры совместимости.',specs:['R17','4 штуки','Литые'],photos:[asset('wheels')]}
    ];

  const page = document.body.dataset.page || 'home';
  const $ = id => document.getElementById(id);
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const money = value => Number(value) === 0 ? 'Цена по запросу' : new Intl.NumberFormat('ru-RU').format(Number(value) || 0) + ' ₽';
  const priceValue = value => Number(value) || 0;
  const params = new URLSearchParams(window.location.search);

  const LOCATION_DATA = {
    'Астрахань': ['Центр', 'Кировский район', 'Ленинский район', 'Советский район', 'Удалённо'],
    'Москва': ['Тверской район', 'Хамовники', 'Пресненский район', 'Басманный район', 'Сокольники'],
    'Санкт-Петербург': ['Центральный район', 'Приморский район', 'Московский район', 'Выборгский район', 'Петроградский район'],
    'Казань': ['Вахитовский район', 'Советский район', 'Ново-Савиновский район', 'Приволжский район'],
    'Краснодар': ['Центральный округ', 'Западный округ', 'Прикубанский округ'],
    'Екатеринбург': ['Ленинский район', 'Верх-Исетский район', 'Октябрьский район'],
    'Новосибирск': ['Центральный округ', 'Октябрьский район', 'Ленинский район'],
    'Ростов-на-Дону': ['Центр', 'Ворошиловский район', 'Советский район']
  };
  const DEMO_LOCATION_OVERRIDES = {
    'demo-2': ['Москва', 'Тверской район'],
    'demo-4': ['Санкт-Петербург', 'Петроградский район'],
    'demo-7': ['Казань', 'Вахитовский район'],
    'demo-9': ['Санкт-Петербург', 'Приморский район'],
    'demo-10': ['Краснодар', 'Центральный округ'],
    'demo-11': ['Екатеринбург', 'Ленинский район'],
    'demo-12': ['Новосибирск', 'Октябрьский район'],
    'demo-15': ['Ростов-на-Дону', 'Центр'],
    'demo-14': ['Астрахань', 'Удалённо']
  };
  demoListings.forEach(item => {
    const override = DEMO_LOCATION_OVERRIDES[item.id];
    if (override) {
      item.city = override[0]; item.district = override[1];
      item.location = `${item.city}, ${item.district}`;
    } else {
      const parts = String(item.location || '').split(',').map(part => part.trim()).filter(Boolean);
      item.city = parts[0] || 'Астрахань';
      item.district = parts.slice(1).join(', ') || 'Все районы';
    }
  });

  function splitListingLocation(item) {
    let city = String(item.city || '').trim();
    let district = String(item.district || '').trim();
    if (!city) {
      const parts = String(item.location || '').split(',').map(part => part.trim()).filter(Boolean);
      city = parts[0] || 'Астрахань';
      district = district || parts.slice(1).join(', ') || 'Все районы';
    }
    return { city, district: district || 'Все районы' };
  }
  function displayLocation(item) {
    const place = splitListingLocation(item);
    return place.district && place.district !== 'Все районы' ? `${place.city}, ${place.district}` : place.city;
  }

  let selectedCity = 'Астрахань';
  let selectedDistrict = 'Все районы';
  try {
    const savedLocation = JSON.parse(localStorage.getItem('ryadom_location') || 'null');
    if (savedLocation && typeof savedLocation === 'object') {
      selectedCity = savedLocation.city || selectedCity;
      selectedDistrict = savedLocation.district || selectedDistrict;
    }
  } catch (error) {}

  let listings = [...demoListings];
  let selectedCategory = params.get('category') || 'Все';
  let favorites = new Set();
  let showFavoritesOnly = page === 'favorites';
  let activeListing = null;
  let currentGalleryIndex = 0;
  let pickedPhotos = [];
  let toastTimer;

  function notify(message) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function updateFavoriteCount() {
    const count = favorites.size;
    const badge = $('favoriteCount');
    if (badge) {
      badge.textContent = count;
      badge.style.display = count ? 'grid' : 'none';
    }
    try { localStorage.setItem('ryadom_favorites', JSON.stringify([...favorites])); } catch (error) {}
  }

  function loadSavedData() {
    try {
      const savedListings = JSON.parse(localStorage.getItem('ryadom_custom_ads') || '[]');
      if (Array.isArray(savedListings)) {
        const migratedListings = savedListings.map(item => {
          const migrated = {
            ...item,
            photos: Array.isArray(item.photos) ? item.photos.map(photo =>
              typeof photo === 'string' ? photo.replace(/^(assets\/[a-z0-9_-]+)\.jpg$/i, '$1.webp') : photo
            ) : item.photos
          };
          const place = splitListingLocation(migrated);
          migrated.city = place.city; migrated.district = place.district;
          migrated.location = displayLocation(migrated);
          return migrated;
        });
        listings = [...migratedListings, ...demoListings];
      }
    } catch (error) { listings = [...demoListings]; }
    try {
      const savedFavorites = JSON.parse(localStorage.getItem('ryadom_favorites') || '[]');
      favorites = new Set(Array.isArray(savedFavorites) ? savedFavorites : []);
    } catch (error) { favorites = new Set(); }
    updateFavoriteCount();
  }

  function saveCustomListings() {
    try {
      const custom = listings.filter(item => String(item.id).startsWith('user-'));
      localStorage.setItem('ryadom_custom_ads', JSON.stringify(custom));
      return true;
    } catch (error) {
      notify('Не удалось сохранить объявление: в браузере закончилось место. Попробуйте загрузить меньше фотографий.');
      return false;
    }
  }

  function updateLocationButton() {
    const button = $('locationTrigger');
    if (!button) return;
    const cityLabel = selectedCity === 'Все города' ? 'Все города' : selectedCity;
    const districtLabel = selectedDistrict === 'Все районы' ? '' : ` · ${selectedDistrict}`;
    button.innerHTML = `<span class="location-pin">⌖</span><span class="location-trigger-copy"><strong>${escapeHTML(cityLabel)}</strong><small>${escapeHTML(districtLabel || 'Все районы')}</small></span><span class="location-chevron">⌄</span>`;
    button.title = `${cityLabel}${districtLabel}`;
  }

  function setupLocationButton() {
    const actions = document.querySelector('.header-actions');
    if (!actions || $('locationTrigger')) return;
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'location-trigger'; button.id = 'locationTrigger';
    button.setAttribute('aria-label', 'Выбрать город и район');
    button.addEventListener('click', openLocationPicker);
    const createButton = actions.querySelector('#openCreate');
    actions.insertBefore(button, createButton || null);
    updateLocationButton();
  }

  function fillDistrictOptions(datalistId, city, selected) {
    const list = $(datalistId);
    if (!list) return;
    const options = ['Все районы', ...(LOCATION_DATA[city] || [])];
    list.innerHTML = [...new Set([...options, ...(selected && !options.includes(selected) ? [selected] : [])])]
      .map(value => `<option value="${escapeHTML(value)}"></option>`).join('');
  }

  function openLocationPicker() {
    if (!$('locationBackdrop')) return;
    $('locationCityInput').value = selectedCity;
    fillDistrictOptions('locationDistrictOptions', selectedCity, selectedDistrict);
    $('locationDistrictInput').value = selectedDistrict;
    $('locationBackdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLocationPicker() {
    $('locationBackdrop')?.classList.remove('open');
    if (!$('createBackdrop')?.classList.contains('open') && !$('detailBackdrop')?.classList.contains('open')) document.body.style.overflow = '';
  }

  function applyLocation() {
    const city = ($('locationCityInput')?.value || 'Все города').trim() || 'Все города';
    const district = city === 'Все города' ? 'Все районы' : (($('locationDistrictInput')?.value || 'Все районы').trim() || 'Все районы');
    selectedCity = city; selectedDistrict = district;
    try { localStorage.setItem('ryadom_location', JSON.stringify({ city, district })); } catch (error) {}
    updateLocationButton();
    closeLocationPicker();
    renderListings();
    notify(`Местоположение: ${city}${district !== 'Все районы' ? `, ${district}` : ''}`);
  }

  function syncAdDistrictOptions() {
    const city = ($('adCity')?.value || '').trim();
    const currentDistrict = $('adDistrict')?.value || '';
    fillDistrictOptions('adDistrictOptions', city, currentDistrict);
    const validDistricts = ['Все районы', ...(LOCATION_DATA[city] || [])];
    if (currentDistrict && !validDistricts.includes(currentDistrict)) {
      $('adDistrict').value = validDistricts[1] || 'Все районы';
    }
  }

  function syncCategoryButtons() {
    document.querySelectorAll('[data-category]').forEach(button => {
      button.classList.toggle('active', button.dataset.category === selectedCategory);
    });
  }

  function emptyStateMarkup() {
    if (showFavoritesOnly) {
      return `<div class="empty-state"><strong>В избранном пока пусто</strong>Нажмите на сердечко в карточке объявления, чтобы сохранить его здесь.<br><a class="button-primary" href="catalog.html">Перейти в каталог</a></div>`;
    }
    return `<div class="empty-state"><strong>Ничего не найдено</strong>Попробуйте изменить поисковый запрос или параметры фильтрации.<br><button class="button-secondary" type="button" data-reset-filters>Сбросить фильтры</button></div>`;
  }

  function renderListings() {
    const grid = $('productGrid');
    if (!grid) return;

    const query = ($('searchInput')?.value || '').trim().toLocaleLowerCase('ru');
    const condition = $('conditionFilter')?.value || '';
    let filtered = listings.filter(item => {
      const searchable = [item.title, item.description, item.category, item.location, ...(item.specs || [])]
        .join(' ').toLocaleLowerCase('ru');
      const matchesQuery = !query || searchable.includes(query);
      const matchesCategory = selectedCategory === 'Все' || item.category === selectedCategory;
      const matchesFavorites = !showFavoritesOnly || favorites.has(item.id);
      const matchesCondition = !condition || item.condition === condition;
      const place = splitListingLocation(item);
      const matchesCity = selectedCity === 'Все города' || place.city.toLocaleLowerCase('ru') === selectedCity.toLocaleLowerCase('ru');
      const matchesDistrict = selectedDistrict === 'Все районы' || place.district.toLocaleLowerCase('ru') === selectedDistrict.toLocaleLowerCase('ru');
      return matchesQuery && matchesCategory && matchesFavorites && matchesCondition && matchesCity && matchesDistrict;
    });

    const sort = $('sortFilter')?.value || 'default';
    if (sort === 'priceAsc') filtered.sort((a,b) => priceValue(a.price) - priceValue(b.price));
    if (sort === 'priceDesc') filtered.sort((a,b) => priceValue(b.price) - priceValue(a.price));
    if (sort === 'title') filtered.sort((a,b) => a.title.localeCompare(b.title, 'ru'));

    const total = filtered.length;
    if (page === 'home') filtered = filtered.slice(0, 8);
    const count = $('listingCount');
    if (count) {
      count.textContent = page === 'home' ? '' : `Найдено ${total.toLocaleString('ru-RU')} ${pluralize(total, ['объявление','объявления','объявлений'])}`;
    }

    if (!filtered.length) {
      grid.innerHTML = emptyStateMarkup();
      return;
    }

    grid.innerHTML = filtered.map(item => {
      const isFavorite = favorites.has(item.id);
      const photos = Array.isArray(item.photos) ? item.photos : [];
      const cover = photos[0] || asset('car');
      const specs = (item.specs || []).slice(0, 3);
      return `<article class="product-card" data-id="${escapeHTML(item.id)}" tabindex="0" aria-label="Открыть объявление: ${escapeHTML(item.title)}">
        <div class="product-image">
          <img src="${escapeHTML(cover)}" alt="${escapeHTML(item.title)}" loading="lazy">
          <span class="image-label">${escapeHTML(item.condition || item.category)}</span>
          <button class="favorite-button ${isFavorite ? 'active' : ''}" type="button" data-favorite="${escapeHTML(item.id)}" aria-label="${isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}" aria-pressed="${isFavorite}">
            <svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 5.2-8.8 10-8.8 10s-8.8-4.8-8.8-10a4.8 4.8 0 0 1 8.8-2.7 4.8 4.8 0 0 1 8.8 2.7Z"/></svg>
          </button>
          <span class="image-count"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>${photos.length || 1} фото</span>
        </div>
        <div class="product-info">
          <div class="product-category">${escapeHTML(item.category)}</div>
          <h3 class="product-title">${escapeHTML(item.title)}</h3>
          <div class="product-price">${money(item.price)} ${item.priceSuffix ? `<small>${escapeHTML(item.priceSuffix)}</small>` : ''}</div>
          <div class="product-specs">${specs.map(spec => `<span class="spec-pill">${escapeHTML(spec)}</span>`).join('')}</div>
          <div class="product-meta"><span class="location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg>${escapeHTML(displayLocation(item) || 'Город не указан')}</span><span>${escapeHTML(item.date || 'Недавно')}</span></div>
        </div>
      </article>`;
    }).join('');
  }

  function pluralize(number, forms) {
    const n = Math.abs(number) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return forms[2];
    if (n1 > 1 && n1 < 5) return forms[1];
    if (n1 === 1) return forms[0];
    return forms[2];
  }

  function resetFilters() {
    selectedCategory = 'Все';
    showFavoritesOnly = false;
    if ($('searchInput')) $('searchInput').value = '';
    if ($('conditionFilter')) $('conditionFilter').value = '';
    if ($('sortFilter')) $('sortFilter').value = 'default';
    syncCategoryButtons();
    renderListings();
  }

  function toggleFavorite(id) {
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    updateFavoriteCount();
    renderListings();
    if (activeListing && activeListing.id === id) updateDetailFavoriteButton();
    notify(favorites.has(id) ? 'Добавлено в избранное' : 'Удалено из избранного');
  }

  function openDetail(id) {
    const item = listings.find(entry => entry.id === id);
    if (!item) return;
    activeListing = item;
    currentGalleryIndex = 0;
    const photos = item.photos?.length ? item.photos : [asset('car')];
    $('detailImage').src = photos[0];
    $('detailImage').alt = item.title;
    $('detailCategory').textContent = `${item.category} · ОБЪЯВЛЕНИЕ`;
    $('detailTitle').textContent = item.title;
    $('detailPrice').textContent = money(item.price) + (item.priceSuffix ? ` ${item.priceSuffix}` : '');
    $('detailSpecs').innerHTML = [...(item.specs || []), item.condition].filter(Boolean).map(spec => `<span>${escapeHTML(spec)}</span>`).join('');
    $('detailDescription').textContent = item.description || 'Описание не указано.';
    $('sellerName').textContent = item.seller || 'Продавец';
    $('sellerAvatar').textContent = (item.seller || 'Р').trim().charAt(0).toUpperCase();
    $('sellerLocation').textContent = displayLocation(item) || 'Место не указано';
    $('galleryThumbs').innerHTML = photos.map((photo,index) => `<button class="gallery-thumb ${index === 0 ? 'active' : ''}" type="button" data-gallery-index="${index}" aria-label="Открыть фотографию ${index + 1}"><img src="${escapeHTML(photo)}" alt="Миниатюра ${index + 1}"></button>`).join('');
    $('contactSeller').onclick = () => notify(item.phone ? `Телефон продавца: ${item.phone}` : 'В демоверсии онлайн-чат не подключён.');
    updateDetailFavoriteButton();
    $('detailBackdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function updateDetailFavoriteButton() {
    if (!activeListing) return;
    const button = $('detailFavorite');
    button.textContent = favorites.has(activeListing.id) ? '♥ В избранном' : '♡ В избранное';
    button.onclick = () => toggleFavorite(activeListing.id);
  }

  function closeDetail() {
    $('detailBackdrop')?.classList.remove('open');
    if (!$('createBackdrop')?.classList.contains('open') && !$('locationBackdrop')?.classList.contains('open')) document.body.style.overflow = '';
  }

  function openCreate() {
    pickedPhotos = [];
    $('photoPreview').innerHTML = '';
    $('adForm').reset();
    $('adCity').value = selectedCity !== 'Все города' ? selectedCity : 'Астрахань';
    syncAdDistrictOptions();
    $('adDistrict').value = selectedDistrict !== 'Все районы' ? selectedDistrict : ((LOCATION_DATA[$('adCity').value] || ['Центр'])[0]);
    $('createBackdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCreate() {
    $('createBackdrop')?.classList.remove('open');
    if (!$('detailBackdrop')?.classList.contains('open') && !$('locationBackdrop')?.classList.contains('open')) document.body.style.overflow = '';
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const image = new Image();
        image.onerror = reject;
        image.onload = () => {
          const maxSide = 1100;
          const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext('2d');
          if (!context) { reject(new Error('Canvas is unavailable')); return; }
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', .76));
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function injectOverlays() {
    const root = $('appOverlays');
    if (!root) return;
    root.innerHTML = `
      <div class="backdrop" id="detailBackdrop">
        <div class="modal detail-modal" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
          <button class="close-button" id="closeDetail" type="button" aria-label="Закрыть">×</button>
          <div class="detail-gallery"><div class="detail-main-image"><img id="detailImage" alt="Фотография объявления"></div><div class="gallery-thumbs" id="galleryThumbs"></div></div>
          <div class="detail-content"><div class="detail-category" id="detailCategory"></div><h2 id="detailTitle"></h2><div class="detail-price" id="detailPrice"></div><div class="detail-specs" id="detailSpecs"></div><div class="detail-description" id="detailDescription"></div>
            <div class="seller-card"><span class="seller-avatar" id="sellerAvatar">Р</span><span><strong id="sellerName">Продавец</strong><small id="sellerLocation"></small></span></div>
            <div class="detail-actions"><button class="button-primary" id="contactSeller" type="button">Связаться с продавцом</button><button class="button-secondary" id="detailFavorite" type="button">♡ В избранное</button></div>
          </div>
        </div>
      </div>
      <div class="backdrop" id="createBackdrop">
        <div class="modal form-modal" role="dialog" aria-modal="true" aria-labelledby="createTitle">
          <button class="close-button" id="closeCreate" type="button" aria-label="Закрыть">×</button>
          <h2 id="createTitle">Новое объявление</h2>
          <p class="form-intro">Добавьте фотографии, расскажите о товаре и укажите цену. Объявление появится в демонстрационном каталоге.</p>
          <form id="adForm"><div class="form-grid">
            <div class="field full"><label for="adTitle">Название объявления *</label><input id="adTitle" required maxlength="90" placeholder="Например, велосипед в отличном состоянии"></div>
            <div class="field"><label for="adCategory">Категория *</label><select id="adCategory" required><option value="">Выберите категорию</option><option>Транспорт</option><option>Недвижимость</option><option>Электроника</option><option>Дом и интерьер</option><option>Одежда</option><option>Спорт и хобби</option><option>Услуги</option><option>Работа</option><option>Другое</option></select></div>
            <div class="field"><label for="adPrice">Цена, ₽ *</label><input id="adPrice" type="number" min="0" step="1" required placeholder="Например, 15000"></div>
            <div class="field"><label for="adCondition">Состояние</label><select id="adCondition"><option>Б/у</option><option>Новое</option><option>Хорошее</option></select></div>
            <div class="field"><label for="adCity">Город</label><input id="adCity" list="adCityOptions" required value="Астрахань" placeholder="Например, Москва"><datalist id="adCityOptions">${Object.keys(LOCATION_DATA).map(city => `<option value="${escapeHTML(city)}"></option>`).join('')}</datalist></div>
            <div class="field"><label for="adDistrict">Район</label><input id="adDistrict" list="adDistrictOptions" placeholder="Например, Центральный район"><datalist id="adDistrictOptions"></datalist></div>
            <div class="field full"><label for="adDescription">Описание *</label><textarea id="adDescription" required maxlength="1400" placeholder="Опишите товар, его состояние и важные детали"></textarea></div>
            <div class="field"><label for="adSeller">Имя продавца</label><input id="adSeller" placeholder="Как к вам обращаться"></div>
            <div class="field"><label for="adPhone">Телефон (необязательно)</label><input id="adPhone" type="tel" placeholder="+7 900 000-00-00"></div>
            <div class="field full"><label for="adPhotos">Фотографии объявления</label><div class="upload-box"><strong>Добавьте до 5 фотографий</strong>Выберите изображения с устройства — они появятся в карточке и галерее объявления.<input id="adPhotos" type="file" accept="image/*" multiple></div><div class="photo-preview" id="photoPreview"></div></div>
          </div><div class="form-actions"><button class="button-secondary" type="button" id="cancelCreate">Отмена</button><button class="button-primary" type="submit">Опубликовать</button></div><div class="form-hint">Демонстрационный режим: объявления и избранное сохраняются только в этом браузере. Для общей публикации потребуется серверная часть.</div></form>
        </div>
      </div>
      <div class="backdrop" id="locationBackdrop">
        <div class="modal location-modal" role="dialog" aria-modal="true" aria-labelledby="locationTitle">
          <button class="close-button" id="closeLocation" type="button" aria-label="Закрыть">×</button>
          <div class="location-modal-icon">⌖</div>
          <h2 id="locationTitle">Где ищем?</h2>
          <p class="form-intro">Выберите город и район. Каталог покажет объявления только из выбранного места.</p>
          <div class="form-grid">
            <div class="field"><label for="locationCityInput">Город</label><input id="locationCityInput" list="locationCityOptions" placeholder="Выберите или введите город"><datalist id="locationCityOptions"><option value="Все города"></option>${Object.keys(LOCATION_DATA).map(city => `<option value="${escapeHTML(city)}"></option>`).join('')}</datalist></div>
            <div class="field"><label for="locationDistrictInput">Район</label><input id="locationDistrictInput" list="locationDistrictOptions" placeholder="Все районы"><datalist id="locationDistrictOptions"></datalist></div>
          </div>
          <div class="form-actions"><button class="button-secondary" id="allLocations" type="button">Все города</button><button class="button-primary" id="applyLocation" type="button">Показать объявления</button></div>
          <div class="form-hint">Можно ввести свой город или район вручную — не обязательно выбирать из подсказок.</div>
        </div>
      </div>`;
  }

  function bindEvents() {
    $('productGrid')?.addEventListener('click', event => {
      const favoriteButton = event.target.closest('[data-favorite]');
      if (favoriteButton) {
        event.preventDefault(); event.stopPropagation(); toggleFavorite(favoriteButton.dataset.favorite); return;
      }
      const resetButton = event.target.closest('[data-reset-filters]');
      if (resetButton) { resetFilters(); return; }
      const card = event.target.closest('.product-card');
      if (card) openDetail(card.dataset.id);
    });
    $('productGrid')?.addEventListener('keydown', event => {
      if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('product-card')) {
        event.preventDefault(); openDetail(event.target.dataset.id);
      }
    });

    $('categoryChips')?.addEventListener('click', event => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      selectedCategory = button.dataset.category;
      syncCategoryButtons(); renderListings();
    });
    document.querySelectorAll('.category-card[data-category]').forEach(button => {
      button.addEventListener('click', () => {
        const target = `catalog.html?category=${encodeURIComponent(button.dataset.category)}`;
        window.location.href = target;
      });
    });

    $('catalogSearchForm')?.addEventListener('submit', event => { event.preventDefault(); renderListings(); });
    $('searchInput')?.addEventListener('input', () => { if (page === 'catalog') renderListings(); });
    $('conditionFilter')?.addEventListener('change', renderListings);
    $('sortFilter')?.addEventListener('change', renderListings);
    $('locationCityInput')?.addEventListener('input', () => {
      const city = $('locationCityInput').value.trim();
      fillDistrictOptions('locationDistrictOptions', city, '');
      const validDistricts = ['Все районы', ...(LOCATION_DATA[city] || [])];
      if (!validDistricts.includes($('locationDistrictInput').value)) $('locationDistrictInput').value = 'Все районы';
    });
    $('applyLocation')?.addEventListener('click', applyLocation);
    $('allLocations')?.addEventListener('click', () => {
      $('locationCityInput').value = 'Все города'; $('locationDistrictInput').value = 'Все районы'; applyLocation();
    });
    $('closeLocation')?.addEventListener('click', closeLocationPicker);
    $('locationBackdrop')?.addEventListener('click', event => { if (event.target === $('locationBackdrop')) closeLocationPicker(); });
    $('adCity')?.addEventListener('input', syncAdDistrictOptions);

    $('openCreate')?.addEventListener('click', openCreate);
    $('openCreatePromo')?.addEventListener('click', openCreate);
    $('closeCreate')?.addEventListener('click', closeCreate);
    $('cancelCreate')?.addEventListener('click', closeCreate);
    $('createBackdrop')?.addEventListener('click', event => { if (event.target === $('createBackdrop')) closeCreate(); });
    $('closeDetail')?.addEventListener('click', closeDetail);
    $('detailBackdrop')?.addEventListener('click', event => { if (event.target === $('detailBackdrop')) closeDetail(); });
    $('galleryThumbs')?.addEventListener('click', event => {
      const button = event.target.closest('[data-gallery-index]');
      if (!button || !activeListing) return;
      const photos = activeListing.photos?.length ? activeListing.photos : [asset('car')];
      currentGalleryIndex = Number(button.dataset.galleryIndex);
      $('detailImage').src = photos[currentGalleryIndex];
      document.querySelectorAll('.gallery-thumb').forEach((thumb, index) => thumb.classList.toggle('active', index === currentGalleryIndex));
    });

    $('adPhotos')?.addEventListener('change', async event => {
      const files = [...event.target.files].slice(0, 5);
      pickedPhotos = []; $('photoPreview').innerHTML = '';
      for (const file of files) {
        if (!file.type.startsWith('image/')) continue;
        if (file.size > 12 * 1024 * 1024) { notify('Одно из фото больше 12 МБ и пропущено.'); continue; }
        try {
          const data = await compressImage(file);
          pickedPhotos.push(data);
          const thumb = document.createElement('img'); thumb.src = data; thumb.alt = 'Предпросмотр фото'; $('photoPreview').appendChild(thumb);
        } catch (error) { notify('Не удалось обработать один из файлов изображения.'); }
      }
      if (event.target.files.length > 5) notify('Можно добавить не более пяти фотографий.');
    });

    $('adForm')?.addEventListener('submit', event => {
      event.preventDefault();
      const title = $('adTitle').value.trim();
      const category = $('adCategory').value;
      const price = Number($('adPrice').value);
      const description = $('adDescription').value.trim();
      if (!title || !category || !Number.isFinite(price) || price < 0 || !description) {
        notify('Заполните обязательные поля.'); return;
      }
      const item = {
        id: `user-${Date.now()}`, title, category, price,
        condition: $('adCondition').value,
        city: $('adCity').value.trim() || 'Город не указан',
        district: $('adDistrict').value.trim() || 'Все районы',
        location: $('adDistrict').value.trim() && $('adDistrict').value.trim() !== 'Все районы' ? `${$('adCity').value.trim()}, ${$('adDistrict').value.trim()}` : $('adCity').value.trim(),
        date: 'Только что', seller: $('adSeller').value.trim() || 'Новый продавец',
        phone: $('adPhone').value.trim(), description, specs: [],
        photos: pickedPhotos.length ? [...pickedPhotos] : [asset('car')]
      };
      listings.unshift(item);
      const saved = saveCustomListings();
      selectedCategory = 'Все'; showFavoritesOnly = page === 'favorites' ? true : false;
      if ($('searchInput')) $('searchInput').value = '';
      if ($('conditionFilter')) $('conditionFilter').value = '';
      syncCategoryButtons(); renderListings(); closeCreate();
      if (page === 'favorites') notify(saved ? 'Объявление сохранено. Добавьте его в избранное, чтобы увидеть на этой странице.' : 'Объявление добавлено только до перезагрузки страницы.');
      else notify(saved ? 'Объявление добавлено в демонстрационный каталог.' : 'Объявление добавлено только до перезагрузки страницы.');
      if (page !== 'favorites') $('productGrid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeDetail(); closeCreate(); closeLocationPicker(); }
    });
  }

  const EXCEL_COLUMNS = ['ID', 'Название', 'Цена', 'Категория', 'Состояние', 'Город', 'Район', 'Дата', 'Продавец', 'Телефон', 'Описание', 'Характеристики', 'Фото (путь)'];

  function excelRowsFromListings() {
    return [EXCEL_COLUMNS, ...listings.map(item => {
      const place = splitListingLocation(item);
      const firstPhoto = (item.photos || []).find(photo => typeof photo === 'string' && !photo.startsWith('data:')) || '';
      return [item.id || '', item.title || '', priceValue(item.price), item.category || '', item.condition || '', place.city, place.district, item.date || '', item.seller || '', item.phone || '', item.description || '', (item.specs || []).join(' | '), firstPhoto];
    })];
  }

  function xmlEscape(value) {
    return String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }
  function excelColumnName(index) {
    let name = ''; let number = index + 1;
    while (number > 0) { const rem = (number - 1) % 26; name = String.fromCharCode(65 + rem) + name; number = Math.floor((number - 1) / 26); }
    return name;
  }
  function createSheetXml(rows) {
    const widths = [22, 34, 15, 20, 16, 22, 24, 18, 22, 20, 52, 34, 34];
    const lastCell = `${excelColumnName(Math.max(0, EXCEL_COLUMNS.length - 1))}${rows.length}`;
    const cols = widths.map((width, i) => `<col min="${i + 1}" max="${i + 1}" width="${width}" customWidth="1"/>`).join('');
    const sheetRows = rows.map((row, rowIndex) => {
      const cells = row.map((value, colIndex) => {
        const ref = `${excelColumnName(colIndex)}${rowIndex + 1}`;
        const style = rowIndex === 0 ? ' s="1"' : '';
        if (typeof value === 'number' && Number.isFinite(value)) return `<c r="${ref}"${style}><v>${value}</v></c>`;
        return `<c r="${ref}" t="inlineStr"${style}><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`;
      }).join('');
      return `<row r="${rowIndex + 1}">${cells}</row>`;
    }).join('');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><dimension ref="A1:${lastCell}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="19"/><cols>${cols}</cols><sheetData>${sheetRows}</sheetData><autoFilter ref="A1:${lastCell}"/><pageMargins left="0.25" right="0.25" top="0.5" bottom="0.5" header="0.2" footer="0.2"/></worksheet>`;
  }

  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); table[n] = c >>> 0; }
    return table;
  })();
  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (const byte of bytes) crc = crcTable[(crc ^ byte) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function u16(view, offset, value) { view.setUint16(offset, value, true); }
  function u32(view, offset, value) { view.setUint32(offset, value >>> 0, true); }
  function makeStoredZip(files) {
    const encoder = new TextEncoder();
    const localParts = []; const centralParts = []; let offset = 0;
    for (const [fileName, content] of Object.entries(files)) {
      const name = encoder.encode(fileName); const data = encoder.encode(content); const checksum = crc32(data);
      const local = new Uint8Array(30 + name.length); const lv = new DataView(local.buffer);
      u32(lv, 0, 0x04034b50); u16(lv, 4, 20); u16(lv, 6, 0x0800); u16(lv, 8, 0);
      u16(lv, 10, 0); u16(lv, 12, 0); u32(lv, 14, checksum); u32(lv, 18, data.length); u32(lv, 22, data.length);
      u16(lv, 26, name.length); u16(lv, 28, 0); local.set(name, 30);
      localParts.push(local, data);
      const central = new Uint8Array(46 + name.length); const cv = new DataView(central.buffer);
      u32(cv, 0, 0x02014b50); u16(cv, 4, 0x0314); u16(cv, 6, 20); u16(cv, 8, 0x0800); u16(cv, 10, 0);
      u16(cv, 12, 0); u16(cv, 14, 0); u32(cv, 16, checksum); u32(cv, 20, data.length); u32(cv, 24, data.length);
      u16(cv, 28, name.length); u16(cv, 30, 0); u16(cv, 32, 0); u16(cv, 34, 0); u16(cv, 36, 0); u32(cv, 38, 0); u32(cv, 42, offset);
      central.set(name, 46); centralParts.push(central); offset += local.length + data.length;
    }
    const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    const end = new Uint8Array(22); const ev = new DataView(end.buffer);
    u32(ev, 0, 0x06054b50); u16(ev, 4, 0); u16(ev, 6, 0); u16(ev, 8, centralParts.length); u16(ev, 10, centralParts.length);
    u32(ev, 12, centralSize); u32(ev, 16, offset); u16(ev, 20, 0);
    return new Blob([...localParts, ...centralParts, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  function exportListingsToExcel() {
    const rows = excelRowsFromListings();
    const files = {
      '[Content_Types].xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
      '_rels/.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Объявления" sheetId="1" r:id="rId1"/></sheets></workbook>`,
      'xl/_rels/workbook.xml.rels': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
      'xl/styles.xml': `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="10"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF176B5B"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
      'xl/worksheets/sheet1.xml': createSheetXml(rows)
    };
    const blob = makeStoredZip(files);
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a'); link.href = url;
    link.download = `ryadom-ads-${new Date().toISOString().slice(0, 10)}.xlsx`;
    document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify(`Экспортировано объявлений: ${listings.length}.`);
  }

  async function unzipXlsx(file) {
    const buffer = await file.arrayBuffer(); const view = new DataView(buffer); const bytes = new Uint8Array(buffer);
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('В файле не найден ZIP-каталог Excel.');
    const count = view.getUint16(eocd + 10, true); let pos = view.getUint32(eocd + 16, true); const entries = {};
    const decoder = new TextDecoder('utf-8');
    for (let n = 0; n < count; n++) {
      if (view.getUint32(pos, true) !== 0x02014b50) throw new Error('Повреждён ZIP-каталог Excel.');
      const method = view.getUint16(pos + 10, true), compressedSize = view.getUint32(pos + 20, true);
      const nameLength = view.getUint16(pos + 28, true), extraLength = view.getUint16(pos + 30, true), commentLength = view.getUint16(pos + 32, true);
      const localOffset = view.getUint32(pos + 42, true); const name = decoder.decode(bytes.slice(pos + 46, pos + 46 + nameLength));
      const localNameLength = view.getUint16(localOffset + 26, true), localExtraLength = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + localNameLength + localExtraLength;
      let content = bytes.slice(dataStart, dataStart + compressedSize);
      if (method === 8) {
        if (typeof DecompressionStream === 'undefined') throw new Error('Этот браузер не поддерживает распаковку XLSX. Сохраните лист как CSV и загрузите CSV-файл.');
        const stream = new Blob([content]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        content = new Uint8Array(await new Response(stream).arrayBuffer());
      } else if (method !== 0) throw new Error('Этот тип сжатия XLSX не поддерживается.');
      entries[name] = decoder.decode(content);
      pos += 46 + nameLength + extraLength + commentLength;
    }
    return entries;
  }

  function parseXlsxXmlRows(xml, sharedStrings = []) {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('Не удалось прочитать лист Excel.');
    const rows = [...doc.getElementsByTagName('row')];
    return rows.map(row => {
      const result = [];
      [...row.getElementsByTagName('c')].forEach(cell => {
        const ref = cell.getAttribute('r') || 'A1';
        const letters = ref.match(/[A-Z]+/i)?.[0] || 'A';
        let col = 0; for (const char of letters.toUpperCase()) col = col * 26 + char.charCodeAt(0) - 64; col--;
        const type = cell.getAttribute('t'); let value = '';
        if (type === 'inlineStr') value = [...cell.getElementsByTagName('t')].map(node => node.textContent).join('');
        else {
          const raw = cell.getElementsByTagName('v')[0]?.textContent ?? '';
          if (type === 's') value = sharedStrings[Number(raw)] ?? '';
          else if (type === 'b') value = raw === '1';
          else value = raw;
        }
        result[col] = value;
      });
      return result;
    });
  }

  function parseCsvRows(text) {
    const clean = text.replace(/^\uFEFF/, '');
    const firstLine = clean.split(/\r?\n/, 1)[0] || '';
    const delimiter = firstLine.includes('\t') ? '\t' : (firstLine.split(';').length >= firstLine.split(',').length ? ';' : ',');
    const rows = []; let row = []; let value = ''; let quoted = false;
    for (let i = 0; i < clean.length; i++) {
      const char = clean[i];
      if (char === '"' && quoted && clean[i + 1] === '"') { value += '"'; i++; }
      else if (char === '"') quoted = !quoted;
      else if (char === delimiter && !quoted) { row.push(value); value = ''; }
      else if ((char === '\n' || char === '\r') && !quoted) {
        if (char === '\r' && clean[i + 1] === '\n') i++;
        row.push(value); if (row.some(cell => String(cell).trim())) rows.push(row); row = []; value = '';
      } else value += char;
    }
    row.push(value); if (row.some(cell => String(cell).trim())) rows.push(row);
    return rows;
  }

  function importRowsToListings(rows) {
    if (!rows || rows.length < 2) throw new Error('В таблице нет строк с объявлениями.');
    const headers = rows[0].map(value => String(value ?? '').trim().toLocaleLowerCase('ru'));
    const indexOf = (...names) => headers.findIndex(header => names.some(name => header === name || header.startsWith(name)));
    const column = (row, ...names) => { const index = indexOf(...names); return index >= 0 ? String(row[index] ?? '').trim() : ''; };
    const imported = [];
    rows.slice(1).forEach((row, index) => {
      const title = column(row, 'название', 'title', 'объявление');
      if (!title) return;
      const originalId = column(row, 'id');
      if (originalId.startsWith('demo-')) return;
      const city = column(row, 'город', 'city') || 'Астрахань';
      const district = column(row, 'район', 'district') || 'Все районы';
      const priceText = column(row, 'цена', 'price').replace(/[₽\s]/g, '').replace(',', '.');
      const price = Number(priceText) || 0;
      const category = column(row, 'категория', 'category') || 'Другое';
      const condition = column(row, 'состояние', 'condition') || 'Б/у';
      const photo = column(row, 'фото', 'photo');
      const safePhoto = /^assets\/[a-z0-9_-]+\.(?:webp|jpg|jpeg|png)$/i.test(photo) ? photo : asset('car');
      const specs = column(row, 'характеристики', 'specs').split(/[|;]/).map(value => value.trim()).filter(Boolean);
      const naturalMatch = listings.find(existing => {
        if (!String(existing.id).startsWith('user-')) return false;
        const existingPlace = splitListingLocation(existing);
        return existing.title.toLocaleLowerCase('ru') === title.toLocaleLowerCase('ru') &&
          existingPlace.city.toLocaleLowerCase('ru') === city.toLocaleLowerCase('ru') &&
          existingPlace.district.toLocaleLowerCase('ru') === district.toLocaleLowerCase('ru') &&
          String(existing.category || '').toLocaleLowerCase('ru') === category.toLocaleLowerCase('ru');
      });
      imported.push({
        id: originalId.startsWith('user-') ? originalId : (naturalMatch?.id || `user-import-${Date.now()}-${index}`),
        title, price, category, condition, city, district,
        location: district === 'Все районы' ? city : `${city}, ${district}`,
        date: column(row, 'дата', 'date') || 'Импортировано из Excel',
        seller: column(row, 'продавец', 'seller') || 'Продавец',
        phone: column(row, 'телефон', 'phone'),
        description: column(row, 'описание', 'description') || 'Описание не указано.',
        specs, photos: [safePhoto]
      });
    });
    if (!imported.length) throw new Error('Не найдено объявлений для импорта. Проверьте столбец «Название» и удалите пустые строки.');
    const existing = new Map(listings.filter(item => String(item.id).startsWith('user-')).map(item => [item.id, item]));
    imported.forEach(item => existing.set(item.id, item));
    listings = [...existing.values(), ...demoListings];
    if (!saveCustomListings()) throw new Error('Не удалось сохранить импортированные данные в браузере.');
    return imported.length;
  }

  async function handleExcelImport(file) {
    if (!file) return;
    let rows;
    const fileName = file.name.toLowerCase();
    if (fileName.endsWith('.csv')) rows = parseCsvRows(await file.text());
    else if (fileName.endsWith('.xlsx')) {
      const entries = await unzipXlsx(file);
      const sheetPath = Object.keys(entries).find(path => /^xl\/worksheets\/sheet\d+\.xml$/i.test(path));
      if (!sheetPath) throw new Error('В книге не найден лист с объявлениями.');
      let shared = [];
      if (entries['xl/sharedStrings.xml']) {
        const sharedDoc = new DOMParser().parseFromString(entries['xl/sharedStrings.xml'], 'application/xml');
        shared = [...sharedDoc.getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(node => node.textContent).join(''));
      }
      rows = parseXlsxXmlRows(entries[sheetPath], shared);
    } else throw new Error('Поддерживаются файлы .xlsx и .csv.');
    const count = importRowsToListings(rows);
    renderListings(); refreshDataPage();
    notify(`Импортировано или обновлено объявлений: ${count}.`);
  }

  function refreshDataPage() {
    if (page !== 'data') return;
    const total = $('dataTotal'); if (total) total.textContent = listings.length;
    const custom = $('dataCustom'); if (custom) custom.textContent = listings.filter(item => String(item.id).startsWith('user-')).length;
    const body = $('dataPreview');
    if (body) {
      body.innerHTML = listings.slice(0, 8).map(item => `<tr><td>${escapeHTML(item.title)}</td><td>${money(item.price)}</td><td>${escapeHTML(item.category)}</td><td>${escapeHTML(displayLocation(item))}</td></tr>`).join('');
    }
  }

  function initDataPage() {
    if (page !== 'data') return;
    $('exportExcel')?.addEventListener('click', exportListingsToExcel);
    $('importExcel')?.addEventListener('change', async event => {
      try { await handleExcelImport(event.target.files?.[0]); }
      catch (error) { notify(error.message || 'Не удалось импортировать файл.'); }
      event.target.value = '';
    });
    refreshDataPage();
  }

  function initPageState() {
    if ($('searchInput') && params.has('q')) $('searchInput').value = params.get('q');
    if (page === 'catalog' && params.has('category')) selectedCategory = params.get('category');
    syncCategoryButtons();
  }

  injectOverlays();
  loadSavedData();
  initPageState();
  setupLocationButton();
  bindEvents();
  renderListings();
  initDataPage();
})();
