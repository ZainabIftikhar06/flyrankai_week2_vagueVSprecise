# CLAUDE.md — Project Rules

## Rules learned from vague vs. precise prompting drill

1. **Always specify validation regex/logic explicitly in the prompt for 
   email or format-based fields.** A generic request for "valid email 
   format" produced a regex that incorrectly accepted malformed emails 
   like `hello@gmail.c` (single-character TLD). Prompts must state the 
   exact validation standard expected (e.g., "TLD must be at least 2 
   characters").

2. **Always specify error message timing explicitly** ("show error only 
   on submit or blur, never while typing"). Without this constraint, the 
   AI may default to inconsistent or overly aggressive validation timing 
   that harms user experience.

3. **Every form must have a written manual test checklist generated 
   alongside the code**, covering each field's boundary values (min/max, 
   required/optional, valid/invalid formats). This checklist must be 
   run before accepting the code as complete — code is not "done" until 
   it passes its own checklist.
