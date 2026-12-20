---
layout: home
hero:
  name: PDF Preview
  text: Discord で PDF を<br>プレビューしよう
  tagline: 各ページを画像に変換し、<br>チャンネル上で確認できます。
  image:
    src: /discord-pdf-preview.png
    alt: PDF Preview
  actions:
    - theme: brand
      text: Bot を追加
      link: https://discord.com/oauth2/authorize?client_id=1103559284572291162
    - theme: alt
      text: 使い方
      link: /ja/guide/install
    - theme: alt
      text: GitHub
      link: https://github.com/fjktkm/discord-pdf-preview

features:
  - icon: 📘
    title: 投稿済みの PDF を見る
    details: メッセージのメニューから、添付された PDF をページごとの画像に変換できます。
  - icon: 📁
    title: /pdf で共有する
    details: コマンドに PDF を添付すると、元のファイルと画像をまとめてチャンネルに投稿できます。
  - icon: 🔐
    title: 自分だけで確認する
    details: 投稿済みの PDF も手元の PDF も、変換した画像を自分だけに表示できます。
---

## よくある質問 {#faq}

### PDF を投稿すると自動で変換されますか？

変換はコマンドを実行したときだけ行われます。投稿済みのファイルにはメッセージの **アプリ** メニューを使ってください。

### 変換できないときは？

Bot がそのチャンネルでメッセージを送信し、ファイルを添付できるように権限が設定されているか確認してください。

### ファイルは保存されますか？

Bot は処理が終わるとすぐに一時ファイルを削除します。詳しくは [プライバシーポリシー](./privacy.md) をご覧ください。
