/** iOS-style spring-out curve, matching --ease-out in index.css. */
export const IOS_EASE = [0.2, 0.9, 0.3, 1] as const;

/** Shared scroll reveal: a short rise and fade. Use in every section instead of defining inline. */
export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: IOS_EASE },
};

/** The same reveal, delayed for the i-th item of a row. */
export const fadeUpAt = (i: number) => ({
  ...fadeUp,
  transition: { ...fadeUp.transition, delay: i * 0.07 },
});
