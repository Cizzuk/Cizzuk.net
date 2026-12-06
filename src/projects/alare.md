---
layout: "default"
lang: "en"
permalink: "/projects/alare/"
title: "Alare"
description: "Alarm app to prevent oversleeping"
icon: "/assets/projects/alare/icon.png"
preview:
  - "/assets/projects/alare/preview1.png"
  - "/assets/projects/alare/preview2.png"
  - "/assets/projects/alare/preview3.png"
version: "2.1"
links:
  itunes_app: "6759486773"
  appstore: "https://apps.apple.com/app/alare/id6759486773"
  altstore: "/altstore/?appname=Alare&bundleid=net.cizzuk.alare"
  github: "https://github.com/Cizzuk/Alare"
  forgejo: "https://forgejo.cizzuk.net/Cizzuk/Alare"
---

{% from 'AppBox.njk' import AppBox %}
{% from 'AppDownload.njk' import AppDownload %}
{% from 'AppPreview.njk' import AppPreview %}
{% set thisapp = { title: title, description: description, icon: icon } %}

{{ AppBox(thisapp, "h1") }}

{{ AppDownload(links.appstore, links.altstore) }}

This is an alarm app. However, you cannot stop it easily.

Alare's alarm will continue to snooze automatically until you perform a special action. To prevent oversleeping, select an action that you believe will wake you up!

{{ AppPreview(preview) }}

## Wake-up Actions

Here are the actions available to stop an alarm:

- Wave Device
  - Wave the device slowly and broadly like a flag.
- Scan Code
  - Scan the code placed outside the bed.
- Drum Roll
  - Drum roll your fingers on the screen.
- Tap Button
  - Just tap the button once.

## Information

Version: {{ version }}

<details>
  <summary>Compatibility</summary>
  <ul>
    <li>iOS 26.2 or later.</li>
    <li>iPadOS 26.2 or later.</li>
  </ul>
</details>

<details>
  <summary>Languages</summary>
  <ul>
    <li>English</li>
    <li>Japanese</li>
  </ul>
</details>

### License

This application is licensed under the [CC0 1.0 Universal]({{ links.github }}/blob/main/LICENSE).

### Source Code

The app is open source, the source code is available on [GitHub]({{ links.github }}) and [Forgejo]({{ links.forgejo }}).
