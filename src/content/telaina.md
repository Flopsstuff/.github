## Overview

**Telaina** lets you call Aina and talk about books. Aina is the virtual host of the
[Bookworm](/projects/bookworm) channel, where she presents a book in a one-minute video. In
Telaina she answers a telephone call instead: you ask about a book she has read, and she
answers in her own voice, looking things up in the text while you wait.

![A telephone receiver and an open book joined by a glowing voice waveform.](https://raw.githubusercontent.com/Flopsstuff/telaina/main/assets/telaina-hero.jpg)

## Why it exists

In the channel Aina speaks and you listen. Telaina turns that around: you ask the question,
and the answer comes from the book itself, not from a general idea of what the book is about.
When she is not sure, she opens the book, searches it and reads the passage before she
answers.

It also puts two existing projects together. Bookworm already prepares each book, and
[Telaius](/projects/telaius) already gives an AI agent a real telephone on hardware you own.
Telaina is the part that joins the voice, the books and the telephone into one call.

## How it works

Three parts make a call:

- **The voice** is the xAI Realtime API, speech to speech. Aina hears the caller and answers
  directly, and she can be interrupted.
- **The books** are a local folder in the Bookworm layout. Each book has its full text, a map
  of the book (sections with line numbers, characters, storylines, ideas) and the data that
  Bookworm extracted. The list of books is built into a catalogue, and the catalogue goes into
  her instructions at the start of each call - adding a book does not change the prompt.
- **The telephone** is the SIM7600 modem from Telaius, plugged into a Raspberry Pi.

During the call Aina has four tools: open a book, search it, read a passage, and end the call.

An incoming call goes like this:

1. The service waits for the modem to ring. While it waits, it leaves the modem free for
   Telaius.
2. When the phone rings, it takes the modem lock - if Telaius has a call in progress, it does
   not answer.
3. It opens the voice session first. If the voice service is not available, it does not pick
   up, and the caller just hears the ring tone.
4. It answers, Aina says hello first, and the conversation runs until either side ends it or a
   time limit is reached.
5. It hangs up, releases the modem and writes a record of the call.

Books are put in place either by hand or with `telaina sync`, which downloads them from
Bookworm's storage and builds the catalogue.

## Status

The conversation works on a Mac with a microphone and headphones. The service that answers
incoming calls runs on the Raspberry Pi. A real incoming call has not been tested yet.

## Technical details

| | |
| --- | --- |
| Language | Python 3.11+ |
| Voice | xAI Realtime API (speech to speech) |
| Telephone | SIM7600 modem through Telaius, on a Raspberry Pi |
| Run | `telaina talk` (microphone and headphones), `telaina serve` (incoming calls, also as a systemd user unit) |
| Live test | `telaina probe` talks to the real voice service without a microphone |
| License | MIT; the books are not part of the repository |

## Links

- [Telaina on GitHub](https://github.com/Flopsstuff/telaina)
- [Bookworm](/projects/bookworm) - where the books and Aina come from
- [Telaius](/projects/telaius) - the modem and the calls
