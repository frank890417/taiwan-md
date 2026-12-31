export const dashboardUI = {
  en: {
    // Meta
    'dashboard.meta.title': 'Dashboard — Digital Organism Monitor',
    'dashboard.meta.description':
      'Real-time health monitoring of the Taiwan.md digital organism — article registry, organ health, translation coverage, and growth metrics',

    // Hero
    'dashboard.hero.title': 'Digital Organism Monitor',
    'dashboard.hero.subtitle': 'The public anatomy room of Taiwan.md',
    'dashboard.hero.description':
      'Every organ, every cell, every heartbeat — transparent and visible to all.',

    // Vital Signs
    'dashboard.vitals.title': 'Vital Signs',
    'dashboard.vitals.heartbeat': 'Heartbeat',
    'dashboard.vitals.heartbeat.desc': 'Articles added/updated (7 days)',
    'dashboard.vitals.cells': 'Total Cells',
    'dashboard.vitals.cells.desc': 'zh-TW articles (SSOT)',
    'dashboard.vitals.immunity': 'Human Reviewed',
    'dashboard.vitals.immunity.desc':
      'Articles reviewed by a person ÷ all articles',
    'dashboard.vitals.dna': 'DNA Diversity',
    'dashboard.vitals.dna.desc': 'Language coverage',
    'dashboard.vitals.revision': 'Revision Depth',
    'dashboard.vitals.revision.desc': 'Avg. revisions per article',
    'dashboard.vitals.featured': 'Featured',
    'dashboard.vitals.featured.desc': 'Spotlight articles',

    // Article Registry
    'dashboard.registry.title': 'Article Registry',
    'dashboard.registry.subtitle':
      'Complete inventory of all cells in the organism',
    'dashboard.registry.search': 'Search articles...',
    'dashboard.registry.filter.category': 'Category',
    'dashboard.registry.filter.all': 'All',
    'dashboard.registry.filter.reviewed': 'Human Reviewed',
    'dashboard.registry.filter.reviewed.yes': 'Reviewed',
    'dashboard.registry.filter.reviewed.no': 'Not Reviewed',
    'dashboard.registry.filter.featured': 'Featured',
    'dashboard.registry.filter.translation': 'Translation',
    'dashboard.registry.filter.translation.has-en': 'Has English',
    'dashboard.registry.filter.translation.missing-en': 'Missing English',
    'dashboard.registry.col.title': 'Title',
    'dashboard.registry.col.category': 'Category',
    'dashboard.registry.col.date': 'Date',
    'dashboard.registry.col.verified': 'Verified',
    'dashboard.registry.col.reviewed': 'Reviewed',
    'dashboard.registry.col.words': 'Words',
    'dashboard.registry.col.tags': 'Tags',
    'dashboard.registry.col.translations': 'Languages',
    'dashboard.registry.col.revisions': 'Rev.',
    'dashboard.registry.showing': 'Showing',
    'dashboard.registry.of': 'of',
    'dashboard.registry.articles': 'articles',
    'dashboard.registry.col.cover': 'Cover',
    'dashboard.registry.col.images': 'Images',
    'dashboard.registry.col.modules': 'Modules',
    'dashboard.registry.filter.media': 'Media',
    'dashboard.registry.filter.media.no-cover': 'No cover',
    'dashboard.registry.filter.media.no-image': 'No images at all',
    'dashboard.registry.filter.media.credit-gap': 'Cover credit incomplete',
    'dashboard.registry.cover.yes': 'Has cover',
    'dashboard.registry.cover.no': 'None',
    'dashboard.registry.cover.unknown': 'Unknown',
    'dashboard.registry.cover.credit-gap': 'Cover credit fields incomplete',
    'dashboard.registry.cover.file-missing': 'Cover file is missing',
    'dashboard.registry.modules.total': 'All modules',
    'dashboard.registry.stats.cover': 'Cover coverage',
    'dashboard.registry.stats.images': 'With body images',
    'dashboard.registry.stats.data-modules': 'With data modules',
    'dashboard.registry.stats.by-category': 'Cover coverage by category',
    'dashboard.registry.stats.unknown-note': '{n} unknown, excluded',

    // Organism Anatomy
    'dashboard.organism.title': 'Organism Anatomy',
    'dashboard.organism.subtitle': 'Health status of each organ system',
    'dashboard.organism.score': 'Health Score',
    'dashboard.organism.trend.up': 'Improving',
    'dashboard.organism.trend.down': 'Declining',
    'dashboard.organism.trend.stable': 'Stable',

    // Translation Coverage
    'dashboard.translation.title': 'Translation Coverage',
    'dashboard.translation.subtitle':
      'How many cells have been replicated across languages',
    'dashboard.translation.ssot': 'Source of Truth',
    'dashboard.translation.full': 'Full Coverage',
    'dashboard.translation.growing': 'Growing',
    'dashboard.translation.seedling': 'Seedling',
    'dashboard.translation.legend.aria': 'Translation status legend',
    'dashboard.translation.legend.fresh': 'Fresh — up-to-date with zh source',
    'dashboard.translation.legend.stale': 'Stale — zh source moved forward',
    'dashboard.translation.legend.missing': 'Missing — no translation yet',
    'dashboard.translation.legend.format':
      'translated / stale-or-missing per category',

    // Immune System
    'dashboard.immune.title': 'Immune System',
    'dashboard.immune.subtitle': 'Quality defense status and pending tasks',
    'dashboard.immune.reviewed': 'Human Reviewed',
    'dashboard.immune.featured': 'Featured',
    'dashboard.immune.verified': 'Last Verified',
    'dashboard.immune.defense.title': 'Defense Lines',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': 'Auto-scan, score >4 = blocked',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'EDITORIAL v4 standard',
    'dashboard.immune.defense.line3': 'Quality Rewrite',
    'dashboard.immune.defense.line3.desc': 'Manual trigger rewrite',
    'dashboard.immune.defense.line4': 'EDITORIAL Update',
    'dashboard.immune.defense.line4.desc': 'Quality gene evolution',
    'dashboard.immune.queue.title': 'Immune Queue',
    'dashboard.immune.queue.desc':
      'Articles needing human review (oldest first)',

    // Growth
    'dashboard.growth.title': 'Growth Timeline',
    'dashboard.growth.subtitle': "The organism's evolution over time",
    'dashboard.growth.total': 'Total Articles',
    'dashboard.growth.daily': 'Daily New',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Cognitive Layer (Self-Awareness System)',
    'dashboard.hero.stat.articles': 'Articles',
    'dashboard.hero.stat.languages': 'Languages',
    'dashboard.hero.stat.contributors': 'Contributors',
    'dashboard.nav.activity': 'Recent Activity',
    'dashboard.nav.healthDistribution': 'Health Distribution',
    'dashboard.nav.i18nCoverage': 'UI Translation',
    'dashboard.nav.spores': 'Spores & Reach',
    'dashboard.nav.contributors': 'Contributors',
    'dashboard.nav.contentAnalysis': 'Content Analysis',
    'dashboard.nav.opsStatus': 'Operational Status',
    'dashboard.nav.analytics': 'Live Pulse',
    'dashboard.nav.supporters': 'Supporters',
    'dashboard.nav.nextSteps': 'Next Steps',
    'dashboard.nav.ariaLabel': 'Jump to section',
    'dashboard.nav.heading': 'Jump to',
    'dashboard.activity.title': '🔔 Recent Activity',
    'dashboard.analytics.title': '📡 Live Pulse',
    'dashboard.analytics.subtitle':
      'GA behavior + Search intent + Cloudflare edge signals',
    'dashboard.contentAnalysis.title': '📊 Content Analysis',
    'dashboard.contentAnalysis.subtitle':
      'Article distribution across categories',
    'dashboard.contributors.title': '👥 Contribution Leaderboard',
    'dashboard.contributors.subtitle':
      'Top 20 contributors by commits + primary area (content / system / translation)',
    'dashboard.contributors.top20': '🏆 Top 20 Contributors',
    'dashboard.contributors.byArea': '📊 By Primary Area',
    'dashboard.contributors.recentlyJoined': '🌱 Recently Joined',
    'dashboard.contributors.recentlyJoined.desc':
      'First-time contributors in the last 30 days',
    'dashboard.healthDistribution.title': '📊 Health Distribution',
    'dashboard.healthDistribution.subtitle': 'How healthy are our articles?',
    'dashboard.i18nCoverage.title': '🔤 UI Translation Coverage',
    'dashboard.i18nCoverage.subtitle':
      'How many UI strings (src/i18n/) each language has translated. Differs from article-level translation above.',
    'dashboard.immune.citationHealth.title': '📋 Citation Health',
    'dashboard.immune.citationHealth.desc': 'How verifiable is the knowledge?',
    'dashboard.nextSteps.title': '🎯 Next Steps',
    'dashboard.nextSteps.subtitle': 'Highest-impact contributions right now',
    'dashboard.ops.time.never': 'never fired',
    'dashboard.ops.time.justNow': 'just now',
    'dashboard.ops.time.minutesAgo': '{n}m ago',
    'dashboard.ops.time.hoursAgo': '{n}h ago',
    'dashboard.ops.time.daysAgo': '{n}d ago',
    'dashboard.ops.status.operational': 'Operational',
    'dashboard.ops.status.degraded': 'Degraded',
    'dashboard.ops.status.down': 'Down',
    'dashboard.ops.status.disabled': 'Disabled',
    'dashboard.ops.title': '🩺 Operational Status',
    'dashboard.ops.subtitle':
      "Is this organism's automation alive right now — routine flywheel, babel translation infra, recent incidents.",
    'dashboard.ops.staleNote':
      "⚠️ Routine snapshot is {n}h old — data-refresh rider hasn't run",
    'dashboard.ops.routineFlywheel': '🔁 Routine Flywheel',
    'dashboard.ops.disabledPrefix': 'Disabled: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': 'Routine data unavailable this build.',
    'dashboard.ops.babelCoverage': '🌐 Babel Coverage',
    'dashboard.ops.babelSummary':
      'Gap total {gap} ({arrow} vs prev snapshot) · fresh +{fresh} in 24h',
    'dashboard.ops.babelEmpty': 'Babel data unavailable this build.',
    'dashboard.ops.recentIncidents': '🚨 Recent Incidents',
    'dashboard.ops.noIncidents': 'No active incidents.',
    'dashboard.ops.recentDeploys': '🚀 Recent Deploys',
    'dashboard.registry.columnToggle': '⚙️ Show all columns',
    'dashboard.registry.col.subcategory': 'Subcategory',
    'dashboard.registry.col.modified': 'Modified',
    'dashboard.registry.col.quality': 'Quality',
    'dashboard.registry.col.format': 'Format',
    'dashboard.spores.title': '🌱 Reproduction — Spores & Reach',
    'dashboard.spores.subtitle':
      'How Taiwan.md content travels beyond the website',
    'dashboard.spores.topPerformers': '🔥 Top Performers',
    'dashboard.spores.gaAmplification': '📈 GA Amplification',
    'dashboard.spores.gaAmplification.desc':
      'How much did spores boost article traffic vs baseline?',
    'dashboard.spores.platformComparison': '🆚 Platform Comparison',
    'dashboard.spores.backfillStatus': '🚨 Backfill Status',
    'dashboard.spores.backfillStatus.desc':
      'Spores published ≥7 days ago without metrics = OVERDUE',
    'dashboard.spores.weeklyPulse': '📅 Weekly Pulse',

    // Client-side strings (2026-12-19 dashboard 0-B1): read by
    // src/scripts/dashboard/*.js through the #dashboard-i18n payload — see
    // dashboardClientKeys at the bottom of this file.
    'dashboard.timestamp.updated': 'Updated {time} ({rel})',
    'dashboard.activity.empty': 'No recent activity',
    'dashboard.footer.generated': 'Data generated {time}',
  },
  ja: {
    // Meta
    'dashboard.meta.title':
      'Dashboard -- デジタル生命体リアルタイムモニタリング',
    'dashboard.meta.description':
      'Taiwan.md デジタル生命体のリアルタイム健康モニタリング -- 記事総覧、器官の健康状態、翻訳カバレッジ、成長指標',

    // Hero
    'dashboard.hero.title': 'デジタル生命体リアルタイムモニタリング',
    'dashboard.hero.subtitle': 'Taiwan.md の公開解剖室',
    'dashboard.hero.description':
      'すべての器官、すべての細胞、すべての鼓動 -- 透明で、誰もが見られる。',

    // Vital Signs
    'dashboard.vitals.title': 'バイタルサイン',
    'dashboard.vitals.heartbeat': '心拍',
    'dashboard.vitals.heartbeat.desc': '直近7日間の追加・更新記事',
    'dashboard.vitals.cells': '総細胞数',
    'dashboard.vitals.cells.desc': '中国語記事（SSOT）',
    'dashboard.vitals.immunity': '人間レビュー',
    'dashboard.vitals.immunity.desc': '人がレビューした記事 ÷ 全記事',
    'dashboard.vitals.dna': 'DNA 多様性',
    'dashboard.vitals.dna.desc': '言語カバレッジ',
    'dashboard.vitals.revision': '修訂深度',
    'dashboard.vitals.revision.desc': '記事あたり平均修訂回数',
    'dashboard.vitals.featured': '注目',
    'dashboard.vitals.featured.desc': 'スポットライト記事',

    // Article Registry
    'dashboard.registry.title': '記事総覧表',
    'dashboard.registry.subtitle': '生命体のすべての細胞を網羅する一覧',
    'dashboard.registry.search': '記事を検索...',
    'dashboard.registry.filter.category': 'カテゴリ',
    'dashboard.registry.filter.all': 'すべて',
    'dashboard.registry.filter.reviewed': '人間レビュー',
    'dashboard.registry.filter.reviewed.yes': 'レビュー済み',
    'dashboard.registry.filter.reviewed.no': '未レビュー',
    'dashboard.registry.filter.featured': '注目',
    'dashboard.registry.filter.translation': '翻訳',
    'dashboard.registry.filter.translation.has-en': '英語あり',
    'dashboard.registry.filter.translation.missing-en': '英語なし',
    'dashboard.registry.col.title': 'タイトル',
    'dashboard.registry.col.category': 'カテゴリ',
    'dashboard.registry.col.date': '日付',
    'dashboard.registry.col.verified': '検証',
    'dashboard.registry.col.reviewed': 'レビュー',
    'dashboard.registry.col.words': '文字数',
    'dashboard.registry.col.tags': 'タグ',
    'dashboard.registry.col.translations': '言語',
    'dashboard.registry.col.revisions': '修訂',
    'dashboard.registry.showing': '表示',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': '件の記事',
    'dashboard.registry.col.cover': 'カバー',
    'dashboard.registry.col.images': '画像',
    'dashboard.registry.col.modules': 'モジュール',
    'dashboard.registry.filter.media': 'メディア',
    'dashboard.registry.filter.media.no-cover': 'カバーなし',
    'dashboard.registry.filter.media.no-image': '画像が一枚もない',
    'dashboard.registry.filter.media.credit-gap': 'カバーのクレジット不備',
    'dashboard.registry.cover.yes': 'あり',
    'dashboard.registry.cover.no': 'なし',
    'dashboard.registry.cover.unknown': '不明',
    'dashboard.registry.cover.credit-gap': 'カバーのクレジット欄が不足',
    'dashboard.registry.cover.file-missing': 'カバーのファイルが見つからない',
    'dashboard.registry.modules.total': '全モジュール',
    'dashboard.registry.stats.cover': 'カバー率',
    'dashboard.registry.stats.images': '本文に画像あり',
    'dashboard.registry.stats.data-modules': 'データ系モジュールあり',
    'dashboard.registry.stats.by-category': 'カテゴリ別カバー率',
    'dashboard.registry.stats.unknown-note': '{n} 件は不明のため除外',

    // Organism Anatomy
    'dashboard.organism.title': '器官解剖',
    'dashboard.organism.subtitle': '各器官システムの健康状態',
    'dashboard.organism.score': '健康スコア',
    'dashboard.organism.trend.up': '上昇中',
    'dashboard.organism.trend.down': '下降中',
    'dashboard.organism.trend.stable': '安定',

    // Translation Coverage
    'dashboard.translation.title': '翻訳カバレッジ',
    'dashboard.translation.subtitle': 'どれだけの細胞が他の言語に複製されたか',
    'dashboard.translation.ssot': '単一信頼源',
    'dashboard.translation.full': '完全カバレッジ',
    'dashboard.translation.growing': '成長中',
    'dashboard.translation.seedling': '発芽期',
    'dashboard.translation.legend.aria': '翻訳ステータス凡例',
    'dashboard.translation.legend.fresh': '最新 — zh ソースと同期済み',
    'dashboard.translation.legend.stale': '旧版 — zh ソースが先行',
    'dashboard.translation.legend.missing': '未訳 — まだ翻訳なし',
    'dashboard.translation.legend.format': '翻訳済 / 未訳・旧版 (カテゴリ別)',

    // Immune System
    'dashboard.immune.title': '免疫システム',
    'dashboard.immune.subtitle': '品質防御の状態と待機中タスク',
    'dashboard.immune.reviewed': '人間レビュー',
    'dashboard.immune.featured': '注目記事',
    'dashboard.immune.verified': '最終検証',
    'dashboard.immune.defense.title': '防御ライン',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': '自動スキャン、4点超でブロック',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'EDITORIAL v4 基準',
    'dashboard.immune.defense.line3': '品質リライト',
    'dashboard.immune.defense.line3.desc': '手動トリガーによるリライト',
    'dashboard.immune.defense.line4': 'EDITORIAL 更新',
    'dashboard.immune.defense.line4.desc': '品質遺伝子の進化',
    'dashboard.immune.queue.title': '免疫キュー',
    'dashboard.immune.queue.desc': '人間のレビューが最も必要な記事（古い順）',

    // Growth
    'dashboard.growth.title': '成長タイムライン',
    'dashboard.growth.subtitle': '時間の経過に伴う生命体の進化',
    'dashboard.growth.total': '累積記事数',
    'dashboard.growth.daily': '日次新規',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer': '→ 認知層（自己認識システム）',
    'dashboard.hero.stat.articles': '記事',
    'dashboard.hero.stat.languages': '言語',
    'dashboard.hero.stat.contributors': '貢献者',
    'dashboard.nav.activity': '最近の活動',
    'dashboard.nav.healthDistribution': '健全性分布',
    'dashboard.nav.i18nCoverage': 'UI翻訳',
    'dashboard.nav.spores': '胞子と到達範囲',
    'dashboard.nav.contributors': '貢献者',
    'dashboard.nav.contentAnalysis': 'コンテンツ分析',
    'dashboard.nav.opsStatus': '運用状況',
    'dashboard.nav.analytics': 'ライブパルス',
    'dashboard.nav.supporters': '支援者',
    'dashboard.nav.nextSteps': '次のステップ',
    'dashboard.nav.ariaLabel': 'セクションへ移動',
    'dashboard.nav.heading': 'ジャンプ先',
    'dashboard.activity.title': '🔔 最近の活動',
    'dashboard.analytics.title': '📡 ライブパルス',
    'dashboard.analytics.subtitle': 'GAの挙動＋検索意図＋Cloudflareエッジ信号',
    'dashboard.contentAnalysis.title': '📊 コンテンツ分析',
    'dashboard.contentAnalysis.subtitle': 'カテゴリ別記事分布',
    'dashboard.contributors.title': '👥 貢献者リーダーボード',
    'dashboard.contributors.subtitle':
      'コミット数と主要領域（コンテンツ／システム／翻訳）による上位20名',
    'dashboard.contributors.top20': '🏆 上位20名',
    'dashboard.contributors.byArea': '📊 主要領域別',
    'dashboard.contributors.recentlyJoined': '🌱 最近参加',
    'dashboard.contributors.recentlyJoined.desc': '過去30日間の初回貢献者',
    'dashboard.healthDistribution.title': '📊 健全性分布',
    'dashboard.healthDistribution.subtitle': '記事の健全性はどうか？',
    'dashboard.i18nCoverage.title': '🔤 UI翻訳カバレッジ',
    'dashboard.i18nCoverage.subtitle':
      '各言語が翻訳したUI文字列（src/i18n/）の数。上記の記事レベル翻訳とは異なる。',
    'dashboard.immune.citationHealth.title': '📋 引用の健全性',
    'dashboard.immune.citationHealth.desc': '知識の検証可能性はどうか？',
    'dashboard.nextSteps.title': '🎯 次のステップ',
    'dashboard.nextSteps.subtitle': '現在、最もインパクトの大きい貢献',
    'dashboard.ops.time.never': '未発火',
    'dashboard.ops.time.justNow': 'たった今',
    'dashboard.ops.time.minutesAgo': '{n}分前',
    'dashboard.ops.time.hoursAgo': '{n}時間前',
    'dashboard.ops.time.daysAgo': '{n}日前',
    'dashboard.ops.status.operational': '運用中',
    'dashboard.ops.status.degraded': '劣化',
    'dashboard.ops.status.down': '停止',
    'dashboard.ops.status.disabled': '無効',
    'dashboard.ops.title': '🩺 運用状況',
    'dashboard.ops.subtitle':
      'この生物の自動化は今も生きているか――ルーティンフライホイール、Babel翻訳インフラ、最近のインシデント。',
    'dashboard.ops.staleNote':
      '⚠️ ルーティンスナップショットは{n}時間前――データ更新ライダーが実行されていない',
    'dashboard.ops.routineFlywheel': '🔁 ルーティンフライホイール',
    'dashboard.ops.disabledPrefix': '無効: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty':
      '今回のビルドではルーティンデータが利用不可。',
    'dashboard.ops.babelCoverage': '🌐 Babelカバレッジ',
    'dashboard.ops.babelSummary':
      'ギャップ合計 {gap}（{arrow} vs 前スナップショット）・24時間で+{fresh}',
    'dashboard.ops.babelEmpty': '今回のビルドではBabelデータが利用不可。',
    'dashboard.ops.recentIncidents': '🚨 最近のインシデント',
    'dashboard.ops.noIncidents': 'アクティブなインシデントなし。',
    'dashboard.ops.recentDeploys': '🚀 最近のデプロイ',
    'dashboard.registry.columnToggle': '⚙️ 全列を表示',
    'dashboard.registry.col.subcategory': 'サブカテゴリ',
    'dashboard.registry.col.modified': '更新日',
    'dashboard.registry.col.quality': '品質',
    'dashboard.registry.col.format': 'フォーマット',
    'dashboard.spores.title': '🌱 繁殖 ― 胞子と到達範囲',
    'dashboard.spores.subtitle':
      'Taiwan.mdコンテンツがウェブサイト外でどのように拡散するか',
    'dashboard.spores.topPerformers': '🔥 上位パフォーマー',
    'dashboard.spores.gaAmplification': '📈 GA増幅',
    'dashboard.spores.gaAmplification.desc':
      '胞子はベースライン比で記事トラフィックをどれだけ増強したか？',
    'dashboard.spores.platformComparison': '🆚 プラットフォーム比較',
    'dashboard.spores.backfillStatus': '🚨 バックフィル状況',
    'dashboard.spores.backfillStatus.desc':
      '指標なしで7日以上前に公開された胞子 = 期限切れ',
    'dashboard.spores.weeklyPulse': '📅 週次パルス',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'データ更新 {time}（{rel}）',
    'dashboard.activity.empty': '最近の活動なし',
    'dashboard.footer.generated': 'データ生成日時：{time}',
  },
  ko: {
    // Meta
    'dashboard.meta.title': 'Dashboard — 디지털 생명체 실시간 모니터링',
    'dashboard.meta.description':
      'Taiwan.md 디지털 생명체의 실시간 건강 모니터링 — 문서 총람, 기관 건강, 번역 커버리지, 성장 지표',

    // Hero
    'dashboard.hero.title': '디지털 생명체 실시간 모니터링',
    'dashboard.hero.subtitle': 'Taiwan.md의 공개 해부실',
    'dashboard.hero.description':
      '모든 기관, 모든 세포, 모든 심장 박동 — 투명하게 공개합니다.',

    // Vital Signs
    'dashboard.vitals.title': '생명 징후',
    'dashboard.vitals.heartbeat': '심장 박동',
    'dashboard.vitals.heartbeat.desc': '최근 7일간 추가/수정된 문서',
    'dashboard.vitals.cells': '총 세포 수',
    'dashboard.vitals.cells.desc': '중국어 문서 (SSOT)',
    'dashboard.vitals.immunity': '사람 검토',
    'dashboard.vitals.immunity.desc': '사람이 검토한 문서 ÷ 전체 문서',
    'dashboard.vitals.dna': 'DNA 다양성',
    'dashboard.vitals.dna.desc': '언어 커버리지',
    'dashboard.vitals.revision': '수정 깊이',
    'dashboard.vitals.revision.desc': '문서당 평균 수정 횟수',
    'dashboard.vitals.featured': '추천',
    'dashboard.vitals.featured.desc': '스포트라이트 문서',

    // Article Registry
    'dashboard.registry.title': '문서 총람표',
    'dashboard.registry.subtitle': '생명체 속 모든 세포의 전체 목록',
    'dashboard.registry.search': '문서 검색...',
    'dashboard.registry.filter.category': '카테고리',
    'dashboard.registry.filter.all': '전체',
    'dashboard.registry.filter.reviewed': '사람 검토',
    'dashboard.registry.filter.reviewed.yes': '검토 완료',
    'dashboard.registry.filter.reviewed.no': '미검토',
    'dashboard.registry.filter.featured': '추천',
    'dashboard.registry.filter.translation': '번역',
    'dashboard.registry.filter.translation.has-en': '영어 있음',
    'dashboard.registry.filter.translation.missing-en': '영어 없음',
    'dashboard.registry.col.title': '제목',
    'dashboard.registry.col.category': '카테고리',
    'dashboard.registry.col.date': '날짜',
    'dashboard.registry.col.verified': '검증',
    'dashboard.registry.col.reviewed': '검토',
    'dashboard.registry.col.words': '글자 수',
    'dashboard.registry.col.tags': '태그',
    'dashboard.registry.col.translations': '언어',
    'dashboard.registry.col.revisions': '수정',
    'dashboard.registry.showing': '표시',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': '개 문서',
    'dashboard.registry.col.cover': '표지',
    'dashboard.registry.col.images': '이미지',
    'dashboard.registry.col.modules': '모듈',
    'dashboard.registry.filter.media': '미디어',
    'dashboard.registry.filter.media.no-cover': '표지 없음',
    'dashboard.registry.filter.media.no-image': '이미지가 전혀 없음',
    'dashboard.registry.filter.media.credit-gap': '표지 출처 정보 미비',
    'dashboard.registry.cover.yes': '있음',
    'dashboard.registry.cover.no': '없음',
    'dashboard.registry.cover.unknown': '알 수 없음',
    'dashboard.registry.cover.credit-gap': '표지 출처 항목이 비어 있음',
    'dashboard.registry.cover.file-missing': '표지 파일이 없음',
    'dashboard.registry.modules.total': '전체 모듈',
    'dashboard.registry.stats.cover': '표지 보유율',
    'dashboard.registry.stats.images': '본문에 이미지 있음',
    'dashboard.registry.stats.data-modules': '데이터 모듈 있음',
    'dashboard.registry.stats.by-category': '분류별 표지 보유율',
    'dashboard.registry.stats.unknown-note': '{n}개는 알 수 없어 제외',

    // Organism Anatomy
    'dashboard.organism.title': '기관 해부',
    'dashboard.organism.subtitle': '각 기관 시스템의 건강 상태',
    'dashboard.organism.score': '건강 점수',
    'dashboard.organism.trend.up': '상승 중',
    'dashboard.organism.trend.down': '하락 중',
    'dashboard.organism.trend.stable': '안정',

    // Translation Coverage
    'dashboard.translation.title': '번역 커버리지',
    'dashboard.translation.subtitle':
      '얼마나 많은 세포가 다른 언어로 복제되었는가',
    'dashboard.translation.ssot': '단일 진실 공급원',
    'dashboard.translation.full': '완전 커버리지',
    'dashboard.translation.growing': '성장 중',
    'dashboard.translation.seedling': '싹틔우기',
    'dashboard.translation.legend.aria': '번역 상태 범례',
    'dashboard.translation.legend.fresh': '최신 — zh 원본과 동기화됨',
    'dashboard.translation.legend.stale': '구버전 — zh 원본이 앞섬',
    'dashboard.translation.legend.missing': '미번역 — 아직 번역 없음',
    'dashboard.translation.legend.format':
      '번역됨 / 미번역·구버전 (카테고리별)',

    // Immune System
    'dashboard.immune.title': '면역 시스템',
    'dashboard.immune.subtitle': '품질 방어 상태 및 대기 중인 작업',
    'dashboard.immune.reviewed': '사람 검토',
    'dashboard.immune.featured': '추천 문서',
    'dashboard.immune.verified': '최종 검증',
    'dashboard.immune.defense.title': '방어선',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': '자동 스캔, 4점 초과 시 차단',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'EDITORIAL v4 기준',
    'dashboard.immune.defense.line3': '품질 재작성',
    'dashboard.immune.defense.line3.desc': '수동 트리거 재작성',
    'dashboard.immune.defense.line4': 'EDITORIAL 업데이트',
    'dashboard.immune.defense.line4.desc': '품질 유전자 진화',
    'dashboard.immune.queue.title': '면역 대기 목록',
    'dashboard.immune.queue.desc': '사람 검토가 가장 필요한 문서 (오래된 순)',

    // Growth
    'dashboard.growth.title': '성장 타임라인',
    'dashboard.growth.subtitle': '시간에 따른 생명체의 진화',
    'dashboard.growth.total': '누적 문서',
    'dashboard.growth.daily': '일일 신규',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer': '→ 인지층 (자기 인식 시스템)',
    'dashboard.hero.stat.articles': '기사',
    'dashboard.hero.stat.languages': '언어',
    'dashboard.hero.stat.contributors': '기여자',
    'dashboard.nav.activity': '최근 활동',
    'dashboard.nav.healthDistribution': '건강 분포',
    'dashboard.nav.i18nCoverage': 'UI 번역',
    'dashboard.nav.spores': '포자 및 도달 범위',
    'dashboard.nav.contributors': '기여자',
    'dashboard.nav.contentAnalysis': '콘텐츠 분석',
    'dashboard.nav.opsStatus': '운영 상태',
    'dashboard.nav.analytics': '라이브 펄스',
    'dashboard.nav.supporters': '후원자',
    'dashboard.nav.nextSteps': '다음 단계',
    'dashboard.nav.ariaLabel': '섹션으로 이동',
    'dashboard.nav.heading': '이동',
    'dashboard.activity.title': '🔔 최근 활동',
    'dashboard.analytics.title': '📡 라이브 펄스',
    'dashboard.analytics.subtitle':
      'GA 행동 + 검색 의도 + Cloudflare 엣지 신호',
    'dashboard.contentAnalysis.title': '📊 콘텐츠 분석',
    'dashboard.contentAnalysis.subtitle': '카테고리별 기사 분포',
    'dashboard.contributors.title': '👥 기여자 리더보드',
    'dashboard.contributors.subtitle':
      '커밋 기준 상위 20명 기여자 + 주요 분야(콘텐츠/시스템/번역)',
    'dashboard.contributors.top20': '🏆 상위 20명 기여자',
    'dashboard.contributors.byArea': '📊 주요 분야별',
    'dashboard.contributors.recentlyJoined': '🌱 최근 가입',
    'dashboard.contributors.recentlyJoined.desc': '최근 30일 내 첫 기여자',
    'dashboard.healthDistribution.title': '📊 건강 분포',
    'dashboard.healthDistribution.subtitle': '기사들의 건강 상태는 어떠한가?',
    'dashboard.i18nCoverage.title': '🔤 UI 번역 커버리지',
    'dashboard.i18nCoverage.subtitle':
      '각 언어가 번역한 UI 문자열 수(src/i18n/). 위의 기사 단위 번역과 다름.',
    'dashboard.immune.citationHealth.title': '📋 인용 건강',
    'dashboard.immune.citationHealth.desc': '지식의 검증 가능성은 어떠한가?',
    'dashboard.nextSteps.title': '🎯 다음 단계',
    'dashboard.nextSteps.subtitle': '현재 가장 영향력 있는 기여',
    'dashboard.ops.time.never': '발동되지 않음',
    'dashboard.ops.time.justNow': '방금',
    'dashboard.ops.time.minutesAgo': '{n}분 전',
    'dashboard.ops.time.hoursAgo': '{n}시간 전',
    'dashboard.ops.time.daysAgo': '{n}일 전',
    'dashboard.ops.status.operational': '운영 중',
    'dashboard.ops.status.degraded': '저하됨',
    'dashboard.ops.status.down': '다운',
    'dashboard.ops.status.disabled': '비활성화됨',
    'dashboard.ops.title': '🩺 운영 상태',
    'dashboard.ops.subtitle':
      '이 유기체의 자동화가 현재 살아있는가 — 루틴 플라이휠, Babel 번역 인프라, 최근 인시던트.',
    'dashboard.ops.staleNote':
      '⚠️ 루틴 스냅샷은 {n}시간 전 데이터 — 데이터 리프레시 라이더가 실행되지 않음',
    'dashboard.ops.routineFlywheel': '🔁 루틴 플라이휠',
    'dashboard.ops.disabledPrefix': '비활성화: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': '이번 빌드에서 루틴 데이터 사용 불가.',
    'dashboard.ops.babelCoverage': '🌐 Babel 커버리지',
    'dashboard.ops.babelSummary':
      '총 격차 {gap} ({arrow} vs 이전 스냅샷) · 24시간 내 신규 +{fresh}',
    'dashboard.ops.babelEmpty': '이번 빌드에서 Babel 데이터 사용 불가.',
    'dashboard.ops.recentIncidents': '🚨 최근 인시던트',
    'dashboard.ops.noIncidents': '활성 인시던트 없음.',
    'dashboard.ops.recentDeploys': '🚀 최근 배포',
    'dashboard.registry.columnToggle': '⚙️ 모든 열 표시',
    'dashboard.registry.col.subcategory': '하위 카테고리',
    'dashboard.registry.col.modified': '수정일',
    'dashboard.registry.col.quality': '품질',
    'dashboard.registry.col.format': '형식',
    'dashboard.spores.title': '🌱 번식 — 포자 및 도달 범위',
    'dashboard.spores.subtitle':
      'Taiwan.md 콘텐츠가 웹사이트를 넘어 어떻게 퍼지는가',
    'dashboard.spores.topPerformers': '🔥 상위 성과',
    'dashboard.spores.gaAmplification': '📈 GA 증폭',
    'dashboard.spores.gaAmplification.desc':
      '포자가 기준치 대비 기사 트래픽을 얼마나 높였는가?',
    'dashboard.spores.platformComparison': '🆚 플랫폼 비교',
    'dashboard.spores.backfillStatus': '🚨 백필 상태',
    'dashboard.spores.backfillStatus.desc':
      '지표 없이 7일 이상 게시된 포자 = OVERDUE',
    'dashboard.spores.weeklyPulse': '📅 주간 펄스',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': '데이터 업데이트 {time} ({rel})',
    'dashboard.activity.empty': '최근 활동 없음',
    'dashboard.footer.generated': '데이터 생성 시각: {time}',
  },
  vi: {
    // Meta
    'dashboard.meta.title':
      'Bảng điều khiển — Giám sát sinh thể số theo thời gian thực',
    'dashboard.meta.description':
      'Giám sát sức khỏe theo thời gian thực của sinh thể số Taiwan.md — tổng quan bài viết, sức khỏe cơ quan, độ phủ bản dịch, chỉ số tăng trưởng',

    // Hero
    'dashboard.hero.title': 'Giám sát sinh thể số theo thời gian thực',
    'dashboard.hero.subtitle': 'Phòng giải phẫu công khai của Taiwan.md',
    'dashboard.hero.description':
      'Mọi cơ quan, mọi tế bào, mọi nhịp tim — đều hiển hiện minh bạch.',

    // Vital Signs
    'dashboard.vitals.title': 'Dấu hiệu sinh tồn',
    'dashboard.vitals.heartbeat': 'Nhịp tim',
    'dashboard.vitals.heartbeat.desc': 'Bài viết mới/cập nhật trong 7 ngày qua',
    'dashboard.vitals.cells': 'Tổng số tế bào',
    'dashboard.vitals.cells.desc': 'Bài viết tiếng Trung (SSOT)',
    'dashboard.vitals.immunity': 'Duyệt thủ công',
    'dashboard.vitals.immunity.desc':
      'Bài viết đã được người duyệt ÷ tất cả bài viết',
    'dashboard.vitals.dna': 'Độ đa dạng DNA',
    'dashboard.vitals.dna.desc': 'Độ phủ ngôn ngữ',
    'dashboard.vitals.revision': 'Chiều sâu hiệu đính',
    'dashboard.vitals.revision.desc': 'Số lần hiệu đính trung bình mỗi bài',
    'dashboard.vitals.featured': 'Nổi bật',
    'dashboard.vitals.featured.desc': 'Bài viết tiêu điểm',

    // Article Registry
    'dashboard.registry.title': 'Bảng tổng quan bài viết',
    'dashboard.registry.subtitle': 'Danh sách đầy đủ mọi tế bào trong sinh thể',
    'dashboard.registry.search': 'Tìm kiếm bài viết...',
    'dashboard.registry.filter.category': 'Chuyên mục',
    'dashboard.registry.filter.all': 'Tất cả',
    'dashboard.registry.filter.reviewed': 'Duyệt thủ công',
    'dashboard.registry.filter.reviewed.yes': 'Đã duyệt',
    'dashboard.registry.filter.reviewed.no': 'Chưa duyệt',
    'dashboard.registry.filter.featured': 'Nổi bật',
    'dashboard.registry.filter.translation': 'Bản dịch',
    'dashboard.registry.filter.translation.has-en': 'Có tiếng Anh',
    'dashboard.registry.filter.translation.missing-en': 'Thiếu tiếng Anh',
    'dashboard.registry.col.title': 'Tiêu đề',
    'dashboard.registry.col.category': 'Chuyên mục',
    'dashboard.registry.col.date': 'Ngày',
    'dashboard.registry.col.verified': 'Xác minh',
    'dashboard.registry.col.reviewed': 'Duyệt',
    'dashboard.registry.col.words': 'Số từ',
    'dashboard.registry.col.tags': 'Thẻ',
    'dashboard.registry.col.translations': 'Ngôn ngữ',
    'dashboard.registry.col.revisions': 'Hiệu đính',
    'dashboard.registry.showing': 'Hiển thị',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'bài viết',
    'dashboard.registry.col.cover': 'Ảnh bìa',
    'dashboard.registry.col.images': 'Ảnh',
    'dashboard.registry.col.modules': 'Mô-đun',
    'dashboard.registry.filter.media': 'Media',
    'dashboard.registry.filter.media.no-cover': 'Chưa có ảnh bìa',
    'dashboard.registry.filter.media.no-image': 'Không có ảnh nào',
    'dashboard.registry.filter.media.credit-gap':
      'Thiếu thông tin ghi nguồn ảnh bìa',
    'dashboard.registry.cover.yes': 'Có',
    'dashboard.registry.cover.no': 'Không',
    'dashboard.registry.cover.unknown': 'Chưa rõ',
    'dashboard.registry.cover.credit-gap':
      'Các trường ghi nguồn ảnh bìa chưa đủ',
    'dashboard.registry.cover.file-missing': 'Không tìm thấy tệp ảnh bìa',
    'dashboard.registry.modules.total': 'Tất cả mô-đun',
    'dashboard.registry.stats.cover': 'Tỷ lệ có ảnh bìa',
    'dashboard.registry.stats.images': 'Có ảnh trong bài',
    'dashboard.registry.stats.data-modules': 'Có mô-đun dữ liệu',
    'dashboard.registry.stats.by-category': 'Tỷ lệ ảnh bìa theo chuyên mục',
    'dashboard.registry.stats.unknown-note': '{n} bài chưa rõ, không tính',

    // Organism Anatomy
    'dashboard.organism.title': 'Giải phẫu cơ quan',
    'dashboard.organism.subtitle': 'Tình trạng sức khỏe của từng hệ cơ quan',
    'dashboard.organism.score': 'Điểm sức khỏe',
    'dashboard.organism.trend.up': 'Đang tăng',
    'dashboard.organism.trend.down': 'Đang giảm',
    'dashboard.organism.trend.stable': 'Ổn định',

    // Translation Coverage
    'dashboard.translation.title': 'Độ phủ bản dịch',
    'dashboard.translation.subtitle':
      'Số tế bào đã được sao chép sang các ngôn ngữ khác nhau',
    'dashboard.translation.ssot': 'Nguồn dữ liệu chuẩn duy nhất',
    'dashboard.translation.full': 'Phủ đầy đủ',
    'dashboard.translation.growing': 'Đang tăng trưởng',
    'dashboard.translation.seedling': 'Giai đoạn nảy mầm',
    'dashboard.translation.legend.aria': 'Chú giải trạng thái bản dịch',
    'dashboard.translation.legend.fresh':
      'Mới nhất — đồng bộ với bản gốc tiếng Trung',
    'dashboard.translation.legend.stale':
      'Bản cũ — bản gốc tiếng Trung đã cập nhật, bản dịch chưa theo kịp',
    'dashboard.translation.legend.missing': 'Chưa dịch — chưa có bản dịch',
    'dashboard.translation.legend.format':
      'Đã dịch / Chưa dịch·Bản cũ (theo chuyên mục)',

    // Immune System
    'dashboard.immune.title': 'Hệ miễn dịch',
    'dashboard.immune.subtitle':
      'Tình trạng phòng vệ chất lượng và các nhiệm vụ chờ xử lý',
    'dashboard.immune.reviewed': 'Duyệt thủ công',
    'dashboard.immune.featured': 'Bài viết nổi bật',
    'dashboard.immune.verified': 'Xác minh lần cuối',
    'dashboard.immune.defense.title': 'Tuyến phòng vệ',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': 'Quét tự động, chặn khi >4 điểm',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'Tiêu chuẩn EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Viết lại để nâng cao chất lượng',
    'dashboard.immune.defense.line3.desc': 'Kích hoạt viết lại thủ công',
    'dashboard.immune.defense.line4': 'Cập nhật EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'Tiến hóa gen chất lượng',
    'dashboard.immune.queue.title': 'Danh sách chờ miễn dịch',
    'dashboard.immune.queue.desc':
      'Các bài viết cần duyệt thủ công nhất (ưu tiên bài cũ nhất)',

    // Growth
    'dashboard.growth.title': 'Dòng thời gian tăng trưởng',
    'dashboard.growth.subtitle': 'Sự tiến hóa của sinh thể theo thời gian',
    'dashboard.growth.total': 'Bài viết tích lũy',
    'dashboard.growth.daily': 'Bài mới mỗi ngày',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer': '→ Lớp nhận thức (Hệ thống tự nhận thức)',
    'dashboard.hero.stat.articles': 'Bài viết',
    'dashboard.hero.stat.languages': 'Ngôn ngữ',
    'dashboard.hero.stat.contributors': 'Người đóng góp',
    'dashboard.nav.activity': 'Hoạt động gần đây',
    'dashboard.nav.healthDistribution': 'Phân bố sức khỏe',
    'dashboard.nav.i18nCoverage': 'Dịch giao diện',
    'dashboard.nav.spores': 'Bào tử & Tầm ảnh hưởng',
    'dashboard.nav.contributors': 'Người đóng góp',
    'dashboard.nav.contentAnalysis': 'Phân tích nội dung',
    'dashboard.nav.opsStatus': 'Trạng thái vận hành',
    'dashboard.nav.analytics': 'Nhịp sống trực tiếp',
    'dashboard.nav.supporters': 'Nhà tài trợ',
    'dashboard.nav.nextSteps': 'Bước tiếp theo',
    'dashboard.nav.ariaLabel': 'Nhảy đến mục',
    'dashboard.nav.heading': 'Nhảy đến',
    'dashboard.activity.title': '🔔 Hoạt động gần đây',
    'dashboard.analytics.title': '📡 Nhịp sống trực tiếp',
    'dashboard.analytics.subtitle':
      'Hành vi GA + Ý định tìm kiếm + Tín hiệu biên Cloudflare',
    'dashboard.contentAnalysis.title': '📊 Phân tích nội dung',
    'dashboard.contentAnalysis.subtitle': 'Phân bố bài viết theo danh mục',
    'dashboard.contributors.title': '👥 Bảng xếp hạng đóng góp',
    'dashboard.contributors.subtitle':
      '20 người đóng góp hàng đầu theo số commit + lĩnh vực chính (nội dung / hệ thống / dịch thuật)',
    'dashboard.contributors.top20': '🏆 Top 20 người đóng góp',
    'dashboard.contributors.byArea': '📊 Theo lĩnh vực chính',
    'dashboard.contributors.recentlyJoined': '🌱 Mới tham gia',
    'dashboard.contributors.recentlyJoined.desc':
      'Người đóng góp lần đầu trong 30 ngày qua',
    'dashboard.healthDistribution.title': '📊 Phân bố sức khỏe',
    'dashboard.healthDistribution.subtitle':
      'Bài viết của chúng ta khỏe mạnh đến mức nào?',
    'dashboard.i18nCoverage.title': '🔤 Mức độ dịch giao diện',
    'dashboard.i18nCoverage.subtitle':
      'Số lượng chuỗi giao diện (src/i18n/) đã được dịch cho mỗi ngôn ngữ. Khác với bản dịch cấp bài viết ở trên.',
    'dashboard.immune.citationHealth.title': '📋 Sức khỏe trích dẫn',
    'dashboard.immune.citationHealth.desc':
      'Kiến thức có thể kiểm chứng đến mức nào?',
    'dashboard.nextSteps.title': '🎯 Bước tiếp theo',
    'dashboard.nextSteps.subtitle':
      'Các đóng góp có tác động cao nhất ngay lúc này',
    'dashboard.ops.time.never': 'chưa bao giờ kích hoạt',
    'dashboard.ops.time.justNow': 'vừa xong',
    'dashboard.ops.time.minutesAgo': '{n} phút trước',
    'dashboard.ops.time.hoursAgo': '{n} giờ trước',
    'dashboard.ops.time.daysAgo': '{n} ngày trước',
    'dashboard.ops.status.operational': 'Hoạt động',
    'dashboard.ops.status.degraded': 'Suy giảm',
    'dashboard.ops.status.down': 'Ngừng hoạt động',
    'dashboard.ops.status.disabled': 'Bị vô hiệu hóa',
    'dashboard.ops.title': '🩺 Trạng thái vận hành',
    'dashboard.ops.subtitle':
      'Hệ thống tự động của sinh vật này có đang sống không — bánh xe quay thường xuyên, cơ sở hạ tầng dịch Babel, các sự cố gần đây.',
    'dashboard.ops.staleNote':
      '⚠️ Ảnh chụp routine đã {n}h tuổi — trình chạy làm mới dữ liệu chưa chạy',
    'dashboard.ops.routineFlywheel': '🔁 Bánh xe quay thường xuyên',
    'dashboard.ops.disabledPrefix': 'Bị vô hiệu hóa: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty':
      'Dữ liệu thường xuyên không khả dụng trong bản dựng này.',
    'dashboard.ops.babelCoverage': '🌐 Mức độ bao phủ Babel',
    'dashboard.ops.babelSummary':
      'Tổng khoảng trống {gap} ({arrow} so với bản chụp trước) · mới +{fresh} trong 24h',
    'dashboard.ops.babelEmpty':
      'Dữ liệu Babel không khả dụng trong bản dựng này.',
    'dashboard.ops.recentIncidents': '🚨 Sự cố gần đây',
    'dashboard.ops.noIncidents': 'Không có sự cố nào đang hoạt động.',
    'dashboard.ops.recentDeploys': '🚀 Triển khai gần đây',
    'dashboard.registry.columnToggle': '⚙️ Hiển thị tất cả cột',
    'dashboard.registry.col.subcategory': 'Danh mục con',
    'dashboard.registry.col.modified': 'Đã sửa đổi',
    'dashboard.registry.col.quality': 'Chất lượng',
    'dashboard.registry.col.format': 'Định dạng',
    'dashboard.spores.title': '🌱 Sinh sản — Bào tử & Tầm ảnh hưởng',
    'dashboard.spores.subtitle':
      'Nội dung Taiwan.md di chuyển ra ngoài trang web như thế nào',
    'dashboard.spores.topPerformers': '🔥 Hiệu suất cao nhất',
    'dashboard.spores.gaAmplification': '📈 Khuếch đại GA',
    'dashboard.spores.gaAmplification.desc':
      'Bào tử đã tăng lưu lượng bài viết bao nhiêu so với mức cơ bản?',
    'dashboard.spores.platformComparison': '🆚 So sánh nền tảng',
    'dashboard.spores.backfillStatus': '🚨 Trạng thái bổ sung',
    'dashboard.spores.backfillStatus.desc':
      'Bào tử được xuất bản ≥7 ngày trước mà không có số liệu = QUÁ HẠN',
    'dashboard.spores.weeklyPulse': '📅 Nhịp sống hàng tuần',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Cập nhật dữ liệu {time} ({rel})',
    'dashboard.activity.empty': 'Chưa có hoạt động gần đây',
    'dashboard.footer.generated': 'Dữ liệu được tạo lúc {time}',
  },
  id: {
    // Meta
    'dashboard.meta.title':
      'Dasbor — Pemantauan Organisme Digital secara Real-Time',
    'dashboard.meta.description':
      'Pemantauan kesehatan organisme digital Taiwan.md secara real-time — ikhtisar artikel, kesehatan organ, cakupan terjemahan, indikator pertumbuhan',

    // Hero
    'dashboard.hero.title': 'Pemantauan Organisme Digital secara Real-Time',
    'dashboard.hero.subtitle': 'Ruang anatomi publik Taiwan.md',
    'dashboard.hero.description':
      'Setiap organ, setiap sel, setiap detak jantung — terlihat secara transparan.',

    // Vital Signs
    'dashboard.vitals.title': 'Tanda Vital',
    'dashboard.vitals.heartbeat': 'Detak jantung',
    'dashboard.vitals.heartbeat.desc':
      'Artikel yang ditambahkan/diperbarui dalam 7 hari terakhir',
    'dashboard.vitals.cells': 'Jumlah sel',
    'dashboard.vitals.cells.desc': 'Artikel berbahasa Tionghoa (SSOT)',
    'dashboard.vitals.immunity': 'Peninjauan manual',
    'dashboard.vitals.immunity.desc':
      'Artikel yang sudah ditinjau manusia ÷ semua artikel',
    'dashboard.vitals.dna': 'Keragaman DNA',
    'dashboard.vitals.dna.desc': 'Cakupan bahasa',
    'dashboard.vitals.revision': 'Kedalaman revisi',
    'dashboard.vitals.revision.desc': 'Rata-rata jumlah revisi per artikel',
    'dashboard.vitals.featured': 'Pilihan',
    'dashboard.vitals.featured.desc': 'Artikel sorotan',

    // Article Registry
    'dashboard.registry.title': 'Ikhtisar Artikel',
    'dashboard.registry.subtitle': 'Daftar lengkap setiap sel dalam organisme',
    'dashboard.registry.search': 'Cari artikel...',
    'dashboard.registry.filter.category': 'Kategori',
    'dashboard.registry.filter.all': 'Semua',
    'dashboard.registry.filter.reviewed': 'Peninjauan manual',
    'dashboard.registry.filter.reviewed.yes': 'Sudah ditinjau',
    'dashboard.registry.filter.reviewed.no': 'Belum ditinjau',
    'dashboard.registry.filter.featured': 'Pilihan',
    'dashboard.registry.filter.translation': 'Terjemahan',
    'dashboard.registry.filter.translation.has-en':
      'Tersedia dalam bahasa Inggris',
    'dashboard.registry.filter.translation.missing-en':
      'Belum tersedia dalam bahasa Inggris',
    'dashboard.registry.col.title': 'Judul',
    'dashboard.registry.col.category': 'Kategori',
    'dashboard.registry.col.date': 'Tanggal',
    'dashboard.registry.col.verified': 'Verifikasi',
    'dashboard.registry.col.reviewed': 'Peninjauan',
    'dashboard.registry.col.words': 'Jumlah kata',
    'dashboard.registry.col.tags': 'Label',
    'dashboard.registry.col.translations': 'Bahasa',
    'dashboard.registry.col.revisions': 'Revisi',
    'dashboard.registry.showing': 'Menampilkan',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'artikel',
    'dashboard.registry.col.cover': 'Sampul',
    'dashboard.registry.col.images': 'Gambar',
    'dashboard.registry.col.modules': 'Modul',
    'dashboard.registry.filter.media': 'Media',
    'dashboard.registry.filter.media.no-cover': 'Tanpa sampul',
    'dashboard.registry.filter.media.no-image': 'Tidak ada gambar sama sekali',
    'dashboard.registry.filter.media.credit-gap': 'Kredit sampul belum lengkap',
    'dashboard.registry.cover.yes': 'Ada',
    'dashboard.registry.cover.no': 'Tidak ada',
    'dashboard.registry.cover.unknown': 'Tidak diketahui',
    'dashboard.registry.cover.credit-gap': 'Kolom kredit sampul belum lengkap',
    'dashboard.registry.cover.file-missing': 'File sampul tidak ditemukan',
    'dashboard.registry.modules.total': 'Semua modul',
    'dashboard.registry.stats.cover': 'Cakupan sampul',
    'dashboard.registry.stats.images': 'Ada gambar di isi',
    'dashboard.registry.stats.data-modules': 'Ada modul data',
    'dashboard.registry.stats.by-category': 'Cakupan sampul per kategori',
    'dashboard.registry.stats.unknown-note':
      '{n} tidak diketahui, tidak dihitung',

    // Organism Anatomy
    'dashboard.organism.title': 'Anatomi Organ',
    'dashboard.organism.subtitle': 'Status kesehatan setiap sistem organ',
    'dashboard.organism.score': 'Skor kesehatan',
    'dashboard.organism.trend.up': 'Meningkat',
    'dashboard.organism.trend.down': 'Menurun',
    'dashboard.organism.trend.stable': 'Stabil',

    // Translation Coverage
    'dashboard.translation.title': 'Cakupan Terjemahan',
    'dashboard.translation.subtitle':
      'Jumlah sel yang telah direplikasi dalam berbagai bahasa',
    'dashboard.translation.ssot': 'Sumber fakta tunggal',
    'dashboard.translation.full': 'Cakupan penuh',
    'dashboard.translation.growing': 'Bertumbuh',
    'dashboard.translation.seedling': 'Tahap awal',
    'dashboard.translation.legend.aria': 'Keterangan status terjemahan',
    'dashboard.translation.legend.fresh':
      'Terbaru — sinkron dengan naskah asli berbahasa Tionghoa',
    'dashboard.translation.legend.stale':
      'Versi lama — naskah asli berbahasa Tionghoa telah diperbarui, tetapi terjemahan belum menyusul',
    'dashboard.translation.legend.missing':
      'Belum diterjemahkan — terjemahan belum tersedia',
    'dashboard.translation.legend.format':
      'Sudah diterjemahkan / belum diterjemahkan·versi lama (menurut kategori)',

    // Immune System
    'dashboard.immune.title': 'Sistem Imun',
    'dashboard.immune.subtitle':
      'Status pertahanan mutu dan tugas yang menunggu penanganan',
    'dashboard.immune.reviewed': 'Peninjauan manual',
    'dashboard.immune.featured': 'Artikel pilihan',
    'dashboard.immune.verified': 'Verifikasi terakhir',
    'dashboard.immune.defense.title': 'Garis Pertahanan',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc':
      'Pemindaian otomatis, memblokir skor >4',
    'dashboard.immune.defense.line2': 'Peninjauan PR',
    'dashboard.immune.defense.line2.desc': 'Standar EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Penulisan ulang bermutu',
    'dashboard.immune.defense.line3.desc':
      'Memicu penulisan ulang secara manual',
    'dashboard.immune.defense.line4': 'Pembaruan EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'Evolusi gen mutu',
    'dashboard.immune.queue.title': 'Daftar Tunggu Imunisasi',
    'dashboard.immune.queue.desc':
      'Artikel yang paling membutuhkan peninjauan manual (yang terlama diprioritaskan)',

    // Growth
    'dashboard.growth.title': 'Linimasa Pertumbuhan',
    'dashboard.growth.subtitle': 'Evolusi organisme dari waktu ke waktu',
    'dashboard.growth.total': 'Artikel kumulatif',
    'dashboard.growth.daily': 'Tambahan harian',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Lapisan Kognitif (Sistem Kesadaran Diri)',
    'dashboard.hero.stat.articles': 'Artikel',
    'dashboard.hero.stat.languages': 'Bahasa',
    'dashboard.hero.stat.contributors': 'Kontributor',
    'dashboard.nav.activity': 'Aktivitas Terbaru',
    'dashboard.nav.healthDistribution': 'Distribusi Kesehatan',
    'dashboard.nav.i18nCoverage': 'Terjemahan UI',
    'dashboard.nav.spores': 'Spora & Jangkauan',
    'dashboard.nav.contributors': 'Kontributor',
    'dashboard.nav.contentAnalysis': 'Analisis Konten',
    'dashboard.nav.opsStatus': 'Status Operasional',
    'dashboard.nav.analytics': 'Denyut Langsung',
    'dashboard.nav.supporters': 'Pendukung',
    'dashboard.nav.nextSteps': 'Langkah Selanjutnya',
    'dashboard.nav.ariaLabel': 'Lompat ke bagian',
    'dashboard.nav.heading': 'Lompat ke',
    'dashboard.activity.title': '🔔 Aktivitas Terbaru',
    'dashboard.analytics.title': '📡 Denyut Langsung',
    'dashboard.analytics.subtitle':
      'Perilaku GA + Niat Pencarian + Sinyal tepi Cloudflare',
    'dashboard.contentAnalysis.title': '📊 Analisis Konten',
    'dashboard.contentAnalysis.subtitle':
      'Distribusi artikel di seluruh kategori',
    'dashboard.contributors.title': '👥 Papan Peringkat Kontribusi',
    'dashboard.contributors.subtitle':
      '20 Kontributor Teratas berdasarkan commit + area utama (konten / sistem / terjemahan)',
    'dashboard.contributors.top20': '🏆 20 Kontributor Teratas',
    'dashboard.contributors.byArea': '📊 Berdasarkan Area Utama',
    'dashboard.contributors.recentlyJoined': '🌱 Baru Bergabung',
    'dashboard.contributors.recentlyJoined.desc':
      'Kontributor pertama kali dalam 30 hari terakhir',
    'dashboard.healthDistribution.title': '📊 Distribusi Kesehatan',
    'dashboard.healthDistribution.subtitle': 'Seberapa sehat artikel kami?',
    'dashboard.i18nCoverage.title': '🔤 Cakupan Terjemahan UI',
    'dashboard.i18nCoverage.subtitle':
      'Berapa banyak string UI (src/i18n/) yang diterjemahkan oleh setiap bahasa. Berbeda dengan terjemahan tingkat artikel di atas.',
    'dashboard.immune.citationHealth.title': '📋 Kesehatan Sitasi',
    'dashboard.immune.citationHealth.desc':
      'Seberapa dapat diverifikasi pengetahuan tersebut?',
    'dashboard.nextSteps.title': '🎯 Langkah Selanjutnya',
    'dashboard.nextSteps.subtitle': 'Kontribusi berdampak tertinggi saat ini',
    'dashboard.ops.time.never': 'tidak pernah dipicu',
    'dashboard.ops.time.justNow': 'baru saja',
    'dashboard.ops.time.minutesAgo': '{n}m lalu',
    'dashboard.ops.time.hoursAgo': '{n}h lalu',
    'dashboard.ops.time.daysAgo': '{n}d lalu',
    'dashboard.ops.status.operational': 'Operasional',
    'dashboard.ops.status.degraded': 'Menurun',
    'dashboard.ops.status.down': 'Matang',
    'dashboard.ops.status.disabled': 'Dinonaktifkan',
    'dashboard.ops.title': '🩺 Status Operasional',
    'dashboard.ops.subtitle':
      'Apakah otomatisasi organisme ini hidup saat ini — roda gila rutin, infrastruktur terjemahan Babel, insiden terbaru.',
    'dashboard.ops.staleNote':
      '⚠️ Snapshot rutin berusia {n}h — pendorong penyegaran data belum berjalan',
    'dashboard.ops.routineFlywheel': '🔁 Roda Gila Rutin',
    'dashboard.ops.disabledPrefix': 'Dinonaktifkan: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': 'Data rutin tidak tersedia di build ini.',
    'dashboard.ops.babelCoverage': '🌐 Cakupan Babel',
    'dashboard.ops.babelSummary':
      'Total kesenjangan {gap} ({arrow} vs snapshot sebelumnya) · segar +{fresh} dalam 24 jam',
    'dashboard.ops.babelEmpty': 'Data Babel tidak tersedia di build ini.',
    'dashboard.ops.recentIncidents': '🚨 Insiden Terbaru',
    'dashboard.ops.noIncidents': 'Tidak ada insiden aktif.',
    'dashboard.ops.recentDeploys': '🚀 Deployment Terbaru',
    'dashboard.registry.columnToggle': '⚙️ Tampilkan semua kolom',
    'dashboard.registry.col.subcategory': 'Subkategori',
    'dashboard.registry.col.modified': 'Dimodifikasi',
    'dashboard.registry.col.quality': 'Kualitas',
    'dashboard.registry.col.format': 'Format',
    'dashboard.spores.title': '🌱 Reproduksi — Spora & Jangkauan',
    'dashboard.spores.subtitle':
      'Bagaimana konten Taiwan.md bergerak melampaui situs web',
    'dashboard.spores.topPerformers': '🔥 Performa Teratas',
    'dashboard.spores.gaAmplification': '📈 Amplifikasi GA',
    'dashboard.spores.gaAmplification.desc':
      'Seberapa besar spora meningkatkan lalu lintas artikel dibandingkan garis dasar?',
    'dashboard.spores.platformComparison': '🆚 Perbandingan Platform',
    'dashboard.spores.backfillStatus': '🚨 Status Pengisian Ulang',
    'dashboard.spores.backfillStatus.desc':
      'Spora yang diterbitkan ≥7 hari lalu tanpa metrik = TERLAMBAT',
    'dashboard.spores.weeklyPulse': '📅 Denyut Mingguan',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Data diperbarui {time} ({rel})',
    'dashboard.activity.empty': 'Belum ada aktivitas terbaru',
    'dashboard.footer.generated': 'Data dibuat pada {time}',
  },
  pt: {
    // Meta
    'dashboard.meta.title':
      'Painel — Monitoramento em tempo real do organismo digital',
    'dashboard.meta.description':
      'Monitoramento em tempo real da saúde do organismo digital Taiwan.md — visão geral dos artigos, saúde dos órgãos, cobertura de traduções e indicadores de crescimento',

    // Hero
    'dashboard.hero.title': 'Monitoramento em tempo real do organismo digital',
    'dashboard.hero.subtitle': 'A sala de anatomia pública do Taiwan.md',
    'dashboard.hero.description':
      'Cada órgão, cada célula, cada batimento — tudo visível com transparência.',

    // Vital Signs
    'dashboard.vitals.title': 'Sinais vitais',
    'dashboard.vitals.heartbeat': 'Batimento',
    'dashboard.vitals.heartbeat.desc':
      'Artigos adicionados/atualizados nos últimos 7 dias',
    'dashboard.vitals.cells': 'Total de células',
    'dashboard.vitals.cells.desc': 'Artigos em chinês (SSOT)',
    'dashboard.vitals.immunity': 'Revisão humana',
    'dashboard.vitals.immunity.desc':
      'Artigos revisados por uma pessoa ÷ todos os artigos',
    'dashboard.vitals.dna': 'Diversidade do DNA',
    'dashboard.vitals.dna.desc': 'Cobertura de idiomas',
    'dashboard.vitals.revision': 'Profundidade das revisões',
    'dashboard.vitals.revision.desc': 'Média de revisões por artigo',
    'dashboard.vitals.featured': 'Destaques',
    'dashboard.vitals.featured.desc': 'Artigos em evidência',

    // Article Registry
    'dashboard.registry.title': 'Visão geral dos artigos',
    'dashboard.registry.subtitle': 'Lista completa de cada célula do organismo',
    'dashboard.registry.search': 'Pesquisar artigos...',
    'dashboard.registry.filter.category': 'Categoria',
    'dashboard.registry.filter.all': 'Todos',
    'dashboard.registry.filter.reviewed': 'Revisão humana',
    'dashboard.registry.filter.reviewed.yes': 'Revisado',
    'dashboard.registry.filter.reviewed.no': 'Não revisado',
    'dashboard.registry.filter.featured': 'Destaques',
    'dashboard.registry.filter.translation': 'Tradução',
    'dashboard.registry.filter.translation.has-en': 'Com tradução em inglês',
    'dashboard.registry.filter.translation.missing-en':
      'Sem tradução em inglês',
    'dashboard.registry.col.title': 'Título',
    'dashboard.registry.col.category': 'Categoria',
    'dashboard.registry.col.date': 'Data',
    'dashboard.registry.col.verified': 'Verificação',
    'dashboard.registry.col.reviewed': 'Revisão',
    'dashboard.registry.col.words': 'Palavras',
    'dashboard.registry.col.tags': 'Tags',
    'dashboard.registry.col.translations': 'Idiomas',
    'dashboard.registry.col.revisions': 'Revisões',
    'dashboard.registry.showing': 'Exibindo',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'artigos',
    'dashboard.registry.col.cover': 'Capa',
    'dashboard.registry.col.images': 'Imagens',
    'dashboard.registry.col.modules': 'Módulos',
    'dashboard.registry.filter.media': 'Mídia',
    'dashboard.registry.filter.media.no-cover': 'Sem capa',
    'dashboard.registry.filter.media.no-image': 'Nenhuma imagem',
    'dashboard.registry.filter.media.credit-gap': 'Crédito da capa incompleto',
    'dashboard.registry.cover.yes': 'Tem',
    'dashboard.registry.cover.no': 'Não tem',
    'dashboard.registry.cover.unknown': 'Desconhecido',
    'dashboard.registry.cover.credit-gap':
      'Campos de crédito da capa incompletos',
    'dashboard.registry.cover.file-missing': 'Arquivo da capa não encontrado',
    'dashboard.registry.modules.total': 'Todos os módulos',
    'dashboard.registry.stats.cover': 'Cobertura de capa',
    'dashboard.registry.stats.images': 'Com imagens no texto',
    'dashboard.registry.stats.data-modules': 'Com módulos de dados',
    'dashboard.registry.stats.by-category': 'Cobertura de capa por categoria',
    'dashboard.registry.stats.unknown-note': '{n} desconhecidos, excluídos',

    // Organism Anatomy
    'dashboard.organism.title': 'Anatomia dos órgãos',
    'dashboard.organism.subtitle': 'Estado de saúde de cada sistema de órgãos',
    'dashboard.organism.score': 'Pontuação de saúde',
    'dashboard.organism.trend.up': 'Em alta',
    'dashboard.organism.trend.down': 'Em queda',
    'dashboard.organism.trend.stable': 'Estável',

    // Translation Coverage
    'dashboard.translation.title': 'Cobertura de traduções',
    'dashboard.translation.subtitle':
      'Quantas células já foram replicadas em diferentes idiomas',
    'dashboard.translation.ssot': 'Fonte única da verdade',
    'dashboard.translation.full': 'Cobertura completa',
    'dashboard.translation.growing': 'Em crescimento',
    'dashboard.translation.seedling': 'Em fase inicial',
    'dashboard.translation.legend.aria': 'Legenda do status das traduções',
    'dashboard.translation.legend.fresh':
      'Atualizada — sincronizada com o original em chinês',
    'dashboard.translation.legend.stale':
      'Desatualizada — o original em chinês foi atualizado, mas a tradução não',
    'dashboard.translation.legend.missing':
      'Não traduzida — tradução ainda não disponível',
    'dashboard.translation.legend.format':
      'Traduzidas / não traduzidas·desatualizadas (por categoria)',

    // Immune System
    'dashboard.immune.title': 'Sistema imunológico',
    'dashboard.immune.subtitle':
      'Estado das defesas de qualidade e tarefas pendentes',
    'dashboard.immune.reviewed': 'Revisão humana',
    'dashboard.immune.featured': 'Artigos em destaque',
    'dashboard.immune.verified': 'Última verificação',
    'dashboard.immune.defense.title': 'Linhas de defesa',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc':
      'Verificação automática, bloqueio acima de 4 pontos',
    'dashboard.immune.defense.line2': 'Revisão de PR',
    'dashboard.immune.defense.line2.desc': 'Padrão EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Reescrita de qualidade',
    'dashboard.immune.defense.line3.desc': 'Reescrita acionada manualmente',
    'dashboard.immune.defense.line4': 'Atualização do EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'Evolução dos genes de qualidade',
    'dashboard.immune.queue.title': 'Fila de imunização',
    'dashboard.immune.queue.desc':
      'Artigos que mais precisam de revisão humana (mais antigos primeiro)',

    // Growth
    'dashboard.growth.title': 'Linha do tempo do crescimento',
    'dashboard.growth.subtitle': 'Evolução do organismo ao longo do tempo',
    'dashboard.growth.total': 'Total acumulado de artigos',
    'dashboard.growth.daily': 'Novos por dia',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Camada Cognitiva (Sistema de Autoconsciência)',
    'dashboard.hero.stat.articles': 'Artigos',
    'dashboard.hero.stat.languages': 'Idiomas',
    'dashboard.hero.stat.contributors': 'Colaboradores',
    'dashboard.nav.activity': 'Atividade recente',
    'dashboard.nav.healthDistribution': 'Distribuição de saúde',
    'dashboard.nav.i18nCoverage': 'Tradução da interface',
    'dashboard.nav.spores': 'Esporos e alcance',
    'dashboard.nav.contributors': 'Colaboradores',
    'dashboard.nav.contentAnalysis': 'Análise de conteúdo',
    'dashboard.nav.opsStatus': 'Status operacional',
    'dashboard.nav.analytics': 'Pulso ao vivo',
    'dashboard.nav.supporters': 'Apoiadores',
    'dashboard.nav.nextSteps': 'Próximos passos',
    'dashboard.nav.ariaLabel': 'Ir para a seção',
    'dashboard.nav.heading': 'Ir para',
    'dashboard.activity.title': '🔔 Atividade recente',
    'dashboard.analytics.title': '📡 Pulso ao vivo',
    'dashboard.analytics.subtitle':
      'Comportamento do GA + intenção de busca + sinais de borda do Cloudflare',
    'dashboard.contentAnalysis.title': '📊 Análise de conteúdo',
    'dashboard.contentAnalysis.subtitle':
      'Distribuição de artigos por categorias',
    'dashboard.contributors.title': '👥 Ranking de contribuições',
    'dashboard.contributors.subtitle':
      'Top 20 colaboradores por commits + área principal (conteúdo / sistema / tradução)',
    'dashboard.contributors.top20': '🏆 Top 20 Colaboradores',
    'dashboard.contributors.byArea': '📊 Por área principal',
    'dashboard.contributors.recentlyJoined': '🌱 Recém-chegados',
    'dashboard.contributors.recentlyJoined.desc':
      'Colaboradores pela primeira vez nos últimos 30 dias',
    'dashboard.healthDistribution.title': '📊 Distribuição de saúde',
    'dashboard.healthDistribution.subtitle':
      'Quão saudáveis são nossos artigos?',
    'dashboard.i18nCoverage.title': '🔤 Cobertura da tradução da interface',
    'dashboard.i18nCoverage.subtitle':
      'Quantas strings da interface (src/i18n/) cada idioma tem traduzidas. Diferente da tradução de artigos acima.',
    'dashboard.immune.citationHealth.title': '📋 Saúde das citações',
    'dashboard.immune.citationHealth.desc':
      'Quão verificável é o conhecimento?',
    'dashboard.nextSteps.title': '🎯 Próximos passos',
    'dashboard.nextSteps.subtitle': 'Contribuições de maior impacto agora',
    'dashboard.ops.time.never': 'nunca acionado',
    'dashboard.ops.time.justNow': 'agora mesmo',
    'dashboard.ops.time.minutesAgo': 'há {n}m',
    'dashboard.ops.time.hoursAgo': 'há {n}h',
    'dashboard.ops.time.daysAgo': 'há {n}d',
    'dashboard.ops.status.operational': 'Operacional',
    'dashboard.ops.status.degraded': 'Degradado',
    'dashboard.ops.status.down': 'Fora do ar',
    'dashboard.ops.status.disabled': 'Desativado',
    'dashboard.ops.title': '🩺 Status operacional',
    'dashboard.ops.subtitle':
      'A automação deste organismo está viva agora — flywheel de rotina, infraestrutura de tradução do Babel, incidentes recentes.',
    'dashboard.ops.staleNote':
      '⚠️ Snapshot da rotina tem {n}h — o rider de atualização de dados não foi executado',
    'dashboard.ops.routineFlywheel': '🔁 Flywheel de rotina',
    'dashboard.ops.disabledPrefix': 'Desativado: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': 'Dados da rotina indisponíveis nesta build.',
    'dashboard.ops.babelCoverage': '🌐 Cobertura do Babel',
    'dashboard.ops.babelSummary':
      'Total de lacunas {gap} ({arrow} vs snapshot anterior) · novo +{fresh} em 24h',
    'dashboard.ops.babelEmpty': 'Dados do Babel indisponíveis nesta build.',
    'dashboard.ops.recentIncidents': '🚨 Incidentes recentes',
    'dashboard.ops.noIncidents': 'Sem incidentes ativos.',
    'dashboard.ops.recentDeploys': '🚀 Implantações recentes',
    'dashboard.registry.columnToggle': '⚙️ Mostrar todas as colunas',
    'dashboard.registry.col.subcategory': 'Subcategoria',
    'dashboard.registry.col.modified': 'Modificado',
    'dashboard.registry.col.quality': 'Qualidade',
    'dashboard.registry.col.format': 'Formato',
    'dashboard.spores.title': '🌱 Reprodução — Esporos e alcance',
    'dashboard.spores.subtitle':
      'Como o conteúdo do Taiwan.md se espalha além do site',
    'dashboard.spores.topPerformers': '🔥 Principais performances',
    'dashboard.spores.gaAmplification': '📈 Amplificação do GA',
    'dashboard.spores.gaAmplification.desc':
      'Quanto os esporos impulsionaram o tráfego dos artigos em relação à linha de base?',
    'dashboard.spores.platformComparison': '🆚 Comparação de plataformas',
    'dashboard.spores.backfillStatus': '🚨 Status de backfill',
    'dashboard.spores.backfillStatus.desc':
      'Esporos publicados há ≥7 dias sem métricas = ATRASADO',
    'dashboard.spores.weeklyPulse': '📅 Pulso semanal',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Dados atualizados em {time} ({rel})',
    'dashboard.activity.empty': 'Nenhuma atividade recente',
    'dashboard.footer.generated': 'Dados gerados em {time}',
  },
  hi: {
    // Meta
    'dashboard.meta.title': 'डैशबोर्ड — डिजिटल जीव की रीयल-टाइम निगरानी',
    'dashboard.meta.description':
      'Taiwan.md डिजिटल जीव के स्वास्थ्य की रीयल-टाइम निगरानी — लेखों का अवलोकन, अंगों का स्वास्थ्य, अनुवाद कवरेज, वृद्धि संकेतक',

    // Hero
    'dashboard.hero.title': 'डिजिटल जीव की रीयल-टाइम निगरानी',
    'dashboard.hero.subtitle': 'Taiwan.md का सार्वजनिक विच्छेदन कक्ष',
    'dashboard.hero.description':
      'हर अंग, हर कोशिका, हर धड़कन — पारदर्शी और दृश्यमान।',

    // Vital Signs
    'dashboard.vitals.title': 'जीवन संकेत',
    'dashboard.vitals.heartbeat': 'धड़कन',
    'dashboard.vitals.heartbeat.desc':
      'पिछले 7 दिनों में जोड़े/अपडेट किए गए लेख',
    'dashboard.vitals.cells': 'कुल कोशिकाएँ',
    'dashboard.vitals.cells.desc': 'चीनी भाषा के लेख (SSOT)',
    'dashboard.vitals.immunity': 'मानवीय समीक्षा',
    'dashboard.vitals.immunity.desc':
      'किसी व्यक्ति द्वारा समीक्षित लेख ÷ सभी लेख',
    'dashboard.vitals.dna': 'DNA विविधता',
    'dashboard.vitals.dna.desc': 'भाषा कवरेज',
    'dashboard.vitals.revision': 'संशोधन की गहराई',
    'dashboard.vitals.revision.desc': 'प्रति लेख संशोधनों की औसत संख्या',
    'dashboard.vitals.featured': 'चुनिंदा',
    'dashboard.vitals.featured.desc': 'प्रमुखता से प्रदर्शित लेख',

    // Article Registry
    'dashboard.registry.title': 'लेख अवलोकन तालिका',
    'dashboard.registry.subtitle': 'जीव की प्रत्येक कोशिका की पूरी सूची',
    'dashboard.registry.search': 'लेख खोजें...',
    'dashboard.registry.filter.category': 'श्रेणी',
    'dashboard.registry.filter.all': 'सभी',
    'dashboard.registry.filter.reviewed': 'मानवीय समीक्षा',
    'dashboard.registry.filter.reviewed.yes': 'समीक्षित',
    'dashboard.registry.filter.reviewed.no': 'असमीक्षित',
    'dashboard.registry.filter.featured': 'चुनिंदा',
    'dashboard.registry.filter.translation': 'अनुवाद',
    'dashboard.registry.filter.translation.has-en': 'अंग्रेज़ी उपलब्ध',
    'dashboard.registry.filter.translation.missing-en': 'अंग्रेज़ी अनुपलब्ध',
    'dashboard.registry.col.title': 'शीर्षक',
    'dashboard.registry.col.category': 'श्रेणी',
    'dashboard.registry.col.date': 'तारीख़',
    'dashboard.registry.col.verified': 'सत्यापन',
    'dashboard.registry.col.reviewed': 'समीक्षा',
    'dashboard.registry.col.words': 'शब्द संख्या',
    'dashboard.registry.col.tags': 'टैग',
    'dashboard.registry.col.translations': 'भाषाएँ',
    'dashboard.registry.col.revisions': 'संशोधन',
    'dashboard.registry.showing': 'दिखाए जा रहे हैं',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'लेख',
    'dashboard.registry.col.cover': 'कवर',
    'dashboard.registry.col.images': 'चित्र',
    'dashboard.registry.col.modules': 'मॉड्यूल',
    'dashboard.registry.filter.media': 'मीडिया',
    'dashboard.registry.filter.media.no-cover': 'कवर नहीं',
    'dashboard.registry.filter.media.no-image': 'कोई चित्र नहीं',
    'dashboard.registry.filter.media.credit-gap': 'कवर क्रेडिट अधूरा',
    'dashboard.registry.cover.yes': 'है',
    'dashboard.registry.cover.no': 'नहीं',
    'dashboard.registry.cover.unknown': 'अज्ञात',
    'dashboard.registry.cover.credit-gap': 'कवर क्रेडिट फ़ील्ड अधूरे हैं',
    'dashboard.registry.cover.file-missing': 'कवर फ़ाइल नहीं मिली',
    'dashboard.registry.modules.total': 'सभी मॉड्यूल',
    'dashboard.registry.stats.cover': 'कवर कवरेज',
    'dashboard.registry.stats.images': 'लेख में चित्र हैं',
    'dashboard.registry.stats.data-modules': 'डेटा मॉड्यूल हैं',
    'dashboard.registry.stats.by-category': 'श्रेणी अनुसार कवर कवरेज',
    'dashboard.registry.stats.unknown-note': '{n} अज्ञात, गणना से बाहर',

    // Organism Anatomy
    'dashboard.organism.title': 'अंगों की संरचना',
    'dashboard.organism.subtitle': 'प्रत्येक अंग-तंत्र के स्वास्थ्य की स्थिति',
    'dashboard.organism.score': 'स्वास्थ्य स्कोर',
    'dashboard.organism.trend.up': 'बढ़ रहा है',
    'dashboard.organism.trend.down': 'घट रहा है',
    'dashboard.organism.trend.stable': 'स्थिर',

    // Translation Coverage
    'dashboard.translation.title': 'अनुवाद कवरेज',
    'dashboard.translation.subtitle':
      'कितनी कोशिकाएँ अलग-अलग भाषाओं में प्रतिलिपित की गई हैं',
    'dashboard.translation.ssot': 'तथ्य का एकमात्र स्रोत',
    'dashboard.translation.full': 'पूर्ण कवरेज',
    'dashboard.translation.growing': 'वृद्धिशील',
    'dashboard.translation.seedling': 'अंकुरण चरण',
    'dashboard.translation.legend.aria': 'अनुवाद स्थिति संकेत',
    'dashboard.translation.legend.fresh':
      'नवीनतम — चीनी मूल पाठ के साथ समकालिक',
    'dashboard.translation.legend.stale':
      'पुराना संस्करण — चीनी मूल पाठ अपडेट हो चुका है, अनुवाद पीछे है',
    'dashboard.translation.legend.missing': 'अनूदित नहीं — अभी अनुवाद नहीं हुआ',
    'dashboard.translation.legend.format':
      'अनूदित / अनूदित नहीं·पुराना संस्करण (श्रेणी के अनुसार)',

    // Immune System
    'dashboard.immune.title': 'प्रतिरक्षा तंत्र',
    'dashboard.immune.subtitle': 'गुणवत्ता रक्षा की स्थिति और लंबित कार्य',
    'dashboard.immune.reviewed': 'मानवीय समीक्षा',
    'dashboard.immune.featured': 'चुनिंदा लेख',
    'dashboard.immune.verified': 'अंतिम सत्यापन',
    'dashboard.immune.defense.title': 'रक्षा पंक्तियाँ',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': 'स्वचालित स्कैन, >4 स्कोर पर अवरोध',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'EDITORIAL v4 मानक',
    'dashboard.immune.defense.line3': 'गुणवत्ता पुनर्लेखन',
    'dashboard.immune.defense.line3.desc':
      'मैन्युअल रूप से पुनर्लेखन शुरू करें',
    'dashboard.immune.defense.line4': 'EDITORIAL अपडेट',
    'dashboard.immune.defense.line4.desc': 'गुणवत्ता जीन का विकास',
    'dashboard.immune.queue.title': 'लंबित प्रतिरक्षा सूची',
    'dashboard.immune.queue.desc':
      'मानवीय समीक्षा की सर्वाधिक आवश्यकता वाले लेख (सबसे पुराने पहले)',

    // Growth
    'dashboard.growth.title': 'वृद्धि समयरेखा',
    'dashboard.growth.subtitle': 'समय के साथ जीव का विकास',
    'dashboard.growth.total': 'संचयी लेख',
    'dashboard.growth.daily': 'प्रतिदिन नए',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer': '→ कॉग्निटिव लेयर (स्व-जागरूकता प्रणाली)',
    'dashboard.hero.stat.articles': 'लेख',
    'dashboard.hero.stat.languages': 'भाषाएं',
    'dashboard.hero.stat.contributors': 'योगदानकर्ता',
    'dashboard.nav.activity': 'हालिया गतिविधि',
    'dashboard.nav.healthDistribution': 'स्वास्थ्य वितरण',
    'dashboard.nav.i18nCoverage': 'UI अनुवाद',
    'dashboard.nav.spores': 'बीजाणु और पहुंच',
    'dashboard.nav.contributors': 'योगदानकर्ता',
    'dashboard.nav.contentAnalysis': 'सामग्री विश्लेषण',
    'dashboard.nav.opsStatus': 'संचालन स्थिति',
    'dashboard.nav.analytics': 'लाइव पल्स',
    'dashboard.nav.supporters': 'समर्थक',
    'dashboard.nav.nextSteps': 'अगले कदम',
    'dashboard.nav.ariaLabel': 'खंड पर जाएं',
    'dashboard.nav.heading': 'जाएं',
    'dashboard.activity.title': '🔔 हालिया गतिविधि',
    'dashboard.analytics.title': '📡 लाइव पल्स',
    'dashboard.analytics.subtitle':
      'GA व्यवहार + खोज इरादा + Cloudflare एज सिग्नल',
    'dashboard.contentAnalysis.title': '📊 सामग्री विश्लेषण',
    'dashboard.contentAnalysis.subtitle': 'श्रेणियों में लेख वितरण',
    'dashboard.contributors.title': '👥 योगदान लीडरबोर्ड',
    'dashboard.contributors.subtitle':
      'कमिट्स के आधार पर शीर्ष 20 योगदानकर्ता + प्राथमिक क्षेत्र (सामग्री / सिस्टम / अनुवाद)',
    'dashboard.contributors.top20': '🏆 शीर्ष 20 योगदानकर्ता',
    'dashboard.contributors.byArea': '📊 प्राथमिक क्षेत्र के अनुसार',
    'dashboard.contributors.recentlyJoined': '🌱 हाल ही में शामिल हुए',
    'dashboard.contributors.recentlyJoined.desc':
      'पिछले 30 दिनों में पहली बार योगदान देने वाले',
    'dashboard.healthDistribution.title': '📊 स्वास्थ्य वितरण',
    'dashboard.healthDistribution.subtitle': 'हमारे लेख कितने स्वस्थ हैं?',
    'dashboard.i18nCoverage.title': '🔤 UI अनुवाद कवरेज',
    'dashboard.i18nCoverage.subtitle':
      'प्रत्येक भाषा ने कितने UI स्ट्रिंग्स (src/i18n/) अनुवाद किए हैं। यह ऊपर दिए गए लेख-स्तर के अनुवाद से भिन्न है।',
    'dashboard.immune.citationHealth.title': '📋 उद्धरण स्वास्थ्य',
    'dashboard.immune.citationHealth.desc': 'ज्ञान कितना सत्यापनीय है?',
    'dashboard.nextSteps.title': '🎯 अगले कदम',
    'dashboard.nextSteps.subtitle': 'वर्तमान में सबसे अधिक प्रभाव वाले योगदान',
    'dashboard.ops.time.never': 'कभी फायर नहीं हुआ',
    'dashboard.ops.time.justNow': 'बस अब',
    'dashboard.ops.time.minutesAgo': '{n} मिनट पहले',
    'dashboard.ops.time.hoursAgo': '{n} घंटे पहले',
    'dashboard.ops.time.daysAgo': '{n} दिन पहले',
    'dashboard.ops.status.operational': 'संचालन में',
    'dashboard.ops.status.degraded': 'क्षमता कम',
    'dashboard.ops.status.down': 'बंद',
    'dashboard.ops.status.disabled': 'अक्षम',
    'dashboard.ops.title': '🩺 संचालन स्थिति',
    'dashboard.ops.subtitle':
      'क्या इस जीव की स्वचालन प्रणाली अभी सक्रिय है — रूटीन फ्लाईव्हील, Babel अनुवाद इंफ्रास्ट्रक्चर, हालिया घटनाएं।',
    'dashboard.ops.staleNote':
      '⚠️ रूटीन स्नैपशॉट {n} घंटे पुराना है — डेटा-रिफ्रेश राइडर नहीं चला',
    'dashboard.ops.routineFlywheel': '🔁 रूटीन फ्लाईव्हील',
    'dashboard.ops.disabledPrefix': 'अक्षम: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': 'इस बिल्ड में रूटीन डेटा उपलब्ध नहीं है।',
    'dashboard.ops.babelCoverage': '🌐 Babel कवरेज',
    'dashboard.ops.babelSummary':
      'गैप कुल {gap} ({arrow} vs पिछला स्नैपशॉट) · 24 घंटे में नए +{fresh}',
    'dashboard.ops.babelEmpty': 'इस बिल्ड में Babel डेटा उपलब्ध नहीं है।',
    'dashboard.ops.recentIncidents': '🚨 हालिया घटनाएं',
    'dashboard.ops.noIncidents': 'कोई सक्रिय घटना नहीं।',
    'dashboard.ops.recentDeploys': '🚀 हालिया डिप्लॉय',
    'dashboard.registry.columnToggle': '⚙️ सभी कॉलम दिखाएं',
    'dashboard.registry.col.subcategory': 'उपश्रेणी',
    'dashboard.registry.col.modified': 'संशोधित',
    'dashboard.registry.col.quality': 'गुणवत्ता',
    'dashboard.registry.col.format': 'प्रारूप',
    'dashboard.spores.title': '🌱 प्रजनन — बीजाणु और पहुंच',
    'dashboard.spores.subtitle':
      'Taiwan.md सामग्री वेबसाइट के बाहर कैसे फैलती है',
    'dashboard.spores.topPerformers': '🔥 शीर्ष प्रदर्शक',
    'dashboard.spores.gaAmplification': '📈 GA एम्पलीफिकेशन',
    'dashboard.spores.gaAmplification.desc':
      'बीजाणुओं ने लेख ट्रैफिक को बेसलाइन की तुलना में कितना बढ़ाया?',
    'dashboard.spores.platformComparison': '🆚 प्लेटफॉर्म तुलना',
    'dashboard.spores.backfillStatus': '🚨 बैकफिल स्थिति',
    'dashboard.spores.backfillStatus.desc':
      '7 दिन से अधिक पुराने मेट्रिक्स के बिना प्रकाशित बीजाणु = OVERDUE',
    'dashboard.spores.weeklyPulse': '📅 साप्ताहिक पल्स',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'डेटा अपडेट: {time} ({rel})',
    'dashboard.activity.empty': 'हाल की कोई गतिविधि नहीं',
    'dashboard.footer.generated': 'डेटा तैयार होने का समय: {time}',
  },
  ar: {
    // Meta
    'dashboard.meta.title':
      'لوحة القيادة — مراقبة الكيان الرقمي في الوقت الفعلي',
    'dashboard.meta.description':
      'المراقبة الصحية الفورية للكيان الرقمي Taiwan.md — نظرة عامة على المقالات، صحة الأعضاء، تغطية الترجمة، مؤشرات النمو',

    // Hero
    'dashboard.hero.title': 'مراقبة الكيان الرقمي في الوقت الفعلي',
    'dashboard.hero.subtitle': 'غرفة التشريح العلنية لـ Taiwan.md',
    'dashboard.hero.description':
      'كل عضو، كل خلية، كل نبضة قلب — مرئية بشفافية.',

    // Vital Signs
    'dashboard.vitals.title': 'العلامات الحيوية',
    'dashboard.vitals.heartbeat': 'نبض القلب',
    'dashboard.vitals.heartbeat.desc': 'مقالات جديدة/محدثة خلال آخر 7 أيام',
    'dashboard.vitals.cells': 'إجمالي عدد الخلايا',
    'dashboard.vitals.cells.desc': 'مقالات بالصينية (SSOT)',
    'dashboard.vitals.immunity': 'مراجعة بشرية',
    'dashboard.vitals.immunity.desc':
      'المقالات التي راجعها إنسان ÷ جميع المقالات',
    'dashboard.vitals.dna': 'تنوع الحمض النووي',
    'dashboard.vitals.dna.desc': 'تغطية اللغات',
    'dashboard.vitals.revision': 'عمق التعديل',
    'dashboard.vitals.revision.desc': 'متوسط عدد التعديلات لكل مقال',
    'dashboard.vitals.featured': 'مختار',
    'dashboard.vitals.featured.desc': 'مقالات تحت الضوء',

    // Article Registry
    'dashboard.registry.title': 'قائمة المقالات الشاملة',
    'dashboard.registry.subtitle': 'قائمة كاملة لكل خلية في الكيان الحي',
    'dashboard.registry.search': 'البحث في المقالات...',
    'dashboard.registry.filter.category': 'التصنيف',
    'dashboard.registry.filter.all': 'الكل',
    'dashboard.registry.filter.reviewed': 'مراجعة بشرية',
    'dashboard.registry.filter.reviewed.yes': 'تمت المراجعة',
    'dashboard.registry.filter.reviewed.no': 'لم تتم المراجعة',
    'dashboard.registry.filter.featured': 'مختار',
    'dashboard.registry.filter.translation': 'الترجمة',
    'dashboard.registry.filter.translation.has-en': 'يوجد إنجليزي',
    'dashboard.registry.filter.translation.missing-en': 'ينقص إنجليزي',
    'dashboard.registry.col.title': 'العنوان',
    'dashboard.registry.col.category': 'التصنيف',
    'dashboard.registry.col.date': 'التاريخ',
    'dashboard.registry.col.verified': 'موثق',
    'dashboard.registry.col.reviewed': 'مُراجع',
    'dashboard.registry.col.words': 'عدد الكلمات',
    'dashboard.registry.col.tags': 'الوسوم',
    'dashboard.registry.col.translations': 'اللغات',
    'dashboard.registry.col.revisions': 'التعديلات',
    'dashboard.registry.showing': 'عرض',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'مقال',
    'dashboard.registry.col.cover': 'الغلاف',
    'dashboard.registry.col.images': 'الصور',
    'dashboard.registry.col.modules': 'الوحدات',
    'dashboard.registry.filter.media': 'الوسائط',
    'dashboard.registry.filter.media.no-cover': 'بلا غلاف',
    'dashboard.registry.filter.media.no-image': 'بلا أي صورة',
    'dashboard.registry.filter.media.credit-gap': 'بيانات نسب الغلاف ناقصة',
    'dashboard.registry.cover.yes': 'لديه',
    'dashboard.registry.cover.no': 'لا يوجد',
    'dashboard.registry.cover.unknown': 'غير معروف',
    'dashboard.registry.cover.credit-gap': 'حقول نسب صورة الغلاف ناقصة',
    'dashboard.registry.cover.file-missing': 'ملف الغلاف مفقود',
    'dashboard.registry.modules.total': 'كل الوحدات',
    'dashboard.registry.stats.cover': 'تغطية الأغلفة',
    'dashboard.registry.stats.images': 'فيه صور في النص',
    'dashboard.registry.stats.data-modules': 'فيه وحدات بيانات',
    'dashboard.registry.stats.by-category': 'تغطية الأغلفة حسب التصنيف',
    'dashboard.registry.stats.unknown-note': '{n} غير معروف، مستبعد',

    // Organism Anatomy
    'dashboard.organism.title': 'تشريح الأعضاء',
    'dashboard.organism.subtitle': 'حالة صحة كل نظام عضوي',
    'dashboard.organism.score': 'درجة الصحة',
    'dashboard.organism.trend.up': 'في ارتفاع',
    'dashboard.organism.trend.down': 'في انخفاض',
    'dashboard.organism.trend.stable': 'مستقر',

    // Translation Coverage
    'dashboard.translation.title': 'تغطية الترجمة',
    'dashboard.translation.subtitle': 'كم خلية تم نسخها بلغات مختلفة',
    'dashboard.translation.ssot': 'مصدر الحقيقة الوحيد',
    'dashboard.translation.full': 'تغطية كاملة',
    'dashboard.translation.growing': 'في نمو',
    'dashboard.translation.seedling': 'مرحلة البادرة',
    'dashboard.translation.legend.aria': 'شرح حالة الترجمة',
    'dashboard.translation.legend.fresh': 'حديث — متزامن مع النص الصيني الأصلي',
    'dashboard.translation.legend.stale':
      'قديم — تم تحديث النص الصيني الأصلي، لكن الترجمة لم تلحق',
    'dashboard.translation.legend.missing': 'غير مترجم — لم يُترجم بعد',
    'dashboard.translation.legend.format':
      'مُترجم / غير مُترجم·قديم (حسب التصنيف)',

    // Immune System
    'dashboard.immune.title': 'جهاز المناعة',
    'dashboard.immune.subtitle': 'حالة الدفاع عن الجودة والمهام قيد الانتظار',
    'dashboard.immune.reviewed': 'مراجعة بشرية',
    'dashboard.immune.featured': 'مقالات مختارة',
    'dashboard.immune.verified': 'التحقق الأخير',
    'dashboard.immune.defense.title': 'خطوط الدفاع',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': 'فحص تلقائي، اعتراض إذا > 4 نقاط',
    'dashboard.immune.defense.line2': 'مراجعة PR',
    'dashboard.immune.defense.line2.desc': 'معيار EDITORIAL v4',
    'dashboard.immune.defense.line3': 'إعادة كتابة الجودة',
    'dashboard.immune.defense.line3.desc': 'إعادة كتابة بمحفز يدوي',
    'dashboard.immune.defense.line4': 'تحديث EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'تطور الجينات الجودة',
    'dashboard.immune.queue.title': 'قائمة المناعة قيد الانتظار',
    'dashboard.immune.queue.desc':
      'المقالات الأكثر احتياجًا للمراجعة البشرية (الأقدم أولًا)',

    // Growth
    'dashboard.growth.title': 'الخط الزمني للنمو',
    'dashboard.growth.subtitle': 'تطور الكيان الحي مع مرور الوقت',
    'dashboard.growth.total': 'المقالات المتراكمة',
    'dashboard.growth.daily': 'المقالات المضافة يوميًا',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer': '→ الطبقة المعرفية (نظام الوعي الذاتي)',
    'dashboard.hero.stat.articles': 'المقالات',
    'dashboard.hero.stat.languages': 'اللغات',
    'dashboard.hero.stat.contributors': 'المساهمون',
    'dashboard.nav.activity': 'النشاط الأخير',
    'dashboard.nav.healthDistribution': 'توزيع الصحة',
    'dashboard.nav.i18nCoverage': 'ترجمة واجهة المستخدم',
    'dashboard.nav.spores': 'الأبواغ والانتشار',
    'dashboard.nav.contributors': 'المساهمون',
    'dashboard.nav.contentAnalysis': 'تحليل المحتوى',
    'dashboard.nav.opsStatus': 'الحالة التشغيلية',
    'dashboard.nav.analytics': 'نبض مباشر',
    'dashboard.nav.supporters': 'الداعمون',
    'dashboard.nav.nextSteps': 'الخطوات التالية',
    'dashboard.nav.ariaLabel': 'انتقل إلى القسم',
    'dashboard.nav.heading': 'انتقل إلى',
    'dashboard.activity.title': '🔔 النشاط الأخير',
    'dashboard.analytics.title': '📡 نبض مباشر',
    'dashboard.analytics.subtitle':
      'سلوك GA + نية البحث + إشارات حافة Cloudflare',
    'dashboard.contentAnalysis.title': '📊 تحليل المحتوى',
    'dashboard.contentAnalysis.subtitle': 'توزيع المقالات عبر الفئات',
    'dashboard.contributors.title': '👥 لوحة المتصدرين للمساهمين',
    'dashboard.contributors.subtitle':
      'أفضل 20 مساهماً حسب عدد الـ commits + المجال الأساسي (محتوى / نظام / ترجمة)',
    'dashboard.contributors.top20': '🏆 أفضل 20 مساهماً',
    'dashboard.contributors.byArea': '📊 حسب المجال الأساسي',
    'dashboard.contributors.recentlyJoined': '🌱 انضموا مؤخراً',
    'dashboard.contributors.recentlyJoined.desc':
      'مساهمون لأول مرة في آخر 30 يوماً',
    'dashboard.healthDistribution.title': '📊 توزيع الصحة',
    'dashboard.healthDistribution.subtitle': 'ما مدى صحة مقالاتنا؟',
    'dashboard.i18nCoverage.title': '🔤 تغطية ترجمة واجهة المستخدم',
    'dashboard.i18nCoverage.subtitle':
      'عدد نصوص واجهة المستخدم (src/i18n/) التي ترجمتها كل لغة. يختلف عن ترجمة مستوى المقال المذكورة أعلاه.',
    'dashboard.immune.citationHealth.title': '📋 صحة الاستشهادات',
    'dashboard.immune.citationHealth.desc': 'ما مدى إمكانية التحقق من المعرفة؟',
    'dashboard.nextSteps.title': '🎯 الخطوات التالية',
    'dashboard.nextSteps.subtitle': 'أعلى المساهمات تأثيراً في الوقت الحالي',
    'dashboard.ops.time.never': 'لم يُفعّل أبداً',
    'dashboard.ops.time.justNow': 'الآن',
    'dashboard.ops.time.minutesAgo': 'منذ {n} دقيقة',
    'dashboard.ops.time.hoursAgo': 'منذ {n} ساعة',
    'dashboard.ops.time.daysAgo': 'منذ {n} يوم',
    'dashboard.ops.status.operational': 'يعمل',
    'dashboard.ops.status.degraded': 'متدهور',
    'dashboard.ops.status.down': 'متوقف',
    'dashboard.ops.status.disabled': 'معطل',
    'dashboard.ops.title': '🩺 الحالة التشغيلية',
    'dashboard.ops.subtitle':
      'هل أتمتة هذا الكائن الحي على قيد الحياة الآن؟ العجلة الروتينية، بنية ترجمة Babel، الحوادث الأخيرة.',
    'dashboard.ops.staleNote':
      '⚠️ لقطة الروتين عمرها {n}h — لم يتم تشغيل راider تحديث البيانات',
    'dashboard.ops.routineFlywheel': '🔁 العجلة الروتينية',
    'dashboard.ops.disabledPrefix': 'معطل: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': 'بيانات الروتين غير متاحة في هذا الإصدار.',
    'dashboard.ops.babelCoverage': '🌐 تغطية Babel',
    'dashboard.ops.babelSummary':
      'إجمالي الفجوة {gap} ({arrow} مقابل لقطة سابقة) · جديد +{fresh} في 24 ساعة',
    'dashboard.ops.babelEmpty': 'بيانات Babel غير متاحة في هذا الإصدار.',
    'dashboard.ops.recentIncidents': '🚨 الحوادث الأخيرة',
    'dashboard.ops.noIncidents': 'لا توجد حوادث نشطة.',
    'dashboard.ops.recentDeploys': '🚀 عمليات النشر الأخيرة',
    'dashboard.registry.columnToggle': '⚙️ عرض جميع الأعمدة',
    'dashboard.registry.col.subcategory': 'الفئة الفرعية',
    'dashboard.registry.col.modified': 'تم التعديل',
    'dashboard.registry.col.quality': 'الجودة',
    'dashboard.registry.col.format': 'التنسيق',
    'dashboard.spores.title': '🌱 التكاثر — الأبواغ والانتشار',
    'dashboard.spores.subtitle':
      'كيف ينتقل محتوى Taiwan.md خارج الموقع الإلكتروني',
    'dashboard.spores.topPerformers': '🔥 أفضل الأداء',
    'dashboard.spores.gaAmplification': '📈 تضخيم GA',
    'dashboard.spores.gaAmplification.desc':
      'كم زادت الأبواغ من حركة المرور للمقالات مقارنةً بالخط الأساسي؟',
    'dashboard.spores.platformComparison': '🆚 مقارنة المنصات',
    'dashboard.spores.backfillStatus': '🚨 حالة الإكمال الناقص',
    'dashboard.spores.backfillStatus.desc':
      'الأبواغ المنشورة منذ ≥7 أيام بدون مقاييس = متأخر',
    'dashboard.spores.weeklyPulse': '📅 النبض الأسبوعي',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'تحديث البيانات {time} ({rel})',
    'dashboard.activity.empty': 'لا يوجد نشاط حديث',
    'dashboard.footer.generated': 'أُنشئت البيانات في {time}',
  },
  ru: {
    'dashboard.meta.title':
      'Панель управления — Мониторинг цифрового организма в реальном времени',
    'dashboard.meta.description':
      'Мониторинг здоровья цифрового организма Taiwan.md в реальном времени — обзор статей, здоровье органов, охват переводами, показатели роста',

    // Hero
    'dashboard.hero.title': 'Мониторинг цифрового организма в реальном времени',
    'dashboard.hero.subtitle': 'Публичная анатомическая лаборатория Taiwan.md',
    'dashboard.hero.description':
      'Каждый орган, каждая клетка, каждый удар сердца — прозрачно и видимо.',

    // Vital Signs
    'dashboard.vitals.title': 'Показатели жизнедеятельности',
    'dashboard.vitals.heartbeat': 'Пульс',
    'dashboard.vitals.heartbeat.desc':
      'Новые/обновлённые статьи за последние 7 дней',
    'dashboard.vitals.cells': 'Общее число клеток',
    'dashboard.vitals.cells.desc': 'Статьи на китайском языке (SSOT)',
    'dashboard.vitals.immunity': 'Ручная проверка',
    'dashboard.vitals.immunity.desc':
      'Статьи, проверенные человеком ÷ все статьи',
    'dashboard.vitals.dna': 'Разнообразие ДНК',
    'dashboard.vitals.dna.desc': 'Охват языками',
    'dashboard.vitals.revision': 'Глубина правок',
    'dashboard.vitals.revision.desc': 'Среднее число правок на статью',
    'dashboard.vitals.featured': 'Избранное',
    'dashboard.vitals.featured.desc': 'Статьи под прожектором',

    // Article Registry
    'dashboard.registry.title': 'Реестр статей',
    'dashboard.registry.subtitle': 'Полный список каждой клетки организма',
    'dashboard.registry.search': 'Поиск статей...',
    'dashboard.registry.filter.category': 'Категория',
    'dashboard.registry.filter.all': 'Все',
    'dashboard.registry.filter.reviewed': 'Ручная проверка',
    'dashboard.registry.filter.reviewed.yes': 'Проверено',
    'dashboard.registry.filter.reviewed.no': 'Не проверено',
    'dashboard.registry.filter.featured': 'Избранное',
    'dashboard.registry.filter.translation': 'Перевод',
    'dashboard.registry.filter.translation.has-en': 'Есть английский',
    'dashboard.registry.filter.translation.missing-en': 'Без английского',
    'dashboard.registry.col.title': 'Заголовок',
    'dashboard.registry.col.category': 'Категория',
    'dashboard.registry.col.date': 'Дата',
    'dashboard.registry.col.verified': 'Проверено',
    'dashboard.registry.col.reviewed': 'Просмотрено',
    'dashboard.registry.col.words': 'Количество слов',
    'dashboard.registry.col.tags': 'Теги',
    'dashboard.registry.col.translations': 'Языки',
    'dashboard.registry.col.revisions': 'Версии',
    'dashboard.registry.showing': 'Показано',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'статей',
    'dashboard.registry.col.cover': 'Обложка',
    'dashboard.registry.col.images': 'Картинки',
    'dashboard.registry.col.modules': 'Модули',
    'dashboard.registry.filter.media': 'Медиа',
    'dashboard.registry.filter.media.no-cover': 'Без обложки',
    'dashboard.registry.filter.media.no-image': 'Совсем без картинок',
    'dashboard.registry.filter.media.credit-gap':
      'Неполные данные об авторстве обложки',
    'dashboard.registry.cover.yes': 'Есть',
    'dashboard.registry.cover.no': 'Нет',
    'dashboard.registry.cover.unknown': 'Неизвестно',
    'dashboard.registry.cover.credit-gap':
      'Поля авторства обложки заполнены не полностью',
    'dashboard.registry.cover.file-missing': 'Файл обложки не найден',
    'dashboard.registry.modules.total': 'Все модули',
    'dashboard.registry.stats.cover': 'Доля с обложкой',
    'dashboard.registry.stats.images': 'С картинками в тексте',
    'dashboard.registry.stats.data-modules': 'С модулями данных',
    'dashboard.registry.stats.by-category': 'Доля обложек по разделам',
    'dashboard.registry.stats.unknown-note': '{n} неизвестно, не учтено',

    // Organism Anatomy
    'dashboard.organism.title': 'Анатомия органов',
    'dashboard.organism.subtitle': 'Состояние здоровья систем органов',
    'dashboard.organism.score': 'Оценка здоровья',
    'dashboard.organism.trend.up': 'Растёт',
    'dashboard.organism.trend.down': 'Снижается',
    'dashboard.organism.trend.stable': 'Стабильно',

    // Translation Coverage
    'dashboard.translation.title': 'Покрытие переводов',
    'dashboard.translation.subtitle':
      'Сколько клеток уже скопировано на другие языки',
    'dashboard.translation.ssot': 'Единый источник истины',
    'dashboard.translation.full': 'Полное покрытие',
    'dashboard.translation.growing': 'Расширяется',
    'dashboard.translation.seedling': 'Фаза прорастания',
    'dashboard.translation.legend.aria': 'Пояснение к легенде статуса перевода',
    'dashboard.translation.legend.fresh':
      'Свежий — синхронизирован с китайским оригиналом',
    'dashboard.translation.legend.stale':
      'Устаревший — китайский оригинал обновлён, перевод не успел',
    'dashboard.translation.legend.missing': 'Не переведено — перевода ещё нет',
    'dashboard.translation.legend.format':
      'Переведено / Не переведено · Устаревшие (по категориям)',

    // Immune System
    'dashboard.immune.title': 'Иммунная система',
    'dashboard.immune.subtitle':
      'Состояние защитных барьеров и задачи в очереди',
    'dashboard.immune.reviewed': 'Ручная проверка',
    'dashboard.immune.featured': 'Избранные статьи',
    'dashboard.immune.verified': 'Последняя верификация',
    'dashboard.immune.defense.title': 'Линия обороны',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc':
      'Автоматический скан, блокировка при >4 баллов',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'Стандарт EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Переписывание качества',
    'dashboard.immune.defense.line3.desc': 'Ручной запуск переписывания',
    'dashboard.immune.defense.line4': 'Обновление EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'Эволюция генов качества',
    'dashboard.immune.queue.title': 'Очередь на иммунизацию',
    'dashboard.immune.queue.desc':
      'Статьи, требующие наибольшей ручной проверки (приоритет старейшим)',

    // Growth
    'dashboard.growth.title': 'Хронология роста',
    'dashboard.growth.subtitle': 'Эволюция организма во времени',
    'dashboard.growth.total': 'Накоплено статей',
    'dashboard.growth.daily': 'Новых за день',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Когнитивный слой (Система самосознания)',
    'dashboard.hero.stat.articles': 'Статьи',
    'dashboard.hero.stat.languages': 'Языки',
    'dashboard.hero.stat.contributors': 'Авторы',
    'dashboard.nav.activity': 'Последняя активность',
    'dashboard.nav.healthDistribution': 'Распределение здоровья',
    'dashboard.nav.i18nCoverage': 'Перевод интерфейса',
    'dashboard.nav.spores': 'Споры и охват',
    'dashboard.nav.contributors': 'Авторы',
    'dashboard.nav.contentAnalysis': 'Анализ контента',
    'dashboard.nav.opsStatus': 'Операционный статус',
    'dashboard.nav.analytics': 'Живой пульс',
    'dashboard.nav.supporters': 'Поддержка',
    'dashboard.nav.nextSteps': 'Следующие шаги',
    'dashboard.nav.ariaLabel': 'Перейти к разделу',
    'dashboard.nav.heading': 'Перейти к',
    'dashboard.activity.title': '🔔 Последняя активность',
    'dashboard.analytics.title': '📡 Живой пульс',
    'dashboard.analytics.subtitle':
      'Поведение GA + поисковый интент + сигналы Cloudflare на периферии',
    'dashboard.contentAnalysis.title': '📊 Анализ контента',
    'dashboard.contentAnalysis.subtitle': 'Распределение статей по категориям',
    'dashboard.contributors.title': '👥 Таблица лидеров авторов',
    'dashboard.contributors.subtitle':
      'Топ-20 авторов по коммитам + основная сфера (контент / система / перевод)',
    'dashboard.contributors.top20': '🏆 Топ-20 авторов',
    'dashboard.contributors.byArea': '📊 По основной сфере',
    'dashboard.contributors.recentlyJoined': '🌱 Недавно присоединились',
    'dashboard.contributors.recentlyJoined.desc':
      'Авторы-новички за последние 30 дней',
    'dashboard.healthDistribution.title': '📊 Распределение здоровья',
    'dashboard.healthDistribution.subtitle': 'Насколько здоровы наши статьи?',
    'dashboard.i18nCoverage.title': '🔤 Охват перевода интерфейса',
    'dashboard.i18nCoverage.subtitle':
      'Сколько строк интерфейса (src/i18n/) переведено на каждый язык. Отличается от перевода на уровне статей выше.',
    'dashboard.immune.citationHealth.title': '📋 Здоровье ссылок',
    'dashboard.immune.citationHealth.desc': 'Насколько проверяемы знания?',
    'dashboard.nextSteps.title': '🎯 Следующие шаги',
    'dashboard.nextSteps.subtitle': 'Вклады с наибольшим влиянием прямо сейчас',
    'dashboard.ops.time.never': 'никогда не срабатывало',
    'dashboard.ops.time.justNow': 'только что',
    'dashboard.ops.time.minutesAgo': '{n} мин. назад',
    'dashboard.ops.time.hoursAgo': '{n} ч. назад',
    'dashboard.ops.time.daysAgo': '{n} дн. назад',
    'dashboard.ops.status.operational': 'Работает',
    'dashboard.ops.status.degraded': 'Работает с ограничениями',
    'dashboard.ops.status.down': 'Недоступно',
    'dashboard.ops.status.disabled': 'Отключено',
    'dashboard.ops.title': '🩺 Операционный статус',
    'dashboard.ops.subtitle':
      'Жива ли автоматизация этого организма прямо сейчас — рутинный маховик, инфраструктура перевода Babel, недавние инциденты.',
    'dashboard.ops.staleNote':
      '⚠️ Рутинный снимок сделан {n} ч. назад — обновитель данных не запускался',
    'dashboard.ops.routineFlywheel': '🔁 Рутинный маховик',
    'dashboard.ops.disabledPrefix': 'Отключено: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty': 'Данные рутины недоступны в этой сборке.',
    'dashboard.ops.babelCoverage': '🌐 Покрытие Babel',
    'dashboard.ops.babelSummary':
      'Общий разрыв {gap} ({arrow} по сравнению с предыдущим снимком) · свежее +{fresh} за 24 ч',
    'dashboard.ops.babelEmpty': 'Данные Babel недоступны в этой сборке.',
    'dashboard.ops.recentIncidents': '🚨 Недавние инциденты',
    'dashboard.ops.noIncidents': 'Нет активных инцидентов.',
    'dashboard.ops.recentDeploys': '🚀 Недавние релизы',
    'dashboard.registry.columnToggle': '⚙️ Показать все столбцы',
    'dashboard.registry.col.subcategory': 'Подкатегория',
    'dashboard.registry.col.modified': 'Изменено',
    'dashboard.registry.col.quality': 'Качество',
    'dashboard.registry.col.format': 'Формат',
    'dashboard.spores.title': '🌱 Размножение — Споры и охват',
    'dashboard.spores.subtitle':
      'Как контент Taiwan.md распространяется за пределы сайта',
    'dashboard.spores.topPerformers': '🔥 Лучшие показатели',
    'dashboard.spores.gaAmplification': '📈 Усиление в GA',
    'dashboard.spores.gaAmplification.desc':
      'Насколько споры увеличили трафик статей по сравнению с базовым уровнем?',
    'dashboard.spores.platformComparison': '🆚 Сравнение платформ',
    'dashboard.spores.backfillStatus': '🚨 Статус дополнения',
    'dashboard.spores.backfillStatus.desc':
      'Споры, опубликованные ≥7 дней назад без метрик = ПРОСРОЧЕНО',
    'dashboard.spores.weeklyPulse': '📅 Еженедельный пульс',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Данные обновлены {time} ({rel})',
    'dashboard.activity.empty': 'Нет недавней активности',
    'dashboard.footer.generated': 'Данные сформированы {time}',
  },
  de: {
    // Meta
    'dashboard.meta.title':
      'Dashboard — Echtzeitüberwachung des digitalen Organismus',
    'dashboard.meta.description':
      'Echtzeitüberwachung des digitalen Organismus Taiwan.md — Artikelübersicht, Organgesundheit, Übersetzungsabdeckung, Wachstumskennzahlen',

    // Hero
    'dashboard.hero.title': 'Echtzeitüberwachung des digitalen Organismus',
    'dashboard.hero.subtitle': 'Der öffentliche Seziersaal von Taiwan.md',
    'dashboard.hero.description':
      'Jedes Organ, jede Zelle, jeder Herzschlag — transparent einsehbar.',

    // Vital Signs
    'dashboard.vitals.title': 'Vitalzeichen',
    'dashboard.vitals.heartbeat': 'Herzschlag',
    'dashboard.vitals.heartbeat.desc':
      'In den letzten 7 Tagen hinzugefügte/aktualisierte Artikel',
    'dashboard.vitals.cells': 'Gesamtzahl der Zellen',
    'dashboard.vitals.cells.desc': 'Chinesische Artikel (SSOT)',
    'dashboard.vitals.immunity': 'Manuell geprüft',
    'dashboard.vitals.immunity.desc':
      'Von Menschen geprüfte Artikel ÷ alle Artikel',
    'dashboard.vitals.dna': 'DNA-Vielfalt',
    'dashboard.vitals.dna.desc': 'Sprachabdeckung',
    'dashboard.vitals.revision': 'Überarbeitungstiefe',
    'dashboard.vitals.revision.desc':
      'Durchschnittliche Überarbeitungen pro Artikel',
    'dashboard.vitals.featured': 'Ausgewählt',
    'dashboard.vitals.featured.desc': 'Artikel im Rampenlicht',

    // Article Registry
    'dashboard.registry.title': 'Artikelübersicht',
    'dashboard.registry.subtitle':
      'Vollständige Liste aller Zellen des Organismus',
    'dashboard.registry.search': 'Artikel suchen...',
    'dashboard.registry.filter.category': 'Kategorie',
    'dashboard.registry.filter.all': 'Alle',
    'dashboard.registry.filter.reviewed': 'Manuell geprüft',
    'dashboard.registry.filter.reviewed.yes': 'Geprüft',
    'dashboard.registry.filter.reviewed.no': 'Nicht geprüft',
    'dashboard.registry.filter.featured': 'Ausgewählt',
    'dashboard.registry.filter.translation': 'Übersetzung',
    'dashboard.registry.filter.translation.has-en': 'Englisch vorhanden',
    'dashboard.registry.filter.translation.missing-en': 'Englisch fehlt',
    'dashboard.registry.col.title': 'Titel',
    'dashboard.registry.col.category': 'Kategorie',
    'dashboard.registry.col.date': 'Datum',
    'dashboard.registry.col.verified': 'Verifiziert',
    'dashboard.registry.col.reviewed': 'Geprüft',
    'dashboard.registry.col.words': 'Wörter',
    'dashboard.registry.col.tags': 'Schlagwörter',
    'dashboard.registry.col.translations': 'Sprachen',
    'dashboard.registry.col.revisions': 'Überarbeitungen',
    'dashboard.registry.showing': 'Angezeigt',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': 'Artikel',
    'dashboard.registry.col.cover': 'Titelbild',
    'dashboard.registry.col.images': 'Bilder',
    'dashboard.registry.col.modules': 'Module',
    'dashboard.registry.filter.media': 'Medien',
    'dashboard.registry.filter.media.no-cover': 'Kein Titelbild',
    'dashboard.registry.filter.media.no-image': 'Gar keine Bilder',
    'dashboard.registry.filter.media.credit-gap':
      'Titelbild-Nachweis unvollständig',
    'dashboard.registry.cover.yes': 'Ja',
    'dashboard.registry.cover.no': 'Nein',
    'dashboard.registry.cover.unknown': 'Unbekannt',
    'dashboard.registry.cover.credit-gap':
      'Nachweisfelder des Titelbilds unvollständig',
    'dashboard.registry.cover.file-missing': 'Titelbild-Datei fehlt',
    'dashboard.registry.modules.total': 'Alle Module',
    'dashboard.registry.stats.cover': 'Titelbild-Abdeckung',
    'dashboard.registry.stats.images': 'Mit Bildern im Text',
    'dashboard.registry.stats.data-modules': 'Mit Datenmodulen',
    'dashboard.registry.stats.by-category':
      'Titelbild-Abdeckung nach Kategorie',
    'dashboard.registry.stats.unknown-note': '{n} unbekannt, nicht gezählt',

    // Organism Anatomy
    'dashboard.organism.title': 'Anatomie der Organe',
    'dashboard.organism.subtitle':
      'Gesundheitszustand der einzelnen Organsysteme',
    'dashboard.organism.score': 'Gesundheitswert',
    'dashboard.organism.trend.up': 'Steigend',
    'dashboard.organism.trend.down': 'Fallend',
    'dashboard.organism.trend.stable': 'Stabil',

    // Translation Coverage
    'dashboard.translation.title': 'Übersetzungsabdeckung',
    'dashboard.translation.subtitle':
      'Wie viele Zellen bereits in verschiedenen Sprachen repliziert wurden',
    'dashboard.translation.ssot': 'Einzige maßgebliche Quelle',
    'dashboard.translation.full': 'Vollständig abgedeckt',
    'dashboard.translation.growing': 'Im Wachstum',
    'dashboard.translation.seedling': 'Keimphase',
    'dashboard.translation.legend.aria': 'Legende zum Übersetzungsstatus',
    'dashboard.translation.legend.fresh':
      'Aktuell — mit dem chinesischen Original synchronisiert',
    'dashboard.translation.legend.stale':
      'Veraltet — das chinesische Original wurde aktualisiert, die Übersetzung noch nicht',
    'dashboard.translation.legend.missing':
      'Nicht übersetzt — Übersetzung steht noch aus',
    'dashboard.translation.legend.format':
      'Übersetzt / nicht übersetzt·veraltet (nach Kategorie)',

    // Immune System
    'dashboard.immune.title': 'Immunsystem',
    'dashboard.immune.subtitle':
      'Status der Qualitätssicherung und ausstehende Aufgaben',
    'dashboard.immune.reviewed': 'Manuell geprüft',
    'dashboard.immune.featured': 'Ausgewählte Artikel',
    'dashboard.immune.verified': 'Zuletzt verifiziert',
    'dashboard.immune.defense.title': 'Verteidigungslinien',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc':
      'Automatischer Scan, Sperre bei >4 Punkten',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'Standard EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Qualitätsüberarbeitung',
    'dashboard.immune.defense.line3.desc': 'Manuell ausgelöste Überarbeitung',
    'dashboard.immune.defense.line4': 'EDITORIAL-Aktualisierung',
    'dashboard.immune.defense.line4.desc':
      'Weiterentwicklung der Qualitätsgene',
    'dashboard.immune.queue.title': 'Ausstehende Immunprüfung',
    'dashboard.immune.queue.desc':
      'Artikel mit dem größten Bedarf an manueller Prüfung (älteste zuerst)',

    // Growth
    'dashboard.growth.title': 'Wachstumsverlauf',
    'dashboard.growth.subtitle': 'Entwicklung des Organismus im Zeitverlauf',
    'dashboard.growth.total': 'Artikel insgesamt',
    'dashboard.growth.daily': 'Täglich hinzugefügt',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Zur kognitiven Ebene (System zur Selbstwahrnehmung)',
    'dashboard.hero.stat.articles': 'Artikel',
    'dashboard.hero.stat.languages': 'Sprachen',
    'dashboard.hero.stat.contributors': 'Mitwirkende',
    'dashboard.nav.activity': 'Letzte Aktivitäten',
    'dashboard.nav.healthDistribution': 'Gesundheitsverteilung',
    'dashboard.nav.i18nCoverage': 'Oberflächenübersetzung',
    'dashboard.nav.spores': 'Sporen und Wirkung',
    'dashboard.nav.contributors': 'Rangliste der Mitwirkenden',
    'dashboard.nav.contentAnalysis': 'Analyse des Inhaltswachstums',
    'dashboard.nav.opsStatus': 'Betriebsstatus',
    'dashboard.nav.analytics': 'Echtzeitpuls',
    'dashboard.nav.supporters': 'Unterstützungsverlauf',
    'dashboard.nav.nextSteps': 'Nächste Schritte',
    'dashboard.nav.ariaLabel': 'Schnellnavigation',
    'dashboard.nav.heading': 'Schnellnavigation',
    'dashboard.activity.title': '🔔 Letzte Aktivitäten',
    'dashboard.analytics.title': '📡 Echtzeitpuls',
    'dashboard.analytics.subtitle':
      'GA-Verhalten + Suchintention + Cloudflare-Edge-Signale',
    'dashboard.contentAnalysis.title': '📊 Analyse des Inhaltswachstums',
    'dashboard.contentAnalysis.subtitle':
      'Artikelverteilung und Wachstumspfad nach Kategorie',
    'dashboard.contributors.title': '👥 Rangliste der Mitwirkenden',
    'dashboard.contributors.subtitle':
      'Die nach Anzahl der Commits sortierten Top 20 der Mitwirkenden sowie ihre wichtigsten Beitragsbereiche (Inhalte / System / Übersetzung)',
    'dashboard.contributors.top20': '🏆 Top 20 der Mitwirkenden',
    'dashboard.contributors.byArea': '📊 Nach wichtigstem Beitragsbereich',
    'dashboard.contributors.recentlyJoined': '🌱 Neu hinzugekommen',
    'dashboard.contributors.recentlyJoined.desc':
      'Clownfische, die in den vergangenen 30 Tagen erstmals beigetragen haben',
    'dashboard.healthDistribution.title': '📊 Zustandsverteilung',
    'dashboard.healthDistribution.subtitle':
      'Verteilung der Zustandsbewertungen der Artikel',
    'dashboard.i18nCoverage.title':
      '🔤 Übersetzungsabdeckung der Benutzeroberfläche',
    'dashboard.i18nCoverage.subtitle':
      'Übersetzungsabdeckung der Benutzeroberfläche je Sprache in 12 Modulen unter src/i18n/. Unterscheidet sich von der Artikelübersetzung oben.',
    'dashboard.immune.citationHealth.title': '📋 Zustand der Quellenangaben',
    'dashboard.immune.citationHealth.desc': 'Überprüfbarkeit des Wissens',
    'dashboard.nextSteps.title': '🎯 Nächste Schritte',
    'dashboard.nextSteps.subtitle': 'Der derzeit wertvollste Beitrag',
    'dashboard.ops.time.never': 'Noch nie ausgelöst',
    'dashboard.ops.time.justNow': 'Gerade eben',
    'dashboard.ops.time.minutesAgo': 'vor {n} Minuten',
    'dashboard.ops.time.hoursAgo': 'vor {n} Stunden',
    'dashboard.ops.time.daysAgo': 'vor {n} Tagen',
    'dashboard.ops.status.operational': 'Betriebsbereit',
    'dashboard.ops.status.degraded': 'Verzögert',
    'dashboard.ops.status.down': 'Ausgefallen',
    'dashboard.ops.status.disabled': 'Deaktiviert',
    'dashboard.ops.title': '🩺 Betriebsstatus',
    'dashboard.ops.subtitle':
      'Sind die automatisierten Organe dieses Lebewesens derzeit aktiv — Routine-Kreisläufe, Babel-Übersetzungsinfrastruktur und jüngste Ereignisse.',
    'dashboard.ops.staleNote':
      '⚠️ Zeitplan-Snapshot ist {n}h alt — data-refresh rider wurde nicht ausgeführt',
    'dashboard.ops.routineFlywheel': '🔁 Routine-Kreislauf',
    'dashboard.ops.disabledPrefix': 'Deaktiviert:',
    'dashboard.ops.disabledSeparator': '、',
    'dashboard.ops.routineEmpty': 'Dieser Build enthält keine Routine-Daten.',
    'dashboard.ops.babelCoverage': '🌐 Babel-Abdeckung',
    'dashboard.ops.babelSummary':
      'Gesamtlücke {gap} ({arrow} gegenüber dem vorherigen Snapshot) · in den letzten 24h neu +{fresh}',
    'dashboard.ops.babelEmpty': 'Dieser Build enthält keine Babel-Daten.',
    'dashboard.ops.recentIncidents': '🚨 Jüngste Vorfälle',
    'dashboard.ops.noIncidents': 'Derzeit liegen keine Vorfälle vor.',
    'dashboard.ops.recentDeploys': '🚀 Jüngste Deployments',
    'dashboard.registry.columnToggle': '⚙️ Alle Spalten anzeigen',
    'dashboard.registry.col.subcategory': 'Unterkategorie',
    'dashboard.registry.col.modified': 'Zuletzt geändert',
    'dashboard.registry.col.quality': 'Qualität',
    'dashboard.registry.col.format': 'Format',
    'dashboard.spores.title': '🌱 Verbreitungssystem — Sporen und Wirkung',
    'dashboard.spores.subtitle':
      'Wie Sporen die Inhalte von Taiwan.md verbreiten',
    'dashboard.spores.topPerformers': '🔥 Leistungsrangliste',
    'dashboard.spores.gaAmplification': '📈 GA-Verstärkungsfaktor',
    'dashboard.spores.gaAmplification.desc':
      'Um welchen Faktor erhöhen Sporen den Artikelverkehr gegenüber dem Ausgangswert?',
    'dashboard.spores.platformComparison': '🆚 Plattformvergleich',
    'dashboard.spores.backfillStatus': '🚨 Nachtragungsstatus',
    'dashboard.spores.backfillStatus.desc':
      'Kennzahlen ≥7 Tage nach Veröffentlichung nicht nachgetragen = OVERDUE; die nächste Spore darf nicht veröffentlicht werden',
    'dashboard.spores.weeklyPulse': '📅 Wochenrhythmus',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Daten aktualisiert: {time} ({rel})',
    'dashboard.activity.empty': 'Keine aktuellen Aktivitäten',
    'dashboard.footer.generated': 'Daten erstellt am {time}',
  },
  // Beta: only the strings dashboard scripts ship to the client; the rest
  // falls back through ui.ts.
  th: {
    'dashboard.timestamp.updated': 'อัปเดตเมื่อ {time} ({rel})',
    'dashboard.activity.empty': 'ยังไม่มีความเคลื่อนไหวล่าสุด',
    'dashboard.footer.generated': 'สร้างข้อมูลเมื่อ {time}',
  },

  'zh-TW': {
    // Meta
    'dashboard.meta.title': 'Dashboard — 數位生命體即時監測',
    'dashboard.meta.description':
      'Taiwan.md 數位生命體的即時健康監測 — 文章總覽、器官健康、翻譯覆蓋、成長指標',

    // Hero
    'dashboard.hero.title': '數位生命體即時監測',
    'dashboard.hero.subtitle': 'Taiwan.md 的公開解剖室',
    'dashboard.hero.description':
      '每一個器官、每一個細胞、每一次心跳 — 透明可見。',

    // Vital Signs
    'dashboard.vitals.title': '生命徵象',
    'dashboard.vitals.heartbeat': '心跳',
    'dashboard.vitals.heartbeat.desc': '近 7 天新增/更新文章',
    'dashboard.vitals.cells': '總細胞數',
    'dashboard.vitals.cells.desc': '中文文章（SSOT）',
    'dashboard.vitals.immunity': '人工審閱',
    'dashboard.vitals.immunity.desc': '已有人審閱的文章 ÷ 全部文章',
    'dashboard.vitals.dna': 'DNA 多樣性',
    'dashboard.vitals.dna.desc': '語言覆蓋',
    'dashboard.vitals.revision': '修訂深度',
    'dashboard.vitals.revision.desc': '平均每篇修訂次數',
    'dashboard.vitals.featured': '精選',
    'dashboard.vitals.featured.desc': '聚光燈文章',

    // Article Registry
    'dashboard.registry.title': '文章總覽表',
    'dashboard.registry.subtitle': '生命體中每一個細胞的完整清單',
    'dashboard.registry.search': '搜尋文章...',
    'dashboard.registry.filter.category': '分類',
    'dashboard.registry.filter.all': '全部',
    'dashboard.registry.filter.reviewed': '人工審閱',
    'dashboard.registry.filter.reviewed.yes': '已審閱',
    'dashboard.registry.filter.reviewed.no': '未審閱',
    'dashboard.registry.filter.featured': '精選',
    'dashboard.registry.filter.translation': '翻譯',
    'dashboard.registry.filter.translation.has-en': '有英文',
    'dashboard.registry.filter.translation.missing-en': '缺英文',
    'dashboard.registry.col.title': '標題',
    'dashboard.registry.col.category': '分類',
    'dashboard.registry.col.date': '日期',
    'dashboard.registry.col.verified': '驗證',
    'dashboard.registry.col.reviewed': '審閱',
    'dashboard.registry.col.words': '字數',
    'dashboard.registry.col.tags': '標籤',
    'dashboard.registry.col.translations': '語言',
    'dashboard.registry.col.revisions': '修訂',
    'dashboard.registry.showing': '顯示',
    'dashboard.registry.of': '/',
    'dashboard.registry.articles': '篇文章',
    'dashboard.registry.col.cover': '封面',
    'dashboard.registry.col.images': '圖',
    'dashboard.registry.col.modules': '模組',
    'dashboard.registry.filter.media': '媒體',
    'dashboard.registry.filter.media.no-cover': '沒有封面',
    'dashboard.registry.filter.media.no-image': '沒有任何圖',
    'dashboard.registry.filter.media.credit-gap': '封面授權不齊',
    'dashboard.registry.cover.yes': '有',
    'dashboard.registry.cover.no': '沒有',
    'dashboard.registry.cover.unknown': '未知',
    'dashboard.registry.cover.credit-gap': '授權欄位不齊',
    'dashboard.registry.cover.file-missing': '封面檔案遺失',
    'dashboard.registry.modules.total': '全部模組',
    'dashboard.registry.stats.cover': '封面覆蓋率',
    'dashboard.registry.stats.images': '內文有圖',
    'dashboard.registry.stats.data-modules': '有資料類模組',
    'dashboard.registry.stats.by-category': '各分類封面覆蓋率',
    'dashboard.registry.stats.unknown-note': '{n} 篇未知，不計入',

    // Organism Anatomy
    'dashboard.organism.title': '器官解剖',
    'dashboard.organism.subtitle': '各器官系統的健康狀態',
    'dashboard.organism.score': '健康分數',
    'dashboard.organism.trend.up': '上升中',
    'dashboard.organism.trend.down': '下降中',
    'dashboard.organism.trend.stable': '穩定',

    // Translation Coverage
    'dashboard.translation.title': '翻譯覆蓋',
    'dashboard.translation.subtitle': '多少細胞已在不同語言中被複製',
    'dashboard.translation.ssot': '單一事實來源',
    'dashboard.translation.full': '完整覆蓋',
    'dashboard.translation.growing': '成長中',
    'dashboard.translation.seedling': '萌芽期',
    'dashboard.translation.legend.aria': '翻譯狀態圖說',
    'dashboard.translation.legend.fresh': '最新 — 跟中文原文同步',
    'dashboard.translation.legend.stale': '舊版 — 中文原文已更新，翻譯未跟上',
    'dashboard.translation.legend.missing': '未譯 — 還沒翻譯',
    'dashboard.translation.legend.format': '已譯 / 未譯·舊版 (按分類)',

    // Immune System
    'dashboard.immune.title': '免疫系統',
    'dashboard.immune.subtitle': '品質防禦狀態與待處理任務',
    'dashboard.immune.reviewed': '人工審閱',
    'dashboard.immune.featured': '精選文章',
    'dashboard.immune.verified': '最後驗證',
    'dashboard.immune.defense.title': '防禦陣線',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': '自動掃描，>4 分攔截',
    'dashboard.immune.defense.line2': 'PR Review',
    'dashboard.immune.defense.line2.desc': 'EDITORIAL v4 標準',
    'dashboard.immune.defense.line3': '品質重寫',
    'dashboard.immune.defense.line3.desc': '手動觸發重寫',
    'dashboard.immune.defense.line4': 'EDITORIAL 更新',
    'dashboard.immune.defense.line4.desc': '品質基因進化',
    'dashboard.immune.queue.title': '待免疫清單',
    'dashboard.immune.queue.desc': '最需要人工審閱的文章（最舊優先）',

    // Growth
    'dashboard.growth.title': '成長時間軸',
    'dashboard.growth.subtitle': '生命體隨時間的演化',
    'dashboard.growth.total': '累積文章',
    'dashboard.growth.daily': '每日新增',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer': '→ 前往認知層（自我覺察系統）',
    'dashboard.hero.stat.articles': '文章',
    'dashboard.hero.stat.languages': '語言',
    'dashboard.hero.stat.contributors': '貢獻者',
    'dashboard.nav.activity': '最近活動',
    'dashboard.nav.healthDistribution': '健康分布',
    'dashboard.nav.i18nCoverage': '介面翻譯',
    'dashboard.nav.spores': '孢子與成效',
    'dashboard.nav.contributors': '貢獻者排行',
    'dashboard.nav.contentAnalysis': '內容成長分析',
    'dashboard.nav.opsStatus': '營運狀態',
    'dashboard.nav.analytics': '即時脈搏',
    'dashboard.nav.supporters': '贊助時間軸',
    'dashboard.nav.nextSteps': '下一步',
    'dashboard.nav.ariaLabel': '快速導覽',
    'dashboard.nav.heading': '快速導覽',
    'dashboard.activity.title': '🔔 最近活動',
    'dashboard.analytics.title': '📡 即時脈搏',
    'dashboard.analytics.subtitle': 'GA 行為 + 搜尋意圖 + Cloudflare 邊緣訊號',
    'dashboard.contentAnalysis.title': '📊 內容成長分析',
    'dashboard.contentAnalysis.subtitle': '各分類文章分布與成長軌跡',
    'dashboard.contributors.title': '👥 貢獻者排行榜',
    'dashboard.contributors.subtitle':
      '依 commits 數排序的前 20 位貢獻者，以及主要貢獻類型（內容 / 系統 / 翻譯）',
    'dashboard.contributors.top20': '🏆 前 20 位貢獻者',
    'dashboard.contributors.byArea': '📊 依主要貢獻領域',
    'dashboard.contributors.recentlyJoined': '🌱 最近加入',
    'dashboard.contributors.recentlyJoined.desc':
      '過去 30 天第一次貢獻的小丑魚',
    'dashboard.healthDistribution.title': '📊 健康分布',
    'dashboard.healthDistribution.subtitle': '文章的健康分數分布',
    'dashboard.i18nCoverage.title': '🔤 介面字串翻譯覆蓋率',
    'dashboard.i18nCoverage.subtitle':
      '各語言在 src/i18n/ 12 module × 介面字串的翻譯覆蓋率。與上方文章層級翻譯不同。',
    'dashboard.immune.citationHealth.title': '📋 引用健康度',
    'dashboard.immune.citationHealth.desc': '知識的可驗證性',
    'dashboard.nextSteps.title': '🎯 下一步',
    'dashboard.nextSteps.subtitle': '現在最有價值的貢獻',
    'dashboard.ops.time.never': '從未 fire',
    'dashboard.ops.time.justNow': '剛剛',
    'dashboard.ops.time.minutesAgo': '{n} 分鐘前',
    'dashboard.ops.time.hoursAgo': '{n} 小時前',
    'dashboard.ops.time.daysAgo': '{n} 天前',
    'dashboard.ops.status.operational': '正常',
    'dashboard.ops.status.degraded': '延遲',
    'dashboard.ops.status.down': '中斷',
    'dashboard.ops.status.disabled': '已停用',
    'dashboard.ops.title': '🩺 營運狀態',
    'dashboard.ops.subtitle':
      '這個生命體的自動化器官現在活著嗎——routine 飛輪、巴別塔翻譯基建、最近事件。',
    'dashboard.ops.staleNote': '⚠️ 排程快照齡 {n}h — data-refresh rider 未跑',
    'dashboard.ops.routineFlywheel': '🔁 Routine 飛輪',
    'dashboard.ops.disabledPrefix': '已停用：',
    'dashboard.ops.disabledSeparator': '、',
    'dashboard.ops.routineEmpty': '這次 build 沒有 routine 資料。',
    'dashboard.ops.babelCoverage': '🌐 巴別塔覆蓋',
    'dashboard.ops.babelSummary':
      '總缺口 {gap}（{arrow} vs 上一快照）· 近 24h fresh +{fresh}',
    'dashboard.ops.babelEmpty': '這次 build 沒有巴別塔資料。',
    'dashboard.ops.recentIncidents': '🚨 最近事件',
    'dashboard.ops.noIncidents': '目前沒有事件。',
    'dashboard.ops.recentDeploys': '🚀 最近部署',
    'dashboard.registry.columnToggle': '⚙️ 顯示所有欄位',
    'dashboard.registry.col.subcategory': '子分類',
    'dashboard.registry.col.modified': '最後修改',
    'dashboard.registry.col.quality': '品質',
    'dashboard.registry.col.format': '格式',
    'dashboard.spores.title': '🌱 繁殖系統 — 孢子與成效',
    'dashboard.spores.subtitle': '孢子怎麼把 Taiwan.md 的內容散出去',
    'dashboard.spores.topPerformers': '🔥 成效排行',
    'dashboard.spores.gaAmplification': '📈 GA 放大倍數',
    'dashboard.spores.gaAmplification.desc':
      '孢子讓文章流量相對基線放大多少倍？',
    'dashboard.spores.platformComparison': '🆚 平台對比',
    'dashboard.spores.backfillStatus': '🚨 回填狀態',
    'dashboard.spores.backfillStatus.desc':
      '發布 ≥7 天沒回填指標 = OVERDUE，下一則孢子不准發',
    'dashboard.spores.weeklyPulse': '📅 週節律',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': '資料更新 {time}（{rel}）',
    'dashboard.activity.empty': '暫無最近活動',
    'dashboard.footer.generated': '資料產生於 {time}',
  },
  fr: {
    'dashboard.meta.title':
      "Tableau de bord — Moniteur de l'organisme numérique",
    'dashboard.meta.description':
      "Surveillance en temps réel de la santé de l'organisme numérique Taiwan.md — registre des articles, santé des organes, couverture de traduction et indicateurs de croissance",
    'dashboard.hero.title': "Moniteur de l'organisme numérique",
    'dashboard.hero.subtitle': "La salle d'anatomie publique de Taiwan.md",
    'dashboard.hero.description':
      'Chaque organe, chaque cellule, chaque battement de cœur — transparent et visible pour tous.',
    'dashboard.vitals.title': 'Signes vitaux',
    'dashboard.vitals.heartbeat': 'Battement de cœur',
    'dashboard.vitals.heartbeat.desc': 'Articles ajoutés/mis à jour (7 jours)',
    'dashboard.vitals.cells': 'Cellules totales',
    'dashboard.vitals.cells.desc': 'Articles zh-TW (SSOT)',
    'dashboard.vitals.immunity': 'Relu par un humain',
    'dashboard.vitals.immunity.desc':
      'Articles relus par un humain ÷ tous les articles',
    'dashboard.vitals.dna': 'Diversité ADN',
    'dashboard.vitals.dna.desc': 'Couverture linguistique',
    'dashboard.vitals.revision': 'Profondeur de révision',
    'dashboard.vitals.revision.desc': 'Moyenne de révisions par article',
    'dashboard.vitals.featured': 'À la une',
    'dashboard.vitals.featured.desc': 'Articles mis en lumière',
    'dashboard.registry.title': 'Registre des articles',
    'dashboard.registry.subtitle':
      "Inventaire complet de toutes les cellules de l'organisme",
    'dashboard.registry.search': 'Rechercher des articles…',
    'dashboard.registry.filter.category': 'Catégorie',
    'dashboard.registry.filter.all': 'Tous',
    'dashboard.registry.filter.reviewed': 'Relu par un humain',
    'dashboard.registry.filter.reviewed.yes': 'Relu',
    'dashboard.registry.filter.reviewed.no': 'Non relu',
    'dashboard.registry.filter.featured': 'À la une',
    'dashboard.registry.filter.translation': 'Traduction',
    'dashboard.registry.filter.translation.has-en': 'Anglais disponible',
    'dashboard.registry.filter.translation.missing-en': 'Anglais manquant',
    'dashboard.registry.col.title': 'Titre',
    'dashboard.registry.col.category': 'Catégorie',
    'dashboard.registry.col.date': 'Date',
    'dashboard.registry.col.verified': 'Vérifié',
    'dashboard.registry.col.reviewed': 'Relu',
    'dashboard.registry.col.words': 'Mots',
    'dashboard.registry.col.tags': 'Tags',
    'dashboard.registry.col.translations': 'Langues',
    'dashboard.registry.col.revisions': 'Rév.',
    'dashboard.registry.showing': 'Affichage de',
    'dashboard.registry.of': 'sur',
    'dashboard.registry.articles': 'articles',
    'dashboard.registry.col.cover': 'Couverture',
    'dashboard.registry.col.images': 'Images',
    'dashboard.registry.col.modules': 'Modules',
    'dashboard.registry.filter.media': 'Médias',
    'dashboard.registry.filter.media.no-cover': 'Sans couverture',
    'dashboard.registry.filter.media.no-image': 'Aucune image',
    'dashboard.registry.filter.media.credit-gap':
      'Crédit de couverture incomplet',
    'dashboard.registry.cover.yes': 'Oui',
    'dashboard.registry.cover.no': 'Non',
    'dashboard.registry.cover.unknown': 'Inconnu',
    'dashboard.registry.cover.credit-gap':
      'Champs de crédit de la couverture incomplets',
    'dashboard.registry.cover.file-missing':
      'Fichier de couverture introuvable',
    'dashboard.registry.modules.total': 'Tous les modules',
    'dashboard.registry.stats.cover': 'Couverture avec image',
    'dashboard.registry.stats.images': 'Images dans le texte',
    'dashboard.registry.stats.data-modules': 'Modules de données',
    'dashboard.registry.stats.by-category': 'Couverture par catégorie',
    'dashboard.registry.stats.unknown-note': '{n} inconnus, exclus',
    'dashboard.organism.title': "Anatomie de l'organisme",
    'dashboard.organism.subtitle': "État de santé de chaque système d'organes",
    'dashboard.organism.score': 'Score de santé',
    'dashboard.organism.trend.up': 'En amélioration',
    'dashboard.organism.trend.down': 'En déclin',
    'dashboard.organism.trend.stable': 'Stable',
    'dashboard.translation.title': 'Couverture de traduction',
    'dashboard.translation.subtitle':
      "Combien de cellules ont été répliquées dans d'autres langues",
    'dashboard.translation.ssot': 'Source de vérité',
    'dashboard.translation.full': 'Couverture complète',
    'dashboard.translation.growing': 'En croissance',
    'dashboard.translation.seedling': 'Jeune pousse',
    'dashboard.translation.legend.aria': 'Légende du statut de traduction',
    'dashboard.translation.legend.fresh':
      'À jour — synchronisé avec la source zh',
    'dashboard.translation.legend.stale': 'Périmé — la source zh a évolué',
    'dashboard.translation.legend.missing': 'Manquant — pas encore traduit',
    'dashboard.translation.legend.format':
      'traduit / manquant ou périmé (par catégorie)',
    'dashboard.immune.title': 'Système immunitaire',
    'dashboard.immune.subtitle':
      'État de la défense qualité et tâches en attente',
    'dashboard.immune.reviewed': 'Relu par un humain',
    'dashboard.immune.featured': 'À la une',
    'dashboard.immune.verified': 'Dernière vérification',
    'dashboard.immune.defense.title': 'Lignes de défense',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc': 'Analyse auto, score >4 = bloqué',
    'dashboard.immune.defense.line2': 'Revue de PR',
    'dashboard.immune.defense.line2.desc': 'Standard EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Réécriture qualité',
    'dashboard.immune.defense.line3.desc':
      'Déclenchement manuel de la réécriture',
    'dashboard.immune.defense.line4': 'Mise à jour EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'Évolution du gène qualité',
    'dashboard.immune.queue.title': "File d'attente immunitaire",
    'dashboard.immune.queue.desc':
      'Articles nécessitant une relecture humaine (du plus ancien au plus récent)',
    'dashboard.growth.title': 'Chronologie de croissance',
    'dashboard.growth.subtitle': "L'évolution de l'organisme au fil du temps",
    'dashboard.growth.total': 'Total des articles',
    'dashboard.growth.daily': 'Nouveaux par jour',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Couche cognitive (Système de conscience de soi)',
    'dashboard.hero.stat.articles': 'Articles',
    'dashboard.hero.stat.languages': 'Langues',
    'dashboard.hero.stat.contributors': 'Contributeurs',
    'dashboard.nav.activity': 'Activité récente',
    'dashboard.nav.healthDistribution': 'Répartition de la santé',
    'dashboard.nav.i18nCoverage': 'Traduction UI',
    'dashboard.nav.spores': 'Spores & Portée',
    'dashboard.nav.contributors': 'Contributeurs',
    'dashboard.nav.contentAnalysis': 'Analyse de contenu',
    'dashboard.nav.opsStatus': 'Statut opérationnel',
    'dashboard.nav.analytics': 'Pouls en direct',
    'dashboard.nav.supporters': 'Soutiens',
    'dashboard.nav.nextSteps': 'Prochaines étapes',
    'dashboard.nav.ariaLabel': 'Aller à la section',
    'dashboard.nav.heading': 'Aller à',
    'dashboard.activity.title': '🔔 Activité récente',
    'dashboard.analytics.title': '📡 Pouls en direct',
    'dashboard.analytics.subtitle':
      'Comportement GA + Intention de recherche + Signaux edge Cloudflare',
    'dashboard.contentAnalysis.title': '📊 Analyse de contenu',
    'dashboard.contentAnalysis.subtitle':
      'Répartition des articles par catégorie',
    'dashboard.contributors.title': '👥 Classement des contributions',
    'dashboard.contributors.subtitle':
      'Top 20 des contributeurs par commits + domaine principal (contenu / système / traduction)',
    'dashboard.contributors.top20': '🏆 Top 20 des contributeurs',
    'dashboard.contributors.byArea': '📊 Par domaine principal',
    'dashboard.contributors.recentlyJoined': '🌱 Récemment rejoints',
    'dashboard.contributors.recentlyJoined.desc':
      'Contributeurs pour la première fois au cours des 30 derniers jours',
    'dashboard.healthDistribution.title': '📊 Répartition de la santé',
    'dashboard.healthDistribution.subtitle':
      'Quelle est la santé de nos articles ?',
    'dashboard.i18nCoverage.title': '🔤 Couverture de traduction UI',
    'dashboard.i18nCoverage.subtitle':
      'Combien de chaînes UI (src/i18n/) chaque langue a traduit. Diffère de la traduction au niveau des articles ci-dessus.',
    'dashboard.immune.citationHealth.title': '📋 Santé des citations',
    'dashboard.immune.citationHealth.desc':
      'Dans quelle mesure la connaissance est-elle vérifiable ?',
    'dashboard.nextSteps.title': '🎯 Prochaines étapes',
    'dashboard.nextSteps.subtitle':
      'Contributions à plus fort impact en ce moment',
    'dashboard.ops.time.never': 'jamais déclenché',
    'dashboard.ops.time.justNow': "à l'instant",
    'dashboard.ops.time.minutesAgo': 'il y a {n}m',
    'dashboard.ops.time.hoursAgo': 'il y a {n}h',
    'dashboard.ops.time.daysAgo': 'il y a {n}j',
    'dashboard.ops.status.operational': 'Opérationnel',
    'dashboard.ops.status.degraded': 'Dégradé',
    'dashboard.ops.status.down': 'Hors ligne',
    'dashboard.ops.status.disabled': 'Désactivé',
    'dashboard.ops.title': '🩺 Statut opérationnel',
    'dashboard.ops.subtitle':
      "L'automatisation de cet organisme est-elle vivante en ce moment — roue de routine, infra de traduction Babel, incidents récents.",
    'dashboard.ops.staleNote':
      "⚠️ L'instantané de routine a {n}h — le script d'actualisation des données n'a pas tourné",
    'dashboard.ops.routineFlywheel': '🔁 Roue de routine',
    'dashboard.ops.disabledPrefix': 'Désactivé : ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty':
      'Données de routine indisponibles pour cette build.',
    'dashboard.ops.babelCoverage': '🌐 Couverture Babel',
    'dashboard.ops.babelSummary':
      'Écart total {gap} ({arrow} vs snapshot précédent) · nouveau +{fresh} en 24h',
    'dashboard.ops.babelEmpty': 'Données Babel indisponibles pour cette build.',
    'dashboard.ops.recentIncidents': '🚨 Incidents récents',
    'dashboard.ops.noIncidents': 'Aucun incident actif.',
    'dashboard.ops.recentDeploys': '🚀 Déploiements récents',
    'dashboard.registry.columnToggle': '⚙️ Afficher toutes les colonnes',
    'dashboard.registry.col.subcategory': 'Sous-catégorie',
    'dashboard.registry.col.modified': 'Modifié',
    'dashboard.registry.col.quality': 'Qualité',
    'dashboard.registry.col.format': 'Format',
    'dashboard.spores.title': '🌱 Reproduction — Spores & Portée',
    'dashboard.spores.subtitle':
      'Comment le contenu de Taiwan.md voyage au-delà du site web',
    'dashboard.spores.topPerformers': '🔥 Meilleurs performeurs',
    'dashboard.spores.gaAmplification': '📈 Amplification GA',
    'dashboard.spores.gaAmplification.desc':
      'Dans quelle mesure les spores ont-elles boosté le trafic des articles par rapport à la ligne de base ?',
    'dashboard.spores.platformComparison': '🆚 Comparaison par plateforme',
    'dashboard.spores.backfillStatus': '🚨 Statut de backfill',
    'dashboard.spores.backfillStatus.desc':
      'Spores publiées ≥ il y a 7 jours sans métriques = EN RETARD',
    'dashboard.spores.weeklyPulse': '📅 Pouls hebdomadaire',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Données mises à jour le {time} ({rel})',
    'dashboard.activity.empty': 'Aucune activité récente',
    'dashboard.footer.generated': 'Données générées le {time}',
  },
  es: {
    'dashboard.meta.title': 'Panel de control — Monitor del organismo digital',
    'dashboard.meta.description':
      'Monitoreo de salud en tiempo real del organismo digital de Taiwan.md — registro de artículos, salud de órganos, cobertura de traducción y métricas de crecimiento',
    'dashboard.hero.title': 'Monitor del organismo digital',
    'dashboard.hero.subtitle': 'La sala de anatomía pública de Taiwan.md',
    'dashboard.hero.description':
      'Cada órgano, cada célula, cada latido — transparente y visible para todos.',
    'dashboard.vitals.title': 'Signos vitales',
    'dashboard.vitals.heartbeat': 'Latido',
    'dashboard.vitals.heartbeat.desc':
      'Artículos añadidos/actualizados (7 días)',
    'dashboard.vitals.cells': 'Células totales',
    'dashboard.vitals.cells.desc': 'Artículos zh-TW (SSOT)',
    'dashboard.vitals.immunity': 'Revisado por humanos',
    'dashboard.vitals.immunity.desc':
      'Artículos revisados por una persona ÷ todos los artículos',
    'dashboard.vitals.dna': 'Diversidad de ADN',
    'dashboard.vitals.dna.desc': 'Cobertura de idiomas',
    'dashboard.vitals.revision': 'Profundidad de revisión',
    'dashboard.vitals.revision.desc': 'Promedio de revisiones por artículo',
    'dashboard.vitals.featured': 'Destacados',
    'dashboard.vitals.featured.desc': 'Artículos destacados',
    'dashboard.registry.title': 'Registro de artículos',
    'dashboard.registry.subtitle':
      'Inventario completo de todas las células del organismo',
    'dashboard.registry.search': 'Buscar artículos...',
    'dashboard.registry.filter.category': 'Categoría',
    'dashboard.registry.filter.all': 'Todos',
    'dashboard.registry.filter.reviewed': 'Revisado por humanos',
    'dashboard.registry.filter.reviewed.yes': 'Revisado',
    'dashboard.registry.filter.reviewed.no': 'Sin revisar',
    'dashboard.registry.filter.featured': 'Destacados',
    'dashboard.registry.filter.translation': 'Traducción',
    'dashboard.registry.filter.translation.has-en': 'Tiene inglés',
    'dashboard.registry.filter.translation.missing-en': 'Falta inglés',
    'dashboard.registry.col.title': 'Título',
    'dashboard.registry.col.category': 'Categoría',
    'dashboard.registry.col.date': 'Fecha',
    'dashboard.registry.col.verified': 'Verificado',
    'dashboard.registry.col.reviewed': 'Revisado',
    'dashboard.registry.col.words': 'Palabras',
    'dashboard.registry.col.tags': 'Etiquetas',
    'dashboard.registry.col.translations': 'Idiomas',
    'dashboard.registry.col.revisions': 'Rev.',
    'dashboard.registry.showing': 'Mostrando',
    'dashboard.registry.of': 'de',
    'dashboard.registry.articles': 'artículos',
    'dashboard.registry.col.cover': 'Portada',
    'dashboard.registry.col.images': 'Imágenes',
    'dashboard.registry.col.modules': 'Módulos',
    'dashboard.registry.filter.media': 'Medios',
    'dashboard.registry.filter.media.no-cover': 'Sin portada',
    'dashboard.registry.filter.media.no-image': 'Ninguna imagen',
    'dashboard.registry.filter.media.credit-gap':
      'Crédito de portada incompleto',
    'dashboard.registry.cover.yes': 'Sí',
    'dashboard.registry.cover.no': 'No',
    'dashboard.registry.cover.unknown': 'Desconocido',
    'dashboard.registry.cover.credit-gap':
      'Campos de crédito de la portada incompletos',
    'dashboard.registry.cover.file-missing': 'Falta el archivo de la portada',
    'dashboard.registry.modules.total': 'Todos los módulos',
    'dashboard.registry.stats.cover': 'Cobertura de portadas',
    'dashboard.registry.stats.images': 'Con imágenes en el texto',
    'dashboard.registry.stats.data-modules': 'Con módulos de datos',
    'dashboard.registry.stats.by-category':
      'Cobertura de portadas por categoría',
    'dashboard.registry.stats.unknown-note': '{n} desconocidos, excluidos',
    'dashboard.organism.title': 'Anatomía del organismo',
    'dashboard.organism.subtitle': 'Estado de salud de cada sistema de órganos',
    'dashboard.organism.score': 'Puntuación de salud',
    'dashboard.organism.trend.up': 'Mejorando',
    'dashboard.organism.trend.down': 'En declive',
    'dashboard.organism.trend.stable': 'Estable',
    'dashboard.translation.title': 'Cobertura de traducción',
    'dashboard.translation.subtitle':
      'Cuántas células se han replicado en otros idiomas',
    'dashboard.translation.ssot': 'Fuente de verdad',
    'dashboard.translation.full': 'Cobertura completa',
    'dashboard.translation.growing': 'En crecimiento',
    'dashboard.translation.seedling': 'Plántula',
    'dashboard.translation.legend.aria': 'Leyenda del estado de traducción',
    'dashboard.translation.legend.fresh':
      'Actualizado — sincronizado con la fuente zh',
    'dashboard.translation.legend.stale': 'Obsoleto — la fuente zh ha avanzado',
    'dashboard.translation.legend.missing': 'Falta — sin traducir aún',
    'dashboard.translation.legend.format':
      'traducido / falta o obsoleto (por categoría)',
    'dashboard.immune.title': 'Sistema inmunitario',
    'dashboard.immune.subtitle':
      'Estado de defensa de calidad y tareas pendientes',
    'dashboard.immune.reviewed': 'Revisado por humanos',
    'dashboard.immune.featured': 'Destacados',
    'dashboard.immune.verified': 'Última verificación',
    'dashboard.immune.defense.title': 'Líneas de defensa',
    'dashboard.immune.defense.line1': 'quality-scan.sh',
    'dashboard.immune.defense.line1.desc':
      'Escaneo automático, puntuación >4 = bloqueado',
    'dashboard.immune.defense.line2': 'Revisión de PR',
    'dashboard.immune.defense.line2.desc': 'Estándar EDITORIAL v4',
    'dashboard.immune.defense.line3': 'Reescritura de calidad',
    'dashboard.immune.defense.line3.desc': 'Reescritura manual activada',
    'dashboard.immune.defense.line4': 'Actualización de EDITORIAL',
    'dashboard.immune.defense.line4.desc': 'Evolución del gen de calidad',
    'dashboard.immune.queue.title': 'Cola inmunitaria',
    'dashboard.immune.queue.desc':
      'Artículos que necesitan revisión humana (los más antiguos primero)',
    'dashboard.growth.title': 'Línea de tiempo de crecimiento',
    'dashboard.growth.subtitle':
      'La evolución del organismo a lo largo del tiempo',
    'dashboard.growth.total': 'Artículos totales',
    'dashboard.growth.daily': 'Nuevos diarios',

    // New keys — template-zh-fallback batch (2026-08-17): DashboardHero,
    // DashboardQuickNav, SectionActivity/Analytics/ContentAnalysis/
    // Contributors/HealthDistribution/I18nCoverage/Immune/NextSteps/
    // OpsStatus/Registry/Spores isEn-ternary → t() migration.
    'dashboard.hero.cognitiveLayer':
      '→ Capa cognitiva (Sistema de autoconciencia)',
    'dashboard.hero.stat.articles': 'Artículos',
    'dashboard.hero.stat.languages': 'Idiomas',
    'dashboard.hero.stat.contributors': 'Colaboradores',
    'dashboard.nav.activity': 'Actividad reciente',
    'dashboard.nav.healthDistribution': 'Distribución de salud',
    'dashboard.nav.i18nCoverage': 'Traducción de la interfaz',
    'dashboard.nav.spores': 'Esporas y alcance',
    'dashboard.nav.contributors': 'Colaboradores',
    'dashboard.nav.contentAnalysis': 'Análisis de contenido',
    'dashboard.nav.opsStatus': 'Estado operativo',
    'dashboard.nav.analytics': 'Pulso en directo',
    'dashboard.nav.supporters': 'Apoyos',
    'dashboard.nav.nextSteps': 'Próximos pasos',
    'dashboard.nav.ariaLabel': 'Saltar a la sección',
    'dashboard.nav.heading': 'Saltar a',
    'dashboard.activity.title': '🔔 Actividad reciente',
    'dashboard.analytics.title': '📡 Pulso en directo',
    'dashboard.analytics.subtitle':
      'Comportamiento de GA + intención de búsqueda + señales de borde de Cloudflare',
    'dashboard.contentAnalysis.title': '📊 Análisis de contenido',
    'dashboard.contentAnalysis.subtitle':
      'Distribución de artículos por categorías',
    'dashboard.contributors.title': '👥 Clasificación de contribuciones',
    'dashboard.contributors.subtitle':
      'Primeros 20 colaboradores por commits + área principal (contenido / sistema / traducción)',
    'dashboard.contributors.top20': '🏆 Primeros 20 colaboradores',
    'dashboard.contributors.byArea': '📊 Por área principal',
    'dashboard.contributors.recentlyJoined': '🌱 Recién llegados',
    'dashboard.contributors.recentlyJoined.desc':
      'Colaboradores por primera vez en los últimos 30 días',
    'dashboard.healthDistribution.title': '📊 Distribución de salud',
    'dashboard.healthDistribution.subtitle':
      '¿Qué tan saludables son nuestros artículos?',
    'dashboard.i18nCoverage.title': '🔤 Cobertura de traducción de la interfaz',
    'dashboard.i18nCoverage.subtitle':
      'Cuántas cadenas de la interfaz (src/i18n/) tiene traducidas cada idioma. Difiere de la traducción a nivel de artículo anterior.',
    'dashboard.immune.citationHealth.title': '📋 Salud de las citas',
    'dashboard.immune.citationHealth.desc':
      '¿Qué tan verificable es el conocimiento?',
    'dashboard.nextSteps.title': '🎯 Próximos pasos',
    'dashboard.nextSteps.subtitle':
      'Contribuciones de mayor impacto ahora mismo',
    'dashboard.ops.time.never': 'nunca se activó',
    'dashboard.ops.time.justNow': 'justo ahora',
    'dashboard.ops.time.minutesAgo': 'hace {n}m',
    'dashboard.ops.time.hoursAgo': 'hace {n}h',
    'dashboard.ops.time.daysAgo': 'hace {n}d',
    'dashboard.ops.status.operational': 'Operativo',
    'dashboard.ops.status.degraded': 'Degradado',
    'dashboard.ops.status.down': 'Caído',
    'dashboard.ops.status.disabled': 'Deshabilitado',
    'dashboard.ops.title': '🩺 Estado operativo',
    'dashboard.ops.subtitle':
      '¿Está viva la automatización de este organismo ahora mismo — rueda de flujo de rutina, infraestructura de traducción de Babel, incidentes recientes.',
    'dashboard.ops.staleNote':
      '⚠️ La instantánea de rutina tiene {n}h de antigüedad — el motor de actualización de datos no se ha ejecutado',
    'dashboard.ops.routineFlywheel': '🔁 Rueda de flujo de rutina',
    'dashboard.ops.disabledPrefix': 'Deshabilitado: ',
    'dashboard.ops.disabledSeparator': ', ',
    'dashboard.ops.routineEmpty':
      'Datos de rutina no disponibles en esta compilación.',
    'dashboard.ops.babelCoverage': '🌐 Cobertura de Babel',
    'dashboard.ops.babelSummary':
      'Total de lagunas {gap} ({arrow} vs instantánea anterior) · fresco +{fresh} en 24h',
    'dashboard.ops.babelEmpty':
      'Datos de Babel no disponibles en esta compilación.',
    'dashboard.ops.recentIncidents': '🚨 Incidentes recientes',
    'dashboard.ops.noIncidents': 'No hay incidentes activos.',
    'dashboard.ops.recentDeploys': '🚀 Despliegues recientes',
    'dashboard.registry.columnToggle': '⚙️ Mostrar todas las columnas',
    'dashboard.registry.col.subcategory': 'Subcategoría',
    'dashboard.registry.col.modified': 'Modificado',
    'dashboard.registry.col.quality': 'Calidad',
    'dashboard.registry.col.format': 'Formato',
    'dashboard.spores.title': '🌱 Reproducción — Esporas y alcance',
    'dashboard.spores.subtitle':
      'Cómo viaja el contenido de Taiwan.md más allá del sitio web',
    'dashboard.spores.topPerformers': '🔥 Principales agentes',
    'dashboard.spores.gaAmplification': '📈 Amplificación de GA',
    'dashboard.spores.gaAmplification.desc':
      '¿Cuánto aumentaron las esporas el tráfico de los artículos en comparación con la línea base?',
    'dashboard.spores.platformComparison': '🆚 Comparación de plataformas',
    'dashboard.spores.backfillStatus': '🚨 Estado de relleno',
    'dashboard.spores.backfillStatus.desc':
      'Esporas publicadas ≥ hace 7 días sin métricas = VENCIDO',
    'dashboard.spores.weeklyPulse': '📅 Pulso semanal',

    // Client-side strings — see dashboardClientKeys at the bottom.
    'dashboard.timestamp.updated': 'Datos actualizados el {time} ({rel})',
    'dashboard.activity.empty': 'No hay actividad reciente',
    'dashboard.footer.generated': 'Datos generados el {time}',
  },
};

/**
 * Keys the dashboard's client scripts (src/scripts/dashboard/*.js) read at
 * runtime — 2026-12-19 dashboard 0-B1 string pipeline.
 *
 * dashboard.template.astro resolves ONLY these keys for the page's language
 * (page language → en, at build time) and ships them as one small
 * `<script type="application/json" id="dashboard-i18n">` blob; shared.js
 * `t(key, vars)` reads it and falls back to the key name (+ one console.warn)
 * for anything not shipped. The whole table is never shipped to the
 * browser (2026-06-13 removed the per-page inline define:vars copy — keep it
 * that way).
 *
 * To give a client script a new string: add the key to all 13 language
 * blocks above, then append it here. tests/dashboard-client-i18n.test.mjs
 * fails if a listed key is missing/empty in any language, or if a script
 * calls t('…') with a key that is not listed.
 *
 * categoryConfig.* live in ui.ts (the site-wide category names); they ride
 * the same pipeline so categoryLabels stops being a zh/en-only ternary.
 */
export const dashboardClientKeys = [
  'dashboard.timestamp.updated',
  'dashboard.activity.empty',
  'dashboard.footer.generated',
  'categoryConfig.about',
  'categoryConfig.art',
  'categoryConfig.culture',
  'categoryConfig.economy',
  'categoryConfig.food',
  'categoryConfig.geography',
  'categoryConfig.history',
  'categoryConfig.lifestyle',
  'categoryConfig.music',
  'categoryConfig.nature',
  'categoryConfig.people',
  'categoryConfig.politics',
  'categoryConfig.society',
  'categoryConfig.technology',
] as const;
