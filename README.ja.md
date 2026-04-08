<div align="center">

<img src="docs/banner.png" alt="996 — あなたの AI 同僚たちは残業中" width="800" />

<br/>

**「あなたが書くコードの一行一行、彼らは残業中。」**

VS Code / Cursor 拡張機能 —— ピクセルアート風の中国式オフィス。あなたの AI Agent が、歩いて、愚痴って、サボる同僚に変身します。

<br/>

[![Version](https://img.shields.io/badge/version-0.2.0-dc3232?style=flat-square)](https://github.com/noya21th/996/releases)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![VS Code](https://img.shields.io/badge/VS%20Code-1.105+-5c2d91?style=flat-square&logo=visual-studio-code)](https://code.visualstudio.com/)
[![Cursor](https://img.shields.io/badge/Cursor-対応-00d4aa?style=flat-square)](https://cursor.com)

[中文](README.md) · [English](README.en.md) · **日本語** · [Français](README.fr.md) · [العربية](README.ar.md) · [Русский](README.ru.md)

</div>

---

## これは何？

ターミナルで Claude Code を起動するたびに、オフィスに新しい同僚が「入社」します。彼らは自動的にデスクに着き、Agent が実行中の操作（ファイル読み取り、コード記述、コマンド実行……）に応じてリアルタイムでアニメーションを表示し、時折ぼやきを漏らします。

**壁紙でもなく、おもちゃでもなく —— あなたの AI ワークフロー可視化パネルです。**

<br/>

<div align="center">
<table>
<tr>
<td align="center"><img src="docs/screenshot-office-overview.jpg" width="400" /><br/><sub>全景ビュー · パーティション内で全員残業中</sub></td>
<td align="center"><img src="docs/screenshot-character-card.jpg" width="280" /><br/><sub>キャラクターをクリック · デスクカードを表示</sub></td>
</tr>
<tr>
<td align="center"><img src="docs/screenshot-open-workspace.jpg" width="400" /><br/><sub>オープンワークスペース · デスク密集型レイアウト</sub></td>
<td align="center"><img src="docs/screenshot-lounge-area.jpg" width="280" /><br/><sub>休憩エリア · サボり専用コーナー</sub></td>
</tr>
</table>
</div>

---

## 6人の同僚

> 各同僚は独自の人格、専用の愚痴セリフ、仕事スタイルを持っています。  
> Agent が 6 人を超えると、システムが自動でスキン変更＋色相シフトを行い、見た目が被ることはありません。

|    キャラ    |           職種            |       性格        | 口癖                                       |
| :----------: | :-----------------------: | :---------------: | :----------------------------------------- |
| **比比拉布** |   フロントエンド · 3 歳   |  天然 · お人好し  | _"また俺一人でやるのか..."_                |
| **八嘎呀路** |  バックエンド設計 · 5 歳  |    短気 · 直球    | _"このコード誰が書いたんだ！！"_           |
| **我的刀盾** | インフラエンジニア · 4 歳 | 達観 · 寝そべり族 | _"どうでもいい 何でもいいよ"_              |
| **巴巴博一** |   UI デザイナー · 2 歳    | ふんわり · ガチ勢 | _"最高のものを作りたい"_                   |
| **歪比巴卜** |   テックリード · 35 歳    |   ガチ · 大御所   | _"若いの、おいで、教えてやるよ"_           |
| **咕咕嘎嘎** |  テストエンジニア · 3 歳  |  毒舌 · あら探し  | _"このコード、足で書いてもバグ見つかるわ"_ |

---

## コア機能

### Agent リアルタイム可視化

- 各 Claude Code ターミナル＝オフィス内の 1 キャラクター、**1:1 バインド**
- JSONL セッションファイルをリアルタイム解析し、Agent の操作に連動してアニメーション切替
  - `Write` / `Edit` / `Bash` → タイピングアニメーション
  - `Read` / `Grep` / `Glob` → 読書アニメーション
  - アイドル → 散歩 / サボり / ぼーっとする
- サブタスク（Sub-agent）は自動的に子キャラクターを生成し、親の隣に着席
- Matrix 風デジタルレイン演出：入社 / 退社アニメーション

### 昼夜サイクル

オフィスの照明がシステム時刻に連動して変化 —— 6 つの時間帯がシームレスに遷移：

| 時間帯 |  時刻   | 雰囲気                 |
| :----: | :-----: | :--------------------- |
| 夜明け | 06 – 08 | 暖かいオレンジの朝焼け |
|  日中  | 08 – 17 | 通常照明               |
| 夕暮れ | 17 – 19 | 夕陽の残光             |
|   宵   | 19 – 21 | 照明が徐々に暗く       |
|  深夜  | 21 – 06 | 残業モード             |

### 頭上ステータスバブル

- **100 以上の業務ステータス**：ソースコード閲覧、高速イテレーション、目標すり合わせ、粒度確認……
- **大手企業バズワード搭載**：エコシステム連携、ビジネスエンパワーメント、認知アップデート……
- **キャラ愚痴**：30% の確率でキャラクター専用セリフが発動

### カメラ制御

3 つのプリセット視点をワンクリックで切替：

|     モード     | 説明                             |
| :------------: | :------------------------------- |
|      全景      | オフィス全体を俯瞰               |
|      追従      | 選択中のキャラにカメラ固定       |
| クローズアップ | 8 倍ズームで各ピクセルまで鮮明に |

### オフィスエディター

オフィスレイアウトを自由にデザイン：

- 7 種類の床材質＋壁の自動タイリング（auto-tile）
- 40 種類以上の家具：パーティションデスク、ウォーターサーバー、折りたたみベッド、赤提灯、企業スローガン、出前袋、タピオカ……
- 回転（R）/ 状態切替（T）/ HSB カラーリング / サーフェス配置に対応
- ドラッグ移動、Ctrl+Z で元に戻す（50 段階）、グリッド自動拡張（最大 64x64）
- JSON レイアウトのインポート / エクスポート、ウィンドウ間自動同期

### レイアウト図から JSON 変換

オフィスの平面図を撮影 → 画像を選択 → 自動で Claude を呼び出し → 使用可能なレイアウト JSON を出力。

### Hook 連携

Claude Code Hook から直接イベントを受信し、JSONL ポーリングより高速かつ正確：

- ターン終了 → キャラクターが即座にアイドル状態へ
- 権限待ち → 頭上にアンバー色の通知バブルを表示
- サウンド通知対応（上昇 2 音符リマインド、オフ可能）

---

## クイックスタート

### 環境要件

- **エディター**：VS Code ≥ 1.105 または Cursor
- **AI**：[Claude Code CLI](https://docs.anthropic.com/en/docs/claude-code) がインストール済みであること

### ソースからビルド

```bash
git clone https://github.com/noya21th/996.git
cd 996

# 依存関係のインストール
npm install
cd webview-ui && npm install && cd ..
cd server && npm install && cd ..

# ビルド
npm run build

# VSIX パッケージ作成
npx vsce package --no-dependencies
```

### インストール

```bash
# VS Code
code --install-extension 996-0.2.0.vsix --force

# Cursor（macOS）
/Applications/Cursor.app/Contents/Resources/app/bin/code \
  --install-extension 996-0.2.0.vsix --force
```

### 使い方

1. コマンドパレット → `996: 显示面板`
2. `+ 智能体` をクリック → 起動モードを選択
3. Claude Code ターミナルとピクセルキャラクターが同時に出現
4. Claude にタスクを与えて、同僚たちが忙しくなる様子を眺めよう

---

## 技術アーキテクチャ

```
┌──────────────────────────────────────────────────┐
│  VS Code Extension Host                          │
│  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Terminal  │  │  JSONL   │  │   Hook HTTP   │  │
│  │ Manager   │→│  Watcher  │←│    Server      │  │
│  └──────────┘  └────┬─────┘  └───────┬───────┘  │
│                     │ postMessage     │           │
│              ┌──────▼────────────────▼────────┐  │
│              │     React Webview (Canvas 2D)   │  │
│              │  ┌────────┐ ┌────────┐ ┌─────┐ │  │
│              │  │ Office │ │ Editor │ │ UI  │ │  │
│              │  │ Engine │ │ System │ │     │ │  │
│              │  └────────┘ └────────┘ └─────┘ │  │
│              └────────────────────────────────┘  │
└──────────────────────────────────────────────────┘
```

| モジュール           | 技術                                                                               |
| :------------------- | :--------------------------------------------------------------------------------- |
| 拡張バックエンド     | TypeScript · VS Code Extension API · esbuild                                       |
| 可視化フロントエンド | React 19 · TypeScript · Vite · Canvas 2D                                           |
| Hook サーバー        | Node.js HTTP · 自動検出（`~/.pixel-agents/server.json`）                           |
| アセットパイプライン | 自社開発 7 段階抽出ツールチェーン（トリミング → 検出 → メタデータ → エクスポート） |
| テスト               | Vitest · Playwright E2E · Node Test Runner                                         |

---

## プロジェクト構成

```
src/                 拡張バックエンド（ターミナル管理、ファイル監視、メッセージディスパッチ）
webview-ui/          React フロントエンド（Canvas レンダリング、キャラクターエンジン、エディター）
  public/assets/       ピクセルアセット（キャラクター、家具、床、壁）
server/              Hook イベント受信サーバー
scripts/             アセット抽出パイプライン（7 段階）
PIC-JSON/            平面図 → レイアウト JSON 変換ツール
docs/                ドキュメント素材
```

---

## 謝辞

本プロジェクトは [pixel-agents](https://github.com/pablodelucca/pixel-agents) をベースに改造したものです。原作を基に中国式オフィスのテーマを再設計し、キャラクター人格システム、昼夜サイクル、NPC パスファインディング、ステータスバブル、レイアウト図変換などの機能を追加しました。原作者 [Pablo De Lucca](https://github.com/pablodelucca) の素晴らしい仕事に感謝します。

---

## ライセンス

[MIT](LICENSE)

---

<div align="center">

<sub>

_「996.ICU —— 朝 9 時から夜 9 時まで、週 6 日働けば、最後は ICU 行き。」_

_でもこのオフィスでは、誰も病気にならない。なぜなら彼らはピクセルだから。_

</sub>

</div>
