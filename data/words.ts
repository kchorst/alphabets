// data/words.ts
// This file contains all words for each alphabet, categorized by the starting letter.

// Example structure for a word:
// { word: string, pronunciation: string, definition: string }

export const allWords = {
  // Armenian Words
  'armenian': {
    'Ա': [ // Mapped to uppercase for consistency
      { word: 'արև', pronunciation: 'arev', definition: 'sun' },
      { word: 'առյուծ', pronunciation: 'arryuts', definition: 'lion' },
    ],
    'ա': [
      { word: 'արև', pronunciation: 'arev', definition: 'sun' },
      { word: 'առյուծ', pronunciation: 'arryuts', definition: 'lion' },
    ],
    'Բ': [
      { word: 'բարև', pronunciation: 'barev', definition: 'hello' },
      { word: 'բույս', pronunciation: 'buys', definition: 'plant' },
    ],
    'բ': [
      { word: 'բարև', pronunciation: 'barev', definition: 'hello' },
      { word: 'բույս', pronunciation: 'buys', definition: 'plant' },
    ],
    'Գ': [
      { word: 'գիրք', pronunciation: 'girk', definition: 'book' },
      { word: 'գետ', pronunciation: 'get', definition: 'river' },
    ],
    'գ': [
      { word: 'գիրք', pronunciation: 'girk', definition: 'book' },
      { word: 'գետ', pronunciation: 'get', definition: 'river' },
    ],
    'Դ': [
      { word: 'դուռ', pronunciation: 'durr', definition: 'door' },
      { word: 'դեղձ', pronunciation: 'deghdz', definition: 'peach' },
    ],
    'դ': [
      { word: 'դուռ', pronunciation: 'durr', definition: 'door' },
      { word: 'դեղձ', pronunciation: 'deghdz', definition: 'peach' },
    ],
    'Ե': [
      { word: 'երազ', pronunciation: 'yeraz', definition: 'dream' },
      { word: 'երգ', pronunciation: 'yerg', definition: 'song' },
    ],
    'ե': [
      { word: 'երազ', pronunciation: 'yeraz', definition: 'dream' },
      { word: 'երգ', pronunciation: 'yerg', definition: 'song' },
    ],
    'Զ': [
      { word: 'զարդ', pronunciation: 'zard', definition: 'jewelry' },
      { word: 'զանգ', pronunciation: 'zang', definition: 'bell' },
    ],
    'զ': [
      { word: 'զարդ', pronunciation: 'zard', definition: 'jewelry' },
      { word: 'զանգ', pronunciation: 'zang', definition: 'bell' },
    ],
    'Է': [
      { word: 'էջ', pronunciation: 'ej', definition: 'page' },
      { word: 'էշ', pronunciation: 'esh', definition: 'donkey' },
    ],
    'է': [
      { word: 'էջ', pronunciation: 'ej', definition: 'page' },
      { word: 'էշ', pronunciation: 'esh', definition: 'donkey' },
    ],
    'Ը': [
      { word: 'ըմպելիք', pronunciation: 'ympeliq', definition: 'drink' },
      { word: 'ընկեր', pronunciation: 'ynker', definition: 'friend' },
    ],
    'ը': [
      { word: 'ըմպելիք', pronunciation: 'ympeliq', definition: 'drink' },
      { word: 'ընկեր', pronunciation: 'ynker', definition: 'friend' },
    ],
    'Թ': [
      { word: 'թիթեռ', pronunciation: 'titer', definition: 'butterfly' },
      { word: 'թուփ', pronunciation: 'tup', definition: 'bush' },
    ],
    'թ': [
      { word: 'թիթեռ', pronunciation: 'titer', definition: 'butterfly' },
      { word: 'թուփ', pronunciation: 'tup', definition: 'bush' },
    ],
    'Ժ': [
      { word: 'ժամ', pronunciation: 'zham', definition: 'hour/time' },
      { word: 'ժպիտ', pronunciation: 'zhepit', definition: 'smile' },
    ],
    'ժ': [
      { word: 'ժամ', pronunciation: 'zham', definition: 'hour/time' },
      { word: 'ժպիտ', pronunciation: 'zhepit', definition: 'smile' },
    ],
    'Ի': [
      { word: 'իմաստ', pronunciation: 'imast', definition: 'meaning' },
      { word: 'ինքնաթիռ', pronunciation: 'inknatir', definition: 'airplane' },
    ],
    'ի': [
      { word: 'իմաստ', pronunciation: 'imast', definition: 'meaning' },
      { word: 'ինքնաթիռ', pronunciation: 'inknatir', definition: 'airplane' },
    ],
    'Լ': [
      { word: 'լույս', pronunciation: 'luys', definition: 'light' },
      { word: 'լեռ', pronunciation: 'lerr', definition: 'mountain' },
    ],
    'լ': [
      { word: 'լույս', pronunciation: 'luys', definition: 'light' },
      { word: 'լեռ', pronunciation: 'lerr', definition: 'mountain' },
    ],
    'Խ': [
      { word: 'խնձոր', pronunciation: 'khndzor', definition: 'apple' },
      { word: 'խաղ', pronunciation: 'khagh', definition: 'game' },
    ],
    'խ': [
      { word: 'խնձոր', pronunciation: 'khndzor', definition: 'apple' },
      { word: 'խաղ', pronunciation: 'khagh', definition: 'game' },
    ],
    'Ծ': [
      { word: 'ծառ', pronunciation: 'tsarr', definition: 'tree' },
      { word: 'ծաղիկ', pronunciation: 'tsaghik', definition: 'flower' },
    ],
    'ծ': [
      { word: 'ծառ', pronunciation: 'tsarr', definition: 'tree' },
      { word: 'ծաղիկ', pronunciation: 'tsaghik', definition: 'flower' },
    ],
    'Կ': [
      { word: 'կատու', pronunciation: 'katu', definition: 'cat' },
      { word: 'կրակ', pronunciation: 'krak', definition: 'fire' },
    ],
    'կ': [
      { word: 'կատու', pronunciation: 'katu', definition: 'cat' },
      { word: 'կրակ', pronunciation: 'krak', definition: 'fire' },
    ],
    'Հ': [
      { word: 'հաց', pronunciation: 'hats', definition: 'bread' },
      { word: 'համբույր', pronunciation: 'hambuyr', definition: 'kiss' },
    ],
    'հ': [
      { word: 'հաց', pronunciation: 'hats', definition: 'bread' },
      { word: 'համբույր', pronunciation: 'hambuyr', definition: 'kiss' },
    ],
    'Ձ': [
      { word: 'ձուկ', pronunciation: 'dzuk', definition: 'fish' },
      { word: 'ձեռք', pronunciation: 'dzerrk', definition: 'hand' },
    ],
    'ձ': [
      { word: 'ձուկ', pronunciation: 'dzuk', definition: 'fish' },
      { word: 'ձեռք', pronunciation: 'dzerrk', definition: 'hand' },
    ],
    'Ղ': [
      { word: 'ղողանջ', pronunciation: 'ghoghanj', definition: 'chime' },
      { word: 'ղեկ', pronunciation: 'ghek', definition: 'steering wheel' },
    ],
    'ղ': [
      { word: 'ղողանջ', pronunciation: 'ghoghanj', definition: 'chime' },
      { word: 'ղեկ', pronunciation: 'ghek', definition: 'steering wheel' },
    ],
    'Ճ': [
      { word: 'ճանապարհ', pronunciation: 'chanaparh', definition: 'road' },
      { word: 'ճաշ', pronunciation: 'chash', definition: 'lunch' },
    ],
    'ճ': [
      { word: 'ճանապարհ', pronunciation: 'chanaparh', definition: 'road' },
      { word: 'ճաշ', pronunciation: 'chash', definition: 'lunch' },
    ],
    'Մ': [
      { word: 'մայր', pronunciation: 'mayr', definition: 'mother' },
      { word: 'մուկ', pronunciation: 'muk', definition: 'mouse' },
    ],
    'մ': [
      { word: 'մայր', pronunciation: 'mayr', definition: 'mother' },
      { word: 'մուկ', pronunciation: 'muk', definition: 'mouse' },
    ],
    'Յ': [
      { word: 'յոթ', pronunciation: 'yot', definition: 'seven' },
      { word: 'յուղ', pronunciation: 'yugh', definition: 'oil' },
    ],
    'յ': [
      { word: 'յոթ', pronunciation: 'yot', definition: 'seven' },
      { word: 'յուղ', pronunciation: 'yugh', definition: 'oil' },
    ],
    'Ն': [
      { word: 'նավ', pronunciation: 'nav', definition: 'ship' },
      { word: 'նուշ', pronunciation: 'nush', definition: 'almond' },
    ],
    'ն': [
      { word: 'նավ', pronunciation: 'nav', definition: 'ship' },
      { word: 'նուշ', pronunciation: 'nush', definition: 'almond' },
    ],
    'Շ': [
      { word: 'շուն', pronunciation: 'shun', definition: 'dog' },
      { word: 'շուկա', pronunciation: 'shuka', definition: 'market' },
    ],
    'շ': [
      { word: 'շուն', pronunciation: 'shun', definition: 'dog' },
      { word: 'շուկա', pronunciation: 'shuka', definition: 'market' },
    ],
    'Ո': [
      { word: 'ոսկի', pronunciation: 'voski', definition: 'gold' },
      { word: 'որս', pronunciation: 'vors', definition: 'hunt' },
    ],
    'ո': [
      { word: 'ոսկի', pronunciation: 'voski', definition: 'gold' },
      { word: 'որս', pronunciation: 'vors', definition: 'hunt' },
    ],
    'Չ': [
      { word: 'չորս', pronunciation: 'chors', definition: 'four' },
      { word: 'չիպ', pronunciation: 'chip', definition: 'chip' },
    ],
    'չ': [
      { word: 'չորս', pronunciation: 'chors', definition: 'four' },
      { word: 'չիպ', pronunciation: 'chip', definition: 'chip' },
    ],
    'Պ': [
      { word: 'պատ', pronunciation: 'pat', definition: 'wall' },
      { word: 'պահարան', pronunciation: 'paharhan', definition: 'cupboard' },
    ],
    'պ': [
      { word: 'պատ', pronunciation: 'pat', definition: 'wall' },
      { word: 'պահարան', pronunciation: 'paharhan', definition: 'cupboard' },
    ],
    'Ջ': [
      { word: 'ջուր', pronunciation: 'jur', definition: 'water' },
      { word: 'ջայլամ', pronunciation: 'jaylam', definition: 'ostrich' },
    ],
    'ջ': [
      { word: 'ջուր', pronunciation: 'jur', definition: 'water' },
      { word: 'ջայլամ', pronunciation: 'jaylam', definition: 'ostrich' },
    ],
    'Ռ': [
      { word: 'ռումբ', pronunciation: 'rumb', definition: 'bomb' },
      { word: 'ռազմիկ', pronunciation: 'razmik', definition: 'warrior' },
    ],
    'ռ': [
      { word: 'ռումբ', pronunciation: 'rumb', definition: 'bomb' },
      { word: 'ռազմիկ', pronunciation: 'razmik', definition: 'warrior' },
    ],
    'Ս': [
      { word: 'սեղան', pronunciation: 'seghan', definition: 'table' },
      { word: 'սիրտ', pronunciation: 'sirt', definition: 'heart' },
    ],
    'ս': [
      { word: 'սեղան', pronunciation: 'seghan', definition: 'table' },
      { word: 'սիրտ', pronunciation: 'sirt', definition: 'heart' },
    ],
    'Վ': [
      { word: 'վարդ', pronunciation: 'vard', definition: 'rose' },
      { word: 'վագր', pronunciation: 'vaghr', definition: 'tiger' },
    ],
    'վ': [
      { word: 'վարդ', pronunciation: 'vard', definition: 'rose' },
      { word: 'վագր', pronunciation: 'vaghr', definition: 'tiger' },
    ],
    'Տ': [
      { word: 'տուն', pronunciation: 'tun', definition: 'house' },
      { word: 'տերև', pronunciation: 'terev', definition: 'leaf' },
    ],
    'տ': [
      { word: 'տուն', pronunciation: 'tun', definition: 'house' },
      { word: 'տերև', pronunciation: 'terev', definition: 'leaf' },
    ],
    'Ր': [
      { word: 'րոպե', pronunciation: 'rope', definition: 'minute' },
      { word: 'րոճիկ', pronunciation: 'rochick', definition: 'salary' },
    ],
    'ր': [
      { word: 'րոպե', pronunciation: 'rope', definition: 'minute' },
      { word: 'րոճիկ', pronunciation: 'rochick', definition: 'salary' },
    ],
    'Ց': [
      { word: 'ցուլ', pronunciation: 'tsul', definition: 'bull' },
      { word: 'ցախավել', pronunciation: 'tsakhavel', definition: 'broom' },
    ],
    'ց': [
      { word: 'ցուլ', pronunciation: 'tsul', definition: 'bull' },
      { word: 'ցախավել', pronunciation: 'tsakhavel', definition: 'broom' },
    ],
    'Ու': [
      { word: 'ուսանող', pronunciation: 'usanogh', definition: 'student' },
      { word: 'ուրախ', pronunciation: 'urakh', definition: 'happy' },
    ],
    'ու': [
      { word: 'ուսանող', pronunciation: 'usanogh', definition: 'student' },
      { word: 'ուրախ', pronunciation: 'urakh', definition: 'happy' },
    ],
    'Փ': [
      { word: 'փիղ', pronunciation: 'pigh', definition: 'elephant' },
      { word: 'փողոց', pronunciation: 'poghots', definition: 'street' },
    ],
    'փ': [
      { word: 'փիղ', pronunciation: 'pigh', definition: 'elephant' },
      { word: 'փողոց', pronunciation: 'poghots', definition: 'street' },
    ],
    'Ք': [
      { word: 'քար', pronunciation: 'kar', definition: 'stone' },
      { word: 'քաղաք', pronunciation: 'kaghak', definition: 'city' },
    ],
    'ք': [
      { word: 'քար', pronunciation: 'kar', definition: 'stone' },
      { word: 'քաղաք', pronunciation: 'kaghak', definition: 'city' },
    ],
    'Օ': [
      { word: 'օր', pronunciation: 'or', definition: 'day' },
      { word: 'օդ', pronunciation: 'od', definition: 'air' },
    ],
    'օ': [
      { word: 'օր', pronunciation: 'or', definition: 'day' },
      { word: 'օդ', pronunciation: 'od', definition: 'air' },
    ],
    'Ֆ': [
      { word: 'ֆիլմ', pronunciation: 'film', definition: 'film' },
      { word: 'ֆերմա', pronunciation: 'ferma', definition: 'farm' },
    ],
    'ֆ': [
      { word: 'ֆիլմ', pronunciation: 'film', definition: 'film' },
      { word: 'ֆերմա', pronunciation: 'ferma', definition: 'farm' },
    ],
  },
  // Cyrillic Words (Russian)
  'cyrillic': {
    'А': [
      { word: 'Арбуз', pronunciation: 'Arbuz', definition: 'Watermelon' },
      { word: 'Автомобиль', pronunciation: 'Avtomobil', definition: 'Car' },
    ],
    'а': [
      { word: 'Арбуз', pronunciation: 'Arbuz', definition: 'Watermelon' },
      { word: 'Автомобиль', pronunciation: 'Avtomobil', definition: 'Car' },
    ],
    'Б': [
      { word: 'Белка', pronunciation: 'Belka', definition: 'Squirrel' },
      { word: 'Банан', pronunciation: 'Banan', definition: 'Banana' },
    ],
    'б': [
      { word: 'Белка', pronunciation: 'Belka', definition: 'Squirrel' },
      { word: 'Банан', pronunciation: 'Banan', definition: 'Banana' },
    ],
    'В': [
      { word: 'Вода', pronunciation: 'Voda', definition: 'Water' },
      { word: 'Волк', pronunciation: 'Volk', definition: 'Wolf' },
    ],
    'в': [
      { word: 'Вода', pronunciation: 'Voda', definition: 'Water' },
      { word: 'Волк', pronunciation: 'Volk', definition: 'Wolf' },
    ],
    'Г': [
      { word: 'Город', pronunciation: 'Gorod', definition: 'City' },
      { word: 'Гриб', pronunciation: 'Grib', definition: 'Mushroom' },
    ],
    'г': [
      { word: 'Город', pronunciation: 'Gorod', definition: 'City' },
      { word: 'Гриб', pronunciation: 'Grib', definition: 'Mushroom' },
    ],
    'Д': [
      { word: 'Дом', pronunciation: 'Dom', definition: 'House' },
      { word: 'Деньги', pronunciation: 'Dengi', definition: 'Money' },
    ],
    'д': [
      { word: 'Дом', pronunciation: 'Dom', definition: 'House' },
      { word: 'Деньги', pronunciation: 'Dengi', definition: 'Money' },
    ],
    'Е': [
      { word: 'Еда', pronunciation: 'Yeda', definition: 'Food' },
      { word: 'Еж', pronunciation: 'Yezh', definition: 'Hedgehog' },
    ],
    'е': [
      { word: 'Еда', pronunciation: 'Yeda', definition: 'Food' },
      { word: 'Еж', pronunciation: 'Yezh', definition: 'Hedgehog' },
    ],
    'Ё': [
      { word: 'Ёлка', pronunciation: 'Yolka', definition: 'Fir tree' },
      { word: 'Ёж', pronunciation: 'Yozh', definition: 'Hedgehog' },
    ],
    'ё': [
      { word: 'Ёлка', pronunciation: 'Yolka', definition: 'Fir tree' },
      { word: 'Ёж', pronunciation: 'Yozh', definition: 'Hedgehog' },
    ],
    'Ж': [
      { word: 'Жук', pronunciation: 'Zhuk', definition: 'Beetle' },
      { word: 'Жизнь', pronunciation: 'Zhizn', definition: 'Life' },
    ],
    'ж': [
      { word: 'Жук', pronunciation: 'Zhuk', definition: 'Beetle' },
      { word: 'Жизнь', pronunciation: 'Zhizn', definition: 'Life' },
    ],
    'З': [
      { word: 'Заяц', pronunciation: 'Zayats', definition: 'Hare' },
      { word: 'Звезда', pronunciation: 'Zvezda', definition: 'Star' },
    ],
    'з': [
      { word: 'Заяц', pronunciation: 'Zayats', definition: 'Hare' },
      { word: 'Звезда', pronunciation: 'Zvezda', definition: 'Star' },
    ],
    'И': [
      { word: 'Игра', pronunciation: 'Igra', definition: 'Game' },
      { word: 'Игла', pronunciation: 'Igla', definition: 'Needle' },
    ],
    'и': [
      { word: 'Игра', pronunciation: 'Igra', definition: 'Game' },
      { word: 'Игла', pronunciation: 'Igla', definition: 'Needle' },
    ],
    'Й': [
      { word: 'Йогурт', pronunciation: 'Yogurt', definition: 'Yogurt' },
      { word: 'Йод', pronunciation: 'Yod', definition: 'Iodine' },
    ],
    'й': [
      { word: 'Йогурт', pronunciation: 'Yogurt', definition: 'Yogurt' },
      { word: 'Йод', pronunciation: 'Yod', definition: 'Iodine' },
    ],
    'К': [
      { word: 'Книга', pronunciation: 'Kniga', definition: 'Book' },
      { word: 'Кошка', pronunciation: 'Koshka', definition: 'Cat' },
    ],
    'к': [
      { word: 'Книга', pronunciation: 'Kniga', definition: 'Book' },
      { word: 'Кошка', pronunciation: 'Koshka', definition: 'Cat' },
    ],
    'Л': [
      { word: 'Лес', pronunciation: 'Les', definition: 'Forest' },
      { word: 'Лиса', pronunciation: 'Lisa', definition: 'Fox' },
    ],
    'л': [
      { word: 'Лес', pronunciation: 'Les', definition: 'Forest' },
      { word: 'Лиса', pronunciation: 'Lisa', definition: 'Fox' },
    ],
    'М': [
      { word: 'Мама', pronunciation: 'Mama', definition: 'Mother' },
      { word: 'Море', pronunciation: 'More', definition: 'Sea' },
    ],
    'м': [
      { word: 'Мама', pronunciation: 'Mama', definition: 'Mother' },
      { word: 'Море', pronunciation: 'More', definition: 'Sea' },
    ],
    'Н': [
      { word: 'Ночь', pronunciation: 'Noch', definition: 'Night' },
      { word: 'Нога', pronunciation: 'Noga', definition: 'Leg' },
    ],
    'н': [
      { word: 'Ночь', pronunciation: 'Noch', definition: 'Night' },
      { word: 'Нога', pronunciation: 'Noga', definition: 'Leg' },
    ],
    'О': [
      { word: 'Окно', pronunciation: 'Okno', definition: 'Window' },
      { word: 'Олень', pronunciation: 'Olen', definition: 'Deer' },
    ],
    'о': [
      { word: 'Окно', pronunciation: 'Okno', definition: 'Window' },
      { word: 'Олень', pronunciation: 'Olen', definition: 'Deer' },
    ],
    'П': [
      { word: 'Птица', pronunciation: 'Ptitsa', definition: 'Bird' },
      { word: 'Папа', pronunciation: 'Papa', definition: 'Father' },
    ],
    'п': [
      { word: 'Птица', pronunciation: 'Ptitsa', definition: 'Bird' },
      { word: 'Папа', pronunciation: 'Papa', definition: 'Father' },
    ],
    'Р': [
      { word: 'Река', pronunciation: 'Reka', definition: 'River' },
      { word: 'Рука', pronunciation: 'Ruka', definition: 'Hand' },
    ],
    'р': [
      { word: 'Река', pronunciation: 'Reka', definition: 'River' },
      { word: 'Рука', pronunciation: 'Ruka', definition: 'Hand' },
    ],
    'С': [
      { word: 'Солнце', pronunciation: 'Solntse', definition: 'Sun' },
      { word: 'Стул', pronunciation: 'Stul', definition: 'Chair' },
    ],
    'с': [
      { word: 'Солнце', pronunciation: 'Solntse', definition: 'Sun' },
      { word: 'Стул', pronunciation: 'Stul', definition: 'Chair' },
    ],
    'Т': [
      { word: 'Трава', pronunciation: 'Trava', definition: 'Grass' },
      { word: 'Телефон', pronunciation: 'Telefon', definition: 'Telephone' },
    ],
    'т': [
      { word: 'Трава', pronunciation: 'Trava', definition: 'Grass' },
      { word: 'Телефон', pronunciation: 'Telefon', definition: 'Telephone' },
    ],
    'У': [
      { word: 'Утро', pronunciation: 'Utro', definition: 'Morning' },
      { word: 'Ухо', pronunciation: 'Ukho', definition: 'Ear' },
    ],
    'у': [
      { word: 'Утро', pronunciation: 'Utro', definition: 'Morning' },
      { word: 'Ухо', pronunciation: 'Ukho', definition: 'Ear' },
    ],
    'Ф': [
      { word: 'Флаг', pronunciation: 'Flag', definition: 'Flag' },
      { word: 'Фрукт', pronunciation: 'Frukt', definition: 'Fruit' },
    ],
    'ф': [
      { word: 'Флаг', pronunciation: 'Flag', definition: 'Flag' },
      { word: 'Фрукт', pronunciation: 'Frukt', definition: 'Fruit' },
    ],
    'Х': [
      { word: 'Хлеб', pronunciation: 'Khleb', definition: 'Bread' },
      { word: 'Холод', pronunciation: 'Kholod', definition: 'Cold' },
    ],
    'х': [
      { word: 'Хлеб', pronunciation: 'Khleb', definition: 'Bread' },
      { word: 'Холод', pronunciation: 'Kholod', definition: 'Cold' },
    ],
    'Ц': [
      { word: 'Цветок', pronunciation: 'Tsvetok', definition: 'Flower' },
      { word: 'Цель', pronunciation: 'Tsel', definition: 'Goal' },
    ],
    'ц': [
      { word: 'Цветок', pronunciation: 'Tsvetok', definition: 'Flower' },
      { word: 'Цель', pronunciation: 'Tsel', definition: 'Goal' },
    ],
    'Ч': [
      { word: 'Часы', pronunciation: 'Chasy', definition: 'Clock/Watch' },
      { word: 'Чай', pronunciation: 'Chay', definition: 'Tea' },
    ],
    'ч': [
      { word: 'Часы', pronunciation: 'Chasy', definition: 'Clock/Watch' },
      { word: 'Чай', pronunciation: 'Chay', definition: 'Tea' },
    ],
    'Ш': [
      { word: 'Шарф', pronunciation: 'Sharf', definition: 'Scarf' },
      { word: 'Школа', pronunciation: 'Shkola', definition: 'School' },
    ],
    'ш': [
      { word: 'Шарф', pronunciation: 'Sharf', definition: 'Scarf' },
      { word: 'Школа', pronunciation: 'Shkola', definition: 'School' },
    ],
    'Щ': [
      { word: 'Щетка', pronunciation: 'Shchyotka', definition: 'Brush' },
      { word: 'Щенок', pronunciation: 'Shchenok', definition: 'Puppy' },
    ],
    'щ': [
      { word: 'Щетка', pronunciation: 'Shchyotka', definition: 'Brush' },
      { word: 'Щенок', pronunciation: 'Shchenok', definition: 'Puppy' },
    ],
    'Ъ': [
      { word: 'Объект', pronunciation: 'Obyekt', definition: 'Object' },
      { word: 'Подъезд', pronunciation: 'Podyezd', definition: 'Entrance' },
    ],
    'ъ': [
      { word: 'Объект', pronunciation: 'Obyekt', definition: 'Object' },
      { word: 'Подъезд', pronunciation: 'Podyezd', definition: 'Entrance' },
    ],
    'Ы': [
      { word: 'Мышь', pronunciation: 'Mysh', definition: 'Mouse' },
      { word: 'Рыба', pronunciation: 'Ryba', definition: 'Fish' },
    ],
    'ы': [
      { word: 'Мышь', pronunciation: 'Mysh', definition: 'Mouse' },
      { word: 'Рыба', pronunciation: 'Ryba', definition: 'Fish' },
    ],
    'Ь': [
      { word: 'Медведь', pronunciation: 'Medved', definition: 'Bear' },
      { word: 'Дверь', pronunciation: 'Dver', definition: 'Door' },
    ],
    'ь': [
      { word: 'Медведь', pronunciation: 'Medved', definition: 'Bear' },
      { word: 'Дверь', pronunciation: 'Dver', definition: 'Door' },
    ],
    'Э': [
      { word: 'Эхо', pronunciation: 'Ekho', definition: 'Echo' },
      { word: 'Электричество', pronunciation: 'Elektrichestvo', definition: 'Electricity' },
    ],
    'э': [
      { word: 'Эхо', pronunciation: 'Ekho', definition: 'Echo' },
      { word: 'Электричество', pronunciation: 'Elektrichestvo', definition: 'Electricity' },
    ],
    'Ю': [
      { word: 'Юбка', pronunciation: 'Yubka', definition: 'Skirt' },
      { word: 'Юг', pronunciation: 'Yug', definition: 'South' },
    ],
    'ю': [
      { word: 'Юбка', pronunciation: 'Yubka', definition: 'Skirt' },
      { word: 'Юг', pronunciation: 'Yug', definition: 'South' },
    ],
    'Я': [
      { word: 'Яблоко', pronunciation: 'Yabloko', definition: 'Apple' },
      { word: 'Язык', pronunciation: 'Yazyk', definition: 'Language/Tongue' },
    ],
    'я': [
      { word: 'Яблоко', pronunciation: 'Yabloko', definition: 'Apple' },
      { word: 'Язык', pronunciation: 'Yazyk', definition: 'Language/Tongue' },
    ],
  },
  // Georgian Words
  'georgian': {
    'ა': [
      { word: 'ალუბალი', pronunciation: 'alubali', definition: 'cherry' },
      { word: 'ავტომობილი', pronunciation: 'avtomobili', definition: 'car' },
    ],
    'ბ': [
      { word: 'ბურთი', pronunciation: 'burti', definition: 'ball' },
      { word: 'ბაღი', pronunciation: 'baghi', definition: 'garden' },
    ],
    'გ': [
      { word: 'გველი', pronunciation: 'gveli', definition: 'snake' },
      { word: 'გემი', pronunciation: 'gemi', definition: 'ship' },
    ],
    'დ': [
      { word: 'დედა', pronunciation: 'deda', definition: 'mother' },
      { word: 'დრო', pronunciation: 'dro', definition: 'time' },
    ],
    'ე': [
      { word: 'ენა', pronunciation: 'ena', definition: 'tongue/language' },
      { word: 'ეთიოპია', pronunciation: 'etiopia', definition: 'Ethiopia' },
    ],
    'ვ': [
      { word: 'ვაშლი', pronunciation: 'vashli', definition: 'apple' },
      { word: 'ვეფხვი', pronunciation: 'vepkhvi', definition: 'tiger' },
    ],
    'ზ': [
      { word: 'ზღვა', pronunciation: 'zghva', definition: 'sea' },
      { word: 'ზამთარი', pronunciation: 'zamtaari', definition: 'winter' },
    ],
    'თ': [
      { word: 'თოვლი', pronunciation: 'tovli', definition: 'snow' },
      { word: 'თევზი', pronunciation: 'tevzi', definition: 'fish' },
    ],
    'ი': [
      { word: 'ივლისი', pronunciation: 'ivlisi', definition: 'July' },
      { word: 'ისტორია', pronunciation: 'istoria', definition: 'history' },
    ],
    'კ': [
      { word: 'კატა', pronunciation: 'kata', definition: 'cat' },
      { word: 'კარი', pronunciation: 'kari', definition: 'door' },
    ],
    'ლ': [
      { word: 'ლომი', pronunciation: 'lomi', definition: 'lion' },
      { word: 'ლოკოკინა', pronunciation: 'lokokina', definition: 'snail' },
    ],
    'მ': [
      { word: 'მზე', pronunciation: 'mze', definition: 'sun' },
      { word: 'მთვარე', pronunciation: 'mtvare', definition: 'moon' },
    ],
    'ნ': [
      { word: 'ნერვი', pronunciation: 'nervi', definition: 'nerve' },
      { word: 'ნესვი', pronunciation: 'nesvi', definition: 'melon' },
    ],
    'ო': [
      { word: 'ოქრო', pronunciation: 'okro', definition: 'gold' },
      { word: 'ოჯახი', pronunciation: 'ojakhi', definition: 'family' },
    ],
    'პ': [
      { word: 'პური', pronunciation: 'puri', definition: 'bread' },
      { word: 'პეპელა', pronunciation: 'pepela', definition: 'butterfly' },
    ],
    'ჟ': [
      { word: 'ჟოლო', pronunciation: 'zholo', definition: 'raspberry' },
      { word: 'ჟირაფი', pronunciation: 'zirafi', definition: 'giraffe' },
    ],
    'რ': [
      { word: 'რუკა', pronunciation: 'ruka', definition: 'map' },
      { word: 'რძე', pronunciation: 'rdze', definition: 'milk' },
    ],
    'ს': [
      { word: 'სახლი', pronunciation: 'sakhli', definition: 'house' },
      { word: 'საზამთრო', pronunciation: 'sazamtro', definition: 'watermelon' },
    ],
    'ტ': [
      { word: 'ტბა', pronunciation: 'tba', definition: 'lake' },
      { word: 'ტორტი', pronunciation: 'torti', definition: 'cake' },
    ],
    'უ': [
      { word: 'უდაბნო', pronunciation: 'udabno', definition: 'desert' },
      { word: 'უნივერსიტეტი', pronunciation: 'universiteti', definition: 'university' },
    ],
    'ფ': [
      { word: 'ფული', pronunciation: 'puli', definition: 'money' },
      { word: 'ფანჯარა', pronunciation: 'panjara', definition: 'window' },
    ],
    'ქ': [
      { word: 'ქალაქი', pronunciation: 'kalaki', definition: 'city' },
      { word: 'ქარი', pronunciation: 'kari', definition: 'wind' },
    ],
    'ღ': [
      { word: 'ღამე', pronunciation: 'ghame', definition: 'night' },
      { word: 'ღორი', pronunciation: 'ghori', definition: 'pig' },
    ],
    'ყ': [
      { word: 'ყველი', pronunciation: 'yveli', definition: 'cheese' },
      { word: 'ყური', pronunciation: 'yuri', definition: 'ear' },
    ],
    'შ': [
      { word: 'შაქარი', pronunciation: 'shakari', definition: 'sugar' },
      { word: 'შემოდგომა', pronunciation: 'shemodgoma', definition: 'autumn' },
    ],
    'ჩ': [
      { word: 'ჩიტი', pronunciation: 'chiti', definition: 'bird' },
      { word: 'ჩაი', pronunciation: 'chai', definition: 'tea' },
    ],
    'ც': [
      { word: 'ცხვარი', pronunciation: 'tskhvari', definition: 'sheep' },
      { word: 'ციხე', pronunciation: 'tsikhe', definition: 'castle' },
    ],
    'ძ': [
      { word: 'ძაღლი', pronunciation: 'dzaghli', definition: 'dog' },
      { word: 'ძროხა', pronunciation: 'dzrokha', definition: 'cow' },
    ],
    'წ': [
      { word: 'წერილი', pronunciation: 'tserili', definition: 'letter' },
      { word: 'წყალი', pronunciation: 'tskali', definition: 'water' },
    ],
    'ჭ': [
      { word: 'ჭიქა', pronunciation: 'chika', definition: 'glass' },
      { word: 'ჭია', pronunciation: 'chia', definition: 'worm' },
    ],
    'ხ': [
      { word: 'ხე', pronunciation: 'khe', definition: 'tree' },
      { word: 'ხვալ', pronunciation: 'khval', definition: 'tomorrow' },
    ],
    'ჯ': [
      { word: 'ჯოხი', pronunciation: 'jokhi', definition: 'stick' },
      { word: 'ჯიბე', pronunciation: 'jibe', definition: 'pocket' },
    ],
    'ჰ': [
      { word: 'ჰაერი', pronunciation: 'haeri', definition: 'air' },
      { word: 'ჰიდროპլանի', pronunciation: 'hidroplani', definition: 'hydroplane' },
    ],
  },
  // Hiragana Words
  'hiragana': {
    'あ': [
      { word: 'あおい', pronunciation: 'aoi', definition: 'blue' },
      { word: 'あめ', pronunciation: 'ame', definition: 'rain' },
    ],
    'い': [
      { word: 'いぬ', pronunciation: 'inu', definition: 'dog' },
      { word: 'いちご', pronunciation: 'ichigo', definition: 'strawberry' },
    ],
    'う': [
      { word: 'うみ', pronunciation: 'umi', definition: 'sea' },
      { word: 'うし', pronunciation: 'ushi', definition: 'cow' },
    ],
    'え': [
      { word: 'えき', pronunciation: 'eki', definition: 'station' },
      { word: 'えんぴつ', pronunciation: 'enpitsu', definition: 'pencil' },
    ],
    'お': [
      { word: 'おにぎり', pronunciation: 'onigiri', definition: 'rice ball' },
      { word: 'おさかな', pronunciation: 'osakana', definition: 'fish' },
    ],
    'か': [
      { word: 'かさ', pronunciation: 'kasa', definition: 'umbrella' },
      { word: 'かばん', pronunciation: 'kaban', definition: 'bag' },
    ],
    'き': [
      { word: 'き', pronunciation: 'ki', definition: 'tree' },
      { word: 'きいろ', pronunciation: 'kiiro', definition: 'yellow' },
    ],
    'く': [
      { word: 'くつ', pronunciation: 'kutsu', definition: 'shoes' },
      { word: 'くも', pronunciation: 'kumo', definition: 'cloud' },
    ],
    'け': [
      { word: 'けしゴム', pronunciation: 'keshigomu', definition: 'eraser' },
      { word: 'けいさつ', pronunciation: 'keisatsu', definition: 'police' },
    ],
    'こ': [
      { word: 'こども', pronunciation: 'kodomo', definition: 'child' },
      { word: 'こめ', pronunciation: 'kome', definition: 'rice' },
    ],
    'さ': [
      { word: 'さかな', pronunciation: 'sakana', definition: 'fish' },
      { word: 'さくら', pronunciation: 'sakura', definition: 'cherry blossom' },
    ],
    'し': [
      { word: 'しんぶん', pronunciation: 'shinbun', definition: 'newspaper' },
      { word: 'しろい', pronunciation: 'shiroi', definition: 'white' },
    ],
    'す': [
      { word: 'すし', pronunciation: 'sushi', definition: 'sushi' },
      { word: 'すいか', pronunciation: 'suika', definition: 'watermelon' },
    ],
    'せ': [
      { word: 'せんせい', pronunciation: 'sensei', definition: 'teacher' },
      { word: 'せかい', pronunciation: 'sekai', definition: 'world' },
    ],
    'そ': [
      { word: 'そら', pronunciation: 'sora', definition: 'sky' },
      { word: 'そば', pronunciation: 'soba', definition: 'buckwheat noodles' },
    ],
    'た': [
      { word: 'たまご', pronunciation: 'tamago', definition: 'egg' },
      { word: 'たいよう', pronunciation: 'taiyou', definition: 'sun' },
    ],
    'ち': [
      { word: 'ちず', pronunciation: 'chizu', definition: 'map' },
      { word: 'ちいさい', pronunciation: 'chiisai', definition: 'small' },
    ],
    'つ': [
      { word: 'つき', pronunciation: 'tsuki', definition: 'moon' },
      { word: 'つくえ', pronunciation: 'tsukue', definition: 'desk' },
    ],
    'て': [
      { word: 'てがみ', pronunciation: 'tegami', definition: 'letter' },
      { word: 'テレビ', pronunciation: 'terebi', definition: 'television' },
    ],
    'と': [
      { word: 'とけい', pronunciation: 'tokei', definition: 'clock/watch' },
      { word: 'トマト', pronunciation: 'tomato', definition: 'tomato' },
    ],
    'な': [
      { word: 'なまえ', pronunciation: 'namae', definition: 'name' },
      { word: 'なつ', pronunciation: 'natsu', definition: 'summer' },
    ],
    'に': [
      { word: 'にわ', pronunciation: 'niwa', definition: 'garden' },
      { word: 'にんじん', pronunciation: 'ninjin', definition: 'carrot' },
    ],
    'ぬ': [
      { word: 'ぬの', pronunciation: 'nuno', definition: 'cloth' },
      { word: 'ぬくもり', pronunciation: 'nukumori', definition: 'warmth' },
    ],
    'ね': [
      { word: 'ねこ', pronunciation: 'neko', definition: 'cat' },
      { word: 'ねだん', pronunciation: 'nedan', definition: 'price' },
    ],
    'の': [
      { word: 'のど', pronunciation: 'nodo', definition: 'throat' },
      { word: 'のりもの', pronunciation: 'norimono', definition: 'vehicle' },
    ],
    'は': [
      { word: 'はな', pronunciation: 'hana', definition: 'flower/nose' },
      { word: 'はし', pronunciation: 'hashi', definition: 'chopsticks/bridge' },
    ],
    'ひ': [
      { word: 'ひかり', pronunciation: 'hikari', definition: 'light' },
      { word: 'ひこうき', pronunciation: 'hikouki', definition: 'airplane' },
    ],
    'ふ': [
      { word: 'ふゆ', pronunciation: 'fuyu', definition: 'winter' },
      { word: 'ふく', pronunciation: 'fuku', definition: 'clothes' },
    ],
    'へ': [
      { word: 'へや', pronunciation: 'heya', definition: 'room' },
      { word: 'へび', pronunciation: 'hebi', definition: 'snake' },
    ],
    'ほ': [
      { word: 'ほし', pronunciation: 'hoshi', definition: 'star' },
      { word: 'ほん', pronunciation: 'hon', definition: 'book' },
    ],
    'ま': [
      { word: 'まど', pronunciation: 'mado', definition: 'window' },
      { word: 'まち', pronunciation: 'machi', definition: 'town' },
    ],
    'み': [
      { word: 'みず', pronunciation: 'mizu', definition: 'water' },
      { word: 'みみ', pronunciation: 'mimi', definition: 'ear' },
    ],
    'む': [
      { word: 'むし', pronunciation: 'mushi', definition: 'insect' },
      { word: 'むら', pronunciation: 'mura', definition: 'village' },
    ],
    'め': [
      { word: 'めがね', pronunciation: 'megane', definition: 'glasses' },
      { word: 'め', pronunciation: 'me', definition: 'eye' },
    ],
    'も': [
      { word: 'もも', pronunciation: 'momo', definition: 'peach' },
      { word: 'もじ', pronunciation: 'moji', definition: 'character' },
    ],
    'や': [
      { word: 'やま', pronunciation: 'yama', definition: 'mountain' },
      { word: 'やさい', pronunciation: 'yasai', definition: 'vegetable' },
    ],
    'ゆ': [
      { word: 'ゆき', pronunciation: 'yuki', definition: 'snow' },
      { word: 'ゆめ', pronunciation: 'yume', definition: 'dream' },
    ],
    'よ': [
      { word: 'よる', pronunciation: 'yoru', definition: 'night' },
      { word: 'ようふく', pronunciation: 'youfuku', definition: 'Western clothes' },
    ],
    'ら': [
      { word: 'らーめん', pronunciation: 'raamen', definition: 'ramen' },
      { word: 'ラジオ', pronunciation: 'rajio', definition: 'radio' },
    ],
    'り': [
      { word: 'りんご', pronunciation: 'ringo', definition: 'apple' },
      { word: 'りょうり', pronunciation: 'ryouri', definition: 'cooking' },
    ],
    'る': [
      { word: 'ルール', pronunciation: 'ruuru', definition: 'rule' },
      { word: 'るすばん', pronunciation: 'rusuban', definition: 'house-sitting' },
    ],
    'れ': [
      { word: 'レモン', pronunciation: 'remon', definition: 'lemon' },
      { word: 'れきし', pronunciation: 'rekishi', definition: 'history' },
    ],
    'ろ': [
      { word: 'ろうそく', pronunciation: 'rousoku', definition: 'candle' },
      { word: 'ロボット', pronunciation: 'robotto', definition: 'robot' },
    ],
    'わ': [
      { word: 'わたし', pronunciation: 'watashi', definition: 'I/me' },
      { word: 'わらい', pronunciation: 'warai', definition: 'laughter' },
    ],
    'を': [
      { word: 'を', pronunciation: 'o', definition: '(direct object particle)' },
    ],
    'ん': [
      { word: 'ほん', pronunciation: 'hon', definition: 'book' },
      { word: 'でんわ', pronunciation: 'denwa', definition: 'telephone' },
    ],
  },
  // Katakana Words
  'katakana': {
    'ア': [
      { word: 'アイス', pronunciation: 'aisu', definition: 'ice' },
      { word: 'アメリカ', pronunciation: 'amerika', definition: 'America' },
    ],
    'イ': [
      { word: 'インド', pronunciation: 'indo', definition: 'India' },
      { word: 'インターネット', pronunciation: 'intaanetto', definition: 'internet' },
    ],
    'ウ': [
      { word: 'ウイスキー', pronunciation: 'uisukii', definition: 'whisky' },
      { word: 'ウサギ', pronunciation: 'usagi', definition: 'rabbit' },
    ],
    'エ': [
      { word: 'エアコン', pronunciation: 'eakon', definition: 'air conditioner' },
      { word: 'エレベーター', pronunciation: 'erebeetaa', definition: 'elevator' },
    ],
    'オ': [
      { word: 'オレンジ', pronunciation: 'orenji', definition: 'orange' },
      { word: 'オリンピック', pronunciation: 'orinpikku', definition: 'Olympics' },
    ],
    'カ': [
      { word: 'カメラ', pronunciation: 'kamera', definition: 'camera' },
      { word: 'カレー', pronunciation: 'karee', definition: 'curry' },
    ],
    'キ': [
      { word: 'ギター', pronunciation: 'gitaa', definition: 'guitar' },
      { word: 'キログラム', pronunciation: 'kiroguramu', definition: 'kilogram' },
    ],
    'ク': [
      { word: 'クリスマス', pronunciation: 'kurisumasu', definition: 'Christmas' },
      { word: 'クラブ', pronunciation: 'kurabu', definition: 'club' },
    ],
    'ケ': [
      { word: 'ケーキ', pronunciation: 'keeki', definition: 'cake' },
      { word: 'ケース', pronunciation: 'keesu', definition: 'case' },
    ],
    'コ': [
      { word: 'コーヒー', pronunciation: 'koohii', definition: 'coffee' },
      { word: 'コンピューター', pronunciation: 'konpyuutaa', definition: 'computer' },
    ],
    'サ': [
      { word: 'サッカー', pronunciation: 'sakkaa', definition: 'soccer' },
      { word: 'サンドイッチ', pronunciation: 'sandoicchi', definition: 'sandwich' },
    ],
    'シ': [
      { word: 'シャツ', pronunciation: 'shatsu', definition: 'shirt' },
      { word: 'シャワー', pronunciation: 'shawaa', definition: 'shower' },
    ],
    'ス': [
      { word: 'スキー', pronunciation: 'sukii', definition: 'ski' },
      { word: 'スーパー', pronunciation: 'suupaa', definition: 'supermarket' },
    ],
    'セ': [
      { word: 'セーター', pronunciation: 'seetaa', definition: 'sweater' },
      { word: 'ゼロ', pronunciation: 'zero', definition: 'zero' },
    ],
    'ソ': [
      { word: 'ソフト', pronunciation: 'sofuto', definition: 'software/soft' },
      { word: 'ソファ', pronunciation: 'sofa', definition: 'sofa' },
    ],
    'タ': [
      { word: 'タクシー', pronunciation: 'takushii', definition: 'taxi' },
      { word: 'タオル', pronunciation: 'taoru', definition: 'towel' },
    ],
    'チ': [
      { word: 'チーズ', pronunciation: 'chiizu', definition: 'cheese' },
      { word: 'チョコレート', pronunciation: 'chokoreeto', definition: 'chocolate' },
    ],
    'ツ': [
      { word: 'ツアー', pronunciation: 'tsuaa', definition: 'tour' },
      { word: 'ツナ', pronunciation: 'tsuna', definition: 'tuna' },
    ],
    'テ': [
      { word: 'テープ', pronunciation: 'teepu', definition: 'tape' },
      { word: 'テキスト', pronunciation: 'tekisuto', definition: 'text' },
    ],
    'ト': [
      { word: 'トイレ', pronunciation: 'toire', definition: 'toilet' },
      { word: 'トマト', pronunciation: 'tomato', definition: 'tomato' },
    ],
    'ナ': [
      { word: 'ナイフ', pronunciation: 'naifu', definition: 'knife' },
      { word: 'ナッツ', pronunciation: 'nattsu', definition: 'nuts' },
    ],
    'ニ': [
      { word: 'ニュース', pronunciation: 'nyuusu', definition: 'news' },
      { word: 'ニット', pronunciation: 'nitto', definition: 'knit' },
    ],
    'ヌ': [
      { word: 'ヌードル', pronunciation: 'nuudoru', definition: 'noodle' },
      { word: 'ヌガー', pronunciation: 'nugaa', definition: 'nougat' },
    ],
    'ネ': [
      { word: 'ネクタイ', pronunciation: 'nekutai', definition: 'necktie' },
      { word: 'ネックレス', pronunciation: 'nekkuresu', definition: 'necklace' },
    ],
    'ノ': [
      { word: 'ノート', pronunciation: 'nooto', definition: 'notebook' },
      { word: 'ノック', pronunciation: 'nokku', definition: 'knock' },
    ],
    'ハ': [
      { word: 'ハンバーガー', pronunciation: 'hanbaagaa', definition: 'hamburger' },
      { word: 'バス', pronunciation: 'basu', definition: 'bus' },
    ],
    'ヒ': [
      { word: 'ビデオ', pronunciation: 'bideo', definition: 'video' },
      { word: 'ビール', pronunciation: 'biiru', definition: 'beer' },
    ],
    'フ': [
      { word: 'フランス', pronunciation: 'furansu', definition: 'France' },
      { word: 'フィルム', pronunciation: 'firumu', definition: 'film' },
    ],
    'ヘ': [
      { word: 'ベッド', pronunciation: 'beddo', definition: 'bed' },
      { word: 'ヘリコプター', pronunciation: 'herikoputaa', definition: 'helicopter' },
    ],
    'ホ': [
      { word: 'ホテル', pronunciation: 'hoteru', definition: 'hotel' },
      { word: 'ボールペン', pronunciation: 'boorupen', definition: 'ballpoint pen' },
    ],
    'マ': [
      { word: 'マクドナルド', pronunciation: 'makudonarudo', definition: 'McDonald\'s' },
      { word: 'マンション', pronunciation: 'manshon', definition: 'apartment/condo' },
    ],
    'ミ': [
      { word: 'ミルク', pronunciation: 'miruku', definition: 'milk' },
      { word: 'ミニスカート', pronunciation: 'minisukaato', definition: 'miniskirt' },
    ],
    'ム': [
      { word: 'ムース', pronunciation: 'muusu', definition: 'mousse' },
      { word: 'ムード', pronunciation: 'muudo', definition: 'mood' },
    ],
    'メ': [
      { word: 'メートル', pronunciation: 'meetoru', definition: 'meter' },
      { word: 'メニュー', pronunciation: 'menyuu', definition: 'menu' },
    ],
    'モ': [
      { word: 'モーニング', pronunciation: 'mooringu', definition: 'morning' },
      { word: 'モーター', pronunciation: 'mootaa', definition: 'motor' },
    ],
    'ヤ': [
      { word: 'ヤード', pronunciation: 'yaado', definition: 'yard' },
      { word: 'ヤマハ', pronunciation: 'yamaha', definition: 'Yamaha (brand)' },
    ],
    'ユ': [
      { word: 'ユニフォーム', pronunciation: 'yunifoomu', definition: 'uniform' },
      { word: 'ユニット', pronunciation: 'yunitto', definition: 'unit' },
    ],
    'ヨ': [
      { word: 'ヨーグルト', pronunciation: 'yooguruto', definition: 'yogurt' },
      { word: 'ヨット', pronunciation: 'yotto', definition: 'yacht' },
    ],
    'ラ': [
      { word: 'ラーメン', pronunciation: 'raamen', definition: 'ramen' },
      { word: 'ラジオ', pronunciation: 'rajio', definition: 'radio' },
    ],
    'リ': [
      { word: 'リズム', pronunciation: 'rizumu', definition: 'rhythm' },
      { word: 'リモコン', pronunciation: 'rimokon', definition: 'remote control' },
    ],
    'ル': [
      { word: 'ルーレット', pronunciation: 'ruuretto', definition: 'roulette' },
      { word: 'ルーム', pronunciation: 'ruumu', definition: 'room' },
    ],
    'レ': [
      { word: 'レモン', pronunciation: 'remon', definition: 'lemon' },
      { word: 'レストラン', pronunciation: 'resutoran', definition: 'restaurant' },
    ],
    'ロ': [
      { word: 'ロシア', pronunciation: 'roshia', definition: 'Russia' },
      { word: 'ロボット', pronunciation: 'robotto', definition: 'robot' },
    ],
    'ワ': [
      { word: 'ワイン', pronunciation: 'wain', definition: 'wine' },
      { word: 'ワンピース', pronunciation: 'wanpiisu', definition: 'one-piece dress' },
    ],
    'ヲ': [
      { word: 'ヲ', pronunciation: 'wo', definition: '(direct object particle)' },
    ],
    'ン': [
      { word: 'マンション', pronunciation: 'manshon', definition: 'apartment/condo' },
      { word: 'ペン', pronunciation: 'pen', definition: 'pen' },
    ],
  },
  // Hebrew Words
  'hebrew': {
    'א': [
      { word: 'אבן', pronunciation: 'Even', definition: 'Stone' },
      { word: 'אור', pronunciation: 'Or', definition: 'Light' },
    ],
    'ב': [
      { word: 'בית', pronunciation: 'Bayit', definition: 'House' },
      { word: 'ברווז', pronunciation: 'Barvaz', definition: 'Duck' },
    ],
    'ג': [
      { word: 'גן', pronunciation: 'Gan', definition: 'Garden' },
      { word: 'גמל', pronunciation: 'Gamal', definition: 'Camel' },
    ],
    'ד': [
      { word: 'דלת', pronunciation: 'Delet', definition: 'Door' },
      { word: 'דג', pronunciation: 'Dag', definition: 'Fish' },
    ],
  },
  // Chinese Words (Simplified Chinese for example)
  'chinese': {
    '一': [
      { word: '一', pronunciation: 'yī', definition: 'one' },
      { word: '衣服', pronunciation: 'yīfu', definition: 'clothes' },
    ],
    '二': [
      { word: '二', pronunciation: 'èr', definition: 'two' },
      { word: '耳朵', pronunciation: 'ěrduo', definition: 'ear' },
    ],
    '三': [
      { word: '三', pronunciation: 'sān', definition: 'three' },
      { word: '山', pronunciation: 'shān', definition: 'mountain' },
    ],
    '四': [
      { word: '四', pronunciation: 'sì', definition: 'four' },
      { word: '水果', pronunciation: 'shuǐguǒ', definition: 'fruit' },
    ],
    '五': [
      { word: '五', pronunciation: 'wǔ', definition: 'five' },
      { word: '我', pronunciation: 'wǒ', definition: 'I/me' },
    ],
    '六': [
      { word: '六', pronunciation: 'liù', definition: 'six' },
      { word: '绿色', pronunciation: 'lǜsè', definition: 'green' },
    ],
    '七': [
      { word: '七', pronunciation: 'qī', definition: 'seven' },
      { word: '汽车', pronunciation: 'qìchē', definition: 'car' },
    ],
    '八': [
      { word: '八', pronunciation: 'bā', definition: 'eight' },
      { word: '爸爸', pronunciation: 'bàba', definition: 'father' },
    ],
    '九': [
      { word: '九', pronunciation: 'jiǔ', definition: 'nine' },
      { word: '酒', pronunciation: 'jiǔ', definition: 'wine/alcohol' },
    ],
    '十': [
      { word: '十', pronunciation: 'shí', definition: 'ten' },
      { word: '书', pronunciation: 'shū', definition: 'book' },
    ],
  },
  // English Words
  'english': {
    'A': [
      { word: 'Apple', pronunciation: 'ap-l', definition: 'A common fruit' },
      { word: 'Ant', pronunciation: 'ant', definition: 'A small insect' },
    ],
    'a': [
      { word: 'Apple', pronunciation: 'ap-l', definition: 'A common fruit' },
      { word: 'Ant', pronunciation: 'ant', definition: 'A small insect' },
    ],
    'B': [
      { word: 'Ball', pronunciation: 'bawl', definition: 'A round object' },
      { word: 'Bird', pronunciation: 'burd', definition: 'A feathered animal' },
    ],
    'b': [
      { word: 'Ball', pronunciation: 'bawl', definition: 'A round object' },
      { word: 'Bird', pronunciation: 'burd', definition: 'A feathered animal' },
    ],
  },
  // French Words
  'french': {
    'A': [
      { word: 'Arbre', pronunciation: 'arbr', definition: 'tree' },
      { word: 'Amie', pronunciation: 'ami', definition: 'friend (female)' },
    ],
    'a': [
      { word: 'Arbre', pronunciation: 'arbr', definition: 'tree' },
      { word: 'Amie', pronunciation: 'ami', definition: 'friend (female)' },
    ],
    'B': [
      { word: 'Bonjoura', pronunciation: 'bon-zhoor', definition: 'hello' },
      { word: 'Bleu', pronunciation: 'bluh', definition: 'blue' },
    ],
    'b': [
      { word: 'Bonjour', pronunciation: 'bon-zhoor', definition: 'hello' },
      { word: 'Bleu', pronunciation: 'bluh', definition: 'blue' },
    ],
  },
  // Spanish Words
  'spanish': {
    'A': [
      { word: 'Agua', pronunciation: 'ah-gwah', definition: 'water' },
      { word: 'Amigo', pronunciation: 'ah-mee-goh', definition: 'friend (male)' },
    ],
    'a': [
      { word: 'Agua', pronunciation: 'ah-gwah', definition: 'water' },
      { word: 'Amigo', pronunciation: 'ah-mee-goh', definition: 'friend (male)' },
    ],
    'B': [
      { word: 'Bueno', pronunciation: 'bweh-noh', definition: 'good' },
      { word: 'Blanco', pronunciation: 'blahn-koh', definition: 'white' },
    ],
    'b': [
      { word: 'Bueno', pronunciation: 'bweh-noh', definition: 'good' },
      { word: 'Blanco', pronunciation: 'blahn-koh', definition: 'white' },
    ],
  },
  // Kinyarwanda Words
  'kinyarwanda': {
    'A': [
      { word: 'Amata', pronunciation: 'a-ma-ta', definition: 'milk' },
      { word: 'Akazi', pronunciation: 'a-ka-zi', definition: 'work' },
    ],
    'a': [
      { word: 'Amata', pronunciation: 'a-ma-ta', definition: 'milk' },
      { word: 'Akazi', pronunciation: 'a-ka-zi', definition: 'work' },
    ],
    'B': [
      { word: 'Byiza', pronunciation: 'byee-za', definition: 'good' },
      { word: 'Bana', pronunciation: 'ba-na', definition: 'children' },
    ],
    'b': [
      { word: 'Byiza', pronunciation: 'byee-za', definition: 'good' },
      { word: 'Bana', pronunciation: 'ba-na', definition: 'children' },
    ],
  },
};