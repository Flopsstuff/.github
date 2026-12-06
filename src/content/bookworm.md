## Overview

**Bookworm** is a pipeline that turns a book into a post and a one-minute video. A book
goes in; out come a summary and key points, a post in a Telegram channel, and a short video
in which a presenter talks through those key points, published to Telegram and to Instagram
Reels.

The presenter is a virtual character, **Aina**, and she is always the same person. From one
book to the next the background and the words change; her face and her voice do not.

![Aina, the virtual presenter, standing on a wooden jetty above a clear sea, in a wide shot from one of the book videos.](/projects/bookworm/aina-wide.jpg)

## Why it exists

Bookworm reads the whole book and hands back the part you can use in a minute: not a
retelling of the plot, but the rules you can apply, addressed to you directly.

It is also an experiment in how far one pipeline can go on its own. Every book is an
iteration: what a book teaches about the process goes back into the shared prompts and the
pipeline, so the next book comes out better. There are no hand-tuned settings for any single
book.

## How it works

```
book -> summary and key points -> Telegram post
     -> scene -> Aina in the scene -> storyboard -> video
     -> Telegram and Instagram Reels
```

1. **The book.** A book is bought and downloaded from LitRes and filed in Google Drive on a
   shelf by genre. Drive is the source of truth for everything produced for that book.
2. **Reading.** An AI agent (Claude Code) reads the book in full and writes a summary and
   the key points. The key points are sized for one minute read aloud - 140-160 words in
   15-22 short lines - address the reader directly, and are rules you can apply rather than
   a retelling.
3. **The post.** The cover goes to the channel, with the summary as a reply to it.
4. **The scene.** The agent invents a place that suits the book, and an image model
   (Gemini) draws it as an empty background. Then it draws four shots of Aina in that
   scene: medium, close-up, turned, and wide. Aina has 16 looks, and each book gets a random
   pick of them.
5. **The storyboard.** The agent cuts the key points into 10-13 pieces of up to 15 seconds
   of speech each, and for every piece chooses a shot and a camera move: push-in, orbit,
   dolly or static.
6. **The video.** A video model (Gemini Omni) brings each shot to life: Aina speaks her
   piece herself while the camera moves as the storyboard says. The pieces are joined and
   subtitled, with the word being spoken highlighted.
7. **Publishing.** The video goes to the channel as a reply to the cover post. For Instagram
   Reels the agent also builds a 9:16 cover: the wide shot of Aina, the book's cover and its
   title.

From an empty scene to a finished Reels cover, for Kafka's *The Metamorphosis*:

![The empty background the image model drew for The Metamorphosis: a shabby room with faded floral wallpaper and a rainy window.](/projects/bookworm/kafka-scene.jpg)
![The finished 9:16 Reels cover for the same book: Aina in that room, with the book's cover and its title below her.](/projects/bookworm/kafka-cover-ig.jpg)

You can also ask a question about a book. The agent answers from that book's text only, and
is guarded against prompt injection.

## Technical details

| Part | What does it |
| --- | --- |
| Orchestration | [n8n](https://stuff.flopbut.pl/projects/n8n). Every step is its own workflow, and every step is idempotent: if its result already exists the step is skipped, and it can be forced to run again. |
| Control panel | The owner's personal Telegram bot. Commands start a chain of steps; under each background there are buttons to draw the presenter or redo the background. |
| Thinking steps | Claude Code - reading, key points, the scene prompt, the storyboard, the Reels cover, and answers to questions about a book. n8n calls the agent through the [Ambassy](https://stuff.flopbut.pl/projects/ambassy) bridge (A2A). |
| Images and video | Gemini for the scene and the shots of Aina, Gemini Omni for the talking video. |
| Storage | Google Drive, one shelf per genre - the source of truth for each book's files. |

![Aina in the Bookworm studio: a library with full bookshelves, and a desk with monitors showing the pipeline and the video edit.](/projects/bookworm/studio-close.jpg)

**Status:** working - books are coming out in the channel. Video rendering still runs from
local scripts; moving it into n8n is in progress.

The source code is private, so this page has no repository link.

## Links

- [Telegram channel](https://t.me/bookworm_flopbut)
- [Instagram](https://www.instagram.com/aina_book_1m/)
- [Ambassy](https://stuff.flopbut.pl/projects/ambassy) - the bridge the agent takes its tasks through
- [n8n](https://stuff.flopbut.pl/projects/n8n) - the instance the pipeline runs on
