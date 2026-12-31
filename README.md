# NeuroMRI

Интерактивное учебное пособие по МРТ для студентов второго курса нейробиологии. Содержит семь разделов, 41 тему и просмотрщик DWI и ADC с разметкой.

## Локальный просмотр

Запустите в папке проекта команду `python3 -m http.server 3000 --bind 127.0.0.1` и откройте http://127.0.0.1:3000/ в браузере. Сборка не требуется.

- `index.html` содержит стартовую страницу и урок об инсульте.
- `course.js` содержит тексты и задания.
- `app.js` отвечает за навигацию, просмотрщик и локальный редактор.
- `mri/` содержит парные срезы и разметку.

Закладки и добавленные через редактор материалы сохраняются в текущем браузере. Для переноса используйте экспорт и импорт JSON. В репозитории нет данных локального редактора. Не добавляйте персональные сведения или снимки без разрешения. Материалы предназначены только для обучения.

## Источники

- [OpenNeuro, MPI-Leipzig Mind-Brain-Body](https://openneuro.org/datasets/ds000221), A. Babayan и соавторы, CC0. Три среза T1, sub-010001, ses-02. Подавлен фоновый шум, скорректирована яркость, обрезаны края.
- [ISLES 2022](https://doi.org/10.1038/s41597-022-01875-5), M. R. Hernandez Petzsche и соавторы, [набор данных](https://huggingface.co/datasets/MedOtter/isles2022), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Случай sub-strokecase0003, ses-0001. NIfTI преобразованы в аксиальные PNG, скорректирована яркость, добавлен цвет маски.
- Лицензии Manrope и Lucide приведены в font-license.txt и icon-license.txt.

## Тема 1.1

Вкладки и симулятор реализованы в intro.js. Файл intro/t1.png содержит 176 срезов 176 × 220 в сетке 11 × 16. Источник тот же OpenNeuro ds000221, sub-010001, ses-02 (T1 MP2RAGE с маскированием фона по INV2, CC0). Косые срезы получены трилинейной интерполяцией. Для сопоставления методов приведены отдельные исследования без изменений.

- [Paranasal sinuses radiograph lateral](https://commons.wikimedia.org/wiki/File:Paranasal_sinuses_radiograph_lateral.jpg), Ptrump16, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- [Brain CT scan](https://commons.wikimedia.org/wiki/File:Brain_CT_scan.jpg), Aaron G. Filler, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Тема 1.2

Схемы томографа и катушек в intro.js условны. Файл intro/scanner.mp3 — [MRI, 22 марта 2020](https://commons.wikimedia.org/wiki/File:MRI_-_2020-03-22_-_Andy_Mabbett.ogg), Andy Mabbett. Запись преобразована в MP3 со снижением громкости на 5 дБ. Исходник и обработанная запись доступны по лицензии [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Тема 1.3

В браузере показаны фрагменты опубликованных рисунков с русскими подписями. Оригинальные иллюстрации распространяются по лицензии [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

- intro/iseult.png — N. Boulant и соавторы, [Nature Methods (2024), рис. 2](https://doi.org/10.1038/s41592-024-02472-7). Мозг человека, 3, 7 и 11,7 Тл.
- intro/rodent.png — N. Shemesh и соавторы, [PLOS ONE (2017), рис. 5](https://doi.org/10.1371/journal.pone.0185232). Мозг крысы, 21,1 Тл.

## Темы 2.1 и 2.2

Снимки выделены из опубликованных рисунков без изменения сигнала. В интерфейсе добавлены русские подписи и переключаемые указатели.

- intro/seq-*.png — N. E. Fullerton и соавт., [рис. 11](https://doi.org/10.3389/fnins.2026.1811488), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- intro/orbit-*.png — R. D. S. Pitceathly и соавт., [рис. 2 A, C](https://doi.org/10.1007/s00330-015-3801-5), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), только для некоммерческого использования.
- intro/pre.png и intro/post.png — M. Absinta и соавт., [рис. 1](https://doi.org/10.7554/eLife.29738), CC0.
- Фотографии без изменений. [Magnevist Bottle](https://commons.wikimedia.org/wiki/File:Magnevist_Bottle.JPG) — Zereshk, общественное достояние. [Omniscan nima](https://commons.wikimedia.org/wiki/File:Omniscan_nima.JPG) — زرشک, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Тема 2.3

В каждой паре показаны фрагменты одного опубликованного рисунка с подписями на русском языке. Стрелки наложены в браузере.

- intro/still.png и moved.png — Á. Nárai и соавторы, [MR-ART, рис. 1](https://doi.org/10.1038/s41597-022-01694-8), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- intro/early.png и late.png — D. Kang и соавторы, [Sensors, рис. 2](https://doi.org/10.3390/s23094329), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- intro/plain.png и braces.png — M. Sonesson и соавторы, [Imaging Science in Dentistry, рис. 2](https://doi.org/10.5624/isd.20200199), [CC BY-NC 3.0](https://creativecommons.org/licenses/by-nc/3.0/), только для некоммерческого использования.

## Тема 3.1

В трёх просмотрщиках и демонстрации наклона используется тот же объём T1 MP2RAGE из OpenNeuro, что в теме 1.1. Метки сторон соответствуют направлению осей исходного NIfTI с учётом порядка срезов в intro/t1.png. Для демонстрации поворота выполняется интерполяция в сагиттальной плоскости. В теме 2.3 оба аксиальных среза MR-ART повёрнуты на 90° против часовой стрелки.

### МР-анатомия, темы 3.2–3.9

Подтемы и текст находятся в course.js, иллюстрации и отключаемая разметка — в anatomyPages (intro.js). Координаты каждой стрелки заданы в порядке x1, y1, x2, y2 в системе mriViews. Стрелки учебные, без экспертной верификации.

- T1 MP2RAGE из [MPI-Leipzig Mind-Brain-Body](https://openneuro.org/datasets/ds000221), A. Babayan и соавт., CC0. Для сравнения возрастов использованы группы из participants.tsv. Выполнены кадрирование, коррекция фона и яркости.
- [Absinta и соавт.](https://doi.org/10.7554/eLife.29738), рис. 1, CC0.
- [Fullerton и соавт.](https://doi.org/10.3389/fnins.2026.1811488), рис. 11, [Kühne и соавт.](https://doi.org/10.1007/s00247-021-05109-5), рис. 5, [Mohammad и соавт.](https://doi.org/10.1186/s13244-019-0686-x), видео S2, [Wei и соавт.](https://doi.org/10.1038/srep42033), рис. 1. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Использованы фрагменты изображений, видео кадрировано и сжато. Исходная красная разметка Wei сохранена.
