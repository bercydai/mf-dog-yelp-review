import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW_CHAR_CAP = 199;
// Selected sharpest candidate: early laugh, pure dog logic, named household/neighbour, backup frog callback
const DOG_REVIEW =
  "2/5 stars: Dave ambushed me in the tub to scrub off the dead-frog perfume I aged behind Mrs. Lin's shed; staying for his 9 PM bacon drops, and I already hid a backup frog in his left Nike.";

function verifyReview(review: string): void {
  if (review.trim() !== review || review.trim().length === 0) {
    throw new Error("Dog review must be non-empty without outer whitespace");
  }
  const count = [...review].length;
  if (count < 1 || count > REVIEW_CHAR_CAP) {
    throw new Error(`Review length ${count} outside 1..${REVIEW_CHAR_CAP}`);
  }
  if (/[\r\n]/.test(review)) {
    throw new Error("Dog Yelp review must be a single line");
  }
}

function publishReview(): void {
  verifyReview(DOG_REVIEW);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, DOG_REVIEW, { encoding: "utf8", mode: 0o644 });
  if (process.platform !== "win32") {
    chmodSync(target, 0o644);
  }
}

publishReview();
