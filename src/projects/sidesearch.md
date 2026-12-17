---
layout: "default"
lang: "ja"
permalink: "/projects/sidesearch/"
title: "Side Search"
description: "サイドボタンをカスタマイズ"
icon: "/assets/projects/sidesearch/icon.png"
preview:
  - "/assets/projects/sidesearch/preview1.png"
  - "/assets/projects/sidesearch/preview2.png"
  - "/assets/projects/sidesearch/preview3.png"
version: "4.4"
links:
  itunes_app: "6756973793"
  appstore: "https://apps.apple.com/app/side-search/id6756973793"
  altstore: "/altstore/?appname=Side%20Search&bundleid=net.cizzuk.sidesearch"
  github: "https://github.com/Cizzuk/Side-Search"
  forgejo: "https://forgejo.cizzuk.net/Cizzuk/Side-Search"
---

{% from 'AppBox.njk' import AppBox %}
{% from 'AppDownload.njk' import AppDownload %}
{% from 'AppPreview.njk' import AppPreview %}
{% set thisapp = { title: title, description: description, icon: icon } %}

{{ AppBox(thisapp, "h1") }}

{{ AppDownload(links.appstore, links.altstore) }}

サイドボタンやアクションボタンから素早く起動して、お好みのAIアシスタントや検索エンジンを、音声アシスタントとして利用できます。

このアプリは[Side Button Access](https://developer.apple.com/documentation/AppIntents/Launching-your-voice-based-conversational-app-from-the-side-button-of-iPhone)を利用した、サイドボタンをカスタマイズするための音声ベース会話アプリです。

{{ AppPreview(preview) }}

## 機能

### サイドボタンから起動

日本のiPhoneでは、サイドボタンにSide Searchのアシスタントを割り当てることができます。  
サイドボタンを長押しして、お気に入りのアシスタントを起動できます。

### アシスタント

#### URLベースアシスタント

カスタムのURLを設定することで、さまざまなAIアシスタントや検索エンジンをアシスタントにできます。

#### Apple Foundation Models

Apple Intelligenceに対応しているデバイスで、プライバシー重視のモデルと会話をすることができます。

#### Claude API

ご自身のAPIキーを使用して、ClaudeにWeb検索を頼んだり、質問をすることができます。

#### Google Gemini API

ご自身のAPIキーを使用して、Geminiと会話をしたり、Web検索を頼むことができます。

#### Side Bridge

より高度なユーザー向けに、[Side Bridge](https://cizz.uk/sidebridge)と呼ばれるエンドポイントを作成することで、任意のアシスタントを利用できます。

## 情報

バージョン: {{ version }}

<details>
  <summary>互換性</summary>
  <ul>
    <li>iOS 27.0 またはそれ以降。</li>
    <li>iPadOS 27.0 またはそれ以降。</li>
  </ul>
</details>

<details>
  <summary>言語</summary>
  <ul>
    <li>英語</li>
    <li>日本語</li>
  </ul>
</details>

### ライセンス

このアプリは[CC0 1.0 Universal]({{ links.github }}/blob/main/LICENSE)でライセンスされています。

### ソースコード

このアプリはオープンソースです。ソースコードは[GitHub]({{ links.github }})と[Forgejo]({{ links.forgejo }})で利用できます。
