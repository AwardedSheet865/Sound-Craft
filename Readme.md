# SoundCraft (声纹)

**Interactive Mobile UX/UI Prototype (`360 × 800dp`)**  
Live Demo: [https://awardedsheet865.github.io/Sound-Craft/](https://www.google.com/search?q=https%3A%2F%2Fawardedsheet865.github.io%2FSound-Craft%2F)

Language Sections: [English](#english) · [中文](#中文) · [한국어](#한국어)

---

## English

### Overview
**SoundCraft** is a dark-mode mobile UX/UI prototype for a local Hi-Fi music player built to restore aging offline audio libraries—addressing noise floors, missing high frequencies (`>12kHz`), and garbled track metadata.

Designed around low cognitive load and effortless single-handed control, the player opens in a clean, neutral all-OFF state with primary playback and restoration controls anchored in the lower 45% thumb zone. All 9 screens feature smooth acoustic motion, a dead-center 5-band Pro EQ, synced bilingual lyrics, and instant 5-language switching.

### Key Features
- **Real-Time Acoustic Spectrum & Restoration:** High-DPI quadratic Bézier waveform with a smooth flat-to-wave entrance animation, continuous play/pause energy transitions, and interactive toggles for high-frequency restoration (`>12kHz`), noise-floor cleanup (`-42dB`), and track metadata repair.
- **45% Thumb-Zone Ergonomics:** Transport controls, vocal warmth slider, restoration chips, 4-mode loop control, favorite toggle, and queue dock sit comfortably within natural thumb reach.
- **5-Band Vertical Pro EQ:** Custom pointer-draggable vertical faders (`60Hz`, `230Hz`, `910Hz`, `4kHz`, `14kHz`) that preserve full spectrum proportions without distortion.
- **Multi-Queue Bottom Sheet & Folder Scanner:** Opaque bottom sheet supporting multiple independent playback queues, short-audio (`<30s`) filtering, and custom folder path scanning.
- **5-Language Localization:** Instant UI synchronization across **简体中文**, **繁體中文**, **日本語**, **한국어**, and **English**.
- **9-Screen Interactive Flow:** Welcome, Role Selection, Dynamic Spotlight Tour, Main Player (Default / Expanded Menu / Restored), Pro EQ, Bilingual Lyrics, and Multi-Queue Sheet.

### Design System
| Token | Value | Usage |
| :--- | :--- | :--- |
| Canvas | `#0E0F1D` | App background |
| Surface | `#17182B` | Cards & spectrum container |
| Sheet | `#1B1C31` | Opaque bottom sheet |
| Primary | `#D0BCFF` | Primary CTAs & active pills |
| Accent | `#7B61FF` | Active restoration chips & controls |
| Hi-Res Cyan | `#7CE8F8` | Restored high-frequency waveform |
| Favorite | `#FF4D6D` | Active favorite heart state |

### Project Structure
```text
.
├── index.html   # Interactive prototype markup & 9-screen layout
├── style.css    # Dark audio theme, Material Design 3 tokens & motion
├── app.js       # Spectrum renderer, EQ controls, queue state & i18n
└── README.md    # Project documentation
```

---

## 中文

### 项目概述
**声纹（SoundCraft）** 是一款专注于本地高解析度音频体验与老旧音源修复的深色模式移动端 UX/UI 交互原型（`360 × 800dp`），旨在解决本地离线音乐常见的底噪爆音、高频缺失（`>12kHz`）与标签乱码问题。

界面遵循低认知负荷与单手操控原则，主屏默认以全关纯净态进入，核心播放与修音控件全部下沉至底部 45% 拇指热区。全套 9 个界面统一配备平滑的声学动效、居中对齐的五段专业均衡器、双语同步歌词及五国语言实时切换。

### 核心功能
- **实时声波体检与智能修音：** 采用视网膜级二次贝塞尔频谱曲线，支持从平线到波形的渐进展开动效、播放/暂停平滑能量过渡，以及高频补全（`>12kHz`）、底噪清理（`-42dB`）和曲目标签修复开关。
- **底部 45% 拇指热区布局：** 播放控制、人声冷暖调节、修音胶囊按钮、四模式循环、红心收藏与队列入口均集中在单手舒适触达范围内。
- **五段专业竖向均衡器：** 支持指针拖动的居中五段推子（`60Hz`、`230Hz`、`910Hz`、`4kHz`、`14kHz`），展开调音时保持频谱图完整不变形。
- **多队列选歌抽屉与路径扫描：** 纯色不透明底部抽屉支持多歌单独立断点记忆、自动过滤 `<30s` 短语音，以及自定义本地文件夹路径扫描。
- **五国语言实时同步：** 支持 **简体中文**、**繁體中文**、**日本語**、**한국어** 与 **English** 一键同步切换。
- **完整 9 屏交互流程：** 涵盖欢迎页、萌新/老手分流、动态聚焦引导、主界面（全关/菜单展开/母带修复）、专业调音、双语歌词与选歌队列。

### 设计规范
| 变量 | 色值 | 用途 |
| :--- | :--- | :--- |
| Canvas | `#0E0F1D` | 全局深色画布 |
| Surface | `#17182B` | 信息卡片与频谱容器 |
| Sheet | `#1B1C31` | 不透明底部选歌抽屉 |
| Primary | `#D0BCFF` | 主操作按钮与激活态药丸 |
| Accent | `#7B61FF` | 修音激活态与收起按钮 |
| Hi-Res Cyan | `#7CE8F8` | 高频修复后声波曲线 |
| Favorite | `#FF4D6D` | 红心收藏激活态 |

### 目录结构
```text
.
├── index.html   # 交互原型页面结构与 9 屏布局
├── style.css    # 深色音频主题、Material Design 3 变量与动效
├── app.js       # 频谱渲染、均衡器交互、队列状态与多语言逻辑
└── README.md    # 项目说明文档
```

---

## 한국어

### 프로젝트 개요
**SoundCraft(声纹)** 는 오래된 로컬 음원 파일에서 자주 발생하는 바닥 노이즈, 고주파 손실(`>12kHz`), 깨진 메타데이터 문제를 해결하기 위해 설계된 다크 모드 모바일 UX/UI 인터랙티브 프로토타입(`360 × 800dp`)입니다.

낮은 인지 부담과 한 손 조작성을 목표로, 초기 진입 시 모든 기능을 끈 깔끔한 상태로 시작하며 주요 재생 및 복원 컨트롤을 하단 45% 엄지 핫존에 배치했습니다. 총 9개 화면 전반에 부드러운 음향 모션, 중앙 정렬 5밴드 프로 EQ, 이중 가사, 5개 국어 실시간 전환을 적용했습니다.

### 주요 기능
- **실시간 스펙트럼 진단 및 AI 음원 복원:** 고해상도 베지어 곡선 파형을 통해 평선에서 파형으로 부드럽게 전개되는 진입 모션과 재생/일시정지 연속 전환을 제공하며, 고주파 복원(`>12kHz`), 노이즈 제거(`-42dB`), 태그 복구 토글을 지원합니다.
- **하단 45% 엄지 핫존 설계:** 재생 컨트롤, 보컬 톤 슬라이더, 복원 칩, 4모드 반복 버튼, 하트 즐겨찾기, 큐 독을 한 손으로 자연스럽게 조작할 수 있습니다.
- **5밴드 세로형 프로 EQ:** 포인터 드래그를 지원하는 중앙 정렬 5밴드 페이더(`60Hz`, `230Hz`, `910Hz`, `4kHz`, `14kHz`)를 제공하며, EQ 확장 시에도 스펙트럼 비율이 왜곡되지 않습니다.
- **멀티 큐 바텀 시트 및 경로 스캔:** 불투명 바텀 시트에서 다중 재생 큐 전환, 30초 미만 짧은 음성 필터링, 사용자 지정 폴더 경로 스캔을 지원합니다.
- **5개 국어 실시간 동기화:** **简体中文**, **繁體中文**, **日本語**, **한국어**, **English** 언어를 즉시 전환할 수 있습니다.
- **9개 화면 전체 플로우:** 웰컴, 사용자 분기, 다이나믹 스포트라이트 가이드, 메인 플레이어(초기/메뉴 확장/복원 완료), 프로 EQ, 이중 가사, 멀티 큐 시트를 포함합니다.

### 디자인 시스템
| 토큰 | 색상 값 | 용도 |
| :--- | :--- | :--- |
| Canvas | `#0E0F1D` | 전체 다크 배경 |
| Surface | `#17182B` | 카드 및 스펙트럼 컨테이너 |
| Sheet | `#1B1C31` | 불투명 바텀 시트 |
| Primary | `#D0BCFF` | 주요 CTA 및 활성 필 |
| Accent | `#7B61FF` | 활성 복원 칩 및 닫기 버튼 |
| Hi-Res Cyan | `#7CE8F8` | 고주파 복원 후 파형 색상 |
| Favorite | `#FF4D6D` | 즐겨찾기 하트 활성 색상 |

### 프로젝트 구조
```text
.
├── index.html   # 인터랙티브 프로토타입 마크업 및 9개 화면 레이아웃
├── style.css    # 다크 오디오 테마, Material Design 3 토큰 및 모션
├── app.js       # 스펙트럼 렌더러, EQ 제어, 큐 상태 및 다국어 로직
└── README.md    # 프로젝트 문서
```
