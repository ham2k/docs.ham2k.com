---
title: Maps
description: The map of an operation's contacts, its styles and options, and the Maps view for exploring parks and summits.
sidebar:
  order: 4
---

Ham2K Power Logger has two maps. Each operation has a **MAP** tab that draws its contacts, and on the home screen you'll find a **Maps** view, where you can look around at parks, summits and other references before you go out.

## The operation's Map tab

![The MAP tab of an operation highlighted, with a line from the operating location to each contact](./maps-operation.png)

On the map you'll see:

- **Each contact** as a circle in the color of its band. The stronger the signal report you received, the larger the circle.
- **Your location** as a black circle, with a line from every contact back to it.
- **The operation's references**, such as its park or summit, each with its activity's icon. Zoom in to see the outline of a park or the activation zone of a summit, for the programs that publish them.
- **The contact you're logging**, highlighted while you type its call or edit it.

Tap a contact to see its callsign, distance, signal report, mode, band and time. Tap your own location to see its grid square.

### Where the locations come from

Your side is the operation's location. An operation with a park or summit takes it from the reference, and you can set it yourself in the operation's setup. See [Operations](/logger/logging/operations/). With no location there's nothing to draw lines to.

The other station's place comes from its [callsign lookup](/logger/finding-stations/callsign-lookups/), in this order of preference: a grid square, a state, or as a last resort the country. If a contact has a park or summit, the map draws it at the reference. To correct one, edit the contact and enter its grid.

When the map has only a country to go by, it puts every station of that country on the same point. That's what you see when most lookups return no grid square, for example with a QRZ.com account that has no subscription.

Until a contact has a location, the tab says "No QSO locations yet."

### Moving around

Drag to move, and pinch or scroll to zoom. On a computer you can also use the **Zoom in** and **Zoom out** buttons. The buttons on the map let you:

- switch between **Flat** and **Globe**
- turn the map back north-up, when you've rotated it
- make an [**Operation Postcard**](/logger/finding-stations/postcards/), a picture to save or share, with the camera button

On Linux, and on Windows computers that can't show the usual map, the Logger draws a simpler one with no globe.

### Map options

Open the **MAP** tab's settings to change how this map looks and behaves. Each map panel keeps its own.

| Setting | What it does |
| --- | --- |
| **Map Style** | **Automatic**, **Liberty**, **Bright**, **Positron**, **Voyager** or **Dark Matter**. |
| **Show Callsigns** | Draws each contact as a label with its callsign, in its band's color, instead of a circle. |
| **Show Grayline** | Shades the night side of the Earth, with twilight as a gradient. |
| **Map Movements** | What the map does when you start a contact: zoom or center on the line to the station, zoom or center on the station's location, or **Don't change the map view**. |
| **Map Framing** | What the map shows the rest of the time: all contacts, your country, your continent, the whole world, or **Don't change the map view**. |

![The settings of the Map tab: Map Style, Show Callsigns, Show Grayline, Map Movements and Map Framing](./maps-settings.png)

See [Layouts and panels](/logger/customizing/layouts/) to add and arrange panels.

### Park and summit outlines

Outlines come from public datasets, which the map credits in its corner. They're for reference only: as the map itself says, do your own research before you rely on one. If an outline is wrong, zoom in on it and use the **Issues?** link under that reminder to send a report.

## The Maps view

Select **Maps** in the home screen's navigation to open a map that fills the window, centered on where you are. You'll see the references around you for the activities you've installed, with their outlines.

![The Maps view with nearby parks outlined. The two references at the point selected are listed at the top left, and the first one is highlighted on the map](./maps-view.png)

- Use **Search** at the top to find parks, summits and other references by name or number. Pick a result and the map goes there.
- **Tap the map** to list the references at that point. Select **Start an operation with these references** and the Logger creates a new operation with them, and opens its setup for you to check.
- Open **Activities** to choose which programs' references the map draws.
- Open **Layers** to choose the **Base map**, including **Satellite (Esri)** imagery, and to add **Boundaries** and **Park facilities** on top.
- Select **Current location** to bring the map back to where you are.
