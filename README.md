# Journey Tracker

A Mendix pluggable widget that shows a progress bar for a current score against a maximum, optionally compared with a previous score and annotated with markers.

![Journey Tracker examples](docs/screenshot.png)

## Features

-   Current score bar, with an optional previous score bar for comparison. The higher score is drawn darker.
-   Optional start and end icons, shown alongside or above the bar.
-   Markers at any position, with an optional name, icon, line and highlight when the current score reaches them.
-   Themeable through CSS custom properties.
-   Accessible: exposed to screen readers as a progress bar.

## Requirements

-   Mendix Studio Pro 11
-   Web platform only

## Usage

1. Download `roeltr.JourneyTracker.mpk` from the [releases](https://github.com/roeltr/JourneyTracker/releases) and place it in the `widgets` folder of your Mendix project.
2. In Studio Pro, press <kbd>F4</kbd> to synchronize the app directory.
3. Place **Journey Tracker** (toolbox category **Display**) inside a data view.
4. Set **Maximum score** and **Current score**, then configure the optional properties below.

### Properties

| Property              | Description                                                                 |
| --------------------- | --------------------------------------------------------------------------- |
| Maximum score         | Score at which the bar is completely filled.                                |
| Current score         | Integer, Long or Decimal attribute holding the current score.               |
| Previous score        | Attribute holding the previous score, shown as a second bar.                |
| Current always on top | Always draw the current score bar in front of the previous score bar.       |
| Start / End icon      | Icons at the start and end of the bar.                                      |
| Show icons alongside  | Show the icons beside the bar instead of above it.                          |
| Markers               | List of markers, each with the properties below.                            |

| Marker property       | Description                                                                 |
| --------------------- | --------------------------------------------------------------------------- |
| Position              | Attribute holding the score at which the marker is placed.                  |
| Show when zero        | Show the marker when its position is zero. Markers without a value are hidden. |
| Marker name           | Label for the marker; shown when **Show marker name** is enabled.           |
| Highlight             | Never, when the current score reaches the marker, or always.                |
| Marker icon           | Icon at the marker position. Without an icon, a line is shown.              |
| Display line on bar   | Also show a line when an icon is set.                                       |
| Show marker above bar | Place the marker above instead of below the bar.                            |

### Styling

Override these custom properties in your theme, for example on a class set through the widget's **Class** property:

```scss
.my-journey {
    --journey-tracker-bar-color: #e1e1e1;
    --journey-tracker-light-color: #adebee;
    --journey-tracker-dark-color: #18c6cd;
    --journey-tracker-line-color: #000000;
    --journey-tracker-bar-height: 12px;
}
```

## Issues, suggestions and feature requests

Please report them on [GitHub issues](https://github.com/roeltr/JourneyTracker/issues).

## Development

Requires Node.js 22.18 or later.

1. Install dependencies: `npm install`
2. Set `config.projectPath` in `package.json` to your Mendix test project (default `../../`).
3. Run `npm start` to rebuild on every change. The widget is written to `dist` and copied to the test project's `widgets` and `deployment` folders.

Other scripts:

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run build`   | Build the widget package into `dist`.    |
| `npm run release` | Lint and build a release package.        |
| `npm run lint`    | Check formatting and lint rules.         |
| `npm test`        | Run the unit tests.                      |

## License

[Apache-2.0](LICENSE)
