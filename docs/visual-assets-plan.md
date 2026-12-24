# Visual Asset Rules

The repository is public, so anything committed here is published. These rules
apply to every screenshot.

## What may be published

- Real interfaces only. Never mock up a screen. If a screen cannot be captured
  safely, leave it out and say why.
- Fictional or synthetic data only, unless the capture shows the author's own
  account with nothing sensitive visible.
- Product state must stay honest. A demo or simulated surface is labeled as one
  in its caption, and a capture must never imply unshipped functionality is
  running.

## What must never appear

- Real customer, merchant, client, or coworker names, emails, or account
  identifiers.
- Employer branding of any kind.
- Credentials, tokens, infrastructure identifiers, or staging URLs.
- Named vendors or retailers that have not approved being named, and
  unreviewed retail price data.
- Confidential integrations or proprietary documentation.
- Text produced by a test fixture and presented as product output, especially
  anything that looks model-written.

## Before committing a capture

1. Scan the page text for restricted names as part of the capture.
2. Open the image at full size and read every visible word, including sidebars,
   headers, avatars, toasts, and hover states. A scan does not replace this.
3. Record the source commit, method, and data label in
   `docs/visual-assets-manifest.md`.

## Format

- Desktop screens are captured at 1440 wide at 2x, and phones at 393 by 852 at
  3x. Dark mode throughout.
- Commit WebP at about 82 quality. Raw captures never enter the repository.
- Every image needs explicit dimensions and alt text at the point of use.
