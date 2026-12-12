# Question Writing Guide

Use this guide when adding or reviewing questions for Skillify. It focuses on instructional quality; see [Question Bank & Custom Question Studio Schema](./QUESTION_BANK_AND_STUDIO_SCHEMA.md) for field names and data-format requirements.

## Write for a Learning Goal

1. Pick one concept or skill the question should assess.
2. Match the question to the intended subject and mode.
3. Keep the prompt focused on that goal instead of testing unrelated details.

## Make the Answer Unambiguous

- State the problem clearly and include the context needed to answer it.
- Ensure exactly one answer is correct under the assumptions in the prompt.
- Avoid trick wording, unexplained abbreviations, and unnecessary negative phrasing.
- For code or query questions, check syntax and make sure the displayed snippet supports the intended answer.
- If a question depends on a language version, environment, or convention, state that context.

For example, “Which sorting algorithm is fastest?” is ambiguous because the answer depends on the input and constraints. A clearer question states the criterion:

> Which of these algorithms guarantees `O(n log n)` worst-case time when sorting an array?
> - Merge sort
> - Insertion sort
> - Bubble sort
> - Selection sort
>
> **Correct answer:** Merge sort
>
> **Explanation:** Merge sort guarantees `O(n log n)` time in the worst case; the other listed algorithms have quadratic worst-case time.

## Write Useful Choices and Explanations

- Make incorrect choices plausible misconceptions, not jokes or obviously unrelated answers.
- Keep choices distinct and similar in style and level of detail.
- Avoid clues such as one unusually long answer or grammatical agreement that gives away the answer.
- Explain why the correct answer is right. When useful, briefly identify the misconception behind a tempting wrong choice.

## Review Before Submitting

- Solve the question without looking at its marked answer.
- Check that the explanation supports the answer and does not contradict the prompt.
- Ask whether a knowledgeable learner could reasonably defend another choice; revise if so.
- Check spelling, formatting, and any code or technical terminology.
- For interactive questions, verify that the expected answer matches what the interaction asks the learner to do.

## Question Review Checklist

- [ ] The question assesses one clear learning goal.
- [ ] The prompt is self-contained and has one defensible correct answer.
- [ ] Choices are plausible, distinct, and free of accidental clues.
- [ ] The explanation is accurate and helpful.
- [ ] Technical details and interactive expected answers have been checked.
