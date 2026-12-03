/**
 * Shared Quiz Answer Evaluation, Formatting & Certificate Verification Helpers
 */

export function evaluateQuestionAnswer(qObj, ans, mode) {
  if (!qObj) return false;
  switch (mode) {
    case 'find_bug':
      return ans === qObj.bugLine;
    case 'code_blank':
      return Boolean(
        ans &&
        qObj.targetAnswer &&
        String(ans).trim().toLowerCase() === qObj.targetAnswer.toLowerCase()
      );
    case 'drag_drop':
      return JSON.stringify(ans) === JSON.stringify(qObj.correctOrder);
    case 'speed_tf':
      return ans === qObj.answer;
    default:
      return ans === qObj.answer;
  }
}

export function formatAnswerComparison(qObj, userChoice, mode) {
  switch (mode) {
    case 'find_bug':
      return {
        userLabel: userChoice !== null && userChoice !== undefined ? `Line ${userChoice + 1}` : 'No line selected',
        correctLabel: `Line ${qObj.bugLine + 1}`
      };
    case 'code_blank':
      return {
        userLabel: userChoice ? `"${userChoice}"` : 'No input',
        correctLabel: `"${qObj.targetAnswer}"`
      };
    case 'speed_tf':
      return {
        userLabel: typeof userChoice === 'boolean' ? (userChoice ? 'TRUE' : 'FALSE') : 'No answer',
        correctLabel: qObj.answer ? 'TRUE' : 'FALSE'
      };
    default: {
      const opts = qObj.options || [];
      return {
        userLabel:
          userChoice !== null && userChoice !== undefined && opts[userChoice] !== undefined
            ? opts[userChoice]
            : 'Skipped / Timeout',
        correctLabel: opts[qObj.answer] !== undefined ? opts[qObj.answer] : ''
      };
    }
  }
}

export function buildCertVerifyId(name, subjectKey, scorePct, seedVal) {
  const raw = `${name}|${subjectKey}|${scorePct}|${seedVal || 2026}`;
  let hash = 5381;
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) + hash + raw.charCodeAt(i)) >>> 0;
  }
  return `CERT-SKL-2026-${hash.toString(36).toUpperCase().padStart(6, '0').slice(0, 6)}`;
}

export function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
