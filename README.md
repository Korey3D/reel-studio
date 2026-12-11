# Reel Studio

Claude makes your Instagram reels with you: from your own footage, in your own voice, with a motion-graphics
kit that does the captions, cards and highlights. Everything happens in a chat with Claude in VS Code. There is
no app to open and nothing for you to run: you answer, approve and give notes; Claude does the rest.

## Start here

You need a Windows PC, a paid Claude plan, and Claude Code working in VS Code. Nothing else: Claude installs
what is missing, with your OK.

**1. Make a home for your reels.** Create a new empty folder, for example `Videos\Reel Studio`, and open it
in VS Code (File > Open Folder). Everything you make will live in this folder, and it is the folder you open
whenever you want to work on reels.

**2. Install Reel Studio.** In the Claude panel, type this line:

```
/plugin install reel-studio --marketplace Korey3D/reel-studio
```

If it asks where to install it, choose **User** so it works in every folder.

**3. Start.** Type:

```
/reel-studio:onboard
```

Then follow Claude. In that one chat it checks your PC, sets up the folder, asks who you are, watches your
reels to learn how you talk, cut and look (your colours, fonts, captions and graphics), builds your glossary
with you, indexes your footage, and starts your first reel. About an hour, most of it Claude working. You can
stop anytime; typing the command again picks up where you left off.

The first thing you see is a two-second test video of a plain starter reel. Claude opens it for you: if it
plays, your PC is ready. Later in onboarding you see the same reel again in your own look.

After that, four commands are all you need:

| Type this | To |
|---|---|
| `/reel-studio:new-reel` | make a reel, from idea to version 1 |
| `/reel-studio:reel-notes` | give notes on a version and get the next one |
| `/reel-studio:style` | change your look, try fonts and colours side by side, or build a new graphic |
| `/reel-studio:learn-style` | teach Claude from new reels, new terms, or more footage |

To watch a reel and pin notes on the frames, ask Claude to "open Reel Studio": it starts the live preview and
gives you the link.

`GUIDE.md` in your reels folder explains every folder and how the motion graphics are made.

### If something goes wrong

- **The install line is not recognised:** your Claude Code is older. Type these two lines instead, one at a time:
  `/plugin marketplace add Korey3D/reel-studio`, then `/plugin install reel-studio@reel-studio`.
- **`/plugin` is not recognised:** type `/plugins` instead, add `Korey3D/reel-studio` on the **Marketplaces**
  tab, then install **reel-studio** on the **Plugins** tab.
- **The command `/reel-studio:onboard` does not appear:** type `/reload-plugins`, or close and reopen VS Code.
- **Claude says a program is missing:** say yes when it offers to install it. If it still cannot find the
  program afterwards, close and reopen VS Code and type `/reel-studio:onboard` again.

### Getting a newer version

In your reels folder, tell Claude "update Reel Studio". It fetches the newest version, asks you to type
`/reload-plugins`, then refreshes your folder's kit. It never touches your voice, your glossary, your look or
your reels.

Your reels folder starts with no style of anyone else's: plain captions, a standard font, simple cards. Your
look, your graphics and your editing rules are built from your own reels during onboarding, and you can keep
shaping them with `/reel-studio:style`.

## Licences

- **Remotion.** Reel Studio is built on [Remotion](https://www.remotion.dev), the video engine that turns the
  code in your reels folder into video. Remotion has its own licence: it is free for an individual, a
  non-profit, or a company of up to 3 people. A bigger company needs a Remotion Company Licence for each person
  who makes videos with it. Read the terms at [remotion.dev/license](https://www.remotion.dev/license); they are
  between you and Remotion.
- **The services you sign up for** (Claude, ElevenLabs and the footage search services) each have their own
  terms, which you accept when you create your account.
- **Footage Claude finds for you** belongs to its owners. Reel Studio keeps a credit for every clip it uses and
  marks the ones whose rights you should check; using them is your call.
- **Reel Studio itself:** © 2026 Korey3D. All rights reserved.
