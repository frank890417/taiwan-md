import Foundation

struct TerminologyEntry: Decodable, Identifiable {
    let id: String
    let taiwan: String
    let china: String
    let hongkong: String
    let english: String
    let origin: String
    let taiwanPath: String
    let chinaPath: String
    let forkPoint: String
    let forkCause: String
    let example: String
    let note: String
    let notes: String
}

struct TerminologyIndex {
    static let bundled = try? TerminologyIndex(bundle: .main)

    let entries: [TerminologyEntry]
    private let keys: [[String]]

    init(bundle: Bundle) throws {
        guard let url = bundle.url(forResource: "terminology", withExtension: "json") else {
            throw CocoaError(.fileNoSuchFile)
        }
        entries = try JSONDecoder().decode([TerminologyEntry].self, from: Data(contentsOf: url))
        keys = entries.map { entry in
            [entry.taiwan, entry.china, entry.hongkong, entry.english]
                .flatMap { phrase in
                    [phrase] + phrase.components(separatedBy: CharacterSet(charactersIn: "/／、（()）;；"))
                }
                .map(Self.normalize)
                .filter { !$0.isEmpty }
        }
    }

    func search(_ query: String) -> [TerminologyEntry] {
        let key = Self.normalize(query)
        guard !key.isEmpty else { return [] }
        var exact: [TerminologyEntry] = []
        var partial: [TerminologyEntry] = []
        for (entry, terms) in zip(entries, keys) {
            if terms.contains(key) {
                exact.append(entry)
            } else if terms.contains(where: { $0.contains(key) }) {
                partial.append(entry)
            }
        }
        return exact + partial
    }

    private static func normalize(_ text: String) -> String {
        text.trimmingCharacters(in: .whitespacesAndNewlines)
            .folding(options: [.caseInsensitive, .diacriticInsensitive, .widthInsensitive], locale: Locale(identifier: "zh-Hant-TW"))
    }
}
