## Overview

Three parts make a call. A 4G modem with an ordinary registered SIM, plugged into a small Linux
host - a Raspberry Pi is enough. The software on that host, which dials, supervises the call and
writes the result. And a realtime voice model, which does the talking.

The telephony is yours, physically: the call is a normal mobile call from a normal number, with no
cloud telephony provider between the host and the network. The audio of the conversation is
streamed to the voice model you configure - that model is the one external service in the path,
and swapping it is a configuration change, not a rewrite.

What it can do today: place an outbound call with a goal and the context around it, talk in Russian,
Polish or English, be interrupted mid-sentence and carry on, tell a refusal from a voicemail from a busy
line, decide for itself that the errand is finished and hang up, and leave a per-call record behind. The same modem also sends and reads SMS, and another agent can
hand Telaius a call or a text through an MCP server, by a name from a contact book rather than a number.
The name is *telephone* plus *Aius Locutius*, the Roman disembodied voice that warned of the Gauls.

## Why it exists

An agent can read, write and book anything that has a web form. It cannot ring the barbershop that
only takes bookings by phone, or the private seller who answers a call but never an email. That is
a large part of the real world, and it is closed to an agent that has no voice.

The usual way to open it is a cloud telephony API: a third party provisions the number, carries
every call and bills it by the minute, and your call records live in their account. Telaius takes
the other road - the line is your own SIM in your own device, and the only thing that leaves the
host is the call audio going to the voice model that holds the conversation.

## How it works

You give the agent's call a goal and the context it needs, and the system does the rest:

```bash
telaius call +48XXXXXXXXX --lang pl \
    --task "Book a haircut on Saturday after 12:00" \
    --callee "Brzytwa barbershop"
```

It dials, waits for an answer, and introduces itself as an AI assistant calling on your behalf -
it does not pretend to be a person. From there the voice model has the floor: it hears the far
side and speaks back over the same live call. When the errand is finished it says goodbye and
reports the outcome through a tool call of its own; if the callee hangs up first, it is asked for
the result afterwards instead.

Every call leaves a folder behind:

- the recording of both sides;
- a readable transcript;
- a structured result - the outcome (done, partial, failed, nothing asked), a short summary written
  for you, and why the call ended. Give the call a JSON Schema and the result also carries the
  answers in that shape, with a list of what the call did not find out instead of a guess.

The folder exists from the moment the call starts, with a status file that follows it from dialing
through ringing and talking to the end, so a long call can be watched from outside, and ended early
by any process that drops a cancel flag into it. One modem means one operation at a time: a second
call or text while one is running is refused as busy rather than disturbing the live one.

A contact book lets an agent say "call me" or "text the barbershop" instead of a number: each
contact has an id, a name, any number of aliases and a short note on who it is, and a call to a
contact takes that name and note as its context. Who may be called at all is one policy setting:
by default only the people in the contact book, or anyone, or nobody. The same policy caps the
calls and texts per day, keeps quiet hours and sets a hard limit on call length.

What the agent says is configuration, not code: each language is a text file with its own
introductions, task template and rules, so adding a language is adding a file. Russian, Polish and
English ship today.

## Status

Placing a real call and holding a live conversation on it both work, driven by a single `telaius`
command that also sends, lists, reads and deletes SMS. The agent-facing interface is built too:
`telaius-mcp` is an MCP server with tools to start a call, follow and end it, read its result,
send or list texts, and look up, add, change and remove contacts - an agent can search the book by
what a contact is, not only by name. It runs over stdio, or over Streamable HTTP behind a bearer
token for an agent on another machine, and ships as a Docker image with the modem passed through
from the host. A call started through it keeps running after the agent's own run ends, so the agent
collects the report later; a client that speaks the MCP Tasks extension gets the call as a task to
poll or cancel. An agent on the Pi has already delegated a live call this way
with a result schema and got the filled answers back, and sent an SMS through it.

The hardware side is honest about what is proven and what depends on your carrier: the repository
keeps those notes next to the code, including which network features were verified on real calls
and which are still open.

## Technical details

| Aspect | Detail |
| --- | --- |
| What you need | A 4G modem with a registered SIM, plugged into a Linux host (a Raspberry Pi is enough) |
| Software | Python 3.11+, installed as a package |
| Voice | A realtime speech-to-speech model, about 0.6-0.9 s from the end of your sentence to its first word |
| Interface | The `telaius` command line, and `telaius-mcp`, an MCP server for agents over stdio or Streamable HTTP (bearer token), also as a Docker image |
| SMS | PDU mode through the same modem, long messages split and joined |
| Audio | Handled digitally over the modem itself - no microphone, no speaker, nothing in the room to overhear |

Recordings, transcripts and credentials stay on your machine and out of the repository. The
project's rule on use is short: call only numbers whose owners have agreed to be called by an AI
assistant, and the assistant says what it is.

## Links

- [Repository](https://github.com/Flopsstuff/telaius)
- [Concept and milestones](https://github.com/Flopsstuff/telaius/blob/main/docs/TELAIUS_CONCEPT.md)
- [Hardware notes: proven vs. open](https://github.com/Flopsstuff/telaius/blob/main/docs/HARDWARE_NOTES.md)
