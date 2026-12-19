"""
Rule-based dark pattern detection engine.

Acts as a safety net alongside the ML model to catch common patterns
that the model may miss due to low confidence. Each rule is a regex
pattern mapped to a dark pattern label with a configurable confidence.
"""

import re

# ── Rule Definitions ─────────────────────────────────────────
# Each rule: (compiled_regex, label, confidence)
# Rules are checked in order; first match wins.

RULES = []

def _add(pattern, label, confidence=0.85, flags=re.IGNORECASE):
    RULES.append((re.compile(pattern, flags), label, confidence))


# ── Social Proof Manipulation ────────────────────────────────
# Amazon: "1K+ bought in past month", "400+ bought in past month"
_add(r'\d+[kK]?\+?\s*bought\s+in\s+(the\s+)?past\s+month', 'social_proof_manipulation', 0.92)
_add(r'\d[\d,]*\+?\s*(people\s+)?(bought|purchased|ordered)\s+(this|in|today)', 'social_proof_manipulation', 0.88)
_add(r'\d[\d,]*\+?\s*(people\s+)?(are\s+)?viewing\s+this\s+right\s+now', 'social_proof_manipulation', 0.88)
_add(r'\d[\d,]*\+?\s*(people\s+)?(have\s+this\s+in\s+their\s+cart|looking\s+at\s+this)', 'social_proof_manipulation', 0.85)
_add(r'\d[\d,]*\+?\s*(orders?|sold|units?\s+sold)\s+(today|this\s+week|in\s+last)', 'social_proof_manipulation', 0.85)
_add(r'^(trending|best\s*seller|#\d+\s*best\s*seller)(\s|$)', 'social_proof_manipulation', 0.82)
_add(r'flipkart\s+assured', 'social_proof_manipulation', 0.75)
_add(r"amazon'?s?\s+choice", 'social_proof_manipulation', 0.85)
_add(r'most\s+(wished|ordered|popular|repurchased)', 'social_proof_manipulation', 0.80)
_add(r'(join|trusted\s+by|loved\s+by)\s+\d[\d,]*\+?\s*(happy\s+)?(customers|shoppers|buyers)', 'social_proof_manipulation', 0.82)
_add(r'\d[\d,]*\+?\s*added\s+to\s+(wishlist|cart)', 'social_proof_manipulation', 0.80)
_add(r'(going\s+viral|flying\s+off\s+the\s+shelves|hot\s+selling)', 'social_proof_manipulation', 0.78)
_add(r'(everyone|your\s+neighbou?rs?)\s+(in\s+your\s+(city|area)\s+)?(is|are)\s+buying', 'social_proof_manipulation', 0.82)
_add(r'recently\s+purchased\s+by\s+someone\s+near', 'social_proof_manipulation', 0.80)
_add(r'\d+\s+out\s+of\s+\d+\s+customers?\s+recommend', 'social_proof_manipulation', 0.80)
_add(r'(rated|reviewed)\s+(4|5)\s+stars?\s+by\s+\d', 'social_proof_manipulation', 0.78)
_add(r'\d+%\s+positive\s+reviews', 'social_proof_manipulation', 0.78)
_add(r'\d[\d,]*\+?\s*(people\s+)?(are\s+)?viewing\s+this\s+(now|product)', 'social_proof_manipulation', 0.85)
_add(r'(popular\s+pick|popular\s+choice|people.s\s+choice)', 'social_proof_manipulation', 0.80)
_add(r'(customers?\s+(love|loved|favourite|favorite)|customer\s+fav)', 'social_proof_manipulation', 0.78)
_add(r'(top\s+rated|highest\s+rated|top[- ]selling|best[- ]rated)', 'social_proof_manipulation', 0.78)
_add(r'(featured\s+(product|item|deal)|editor.s\s+pick|staff\s+pick)', 'social_proof_manipulation', 0.75)
_add(r'(in\s+demand|high\s+demand|most\s+bought)', 'social_proof_manipulation', 0.78)

# ── Fake Urgency ─────────────────────────────────────────────
_add(r'only\s+(\d+|few)\s+left', 'fake_urgency', 0.90)
_add(r'(deal|sale|offer)\s+ends?\s+in\s+\d', 'fake_urgency', 0.88)
_add(r'(lightning|flash)\s+deal', 'fake_urgency', 0.85)
_add(r'limited\s+(time|period|stock)\s+(deal|offer)', 'fake_urgency', 0.85)
_add(r'(hurry|grab\s+it|act\s+fast|don.t\s+miss)', 'fake_urgency', 0.82)
_add(r'(selling\s+(fast|out)|almost\s+(sold\s+out|gone))', 'fake_urgency', 0.85)
_add(r'(stock|inventory)\s+(running\s+(out|low)|limited|depleting)', 'fake_urgency', 0.82)
_add(r'(ends?\s+(today|tonight|soon|at\s+midnight))', 'fake_urgency', 0.82)
_add(r'(last\s+chance|last\s+few|this\s+is\s+your\s+last)', 'fake_urgency', 0.82)
_add(r'order\s+(within|in\s+next)\s+\d+\s*(hrs?|hours?|mins?|minutes?)', 'fake_urgency', 0.80)
_add(r'price\s+(increases?|goes?\s+up)\s+in', 'fake_urgency', 0.82)
_add(r'\d+%\s+claimed', 'fake_urgency', 0.80)
_add(r'countdown|timer\s+running', 'fake_urgency', 0.78)
_add(r'deal\s+of\s+the\s+day', 'fake_urgency', 0.80)
_add(r'lowest\s+price\s+(since|ever|in)', 'fake_urgency', 0.85)
_add(r'big\s+billion\s+days?', 'fake_urgency', 0.80)
_add(r'(great\s+indian|big\s+billion|mega|super)\s+(sale|deal|fest|days?)\s*price', 'fake_urgency', 0.80)
_add(r'(price\s+dropped|price\s+drop\s+alert)', 'fake_urgency', 0.82)
_add(r'(best|lowest|cheapest)\s+price\s+(ever|today|this\s+month)', 'fake_urgency', 0.80)
_add(r'(special|sale|offer)\s+price', 'fake_urgency', 0.75)
_add(r'^flash\s+sale$', 'fake_urgency', 0.85)
_add(r'price\s+drop', 'fake_urgency', 0.82)
_add(r'limited\s+(time|edition|stock|quantity|availability)', 'fake_urgency', 0.82)
_add(r'(today.s\s+deal|daily\s+deal|exclusive\s+deal)', 'fake_urgency', 0.80)
_add(r'(while\s+stocks?\s+last|till\s+stocks?\s+last)', 'fake_urgency', 0.82)
_add(r'(running\s+out|going\s+fast|disappearing\s+fast)', 'fake_urgency', 0.80)

# ── Hidden Costs ─────────────────────────────────────────────
_add(r'(convenience|platform|handling|processing|packaging|service)\s+(fee|charge)', 'hidden_costs', 0.85)
_add(r'(shipping|delivery)\s+(charge|fee)s?\s*(applicable|added|extra|not\s+included)', 'hidden_costs', 0.85)
_add(r'(price|total)\s+(shown\s+)?(excludes?|does\s+not\s+include|before)\s+(taxes?|gst)', 'hidden_costs', 0.85)
_add(r'(extra|additional|hidden)\s+(charge|fee|cost)s?\s*(apply|added|applicable)', 'hidden_costs', 0.82)
_add(r'(taxes?|gst)\s+(calculated|added)\s+(at\s+)?checkout', 'hidden_costs', 0.82)
_add(r'total\s+may\s+vary\s+at\s+checkout', 'hidden_costs', 0.82)
_add(r'(surcharge|levy)\s+(added|applicable)', 'hidden_costs', 0.80)
_add(r'(cod|cash\s+on\s+delivery)\s+(fee|charge)', 'hidden_costs', 0.80)
_add(r'(shipping|delivery)\s+(fee|charge|cost)s?\s*(rs\.?|\u20b9|\$|of\s+)', 'hidden_costs', 0.85)
_add(r'taxes?\s+(extra|additional|not\s+included|excluded|separate)', 'hidden_costs', 0.82)
_add(r'(delivery|shipping)\s+charges?\s+(apply|applicable|will\s+be)', 'hidden_costs', 0.82)
_add(r'(additional|extra|other)\s+(charges?|costs?|fees?)\s+(at|during|in)\s+(checkout|payment)', 'hidden_costs', 0.82)
_add(r'(fee|charge)s?\s+(of\s+)?rs\.?\s*\d+', 'hidden_costs', 0.80)

# ── Confirmshaming ───────────────────────────────────────────
_add(r'no\s+thanks,?\s+i\s+(don.t|hate|enjoy|prefer|would\s+rather)', 'confirmshaming', 0.88)
_add(r'i.ll\s+(pass|skip|decline|opt\s+out)', 'confirmshaming', 0.80)
_add(r'i\s+don.t\s+want\s+(to\s+save|free|cashback|discount|rewards)', 'confirmshaming', 0.85)
_add(r'(skip|decline|continue\s+without)\s+.*(saving|protection|warranty|benefit)', 'confirmshaming', 0.82)
_add(r'i.d\s+rather\s+(pay\s+more|not\s+save|miss)', 'confirmshaming', 0.82)
_add(r'i\s+don.t\s+(want|need|care)', 'confirmshaming', 0.75)
_add(r'(skip|decline|ignore)\s+.*(offer|deal|saving|discount|benefit|reward)', 'confirmshaming', 0.78)
_add(r'i\s+prefer\s+paying\s+more', 'confirmshaming', 0.85)
_add(r'(not\s+interested|no\s+benefit\s+for\s+me)', 'confirmshaming', 0.78)

# ── Trick Questions ──────────────────────────────────────────
_add(r'(pre[- ]?selected|pre[- ]?ticked|pre[- ]?checked|checked\s+by\s+default|ticked\s+by\s+default|default\s+selected|auto[- ]?added|pre[- ]?added)', 'trick_questions', 0.85)
_add(r'(sign\s+me\s+up|opt\s+(me\s+)?in|enroll\s+me|subscribe\s+me)', 'trick_questions', 0.82)
_add(r'(share\s+my\s+data|share\s+(my\s+)?browsing|share\s+(my\s+)?purchase\s+history)', 'trick_questions', 0.85)
_add(r'(add\s+.*(warranty|protection|insurance|cover|plan|guard|care\s*\+?).*(\(|rs\.?|recommended))', 'trick_questions', 0.82)
_add(r'(subscribe\s+to\s+newsletter|receive\s+.*(offers?|promotions?|emails?|sms))', 'trick_questions', 0.80)
_add(r'(agree\s+to\s+.*(terms|updated|third[- ]party|partner))', 'trick_questions', 0.78)
_add(r'(enable\s+.*(ads|tracking|personalised|analytics|recommendations))', 'trick_questions', 0.78)
_add(r'(auto[- ]?(enroll|refill|add))', 'trick_questions', 0.80)

# ── Forced Continuity ────────────────────────────────────────
_add(r'auto[- ]?(renew|bill|charge|continue|activate)', 'forced_continuity', 0.85)
_add(r'(free\s+trial|trial).*(auto|card\s+required|charged|billing\s+starts|converts?)', 'forced_continuity', 0.85)
_add(r'(subscription|membership|plan)\s+(auto-?renews?|continues?|begins?\s+after)', 'forced_continuity', 0.82)
_add(r'(charged?|billed?)\s+automatically', 'forced_continuity', 0.82)
_add(r'(no\s+charge\s+today|free\s+now).*(billing|paid|charge)', 'forced_continuity', 0.80)
_add(r'(charge|bill)\s+(your\s+)?(saved\s+)?card', 'forced_continuity', 0.82)
_add(r'(payment|billing)\s+(begins?|starts?|resumes?)\s+(when|after)', 'forced_continuity', 0.80)
_add(r'(you.ll\s+be\s+charged|you\s+will\s+be\s+charged)', 'forced_continuity', 0.82)
_add(r'(renews?\s+(on|at|in)\s+)', 'forced_continuity', 0.78)
_add(r'(membership|subscription|plan)\s+renews?\s+automatically', 'forced_continuity', 0.85)
_add(r'(card|account)\s+will\s+be\s+charged', 'forced_continuity', 0.82)
_add(r'(charged?|billed?)\s+(after|once|when)\s+(trial|free\s+period)', 'forced_continuity', 0.82)
_add(r'(converts?\s+to\s+paid|switches?\s+to\s+paid)', 'forced_continuity', 0.82)

# ── Roach Motel ──────────────────────────────────────────────
_add(r'(call|email|visit\s+store|contact)\s+.*(cancel|unsubscribe|opt\s+out)', 'roach_motel', 0.85)
_add(r'cancell?ation\s+(not\s+available|requires?|takes?\s+\d|only|penalty)', 'roach_motel', 0.85)
_add(r'(no\s+self[- ]service|multiple\s+steps)\s+.*(cancel|opt)', 'roach_motel', 0.82)
_add(r'cancel\s+button\s+disabled', 'roach_motel', 0.85)
_add(r'(unsubscribe|opt[- ]out)\s+(link|option)\s+(buried|hidden|not\s+found)', 'roach_motel', 0.82)
_add(r'to\s+cancel.*submit\s+', 'roach_motel', 0.82)
_add(r'(submit|send)\s+.*(written|postal|registered)\s+(request|letter)', 'roach_motel', 0.82)
_add(r'(account\s+delet|data\s+delet|remove\s+account).*\s+(requires?|manual|verification|verify)', 'roach_motel', 0.82)
_add(r'(refund|return)\s+(only|requires?)\s+.*(store\s+visit|branch|manager|approval)', 'roach_motel', 0.80)
_add(r'(to\s+(opt\s+out|end\s+trial|remove|unsubscribe),?\s+(call|email|visit|contact|send|submit))', 'roach_motel', 0.82)
_add(r'(account\s+)?deletion\s+(takes?|requires?)\s+\d+\s*(days?|hours?|weeks?)', 'roach_motel', 0.82)
_add(r'(cancel|unsubscribe|opt[- ]out|delete).*\s+(process|procedure|takes?)\s+\d+', 'roach_motel', 0.80)
_add(r'(can.t|cannot)\s+(cancel|unsubscribe|delete|remove)\s+(online|from\s+app)', 'roach_motel', 0.85)

# ── Misdirection ─────────────────────────────────────────────
_add(r'(recommended|suggested|best\s+value)\s+(plan|option|tier)\s+(pre[- ]selected|highlighted)', 'misdirection', 0.80)
_add(r'(decline|skip|no\s+thanks)\s+(button|option)\s+.*(greyed|hidden|small|hard|grey|tiny|light)', 'misdirection', 0.82)
_add(r'(upgrade|premium)\s+(highlighted|recommended|shown\s+first|visually\s+dominant)', 'misdirection', 0.78)
_add(r'(default|pre[- ]selected)\s+.*(premium|paid|annual|add[- ]on)', 'misdirection', 0.78)
_add(r'most\s+customers?\s+(choose|prefer|select|pick)', 'misdirection', 0.80)
_add(r'(button|option)\s+.*(intentionally\s+)?(greyed|grayed)\s+out', 'misdirection', 0.82)
_add(r'(no\s+thanks|decline|skip)\s+.*(small|grey|gray|tiny|light|faint)\s+(text|font)', 'misdirection', 0.80)
_add(r'(premium|paid|upgrade)\s+option\s+shown\s+first', 'misdirection', 0.78)
_add(r'(accept|confirm|yes)\s+.*(larger|bigger|bold|prominent|green)\s+.*(decline|cancel|no|skip)', 'misdirection', 0.80)
_add(r'(free|basic|decline)\s+option\s+.*(hidden|requires?\s+scrolling|hard\s+to\s+find|below)', 'misdirection', 0.78)


# Maximum text length for rule matching -- prevents matching on
# very long product description texts that happen to contain keywords
MAX_RULE_TEXT_LENGTH = 120

def apply_rules(text):
    """
    Check text against all rules. Returns (label, confidence) if a rule
    matches, or (None, 0.0) if no rules fire.
    Skips texts longer than MAX_RULE_TEXT_LENGTH to avoid false positives
    from product descriptions.
    """
    text_clean = text.strip()
    if len(text_clean) > MAX_RULE_TEXT_LENGTH:
        return None, 0.0
    for regex, label, confidence in RULES:
        if regex.search(text_clean):
            return label, confidence
    return None, 0.0
