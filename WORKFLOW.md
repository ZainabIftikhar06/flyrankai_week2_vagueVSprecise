# WORKFLOW.md — Vague vs Precise Prompting Comparison

## Overview
This document compares two approaches to building the same settings form 
feature using AI assistance: Round 1 used a single vague prompt with no 
context, while Round 2 used a detailed prompt with explicit requirements, 
file structure, an example behavior, and a verification step.

## Round 1: Vague Prompt
**Prompt used:** "Make me a settings form in HTML CSS JS"

The AI produced a working form, but with minimal validation logic and no 
clear structure around edge cases. Field requirements (like minimum length, 
valid ranges, or password strength) were either missing or handled loosely. 
There was no clear guidance on how error messages should behave (e.g., on 
submit vs. while typing), since none was specified in the prompt.

## Round 2: Precise Prompt
**Prompt used:** A detailed prompt specifying four fields (Name, Email, Age, 
Password) with exact validation rules, error message behavior (only on 
submit or blur, not while typing), accessibility requirements (labels for 
every input), responsive CSS, and one example behavior. The prompt also 
asked the AI to provide a manual test checklist for verification.

The Round 2 output was noticeably more structured: validation logic matched 
the stated rules more closely, and the form disabled submission until all 
required fields passed. The included test checklist made verification 
faster and more targeted.

## Correctness
Round 2 was more correct overall, but not perfect. When testing email 
validation using the checklist, I found that `hello@gmail.c` (a single-
character TLD) was incorrectly accepted as valid. This shows the AI's 
regex was more permissive than what "valid email format" actually 
requires — a mismatch between the stated requirement and the implementation. 
I did not fix this bug; I'm noting it here as the AI mistake I caught during 
verification.

## Accessibility
Both rounds included `<label>` elements tied to each input consistently. 
This wasn't a major point of difference between the two versions, though 
Round 2's accessibility was more deliberate since it was explicitly stated 
as a requirement in the prompt, rather than something the AI added on its 
own in Round 1.

## Edge Cases
Round 2 handled edge cases (optional Age field, minimum password strength, 
boundary values) far more explicitly because they were named in the prompt. 
Round 1 left these largely unspecified, so the AI made its own assumptions, 
some of which didn't match what I actually needed.

## Review Effort and Time
Round 1 felt faster to generate but required much more manual review and 
checking afterward — verifying whether basic validation existed at all, and 
identifying missing rules took extra time and attention. Round 2 took 
longer to write the prompt itself, but the resulting code needed far less 
rework — I only had to catch and note one real bug (the email TLD issue) 
rather than rebuild missing logic. **End-to-end, including review and 
fixing time, Round 2 was faster overall despite the prompt itself taking 
longer to write** — this was the core lesson of this drill.

## Key Takeaway
A vague prompt shifts the verification burden entirely onto the developer, 
since the AI fills gaps with its own assumptions. A precise prompt with 
constraints, examples, and a built-in verification step catches more issues 
upfront and produces code that's closer to spec on the first pass — even 
though writing that prompt takes more initial effort.
