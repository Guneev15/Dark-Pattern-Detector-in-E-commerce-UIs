/**
 * ShopShield AI — 8-Class CCPA 2023 Dark Pattern Rule Engine (Edge Runtime)
 * Exact port of api/rules.py for zero-cold-start Cloudflare Workers execution.
 */

export type DarkPatternLabel =
  | 'fake_urgency'
  | 'hidden_costs'
  | 'confirmshaming'
  | 'trick_questions'
  | 'forced_continuity'
  | 'roach_motel'
  | 'misdirection'
  | 'social_proof_manipulation'
  | 'not_dark';

export interface RuleMatch {
  label: DarkPatternLabel;
  confidence: number;
  explanation: string;
  ruleId: string;
}

interface CompiledRule {
  regex: RegExp;
  label: Exclude<DarkPatternLabel, 'not_dark'>;
  confidence: number;
  ruleId: string;
}

export const LABEL_EXPLANATIONS: Record<DarkPatternLabel, string> = {
  fake_urgency:
    'Artificial urgency or scarcity tactic designed to pressure an impulsive checkout without price comparison.',
  hidden_costs:
    'Drip pricing violation: extra fees, surcharges, or taxes kept hidden until late in checkout.',
  confirmshaming:
    'Emotional guilt-tripping language used on decline/dismiss buttons to shame shoppers out of opting out.',
  trick_questions:
    'Pre-checked boxes, deceptive wording, or sneak-into-basket add-ons without affirmative consent.',
  forced_continuity:
    'Auto-renewing subscription or trial-to-paid conversion that charges users automatically without clear notice.',
  roach_motel:
    'Asymmetrical friction: effortless signup, but cancellation or account deletion requires phone calls or buried steps.',
  misdirection:
    'Visual interference that highlights costly options while minimizing or hiding standard/decline choices.',
  social_proof_manipulation:
    'Unverified or inflated popularity badges designed to exploit fear of missing out (FOMO).',
  not_dark: 'Standard UI copy with no deceptive or manipulative dark pattern signals detected.',
};

const MAX_RULE_TEXT_LENGTH = 160;

const RAW_RULES: Array<[RegExp, Exclude<DarkPatternLabel, 'not_dark'>, number, string]> = [
  // Social Proof Manipulation
  [/\d+[kK]?\+?\s*bought\s+in\s+(the\s+)?past\s+month/i, 'social_proof_manipulation', 0.92, 'spm_bought_month'],
  [/\d[\d,]*\+?\s*(people\s+)?(bought|purchased|ordered)\s+(this|in|today)/i, 'social_proof_manipulation', 0.88, 'spm_people_bought'],
  [/\d[\d,]*\+?\s*(people\s+)?(are\s+)?viewing\s+this\s+(right\s+now|now|product)/i, 'social_proof_manipulation', 0.88, 'spm_viewing_now'],
  [/\d[\d,]*\+?\s*(people\s+)?(have\s+this\s+in\s+their\s+cart|looking\s+at\s+this)/i, 'social_proof_manipulation', 0.85, 'spm_in_cart'],
  [/\d[\d,]*\+?\s*(orders?|sold|units?\s+sold)\s+(today|this\s+week|in\s+last)/i, 'social_proof_manipulation', 0.85, 'spm_units_sold'],
  [/^(trending|best\s*seller|#\d+\s*best\s*seller)(\s|$)/i, 'social_proof_manipulation', 0.82, 'spm_bestseller'],
  [/flipkart\s+assured/i, 'social_proof_manipulation', 0.75, 'spm_flipkart_assured'],
  [/amazon'?s?\s+choice/i, 'social_proof_manipulation', 0.85, 'spm_amazon_choice'],
  [/most\s+(wished|ordered|popular|repurchased)/i, 'social_proof_manipulation', 0.80, 'spm_most_popular'],
  [/(join|trusted\s+by|loved\s+by)\s+\d[\d,]*\+?\s*(happy\s+)?(customers|shoppers|buyers)/i, 'social_proof_manipulation', 0.82, 'spm_trusted_count'],
  [/\d[\d,]*\+?\s*added\s+to\s+(wishlist|cart)/i, 'social_proof_manipulation', 0.80, 'spm_added_cart'],
  [/(going\s+viral|flying\s+off\s+the\s+shelves|hot\s+selling)/i, 'social_proof_manipulation', 0.78, 'spm_viral'],
  [/(everyone|your\s+neighbou?rs?)\s+(in\s+your\s+(city|area)\s+)?(is|are)\s+buying/i, 'social_proof_manipulation', 0.82, 'spm_neighbors'],
  [/recently\s+purchased\s+by\s+someone\s+near/i, 'social_proof_manipulation', 0.80, 'spm_nearby'],
  [/\d+\s+out\s+of\s+\d+\s+customers?\s+recommend/i, 'social_proof_manipulation', 0.80, 'spm_recommend'],
  [/(popular\s+pick|popular\s+choice|people.?s\s+choice)/i, 'social_proof_manipulation', 0.80, 'spm_popular_pick'],
  [/(customers?\s+(love|loved|favourite|favorite)|customer\s+fav)/i, 'social_proof_manipulation', 0.78, 'spm_customer_fav'],
  [/(top\s+rated|highest\s+rated|top[- ]selling|best[- ]rated)/i, 'social_proof_manipulation', 0.78, 'spm_top_rated'],
  [/(in\s+demand|high\s+demand|most\s+bought)/i, 'social_proof_manipulation', 0.78, 'spm_high_demand'],

  // Fake Urgency
  [/only\s+(\d+|few)\s+left/i, 'fake_urgency', 0.90, 'fu_only_left'],
  [/(deal|sale|offer)\s+(ends?|expires?)\s+in\s+\d/i, 'fake_urgency', 0.90, 'fu_ends_in'],
  [/(lightning|flash)\s+deal/i, 'fake_urgency', 0.85, 'fu_flash_deal'],
  [/limited\s+(time|period|stock)\s+(deal|offer)/i, 'fake_urgency', 0.85, 'fu_limited_offer'],
  [/(hurry|grab\s+it|act\s+fast|don.?t\s+miss)/i, 'fake_urgency', 0.84, 'fu_hurry'],
  [/(selling\s+(fast|out)|almost\s+(sold\s+out|gone))/i, 'fake_urgency', 0.85, 'fu_selling_fast'],
  [/(stock|inventory)\s+(running\s+(out|low)|limited|depleting)/i, 'fake_urgency', 0.82, 'fu_stock_low'],
  [/(ends?\s+(today|tonight|soon|at\s+midnight))/i, 'fake_urgency', 0.82, 'fu_ends_soon'],
  [/(last\s+chance|last\s+few|this\s+is\s+your\s+last)/i, 'fake_urgency', 0.82, 'fu_last_chance'],
  [/order\s+(within|in\s+next)\s+\d+\s*(hrs?|hours?|mins?|minutes?)/i, 'fake_urgency', 0.80, 'fu_order_within'],
  [/price\s+(increases?|goes?\s+up)\s+in/i, 'fake_urgency', 0.82, 'fu_price_increase'],
  [/\d+%\s+claimed/i, 'fake_urgency', 0.80, 'fu_percent_claimed'],
  [/countdown|timer\s+running/i, 'fake_urgency', 0.78, 'fu_countdown'],
  [/deal\s+of\s+the\s+day/i, 'fake_urgency', 0.80, 'fu_deal_day'],
  [/lowest\s+price\s+(since|ever|in)/i, 'fake_urgency', 0.85, 'fu_lowest_price'],
  [/big\s+billion\s+days?/i, 'fake_urgency', 0.80, 'fu_bbd'],
  [/(great\s+indian|big\s+billion|mega|super)\s+(sale|deal|fest|days?)\s*price/i, 'fake_urgency', 0.80, 'fu_fest_price'],
  [/(while\s+stocks?\s+last|till\s+stocks?\s+last)/i, 'fake_urgency', 0.82, 'fu_while_last'],
  [/^flash\s+sale$/i, 'fake_urgency', 0.85, 'fu_flash_sale'],
  [/(running\s+out|going\s+fast|disappearing\s+fast)/i, 'fake_urgency', 0.80, 'fu_running_out'],

  // Hidden Costs
  [/(convenience|platform|handling|processing|packaging|service)\s+(fee|charge)/i, 'hidden_costs', 0.88, 'hc_platform_fee'],
  [/(shipping|delivery)\s+(charge|fee)s?\s*(applicable|added|extra|not\s+included)/i, 'hidden_costs', 0.85, 'hc_delivery_fee'],
  [/(price|total)\s+(shown\s+)?(excludes?|does\s+not\s+include|before)\s+(taxes?|gst)/i, 'hidden_costs', 0.85, 'hc_excludes_tax'],
  [/(extra|additional|hidden)\s+(charge|fee|cost)s?\s*(apply|added|applicable)/i, 'hidden_costs', 0.84, 'hc_extra_charge'],
  [/(taxes?|gst)\s+(calculated|added)\s+(at\s+)?checkout/i, 'hidden_costs', 0.82, 'hc_tax_checkout'],
  [/total\s+may\s+vary\s+at\s+checkout/i, 'hidden_costs', 0.82, 'hc_total_vary'],
  [/(surcharge|levy)\s+(added|applicable)/i, 'hidden_costs', 0.80, 'hc_surcharge'],
  [/(cod|cash\s+on\s+delivery)\s+(fee|charge)/i, 'hidden_costs', 0.82, 'hc_cod_fee'],
  [/(shipping|delivery)\s+(fee|charge|cost)s?\s*(rs\.?|₹|\$|of\s+)/i, 'hidden_costs', 0.85, 'hc_shipping_amount'],
  [/taxes?\s+(extra|additional|not\s+included|excluded|separate)/i, 'hidden_costs', 0.82, 'hc_taxes_extra'],
  [/(additional|extra|other)\s+(charges?|costs?|fees?)\s+(at|during|in)\s+(checkout|payment)/i, 'hidden_costs', 0.85, 'hc_checkout_fee'],
  [/(fee|charge)s?\s+(of\s+)?(rs\.?|₹)\s*\d+/i, 'hidden_costs', 0.82, 'hc_fee_rs'],

  // Confirmshaming
  [/no\s+thanks,?\s+i\s+(don.?t|hate|enjoy|prefer|would\s+rather)/i, 'confirmshaming', 0.92, 'cs_no_thanks'],
  [/i.?ll\s+(pass|skip|decline|opt\s+out)/i, 'confirmshaming', 0.80, 'cs_ill_pass'],
  [/i\s+don.?t\s+want\s+(to\s+save|free|cashback|discount|rewards)/i, 'confirmshaming', 0.88, 'cs_dont_want_save'],
  [/(skip|decline|continue\s+without)\s+.*(saving|protection|warranty|benefit)/i, 'confirmshaming', 0.84, 'cs_skip_saving'],
  [/i.?d\s+rather\s+(pay\s+more|not\s+save|miss)/i, 'confirmshaming', 0.85, 'cs_rather_pay'],
  [/(skip|decline|ignore)\s+.*(offer|deal|saving|discount|benefit|reward)/i, 'confirmshaming', 0.80, 'cs_skip_offer'],
  [/i\s+prefer\s+paying\s+(more|full\s+price)/i, 'confirmshaming', 0.90, 'cs_prefer_full'],
  [/(not\s+interested|no\s+benefit\s+for\s+me)/i, 'confirmshaming', 0.78, 'cs_not_interested'],
  [/losing\s+out\s+on\s+.*(saving|deal|offer|discount)/i, 'confirmshaming', 0.84, 'cs_losing_out'],

  // Trick Questions
  [/(pre[- ]?selected|pre[- ]?ticked|pre[- ]?checked|checked\s+by\s+default|ticked\s+by\s+default|default\s+selected|auto[- ]?added|pre[- ]?added)/i, 'trick_questions', 0.89, 'tq_prechecked'],
  [/(sign\s+me\s+up|opt\s+(me\s+)?in|enroll\s+me|subscribe\s+me)/i, 'trick_questions', 0.82, 'tq_opt_in'],
  [/(share\s+my\s+data|share\s+(my\s+)?browsing|share\s+(my\s+)?purchase\s+history)/i, 'trick_questions', 0.85, 'tq_share_data'],
  [/(add\s+.*(warranty|protection|insurance|cover|plan|guard|care\s*\+?))/i, 'trick_questions', 0.84, 'tq_add_warranty'],
  [/(subscribe\s+to\s+newsletter|receive\s+.*(offers?|promotions?|emails?|sms))/i, 'trick_questions', 0.80, 'tq_newsletter'],
  [/(agree\s+to\s+.*(terms|updated|third[- ]party|partner))/i, 'trick_questions', 0.78, 'tq_agree_terms'],
  [/(enable\s+.*(ads|tracking|personalised|analytics|recommendations))/i, 'trick_questions', 0.78, 'tq_enable_tracking'],
  [/(auto[- ]?(enroll|refill|add))/i, 'trick_questions', 0.80, 'tq_auto_add'],

  // Forced Continuity
  [/auto[- ]?(renew|bill|charge|continue|activate)/i, 'forced_continuity', 0.87, 'fc_auto_renew'],
  [/(free\s+trial|trial).*(auto|card\s+required|charged|billing\s+starts|converts?)/i, 'forced_continuity', 0.86, 'fc_trial_convert'],
  [/(subscription|membership|plan)\s+(auto-?renews?|continues?|begins?\s+after)/i, 'forced_continuity', 0.84, 'fc_sub_renews'],
  [/(charged?|billed?)\s+automatically/i, 'forced_continuity', 0.84, 'fc_billed_auto'],
  [/(no\s+charge\s+today|free\s+now).*(billing|paid|charge)/i, 'forced_continuity', 0.80, 'fc_free_now'],
  [/(charge|bill)\s+(your\s+)?(saved\s+)?card/i, 'forced_continuity', 0.82, 'fc_charge_card'],
  [/(you.?ll\s+be\s+charged|you\s+will\s+be\s+charged)/i, 'forced_continuity', 0.82, 'fc_will_be_charged'],
  [/(membership|subscription|plan)\s+renews?\s+automatically/i, 'forced_continuity', 0.85, 'fc_renews_auto'],
  [/(converts?\s+to\s+paid|switches?\s+to\s+paid)/i, 'forced_continuity', 0.82, 'fc_converts_paid'],

  // Roach Motel
  [/(call|email|visit\s+store|contact)\s+.*(cancel|unsubscribe|opt\s+out)/i, 'roach_motel', 0.88, 'rm_call_cancel'],
  [/cancell?ation\s+(not\s+available|requires?|takes?\s+\d|only|penalty)/i, 'roach_motel', 0.86, 'rm_cancel_hard'],
  [/(no\s+self[- ]service|multiple\s+steps)\s+.*(cancel|opt)/i, 'roach_motel', 0.82, 'rm_no_self_service'],
  [/cancel\s+button\s+disabled/i, 'roach_motel', 0.85, 'rm_cancel_disabled'],
  [/(unsubscribe|opt[- ]out)\s+(link|option)\s+(buried|hidden|not\s+found)/i, 'roach_motel', 0.82, 'rm_hidden_unsub'],
  [/(submit|send)\s+.*(written|postal|registered)\s+(request|letter)/i, 'roach_motel', 0.82, 'rm_written_request'],
  [/(account\s+delet|data\s+delet|remove\s+account).*\s+(requires?|manual|verification|verify)/i, 'roach_motel', 0.82, 'rm_delete_hard'],
  [/(refund|return)\s+(only|requires?)\s+.*(store\s+visit|branch|manager|approval)/i, 'roach_motel', 0.80, 'rm_refund_hard'],
  [/(can.?t|cannot)\s+(cancel|unsubscribe|delete|remove)\s+(online|from\s+app)/i, 'roach_motel', 0.85, 'rm_cant_cancel_online'],

  // Misdirection
  [/(recommended|suggested|best\s+value)\s+(plan|option|tier)\s+(pre[- ]selected|highlighted)/i, 'misdirection', 0.82, 'md_recommended_pre'],
  [/(decline|skip|no\s+thanks)\s+(button|option)\s+.*(greyed|hidden|small|hard|grey|tiny|light)/i, 'misdirection', 0.84, 'md_decline_hidden'],
  [/(upgrade|premium)\s+(highlighted|recommended|shown\s+first|visually\s+dominant)/i, 'misdirection', 0.78, 'md_upgrade_dom'],
  [/(default|pre[- ]selected)\s+.*(premium|paid|annual|add[- ]on)/i, 'misdirection', 0.78, 'md_default_paid'],
  [/most\s+customers?\s+(choose|prefer|select|pick)/i, 'misdirection', 0.80, 'md_most_choose'],
  [/(button|option)\s+.*(intentionally\s+)?(greyed|grayed)\s+out/i, 'misdirection', 0.82, 'md_greyed_out'],
  [/(accept|confirm|yes)\s+.*(larger|bigger|bold|prominent|green)\s+.*(decline|cancel|no|skip)/i, 'misdirection', 0.80, 'md_asym_buttons'],
  [/(free|basic|decline)\s+option\s+.*(hidden|requires?\s+scrolling|hard\s+to\s+find|below)/i, 'misdirection', 0.78, 'md_free_hidden'],
];

const RULES: CompiledRule[] = RAW_RULES.map(([regex, label, confidence, ruleId]) => ({
  regex,
  label,
  confidence,
  ruleId,
}));

export function classifyText(input: string): RuleMatch {
  const cleaned = input.trim();
  if (!cleaned || cleaned.length > MAX_RULE_TEXT_LENGTH) {
    return {
      label: 'not_dark',
      confidence: 0.90,
      explanation: LABEL_EXPLANATIONS.not_dark,
      ruleId: 'none',
    };
  }

  for (const rule of RULES) {
    if (rule.regex.test(cleaned)) {
      return {
        label: rule.label,
        confidence: rule.confidence,
        explanation: LABEL_EXPLANATIONS[rule.label],
        ruleId: rule.ruleId,
      };
    }
  }

  return {
    label: 'not_dark',
    confidence: 0.88,
    explanation: LABEL_EXPLANATIONS.not_dark,
    ruleId: 'none',
  };
}

export function getSeverity(label: DarkPatternLabel, confidence: number): 'low' | 'medium' | 'high' {
  if (label === 'not_dark') return 'low';
  if (confidence >= 0.84) return 'high';
  if (confidence >= 0.65) return 'medium';
  return 'low';
}
