## 你的護照，免簽嗎？

先選護照。免簽天數與條件會跟著變。

```tw-visa-free

```

## 不在名單上，怎麼辦？

```tw-cols
# 電子簽證 | neutral | globe
entry.evisa.countries
entry.evisa.extra-conditions
entry.evisa.payment
entry.evisa.validity
# 落地簽證 | warn | pin
entry.voa.eligibility
entry.voa.airports
entry.voa.fee-and-stay
```

其他情況看[外交部領事事務局](https://www.boca.gov.tw/)。

## 入國登記表，什麼時候填？

```tw-fact
entry.twac.window
entry.twac.required
entry.twac.free-online
entry.twac.group
```

官方網站：[移民署](https://www.immigration.gov.tw/)。

## 觀光客能用自動通關嗎？

```tw-fact
entry.egate.visitor-eligibility
entry.egate.reciprocal-registration
entry.egate.departure
```

## 行李裡，哪些能帶、要申報、不能帶？

```tw-checklist
free | entry.customs.alcohol
free | entry.customs.tobacco
free | entry.customs.general-allowance
declare | entry.customs.cash-ntd
declare | entry.customs.cash-foreign
declare | entry.customs.cash-rmb
declare | entry.customs.gold
no | entry.customs.ecig-ban
no | entry.customs.drugs-banned
```

細節看[關務署](https://web.customs.gov.tw/)。

## 食物能帶嗎？

```tw-checklist
no | entry.quarantine.fresh-fruit-ban
declare | entry.quarantine.red-line
limit | entry.quarantine.agri-limit
fine | entry.quarantine.meat-fine-range
fine | entry.quarantine.meat-fine-asf
fine | entry.quarantine.meat-refusal
```

## 藥品怎麼帶？

```tw-checklist
# 非處方藥
limit | entry.medicine.otc
info | entry.medicine.original-packaging
# 處方藥與管制藥品
limit | entry.medicine.prescription-no-script
limit | entry.medicine.prescription-with-script
info | entry.medicine.controlled
# 中藥材
limit | entry.medicine.herbal
```
