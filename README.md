# Scenic Garmin Watch Face

A custom watch face for the **Garmin Forerunner 55**, built in **Monkey C** with Garmin's Connect IQ SDK. The scenery changes with the weekday, season, time of day, and available weather data.

Created by **Hudson Blattman**, with ChatGPT as a coding and learning partner.

## Features

- Large time display that follows the watch's 12-hour or 24-hour preference.
- Date, battery percentage, and a notification indicator.
- Red, yellow, and green battery levels, plus an overlaid charging symbol.
- Outdoor temperature with a thermometer whose fill height and color change with temperature.
- Seven weekday landscapes with gradual seasonal changes.
- A tiny daily visitor: rabbit, deer, sailboat, rooftop bird, lizard, mountain goat, or seabird.
- Scenery rewards at 25%, 50%, 75%, and 100% of the daily step goal.
- An outer seconds ring that uses partial updates in low-power mode.
- Sunrise, daytime, sunset, and nighttime appearances.
- Dithered sky, ocean, and ground textures that suggest additional shades using the watch's eight supported colors.
- Moving clouds with varied shapes, flat bottoms, and highlights near the sun.
- Fixed cloud movement speed with left/right direction based on available wind-bearing data.
- Stars, an approximate lunar phase, and decorative sun and moon paths.
- Sun and moon reflections on the lake and ocean.
- Weather effects for rain, heavy rain, snow, heavy snow, rain/snow mix, wind, fog, mist, and thunderstorms.
- Holiday decorations positioned for each landscape.
- Rare balloons, comets and post-rain rainbows; automatic animation saving below 20% battery.
- Editable annual birthday and anniversary celebrations.
- Dusk-to-night Christmas bulbs, glowing Halloween faces, and New Year’s window twinkles.
- Animated rain-impact ripples on lake/ocean water, plus weather-driven snow cover on the cabin roof and tree branches.
- Occasional shooting stars on clear/windy nights, drifting cabin chimney smoke, and gentle lake/ocean waves.
- Settings for a fixed landscape or automatic weekday rotation, and a scenery/weather animation toggle.
- Seasonal particles: spring petals, summer-night fireflies, autumn leaves, and winter snow wisps.

## Landscape and animation settings

Use this watch face's Settings in the Connect IQ phone app (for the store-installed version). In the simulator, use File > Edit Persistent App Settings to test the same properties.

- **Landscape:** automatic weekday rotation (default), or any one of the seven landscapes. Date, weather, seasons, and holidays still use real data.
- **Scenery and weather animations:** on by default. Turning it off freezes clouds and precipitation, stops gusts/flashes and shooting stars, and leaves static smoke/wave details. The time and outer seconds ring still update.

The new effects animate only while the watch face is awake, using the existing 200 ms timer. Sleep stops that timer; partial updates remain dedicated to the seconds ring. On a clear or windy night, a shooting star appears about two seconds after waking, then every 32 seconds if it stays awake. Smoke follows the cloud wind direction on the lake/cabin scene; waves appear only on lake/ocean scenes. These effects use drawing primitives and add no bitmaps.

### Seasonal particles

While awake with animations enabled, meadow/forest/lake/island scenes get a few pink petals in spring, blinking yellow fireflies on clear summer nights, and yellow/red drifting leaves in fall. Winter adds small white snow wisps from tree/peak/rooftop areas, including the city and mountain scenes. The desert stays free of these particles. Heavy rain, heavy snow and thunderstorms suppress the extra particles so weather remains readable.

Petals, leaves and snow wisps drift with the existing wind direction. Up to two drift groups or three fireflies appear at once, in the upper scenery behind the time/date. Disabling animations or entering sleep hides them; they use the existing timer and add no images or persistent particle arrays.

To preview, select a landscape in simulator app settings and temporarily set the existing `season` preview in `onUpdate()`: 0 spring, 1 summer, 2 fall, 3 winter. Fireflies additionally require nighttime and clear/partly cloudy/windy weather. Restore the preview comment afterward.

### Rain impacts and weather snow cover

Rain, thunderstorms, heavy rain and rain/snow mix add tiny expanding impact ripples on the lake and ocean while awake with animations enabled. Heavy rain/storms use more ripples; mixed precipitation uses fewer. They draw before shores and UI text so the land covers them naturally.

Snow and heavy snow gradually increase white cover on the cabin roof and tree branches; rain/snow mix builds it more slowly. A small initial dusting appears immediately, with additional coverage building over roughly 1–6 minutes depending on precipitation. Seasonal snow remains the minimum. After snowfall ends, weather-added snow melts over time (faster in rain); this cosmetic cover follows weather updates even when animations are disabled. It is session-only and resets when the app restarts, independent of the seasonal minimum. Ground textures, mountain/city snow rules and weather data are unchanged.

To preview outside winter, use the existing season preview with 0, 1 or 2 and a forest/lake scene. Set the temporary weather preview to 4 (snow), 10 (heavy snow), or 11 (mixed). For ripples, choose the lake/ocean, use 3 (rain), 8 (storm), 9 (heavy rain) or 11 (mixed), and enable High Power with animations on. Restore preview comments afterward.

### Holiday lights

At sunset/night, Christmas adds colored bulbs to the decorated holiday tree, selected forest pines, and the cabin roof on the lake scene. Halloween jack-o'-lanterns have red shells with yellow illuminated faces for contrast on the eight-color display. New Year's highlights existing windows on the lake cabin, city buildings and ocean islands while preserving the fireworks.

Lights remain steadily lit while asleep or with animations disabled. When awake with animations enabled, staggered white highlights make Christmas bulbs and New Year's windows twinkle and pumpkin faces gently brighten. Daytime and sunrise turn these extra lights off; holiday dates and decoration placement remain unchanged.

To preview, use the existing holiday override in `onUpdate()`: 1 Christmas, 2 Halloween, 4 New Year's. Simulate sunset/night; use High Power and enable animations to see twinkling, then switch to Always Active or disable animations to check steady lights. Restore preview comments afterward.

### Rare surprises, battery saving and personal dates

- **Rare scenery surprises** (default on): a daytime hot-air balloon or nighttime comet on eligible clear/partly cloudy/windy wakes. A clock-based selector enables roughly one in nine wake-time seconds; this is a decorative selector, not a random-number generator. The event starts four seconds after waking. A rainbow appears for up to five minutes after the app observes rain/storm/mixed weather clear within twenty minutes. It needs daylight and known weather data for the transition. These events are session-only; missing weather data never triggers a rainbow. Static rainbows may remain with animations off; moving balloons/comets require awake animations.
- **Automatic battery saving below 20%** (default on): stops the existing decorative animation timer and pauses motion/highlights when battery drops below 20%. Charging or rising above 20% releases the saver; exactly 20% retains the previous state. The manual animation switch still applies. Time, date, weather, static holiday lights, snow-cover updates, personal celebrations and the seconds ring continue. No battery-life improvement has been measured yet.
- **Personal celebrations** (default on): a cake by the horizon or larger gold linked rings with a diamond appear without celebration text on the configured annual date. The ordinary date/time and public holiday decorations remain. Month and day are editable in Connect IQ app settings. Invalid/unset numeric settings fall back to defaults. Impossible dates such as February 31 never match; February 29 matches only in leap years. If dates coincide, the first birthday takes priority, followed by Haley's birthday, then the anniversary.

| Celebration | Default annual date | Decoration |
| --- | --- | --- |
| My Birthday | November 15 | Cake |
| Haley's Birthday | December 2 | Cake |
| Anniversary | May 8 | Large gold rings with a diamond |

To preview a personal date, temporarily change that entry's month/day in simulator app settings to the simulated date, then restore it. To check the battery saver, vary simulated battery below/above 20% and charging status, keeping the manual animation switch on. For a balloon/comet preview, temporarily uncomment the `_surpriseRoll = 0` preview in `onExitSleep()`, switch to High Power in clear day/night, and wait four seconds. For a rainbow preview, temporarily uncomment the `_rainbowUntil` assignment after `updateRareWeather()` in `onUpdate()` and use a clear daytime scene. Restore preview comments afterward. New effects use drawing primitives and no additional bitmap assets.

## Weekly landscapes

| Day | Scene |
| --- | --- |
| Sunday | Rolling hills and meadow |
| Monday | Forest |
| Tuesday | Lake and cabin |
| Wednesday | City skyline |
| Thursday | Desert dunes and cacti |
| Friday | Mountains |
| Saturday | Ocean islands |

Seasons use a Northern Hemisphere calendar: spring in March–May, summer in June–August, fall in September–November, and winter in December–February. Ground images use one intact texture for the current season and lighting, without blending or interleaving their dithered pixels. Foliage, flowers, and snow coverage still change gradually:

| Month | Transition |
| --- | --- |
| February | Snow melts |
| March | Leaves and blossoms appear |
| June | Seasonal blossoms fade |
| September | Green foliage transitions toward autumn colors |
| November | Leaves thin out and snow grows |

Snow caps on trees, the cabin, city roofs, and mountains follow the same seasonal snow amount. The desert retains its sandy dunes. Step-goal decorations remain independent rewards.

### Preview a seasonal transition

In `onUpdate()`, uncomment the two existing preview assignments and choose a month and day:

```monkeyc
sceneMonth = 9;
sceneDay = 15;
```

Compare the beginning, middle, and end of a transition month. Use a daytime forest or meadow scene to see foliage colors clearly. The preview changes seasonal appearance; the displayed date, weekday selection, holidays, and step count still use real data. Comment the preview assignments out afterward.

## Holidays

| Holiday | Date | Decorations |
| --- | --- | --- |
| New Year's Day | January 1 | Fireworks across the sky |
| Valentine's Day | February 14 | Hearts |
| St. Patrick's Day | March 17 | Four-leaf clover |
| Easter | Calculated each year | Colorful eggs across the landscape |
| Independence Day | July 4 | U.S. flag and fireworks |
| Halloween | October 31 | Pumpkins and jack-o'-lanterns |
| U.S. Thanksgiving | Fourth Thursday in November | Cornucopia |
| Christmas | December 25 | Decorated tree and scattered presents |

Decorations appear on the holiday itself. Easter follows the Western Gregorian calculation.

## Build and run

### Requirements

- Visual Studio Code with Garmin's **Monkey C** extension.
- Garmin **Connect IQ SDK Manager** and an installed SDK.
- Forerunner 55 device support installed through SDK Manager.
- A local Garmin developer signing key.

### Simulator

1. Clone or download this repository and open the folder containing `monkey.jungle` in VS Code.
2. Configure the Monkey C extension to use your installed SDK and local developer key.
3. Check that the Forerunner 55 is included in `manifest.xml`.
4. Run the Monkey C build/run command, selecting the Forerunner 55 simulator target.
5. Use the Connect IQ simulator to preview the watch face.

On newer simulators, **Settings > Display Mode > Always-Active**, followed by **High Power**, triggers the sleep/wake transition used by the animation code.

### Install on your own watch

1. Build the project for the physical Forerunner 55 target, rather than the simulator target.
2. Connect the watch to your computer using its USB cable.
3. Copy the compiled `.prg` file into the watch's `GARMIN/APPS` directory.
4. Safely disconnect the watch and select the installed face through its watch-face menu.

This is a source project; a developer key and local build are required unless a compiled release is provided separately.

## Weather and animation behavior

The watch face uses Garmin's cached weather information. Conditions can be missing or out of date, and outdoor weather temperature is not a reading from a thermometer in the watch. Missing temperature is displayed as `--`.

Sunrise and sunset use the weather observation location when available. If solar data is unavailable, the fallback times are **6 a.m. sunrise** and **6 p.m. sunset**.

Smooth animation and rapid lightning flashes run while the watch face is awake. In low-power mode, scenery changes appear on Garmin's normal updates. Small thunderstorm bolts remain part of the scenery without requiring the awake animation timer.

The moon shape approximates the lunar phase. The sun and moon travel along decorative paths; these are not precise astronomical position or moonrise calculations. The lightning flash is a visual drawing effect, not a backlight adjustment or a weather-alert system.

## Preview different weather

Inside `onUpdate()` in `source/Watch_FaceView.mc`, place a temporary assignment immediately before `updateWeatherMotion(conditions, weatherScene);`:

```monkeyc
weatherScene = 8; // Preview thunderstorms
```

| Value | Weather scene |
| --- | --- |
| 0 | Partly cloudy / default |
| 1 | Clear |
| 2 | Overcast |
| 3 | Rain |
| 4 | Snow |
| 5 | Windy |
| 6 | Fog |
| 7 | Mist / haze |
| 8 | Thunderstorms |
| 9 | Heavy rain |
| 10 | Heavy snow |
| 11 | Rain and snow together |

Comment out or remove the assignment after testing to restore actual weather. Also check for temporary `sceneId`, `season`, or `holiday` overrides before installing a normal-use build.

## Calendar checks

If Node.js 18 or newer is installed, run from the repository root:

```sh
node --test tests/season_calendar.test.cjs
```

These checks execute the pure calendar functions extracted from the Monkey C source, with their return-type annotations removed. They check transition endpoints, leap years, coverage ranges, and month boundaries. They do not compile Monkey C or validate rendering, memory use, or Garmin's partial-update power budget. Build with the Connect IQ SDK and test the Forerunner 55 simulator/device before installing a release.

## Project files

| Path | Purpose |
| --- | --- |
| `source/` | Monkey C application, watch-face, and supporting code |
| `resources/` | Images, texture bitmaps, layouts, strings, and settings |
| `manifest.xml` | Application metadata, supported devices, and permissions |
| `monkey.jungle` | Build configuration |
| `.gitignore` | Files excluded from Git tracking |
| `tests/season_calendar.test.cjs` | Optional calendar checks using Node.js |

Keep resource IDs and filenames consistent with the references in the code. Preserve the resource folder structure when downloading or uploading the project.

## Signing keys and generated files

Keep the Garmin developer signing key outside the repository. Generated output such as `bin/`, `gen/`, `.prg`, and `.iq` files can be rebuilt and does not need to be committed.

When uploading through GitHub's website, manually exclude those files: the web uploader does not apply `.gitignore` rules.



