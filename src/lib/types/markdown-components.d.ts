/**
 * Type definitions for components used in markdown files
 * This enables intellisense when writing component syntax in .md files
 */

declare module '@markdown-components' {
  /**
   * Transcriber component - displays grapheme-phoneme alignment with IPA notation
   *
   * @example
   * ```markdown
   * ::Transcriber{skipLevel=5}
   *   The quick brown fox jumps over the lazy dog.
   * ::
   * ```
   */
  export interface TranscriberProps {
    /**
     * Skip transcription for words up to the specified Oxford 3000 level (0 = transcribe all)
     *
     * Oxford 3000 Levels (CEFR-based):
     * - 0: No skip - transcribe all words
     * - 1-2: A1 (Beginner to Elementary)
     * - 3-4: A2 (Pre-intermediate to Lower Intermediate)
     * - 5-6: B1 (Intermediate to Upper Intermediate)
     * - 7-8: B2 (Advanced to Upper Advanced)
     * - 9-10: C1 (Proficient to Advanced Proficient)
     * - 11-12: C2 (Mastery to Expert)
     * - 13-15: Academic levels (270-290 words per level)
     * - 16-18: Professional levels (300-320 words per level)
     */
    skipLevel?: number;
  }

  /**
   * PracticeSpelling component - interactive spelling practice with phoneme hints
   *
   * @example
   * ```markdown
   * ::PracticeSpelling{skipLevel=7}
   *   Practice these words: musician action tension
   * ::
   * ```
   */
  export interface PracticeSpellingProps {
    /**
     * Skip practice for words up to the specified Oxford 3000 level (0 = practice all)
     *
     * Oxford 3000 Levels (CEFR-based):
     * - 0: No skip - practice all words
     * - 1-2: A1 (Beginner to Elementary)
     * - 3-4: A2 (Pre-intermediate to Lower Intermediate)
     * - 5-6: B1 (Intermediate to Upper Intermediate)
     * - 7-8: B2 (Advanced to Upper Advanced)
     * - 9-10: C1 (Proficient to Advanced Proficient)
     * - 11-12: C2 (Mastery to Expert)
     * - 13-15: Academic levels (270-290 words per level)
     * - 16-18: Professional levels (300-320 words per level)
     */
    skipLevel?: number;
  }
}
