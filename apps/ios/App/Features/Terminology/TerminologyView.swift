import SwiftUI

struct TerminologyView: View {
    static let title = L.t("用語保存", "Taiwanese Terms", "台湾のことば")

    @State private var query = ""
    @FocusState private var editing: Bool

    var body: some View {
        ScrollView {
            LazyVStack(alignment: .leading, spacing: 12) {
                if isBlank { banner }
                searchField
                if let index = TerminologyIndex.bundled {
                    if isBlank {
                        Text(L.t("可以試試", "Try searching", "検索してみる"))
                            .font(.headline)
                            .accessibilityAddTraits(.isHeader)
                        FlowTags(tags: ["耳返", "便當", "伺服器"]) { query = $0; editing = false }
                    } else {
                        let results = index.search(query)
                        if results.isEmpty {
                            ContentUnavailableView(
                                L.t("查無用語", "No terms found", "用語が見つかりません"),
                                systemImage: "magnifyingglass",
                                description: Text(L.t("試試另一種說法或縮短關鍵字。", "Try a different spelling or a shorter query.", "別の表記や短いキーワードをお試しください。"))
                            )
                        } else {
                            ForEach(results) { entry in
                                NavigationLink {
                                    TermDetailView(entry: entry)
                                } label: {
                                    TermComparisonCard(entry: entry, preview: true)
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }
                } else {
                    ContentUnavailableView(
                        L.t("無法載入內建詞庫", "Couldn’t load the term library", "内蔵の用語集を読み込めません"),
                        systemImage: "exclamationmark.triangle"
                    )
                }
            }
            .padding(.horizontal)
            .padding(.vertical, 12)
        }
        .background(Color(uiColor: .systemGroupedBackground))
        .scrollDismissesKeyboard(.interactively)
        .navigationTitle(Self.title)
        .navigationBarTitleDisplayMode(.inline)
        .task {
            // 和文章搜尋一樣，截圖可以直接帶入查詢。
            if let text = UserDefaults.standard.string(forKey: "TWTerm") { query = text }
        }
    }

    private var isBlank: Bool { query.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    private var searchField: some View {
        HStack(spacing: 10) {
            Image(systemName: "magnifyingglass").foregroundStyle(.secondary)
                .accessibilityHidden(true)
            TextField(L.t("查台灣或對照用語", "Search either wording", "台湾や各地域の用語を検索"), text: $query)
                .focused($editing)
                .submitLabel(.search)
                .autocorrectionDisabled()
                .textInputAutocapitalization(.never)
                .onSubmit { editing = false }
                .accessibilityIdentifier("terminology-query")
            if !query.isEmpty {
                Button {
                    query = ""
                } label: {
                    Image(systemName: "xmark.circle.fill")
                        .foregroundStyle(.secondary)
                        .frame(minWidth: 44, minHeight: 44)
                }
                .buttonStyle(.plain)
                .accessibilityLabel(L.t("清空查詢", "Clear query", "検索をクリア"))
            }
        }
        .padding(.horizontal, 14)
        .frame(minHeight: 52)
        .background(Color(uiColor: .secondarySystemGroupedBackground), in: .rect(cornerRadius: 14))
        .overlay { RoundedRectangle(cornerRadius: 14).strokeBorder(Color.brand.opacity(0.22)) }
    }

    private var banner: some View {
        VStack(alignment: .leading, spacing: 0) {
            if let url = Bundle.main.url(forResource: "footer-tiles", withExtension: "webp"),
               let tiles = UIImage(contentsOfFile: url.path) {
                GeometryReader { proxy in
                    Image(uiImage: tiles).resizable().scaledToFill()
                        .frame(width: proxy.size.width, height: proxy.size.height)
                        .clipped()
                }
                .frame(height: 48)
                .accessibilityHidden(true)
            }
            VStack(alignment: .leading, spacing: 6) {
                Text(Self.title).font(.title.bold()).accessibilityAddTraits(.isHeader)
                Text(L.t("台灣怎麼說？離線也能查。", "See how Taiwan says it, even offline.", "台湾での言い方をオフラインでも調べられます。"))
                    .font(.subheadline)
            }
            .foregroundStyle(.white)
            .padding(18)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(Color(red: 26 / 255, green: 60 / 255, blue: 52 / 255))
        .clipShape(.rect(cornerRadius: 18))
    }
}

private struct TermComparisonCard: View {
    let entry: TerminologyEntry
    let preview: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            wording(L.t("台灣說法", "In Taiwan", "台湾の言い方"), entry.taiwan, accent: true)
            wording(L.t("中國用語對照", "Mainland China comparison", "中国大陸の対照語"), entry.china)
            wording(L.t("香港用語對照", "Hong Kong comparison", "香港の対照語"), entry.hongkong)
            if preview {
                let summary = [entry.origin, entry.notes, entry.english].first { !$0.isEmpty }
                if let summary {
                    Divider()
                    Text(summary)
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                        .lineLimit(4)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(16)
        .background(Color(uiColor: .secondarySystemGroupedBackground), in: .rect(cornerRadius: 16))
    }

    @ViewBuilder
    private func wording(_ label: String, _ value: String, accent: Bool = false) -> some View {
        if !value.isEmpty {
            VStack(alignment: .leading, spacing: 4) {
                Text(label).font(.caption.weight(.semibold)).foregroundStyle(.secondary)
                Text(value)
                    .font(accent ? .title3.weight(.bold) : .body)
                    .foregroundStyle(accent ? Color.brand : Color.primary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }
}

private struct TermDetailView: View {
    let entry: TerminologyEntry

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                TermComparisonCard(entry: entry, preview: false)
                details(L.t("詞義與來源", "Meaning and origin", "意味と由来"), entry.origin)
                details(L.t("台灣用法", "Usage in Taiwan", "台湾での使い方"), entry.taiwanPath)
                details(L.t("中國用法", "Usage in mainland China", "中国大陸での使い方"), entry.chinaPath)
                details(L.t("分歧時間", "When usage diverged", "用法が分かれた時期"), entry.forkPoint)
                details(L.t("分歧原因", "Why usage diverged", "用法が分かれた理由"), entry.forkCause)
                details(L.t("例句", "Example", "例文"), entry.example)
                details(L.t("使用說明", "Usage note", "使い方の補足"), entry.note)
                details(L.t("補充", "More context", "補足"), entry.notes)
                details(L.t("英文", "English", "英語"), entry.english)
            }
            .padding()
        }
        .navigationTitle(TerminologyView.title)
        .navigationBarTitleDisplayMode(.inline)
    }

    @ViewBuilder
    private func details(_ title: String, _ explanation: String) -> some View {
        if !explanation.isEmpty {
            VStack(alignment: .leading, spacing: 5) {
                Text(title).font(.headline).accessibilityAddTraits(.isHeader)
                Text(explanation).textSelection(.enabled)
            }
        }
    }
}
