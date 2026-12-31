import Testing
import Foundation
@testable import TaiwanMD

/// 正規化規則要跟 scripts/app/pack.py 逐字一致：兩邊都跑 normalize-cases.json。
struct TextNormalizerTests {
    struct Case: Decodable { let `in`: String; let out: String }

    @Test func matchesPythonCases() throws {
        let url = try #require(Bundle(for: Marker.self).url(forResource: "normalize-cases", withExtension: "json"))
        let cases = try JSONDecoder().decode([Case].self, from: Data(contentsOf: url))
        #expect(cases.count >= 16)
        for c in cases {
            #expect(TextNormalizer.normalize(c.in) == c.out, "\(c.in)")
        }
    }
}

final class Marker {}

struct TimelineDataTests {
    /// 2026-11-02 第一版把 year／yearsLabel 當純字串，遇到多語字典整份解不開、時間軸空白
    @Test func erasDecode() {
        #expect(Era.all.count == 8)
        #expect(Era.all.allSatisfy { !$0.events.isEmpty })
        #expect(Era.all.first?.title.pick(.zhTW).isEmpty == false)
    }
}

/// 搜尋測試集：用 App 內建的內容包，查詢與期望的第一名寫死在這裡。
@Suite(.serialized)
struct SearchEngineTests {
    static let store = PackStore()

    func hits(_ q: String, _ lang: ContentLanguage, _ scope: SearchEngine.Scope = .fullText) async -> [SearchEngine.Hit] {
        _ = await Self.store.ensure(lang)
        return SearchEngine(store: Self.store).search(q, lang: lang, scope: scope)
    }

    @Test(arguments: [
        ("二二八事件", "History/二二八事件"),
        ("珍珠奶茶", "Food/珍珠奶茶"),
        ("台灣茶文化", "Food/茶文化"),
    ])
    func zhTitleRanksFirst(q: String, key: String) async {
        let r = await hits(q, .zhTW)
        #expect(r.first?.meta.key == key, "\(q) → \(r.prefix(3).map(\.meta.key))")
    }

    @Test(arguments: ["茶", "廟", "林江邁", "台積電", "二二八 李登輝", "ＴＳＭＣ"])
    func zhQueriesFindSomething(q: String) async {
        let r = await hits(q, .zhTW)
        #expect(!r.isEmpty, "\(q)")
    }

    @Test func singleCharacterSearchWorks() async {
        let r = await hits("茶", .zhTW)
        #expect(r.count > 20)
        // 標題命中時顯示摘要，正文命中的結果才應提供片段。
        #expect(r.contains { $0.snippet?.contains("茶") == true })
    }

    @Test func titleScopeIsFastSubset() async {
        let t = await hits("台灣", .zhTW, .titles)
        let f = await hits("台灣", .zhTW, .fullText)
        #expect(!t.isEmpty && f.count >= t.count)
    }

    @Test(arguments: ["二二八", "台湾", "タピオカ", "夜市"])
    func jaQueries(q: String) async {
        let r = await hits(q, .ja)
        #expect(!r.isEmpty, "\(q)")
    }

    @Test(arguments: ["february 28", "night market", "TAIPEI", "bubble tea"])
    func enQueries(q: String) async {
        let r = await hits(q, .en)
        #expect(!r.isEmpty, "\(q)")
    }

    @Test func noResultsForNonsense() async {
        let r = await hits("zzqqxxw不存在的詞", .zhTW)
        #expect(r.isEmpty)
    }

    @Test func crossLanguageKeysLineUp() async {
        _ = await Self.store.ensure(.zhTW)
        _ = await Self.store.ensure(.en)
        let zh = Self.store.meta(ArticleRef(lang: .zhTW, key: "History/二二八事件"))
        let en = Self.store.meta(ArticleRef(lang: .en, key: "History/二二八事件"))
        #expect(zh?.path == "/history/二二八事件")
        #expect(en?.path == "/en/history/228-incident")
    }
}

/// Universal Links：網站網址 → 內容包裡的同一篇
@Suite(.serialized)
struct DeepLinkTests {
    @MainActor
    func model() async -> AppModel {
        let m = AppModel()
        _ = await m.packs.ensure(.zhTW)
        _ = await m.packs.ensure(.en)
        return m
    }

    @Test @MainActor func chinesePercentEncodedURL() async {
        let m = await model()
        let url = URL(string: "https://taiwan.md/history/%E4%BA%8C%E4%BA%8C%E5%85%AB%E4%BA%8B%E4%BB%B6/")!
        #expect(m.article(forWebURL: url)?.key == "History/二二八事件")
    }

    @Test @MainActor func englishURL() async {
        let m = await model()
        let url = URL(string: "https://taiwan.md/en/history/228-incident/")!
        #expect(m.article(forWebURL: url)?.key == "History/二二八事件")
    }

    @Test @MainActor func nonArticlePagesStayOnWeb() async {
        let m = await model()
        #expect(m.article(forWebURL: URL(string: "https://taiwan.md/data/")!) == nil)
        #expect(m.article(forWebURL: URL(string: "https://example.com/history/x/")!) == nil)
    }

    @Test @MainActor func taiwanmdSchemeOpensArticle() async {
        let m = await model()
        m.handle(url: WidgetSnapshot.articleURL(lang: "zh-TW", key: "Food/珍珠奶茶"))
        #expect(m.paths[.today]?.last == .article(ArticleRef(lang: .zhTW, key: "Food/珍珠奶茶")))
    }
}

struct TerminologyTests {
    @Test func bothWordingsFindTheSameBundledEntry() throws {
        let index = try #require(TerminologyIndex.bundled)
        let ear = try #require(index.search("耳返").first)
        #expect(ear.id == index.search("監聽耳機").first?.id)
        #expect(ear.id == index.search("  ＩＥＭ ").first?.id)
        #expect(ear.origin.contains("舞台監聽系統"))
        #expect(ear.note.contains("返送訊號與系統"))
    }

    @Test func includesTermsWithoutComparisonAndHandlesEmptyQueries() throws {
        let index = try #require(TerminologyIndex.bundled)
        let term = try #require(index.entries.first { $0.china.isEmpty })
        #expect(index.search(term.taiwan).contains { $0.id == term.id })
        #expect(index.search("   ").isEmpty)
        #expect(index.search("zzqqxxw不存在的詞").isEmpty)
        #expect(Set(index.entries.map(\.id)).count == index.entries.count)
    }
}
