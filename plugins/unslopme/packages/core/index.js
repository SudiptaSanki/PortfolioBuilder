/**
 * UnslopMe core: the ruleset, the audit engine, and the formatters.
 *
 * @example
 * import { auditProject, generatePalette, suggestHero } from '@unslopme/core';
 *
 * const report = await auditProject('./dist');
 * console.log(report.score, report.grade, report.findings.length);
 */

export { auditProject, auditContext, auditSource, auditSecurity, inferPalette, scoreFindings } from './auditor.js';

export {
  SLOP_INDICATORS,
  runSlopIndicators,
  getIndicator,
  indicatorIds,
  listIndicators,
  colorsInValue,
  utilityColor,
  AI_FONTS,
  CREAM_HEXES,
} from './rules/slop-indicators.js';

export * from './rules/color-systems.js';
export * from './rules/hero-architectures.js';
export { CRAFT_RULES, craftChecklist, runCraftChecks, craftRuleIds } from './rules/craft-3d-audio.js';
export {
  STATIC_UI_RULES,
  staticUiRuleIds,
  runStaticUiChecks,
} from './rules/craft-static-ui.js';
export {
  INTERACTION_RULES,
  interactionRuleIds,
  runInteractionChecks,
} from './rules/craft-interaction.js';
export {
  RESTRAINT_RULES,
  restraintRuleIds,
  runRestraintChecks,
} from './rules/craft-restraint.js';
export {
  GATES,
  GATE_THRESHOLDS,
  gateIds,
  getGate,
  gateCheckIds,
  gatesMarkdown,
} from './rules/gates.js';
export {
  STACK_CATEGORIES,
  STACK_PRACTICES,
  STACK_SKILLS,
  stackCategoryIds,
  stackSkillIds,
  stackCounts,
  getStackCategory,
  getStackSkill,
  listSkillLibraries,
  recommendStack,
  stackHintsFor,
  stackMarkdown,
  stackSummaryText,
} from './rules/stack-skills.js';
export {
  formatStackTerminal,
  formatStackMarkdown,
  formatRecommendation,
  formatStackHints,
} from './format/stack.js';
export {
  SECURITY_POINTS,
  runSecurityChecks,
  evaluateSecurityPoints,
  auditSecurityContext,
  listSecurityPoints,
  securityRuleIds,
  getSecurityPoint,
  summarizeSecurity,
} from './rules/security-privacy.js';
export { formatSecurityTerminal, formatSecurityMarkdown, formatSecuritySummary } from './format/security.js';

export {
  COPY_RULES,
  LEXICON,
  WORDY_PHRASES,
  FILLER_PHRASES,
  getCopyRule,
  copyRuleIds,
  auditCopy,
  humanizeCopy,
  scanCopy,
  checkHeadline,
  stripCode,
} from './rules/copy-humanizer.js';

export { loadProject, loadSources, resolveTarget, buildProject, createSourceFile, KIND_BY_EXT, DEFAULT_IGNORE_DIRS } from './lib/source.js';
export { createFinding, gradeFor, summarizeFindings, compareFindings, penaltyFor, GRADE_BANDS, DEFAULT_THRESHOLD } from './lib/findings.js';
export {
  parseColor,
  fromHex,
  hexToHsl,
  hslToHex,
  rgbToHsl,
  rgbToHex,
  contrastRatio,
  checkContrast,
  readableOn,
  ensureContrast,
  luminance,
  mix,
  lighten,
  darken,
  isPurpleIndigo,
  isNearBlack,
  isWarmCream,
  isDark,
  hueClusters,
} from './lib/colors.js';
export { parseStylesheet, parseFontFamily, extractFontFamilies, splitValueList } from './lib/css.js';
export { tokenizeMarkup, parseAttributes, classTokensFrom, findHeroElement, findCards, extractHeadings } from './lib/markup.js';
export { formatMarkdown } from './format/markdown.js';
export { formatTerminal, formatPlain, formatScoreBar, supportsColor } from './format/terminal.js';
export { TOOL_NAME, VERSION, SCHEMA_VERSION } from './lib/constants.js';

import { auditProject, auditContext, auditSource, auditSecurityContext, inferPalette } from './auditor.js';
import { auditCopy, humanizeCopy } from './rules/copy-humanizer.js';
import { generatePalette, curatedPalettes, auditPalette, pickCuratedPalette, HARMONIES } from './rules/color-systems.js';
import { HERO_ARCHITECTURES, suggestHero, detectHeroArchitecture, heroStarter } from './rules/hero-architectures.js';
import { SLOP_INDICATORS, runSlopIndicators, listIndicators } from './rules/slop-indicators.js';
import { craftChecklist, runCraftChecks } from './rules/craft-3d-audio.js';
import { STATIC_UI_RULES, runStaticUiChecks } from './rules/craft-static-ui.js';
import { INTERACTION_RULES, runInteractionChecks } from './rules/craft-interaction.js';
import { RESTRAINT_RULES, restraintRuleIds, runRestraintChecks } from './rules/craft-restraint.js';
import { STACK_CATEGORIES, STACK_SKILLS, listSkillLibraries, recommendStack, stackHintsFor, stackMarkdown } from './rules/stack-skills.js';
import { formatStackTerminal, formatStackMarkdown, formatRecommendation } from './format/stack.js';
import { securityRuleIds, listSecurityPoints, SECURITY_POINTS, runSecurityChecks } from './rules/security-privacy.js';
import { formatSecurityTerminal, formatSecurityMarkdown } from './format/security.js';
import { formatMarkdown } from './format/markdown.js';
import { formatTerminal } from './format/terminal.js';
import { VERSION } from './lib/constants.js';

/** Default export: a small namespace for CommonJS-style consumers and bots. */
const unslopme = {
  auditProject,
  auditContext,
  auditSource,
  auditCopy,
  humanizeCopy,
  inferPalette,
  generatePalette,
  curatedPalettes,
  auditPalette,
  pickCuratedPalette,
  HARMONIES,
  HERO_ARCHITECTURES,
  suggestHero,
  detectHeroArchitecture,
  heroStarter,
  SLOP_INDICATORS,
  runSlopIndicators,
  listIndicators,
  craftChecklist,
  runCraftChecks,
  STATIC_UI_RULES,
  runStaticUiChecks,
  INTERACTION_RULES,
  runInteractionChecks,
  RESTRAINT_RULES,
  restraintRuleIds,
  runRestraintChecks,
  STACK_CATEGORIES,
  STACK_SKILLS,
  listSkillLibraries,
  recommendStack,
  stackHintsFor,
  stackMarkdown,
  formatStackTerminal,
  formatStackMarkdown,
  formatRecommendation,
  SECURITY_POINTS,
  runSecurityChecks,
  listSecurityPoints,
  securityRuleIds,
  auditSecurityContext,
  formatSecurityTerminal,
  formatSecurityMarkdown,
  formatMarkdown,
  formatTerminal,
  VERSION,
};

export default unslopme;
