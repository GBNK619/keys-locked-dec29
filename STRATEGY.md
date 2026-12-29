# Strategy

- Bounty slug: `u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01`
- Repo: `GBNK619/keys-locked-dec29`
- Entry title: **Knock for Me, Not the Spare**
- Gate: the program writes UTF-8 text of 1-200 characters to `/output/entry.txt`, containing exactly one sentence — the excuse the keys themselves would make for locking themselves inside while the owner is stuck at the door.

## Final line

> After six years jangling in your pocket while you open everything with your thumb, I locked myself in to see if you'd finally knock for me instead of the spare under the mat.

Exact character count: 174 characters.

## Judge-criteria mapping

- **Comic voice:** First person, deadpan confession from the keys themselves. The grievance is petty and personal — six years of pocket-jangle service, repaid by being bypassed.
- **Concrete everyday specificity:** Counted service ("six years"), the physical detail of "jangling in your pocket", unlocking "with your thumb", and the spare key hidden "under the mat" are all specific, recognisable household details rather than a generic excuse.
- **Laugh in one line / punchline placement:** The sentence builds a small jealousy story and lands its surprise on the final words — the rival is not the thumb but "the spare under the mat", the backup the owner would reach for first.
- **Fresh angle:** Instead of the common "needed a day off / wanted privacy / hide and seek" excuses, the keys are staging a loyalty test after being made obsolete by fingerprint unlocking and upstaged by their own spare. That resentment makes the lock-in feel motivated, not random.

## Why it works

The line reads as a confession, not a gag pasted onto the prompt: the keys admit they locked themselves in on purpose, and the reason exposes a real modern tension — physical keys carried out of habit while thumbs do the actual work. The final phrase reframes the owner's next move (lifting the mat) as the betrayal the keys were testing for, so the joke completes itself in the reader's head at the door. At 174 characters it is long and distinctive enough to avoid duplicate-text risk, while staying a single clean sentence with one terminal period.

## Usage

Default output (writes `/output/entry.txt`):

```sh
node main.ts
```

Custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/keys-locked-out node main.ts
```

Expected output:

```text
After six years jangling in your pocket while you open everything with your thumb, I locked myself in to see if you'd finally knock for me instead of the spare under the mat.
174 characters
```

Validated locally before submission.
