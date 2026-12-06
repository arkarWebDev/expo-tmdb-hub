# Home Page UI & Style Changes

This guide summarizes the UI and styling updates made on top of `lesson-08` after adding **Top Rated** and **Upcoming** movies.

---

## 1. Home Screen (`src/app/home/index.tsx`)

| Change | Why |
| --- | --- |
| Wrapped the screen in `<ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>` | With 4 sections (`Now Playing`, `Popular`, `Top Rated`, `Upcoming`), content is taller than the screen and needs vertical scrolling. |
| Used `paddingTop: safeArea.top + 8` and `paddingBottom: safeArea.bottom + 24` | Keeps the header clear of the status bar/notch and leaves breathing room at the bottom when scrolled all the way down. |
| Added a `"Now Playing"` subtitle (`text-sm text-neutral-500 mt-0.5`) under `"TMDB HUB"` (`text-3xl font-bold text-neutral-900`) | Clearly labels the hero carousel and creates visual hierarchy between the app title and section subtitles. |
| Passed `className="mb-5"` to `Popular` and `Top Rated` lists | Adds consistent vertical spacing between horizontal movie rows. |

---

## 2. Hero Carousel (`src/components/main-slideshow.tsx`)

| Change | Why |
| --- | --- |
| Added `className="h-[250px] w-full mb-5"` on the wrapper `<View>` | Reserves exact height for the carousel and separates it from the `"Popular"` section below. |
| Added `loop` and `contentContainerStyle={{ justifyContent: "center", alignItems: "center" }}` | Centers the active movie poster in the viewport with posters visible on both left and right sides (`loop` defaults to `false` in `react-native-reanimated-carousel` v5). |
| Set `itemSize={180}` and `layout={{ type: "parallax", scale: 1, adjacentScale: 0.88, offset: 12 }}` | Keeps the active poster at full size (`scale: 1`), subtly scales side posters (`0.88`), and leaves ~`18px` of horizontal space between the center and side posters. |

---

## 3. Horizontal Movie List (`src/components/movies/movie-horizontal-list.tsx`)

| Change | Why |
| --- | --- |
| Added optional `className?: string` prop on the outer `<View>` | Lets the parent screen control spacing between sections (`mb-5`). |
| Changed section title from `text-3xl` to `text-2xl font-bold text-neutral-900 px-4 mb-3` | Gives clear typography hierarchy below the `text-3xl` `"TMDB HUB"` page title. |
| Replaced `className="px-3"` on `<FlatList>` with `contentContainerStyle={{ paddingHorizontal: 10 }}` | Padding on `<FlatList>` itself clips items at the left/right edges while scrolling; `contentContainerStyle` aligns the start/end with the title while letting posters scroll edge-to-edge smoothly. |

---

## 4. Movie Poster (`src/components/movies/movie-poster.tsx`)

| Change | Why |
| --- | --- |
| Updated `<Pressable>` to `px-1.5 active:opacity-90` | Adds clean horizontal spacing between posters without shrinking the `<Image>` (putting padding on `<Image>` in React Native shrinks the image inside its fixed width). |
| Removed `w-full h-full` from `<Image>` | Redundant when explicit pixel `width` and `height` are set in `style`. |
| Updated poster sizes to `100 × 150` (small) and `160 × 240` (hero) | Uses a standard **2:3** movie poster aspect ratio so posters look sharp and proportional across both the hero carousel and horizontal rows. |
