---
navigation:
  title: Electricity Age
  icon: powergrid:potato_battery
  position: 2
---

<CommandLink command="/questlog open questlog:direct_current">Quests</CommandLink>

# ∫Electricity

Redstone is fine for automation that is simple, slow, and bulky, but electricity screams past those limits to enable any kind of automation imaginable.

There are a few different forms of electricity available, each of which have benefits and drawbacks. Many machines are designed to accept multiple different types of power, but manual conversion is sometimes necessary. The forms are presented here in roughly the order of modpack progression.

## ∫Direct Current (DC)

DC power is produced by the Create: Power Grid mod and can be consumed by most machines with the help of an adapter. DC always flows in a loop, so circuit layout takes extra care and caution.

## ∫MHz Alternating Current (Tesla)

Tesla power is produced by the Create: The Factory Must Grow mod and can only be consumed by machines designed to do so. The high frequency means a complete loop is not required, making circuit layout a little easier.

## ∫Alternating Current (AC/Mains)

Mains power is what most machines know how to use, and most mods can produce or consume it. Stored energy is measured in FE and power is measured in FE/t. Due to varying conventions, FE is also referred to as RF, IF, or EU in some usages. Mains power refers to single or multi-phase electricity at various voltage levels. Some machines will accept any mains power while others must have a specific voltage or configuration.

## ∫AE2

AE2 uses mains power, but shunts it around through its own proprietary cables. Mains power can be hooked up to an energy acceptor to get power into the AE2 network. Mains power can be stored in the AE2 network with FE Storage Cells, and retrieved with a Flux Accessor. Power stored in this way must still go through an energy acceptor in order to power the ae2 network