import sys, json, re
WT = "/Users/cheyuwu/Projects/taiwan-md/.worktrees/20261217-20261217-sc-sitemap-ga"
sys.path.insert(0, WT + "/scripts/tools"); sys.path.insert(0, WT + "/scripts/tools/lib")
exec(open("/private/tmp/claude-501/s/451292465464/scratchpad/a/ga_pull.py").read().split("TOT = [")[0])
from google.analytics.data_v1beta.types import FilterExpression, FilterExpressionList
broad_bot = FilterExpression(and_group=FilterExpressionList(expressions=[sf("screenResolution", "1280x1200", "exact"), sf("sessionSource", "(direct)", "exact")]))
notbot = FilterExpression(not_expression=broad_bot)
AI = re.compile(r"chatgpt|openai|perplexity|gemini|copilot|claude|anthropic|deepseek|kimi|doubao|you\.com|phind|poe\.com|meta\.ai|grok|mistral|qwen|tongyi|felo|genspark|bard", re.I)
out = {}
for win in ("W28", "P28", "W90", "P90"):
    r = run(["sessionSource", "sessionDefaultChannelGroup"], ["sessions", "activeUsers", "engagedSessions", "userEngagementDuration"], win, False, extra=notbot, order="sessions", limit=500)
    out[win] = r
    ai = [x for x in r if AI.search(x["dims"][0])]
    print(win, "AI-source sessions", int(sum(x["mets"][0] for x in ai)), "users", int(sum(x["mets"][1] for x in ai)), "engaged", int(sum(x["mets"][2] for x in ai)))
    for x in sorted(ai, key=lambda x: -x["mets"][0])[:10]: print("     ", x["dims"], [int(v) for v in x["mets"]])
    if win in ("W28", "P28"):
        print("  top referral/social/unassigned")
        for x in [x for x in r if x["dims"][1] in ("Referral", "Organic Social", "Unassigned")][:14]: print("     ", x["dims"], [int(v) for v in x["mets"]])
json.dump(out, open(WT + "/reports/research/2026-12/sc-sitemap-ga/ga4-sources.json", "w"), ensure_ascii=False, indent=0)
