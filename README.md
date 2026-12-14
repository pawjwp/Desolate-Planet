<div align="center">

![The Ship](https://cdn.modrinth.com/data/Y5UhUxAD/images/b3ecdfeb9a605862827233fbeb64703e35d1fca2.png)

_A hardcore survival modpack inspired by [Crash Landing](https://www.curseforge.com/minecraft/modpacks/crash-landing) by Iskandar._

[![Available on Modrinth](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/available/modrinth_vector.svg)](https://modrinth.com/modpack/desolate-planet) [![Available on CurseForge](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/available/curseforge_vector.svg)](https://www.curseforge.com/minecraft/modpacks/desolate-planet)

</div>

***

> You have survived a crash landing on Planet Talos, an uncharted planet in the Varkin system. Preliminary scans indicate an arid environment with pockets of elevated radiation, high mineral content, and subterranean hydrocarbon reservoirs.
>
> You will need to brave the blazing heat, find sources of food and water, scour the planet for resources, build up technology, and search for a way to escape the planet.

Desolate Planet is a challenging, quest-based modpack where you must struggle for survival on a dust planet with limited resources. The world is set to hardcore by default, so you must use the [Sync](https://modrinth.com/mod/sync-rereported/) mod to build yourself more lives.

***

## Community

<div align="center">

[![GitHub](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/social/github-plural_vector.svg)](https://github.com/pawjwp/Desolate-Planet) [![Discord](https://cdn.jsdelivr.net/npm/@intergrav/devins-badges@3/assets/cozy/social/discord-plural_vector.svg)](https://discord.gg/4en3SpWtJg)

</div>

**This pack is still under development.** This version will still have bugs, and feedback is welcome.

Reach us directly on Discord: [discord.gg/4en3SpWtJg](https://discord.gg/4en3SpWtJg)

Or on the Subreddit: [r/CrashLanding2Modpack](https://www.reddit.com/r/CrashLanding2Modpack)

![A City](https://cdn.modrinth.com/data/Y5UhUxAD/images/44d8d4e1d7f75422220fa39f09a0a08c293c4e45.webp)

***

## FAQ

<details>
<summary><b>Q: How do I install the modpack?</b></summary>

A: Download the Modrinth or CurseForge app, search for the name of the pack, and click install. Make sure you are using 6-8 GB of RAM in the modpack or launcher's settings.

</details>

<details>
<summary><b>Q: How can I play multiplayer?</b></summary>

A: The [e4mc](https://modrinth.com/mod/e4mc) mod is installed. To play multiplayer, simply open your world to LAN, and it will print an address in chat that other players can join with.

</details>

<details>
<summary><b>Q: How do I set up a server? Do you have a server pack?</b></summary>

A: If you _aren't_ experienced with server hosting, see the answer above. If you _are_ experienced with server hosting, server packs are available alongside most CurseForge releases (Modrinth no longer allows server pack publishing). To download the server pack, visit CurseForge's [project files](https://www.curseforge.com/minecraft/modpacks/desolate-planet/files/all) page, select the most recent one, go to the "Additional Files" tab, select the server pack, and click Download.

Once downloaded, unzip the file and run it locally via the `run.bat` (Windows) or `run.sh` (Linux/Mac) files. If you use a server hosting provider, upload _all_ the contents of the server pack to your host and find instructions for how to set up a Forge server on that host. These instructions are different for each server host, so find instructions specific to the one you are using.

</details>

<details>
<summary><b>Q: Why does my game/world get stuck or crash while loading in?</b></summary>

A: Make sure you have allocated at least 6 GB of RAM to the modpack. I usually recommend 8 GB if your computer has enough.

</details>

<details>
<summary><b>Q: How do I update the modpack?</b></summary>

A: In most launchers, open the modpack from your library and click the "Change Version" or "Update" button in the top-right.

</details>

<details>
<summary><b>Q: Will updating to a new version break my world?</b></summary>

A: Generally no, you won't have any issues. Only major releases break anything and there will be a description of exactly what they break near the start of the changelog. However, it is always a good idea to frequently back up your world.

</details>

<details>
<summary><b>Q: How can I disable hardcore?</b></summary>

A: I strongly recommend learning to use the sync shells for extra lives, it's what the game was balanced around. If you select the easy route, you'll start with enough power for 3 shells. Follow the steps in the Sync quest for a detailed guide.

However, if you've tried that and still want to disable hardcore, you can open `config/globalgamerules-common.toml` and change `hardcore = true` to `hardcore = false`.

On a server, the steps are slightly different. Download [Non-Hardcore Server Files](https://cdn.modrinth.com/data/Y5UhUxAD/versions/YopX3hzh/Non-Hardcore_Server_Files.zip) and replace the files on the server with the files in that zip. I recommend backing up the target files before replacing them.

</details>

<details>
<summary><b>Q: How do I get seared bricks/grout for a smeltery?</b></summary>

A: There is a Tinker's Construct smeltery building in the cities, containing crumbling seared brick blocks. Break those with a hammer or pulverize them to get seared bricks.

</details>

<details>
<summary><b>Q: What is the best power source?</b></summary>

A: The quests include 3 recommended energy sources. The first is the _Pitiful Generator_, which is powered by burnable fuel and very slow. Once you get oil refining set up, you can use the _Compression Dynamo_ to burn various types of oils. Finally, you can get a _Nuclear Reactor_ in the end-game, which is a highly effective generation method. The quests will guide you through these three recommended methods, but other generators can be built along the way.

</details>

<details>
<summary><b>Q: Why do I have debuffs like weakness, mining fatigue, or hunger?</b></summary>

A: You are likely malnourished. Check your nutrition by clicking the Diet button in your inventory. Aim to get a balanced diet by keeping the four main food groups above 50%. Higher values will give buffs, lower ones will give debuffs. The one exception is the sugars group, which isn't necessary to maintain. It will give speed buffs at moderate levels, but give debuffs if the meter goes over 80%. Read about the specific buffs and debuffs from the Diet mod on the [Nutrition and Diet](https://github.com/pawjwp/Desolate-Planet/wiki/Nutrition-and-Diet) wiki page.

</details>

<details>
<summary><b>Q: Why do structures generate in the same spot on every world?</b></summary>

A: All worlds currently use the same seed, which allows gameplay to be balanced more tightly. This way, we can ensure players spawn in the right biome and that the late-game structures are further from spawn than the early-game ones. Soon we will switch to a different world generation system which allows greater control over biome and structure placement. After that update, a preset seed will still be used, but manually setting a custom seed will no longer completely break the balance of the world.

</details>

<details>
<summary><b>Q: How can I change the thermometer to Celsius?</b></summary>

A: Go to the Options menu, click the Cold Sweat button on the left, and change the units option in the top-left.

</details>

<details>
<summary><b>Q: Why aren't you using &#95;&#95;&#95;&#95;&#95;&#95;&#95;&#95;&#95; mod?</b></summary>

**Create Aeronautics**:

Aeronautics is only available for 1.21, and its developers have unfortunately forbidden backports. This modpack is on 1.20.1 and can't be upgraded because of how many core mods are not available past that version (most importantly Tinker's Construct and the Thermal Series mods, along with Special Mobs, Alex's Mobs, a few mods I maintain, and several others). Until most of those mods are updated, upgrading isn't realistic.

**FTB Quests (or other FTB mods)**:

Hardcore Questing Mode (HQM) was originally selected to stay faithful to the original Crash Landing modpack (and I find it less metagamey than other quest mods). I do personally prefer FTB Quests and would have used it instead, but the FTB team's mods are licensed so that any modpack using them cannot be published on Modrinth. I've tested mods like Better Questing and Odyssey Quests, but I find them less intuitive to use and still missing some features. At this point, our fork of HQM is too thoroughly integrated to replace, and various core features depend on it.

**Spice of Life (or a variant)**:

I decided to go with a [Diet](https://modrinth.com/mod/a-balanced-diet) mod instead. This modpack used to use Spice of Overhaul with Pam's Harvestcraft, but I found that system tedious and unrealistic. It led to diets consisting of _technically_ different foods that don't actually have any variety (apples, applesauce, apple juice, apple cider, apple jelly, apple jelly sandwiches, etc.). It doesn't make sense nutritionally, so it just artificially punished players instead of encouraging realism.

The current system maintains a more realistic variety by requiring players to manage 5 different food groups. This strikes a fair balance between variety, realism, and not making food just for the sake of having more food. It allows players to choose just how much they engage with the current system and eventually allows them to progress past the need to worry about nutrition all the time.

**Farmer's Delight Addons**:

This modpack uses Farmer's Delight as its food mod mostly because I agree with the author's design philosophy (see [this message](https://discord.com/channels/734511833947439156/800200155118567425/804785950425219083) on their Discord server for more), where every food has a specific purpose. Most Farmer's Delight addons add more content for the sake of content, without any real purpose or difference in effects.

The only gap I saw in the base Farmer's Delight is the lack of non-animal protein sources, which especially matters when paired with a [Diet](https://modrinth.com/mod/a-balanced-diet) mod. To fill this gap, I made [Legume Delight](https://modrinth.com/mod/legume-delight) to add peanuts, beans, and food made from them. I believe these two mods cover all the foods I'd like the game to include and I haven't seen anything that would justify adding other food mods.

</details>

<details>
<summary><b>Q: Can I help develop/contribute to the modpack?</b></summary>

A: Absolutely!

*   For simple suggestions, create an [issue](https://github.com/pawjwp/Desolate-Planet/issues) or let us know on the [Discord](https://discord.gg/4en3SpWtJg).
*   For simpler submissions like textures, models, buildings, or other small files, you can send those to us and we can do the implementation work for you (if approved).
*   For anything more complicated like full game mechanics, complex scripts, or large-scale config adjustments, you can submit a [pull request](https://github.com/pawjwp/Desolate-Planet/pulls) on GitHub. See our [Contributing Guide](https://github.com/pawjwp/Desolate-Planet?tab=contributing-ov-file) for information about setting up the modpack dev environment on your computer.

</details>

<details>
<summary><b>Q: Can I help translate the modpack?</b></summary>

A: Absolutely!

*   I have done my best to make all text in the modpack translatable through Minecraft's localization files and the modpack has mostly complete Portuguese and Spanish translations.
*   If you want to translate anything into your language (or correct any existing translations), feel free to send them to me via [Discord](https://discord.gg/4en3SpWtJg) or by submitting a [pull request](https://github.com/pawjwp/Desolate-Planet/pulls) on our [GitHub](https://github.com/pawjwp/Desolate-Planet).
*   The following files are available to translate:
    * [Custom Items and Tooltips](https://github.com/pawjwp/Desolate-Planet/blob/main/kubejs/assets/desolate_planet/lang/en_us.json)
    * [Quests](https://github.com/pawjwp/Desolate-Planet/blob/main/kubejs/assets/hardcorequesting/lang/en_us.json)
    * [Tips](https://github.com/pawjwp/Desolate-Planet/blob/main/kubejs/assets/tips/lang/en_us.json)
    * [Diet Notifications](https://github.com/pawjwp/Desolate-Planet/blob/main/kubejs/assets/diet/lang/en_us.json)
    * [Diet Mod Text](https://github.com/pawjwp/diet/blob/1.20.x/common/src/main/resources/assets/diet/lang/en_us.json)
    * [Legume Delight Items](https://github.com/pawjwp/Legume-Delight/blob/1.20/src/main/resources/assets/legumedelight/lang/en_us.json)
    * [Scarcity Mod Items](https://github.com/pawjwp/Scarcity/blob/main/src/main/resources/assets/scarcity/lang/en_us.json)
    * [Varkin System Mod Content](https://github.com/pawjwp/Varkin-System/blob/main/src/main/resources/assets/varkin_system/lang/en_us.json)
    * [RAM Allocation Warnings](https://github.com/pawjwp/Desolate-Planet/blob/main/config/crash_assistant/crash_assistant_localization_overrides/en_us.json)

</details>

<details>
<summary><b>Q: Do you have a roadmap/list of planned updates?</b></summary>

A: Yes, the most up-to-date roadmap is in [our Discord](https://discord.gg/nP9jaNze8e). I have many plans for the future of this modpack and the roadmap details the next few major updates. Feel free to let me know what you think and what you'd like to see in the future of this modpack.

</details>

<br>

<div align="center">

![The Nuclear Plant](https://cdn.modrinth.com/data/Y5UhUxAD/images/26717b9d9ab7cacc1e0d6605fc0bc932e9be0d32.webp)

</div>

***

## Credits

Developed by:

*   [Pawjwp](https://modrinth.com/user/pawjwp) (Lead developer)
*   [MarkSDR](https://modrinth.com/user/MarkSDR) (Former lead developer)
*   [ULSTICK](https://linktr.ee/ULSTICK) (Builder and developer)

Other contributors:

*   Nagasakii (Early development work and initial quests)
*   [QinlingP](https://www.curseforge.com/members/qinlingp/projects) (Packwiz setup and preset seed mod)
*   herobrian903 (Create quest line prototyping)
*   [Kilometers](https://modrinth.com/user/kilometersperhour) (Early development work)
*   Mei-Nanita (Early recipe work)
*   Pand1024 (Early GitHub maintenance)

Original pack developer:

*   [Iskandar](https://x.com/iskan_dar)

<div align="center">

![The Wasteland](https://cdn.modrinth.com/data/Y5UhUxAD/images/469e0228d64aa83a156b8817a1a5cc74ee8bdf6a.png)

</div>

_All proceeds from this modpack will be donated to [GiveWell](https://www.givewell.org/)._
