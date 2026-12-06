## Overview

**Bookworm** is a pipeline that turns a book into a post and a one-minute video. A book
goes in; out come a summary and key points, a post in a Telegram channel, and a short video
in which a presenter talks through those key points, published to Telegram and to Instagram.

The presenter is a virtual character, **Aina**, and she is always the same person. From one
book to the next the background and the words change; her face and her voice do not.

![Aina, the virtual presenter, standing on a wooden jetty above a clear sea, in a wide shot from one of the book videos.](/projects/bookworm/aina-wide.jpg)

## Why it exists

Bookworm reads the whole book and hands back the part you can use in a minute: not a
retelling of the plot, but the rules you can apply, addressed to you directly.

It is also an experiment in how far one pipeline can go on its own. Every book is an
iteration: what a book teaches about the process goes back into the pipeline, so the next
book comes out better. There are no hand-tuned settings for any single book.

## How it works

```
book -> summary and key points -> post
     -> scene -> Aina in the scene -> storyboard -> video
     -> Telegram and Instagram
```

1. **The book.** A book comes from an online bookstore. Everything made for it is kept
   together in cloud storage, which is the source of truth for that book.
2. **Reading.** An AI agent reads the book in full and writes a summary and the key points.
   The key points fit about a minute read aloud, address the reader directly, and are rules
   you can apply rather than a retelling.
3. **The post.** The cover goes to the channel, with the summary as a reply to it.
4. **The scene.** The agent invents a place that suits the book, and an image model draws it
   as an empty background, then draws a few shots of Aina in that scene. Aina has several
   looks, and each book gets its own pick of them.
5. **The storyboard.** The agent cuts the key points into short pieces of speech and, for
   every piece, chooses a shot and how the camera moves.
6. **The video.** A video model brings each shot to life: Aina speaks her piece herself while
   the camera moves as the storyboard says. The pieces are joined and subtitled.
7. **Publishing.** The video goes to the channel as a reply to the cover post. For Instagram
   the agent also builds a vertical cover with Aina, the book's cover and its title.

From an empty scene to a finished cover, for Kafka's *The Metamorphosis*:

![The empty background the image model drew for The Metamorphosis: a shabby room with faded floral wallpaper and a rainy window.](/projects/bookworm/kafka-scene.jpg)
![The finished vertical cover for the same book: Aina in that room, with the book's cover and its title below her.](/projects/bookworm/kafka-cover-ig.jpg)

You can also ask a question about a book, and the agent answers from that book's text only.

## How it runs

Every step runs on [n8n](https://stuff.flopbut.pl/projects/n8n), and the steps that need
thinking are handed to the AI agent through [Ambassy](https://stuff.flopbut.pl/projects/ambassy).
A private chat bot is the control panel: it starts the steps, and lets the owner redraw a
background or the presenter before the video is made.

![Aina in the Bookworm studio: a library with full bookshelves, and a desk with monitors showing the pipeline and the video edit.](/projects/bookworm/studio-close.jpg)

**Status:** working - books are coming out in the channel. Part of the video step still runs
outside the pipeline; bringing it in is in progress.

The source code is private, so this page has no repository link.

## Links

- [Telegram channel](https://t.me/bookworm_flopbut)
- [Instagram](https://www.instagram.com/aina_book_1m/)
- [Ambassy](https://stuff.flopbut.pl/projects/ambassy) - the bridge the agent takes its tasks through
- [n8n](https://stuff.flopbut.pl/projects/n8n) - the instance the pipeline runs on
