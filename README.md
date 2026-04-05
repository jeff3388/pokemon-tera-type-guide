# Pokemon Tera Type VGC Guide — Best Tera Types for Competitive Doubles

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Last Commit](https://img.shields.io/github/last-commit/twjojo/pokemon-tera-type-guide)
![Stars](https://img.shields.io/github/stars/twjojo/pokemon-tera-type-guide)

A complete data reference for **pokemon tera type VGC** decisions in Regulation G (2025 season). Covers the best tera types for top-usage Pokémon, STAB interaction analysis, and defensive tera type strategies for competitive doubles.

---

## What Is Terastallization?

When a Pokémon Terastallizes, it changes its type to its Tera Type and gains the following:
- Its moves matching the new Tera Type gain STAB (1.5×)
- If the new Tera Type matches the original type, STAB becomes 2× (Tera Blast with matching type = 2× STAB)
- All defensive type matchups change to the new Tera Type

Each Pokémon can only Terastallize once per battle, making Tera Type selection critical in VGC.

---

## Best Tera Types — Top Pokemon in Regulation G

### Koraidon
| Tera Type | Usage | Purpose |
|-----------|-------|---------|
| **Tera Fire** | ~35% | STAB Collision Course + covers Steel weakness |
| **Tera Grass** | ~20% | Rillaboom immunity, surprise type coverage |
| **Tera Fighting** | ~18% | Strongest Collision Course STAB (2×) |
| **Tera Steel** | ~12% | Defensive — resists Fairy/Ice/Dragon |
| **Tera Normal** | ~8% | Boosts Hyper Voice/High Horsepower coverage |

### Flutter Mane
| Tera Type | Usage | Purpose |
|-----------|-------|---------|
| **Tera Fairy** | ~40% | Strongest Moonblast (2× STAB) |
| **Tera Psychic** | ~22% | Covers Poison weakness, Psyshock utility |
| **Tera Ghost** | ~18% | Surprise defensive pivot, Shadow Ball STAB |
| **Tera Steel** | ~12% | Patches 4 weaknesses at once |
| **Tera Normal** | ~8% | Tera Blast coverage with no Fairy/Ghost weakness |

### Incineroar
| Tera Type | Usage | Purpose |
|-----------|-------|---------|
| **Tera Water** | ~38% | Removes Fire/Ground/Rock weaknesses |
| **Tera Fire** | ~22% | STAB Flare Blitz (2×), offensive pivot |
| **Tera Ghost** | ~15% | Blocks Fake Out, surprise defensive |
| **Tera Dark** | ~14% | Strong Knock Off (2× STAB) |
| **Tera Normal** | ~8% | Tera Blast coverage move utility |

### Urshifu-Rapid-Strike
| Tera Type | Usage | Purpose |
|-----------|-------|---------|
| **Tera Water** | ~45% | Strongest Surging Strikes (2× STAB) |
| **Tera Fighting** | ~25% | Close Combat STAB (2×), anti-Steel |
| **Tera Steel** | ~15% | Defensive — covers Fairy/Psychic/Flying |
| **Tera Ghost** | ~10% | Blocks Fake Out, pivots safely |

### Calyrex-Shadow Rider
| Tera Type | Usage | Purpose |
|-----------|-------|---------|
| **Tera Psychic** | ~35% | Astral Barrage (2× STAB) |
| **Tera Ghost** | ~30% | Both STABs doubled |
| **Tera Dark** | ~20% | Removes Psychic/Ghost weaknesses, surprise |
| **Tera Normal** | ~10% | Tera Blast + removes Ghost/Dark weakness |

---

## Defensive Tera Type Strategies

### Removing a Key Weakness
```
Incineroar: default Fire/Dark → Tera Water removes 4× Ground vulnerability
Chien-Pao:  default Dark/Ice  → Tera Ghost removes Fighting weakness
Iron Hands: default Fighting/Electric → Tera Water removes Flying/Ground/Psychic
```

### STAB Stacking (Tera matches original type)
```
Flutter Mane: Fairy/Ghost → Tera Fairy = 2× STAB on Moonblast (strongest option)
Koraidon:     Fighting/Dragon → Tera Fighting = 2× STAB on Collision Course
Calyrex-SR:   Psychic/Ghost → Tera Ghost = 2× STAB on Astral Barrage
```

### Surprise / Tech Tera Types
```
Tera Normal:  Removes Ghost/Normal weakness; Tera Blast becomes Normal-type (neutral coverage)
Tera Steel:   Resists 10 types; great on Pokémon with many weaknesses
Tera Stellar: Boosts all moves by 20% first use; bypasses specific type counters (advanced)
```

---

## Tera Type Effectiveness Chart (JSON)

```json
{
  "tera_types": {
    "Fire":     { "resists": ["Fire","Grass","Ice","Bug","Steel","Fairy"], "weak": ["Water","Ground","Rock"] },
    "Water":    { "resists": ["Fire","Water","Ice","Steel"], "weak": ["Electric","Grass"] },
    "Fairy":    { "resists": ["Fighting","Bug","Dark"], "weak": ["Steel","Poison"], "immune": ["Dragon"] },
    "Ghost":    { "resists": ["Poison","Bug"], "weak": ["Ghost","Dark"], "immune": ["Normal","Fighting"] },
    "Steel":    { "resists": ["Normal","Grass","Ice","Flying","Psychic","Bug","Rock","Dragon","Steel","Fairy"], "weak": ["Fire","Fighting","Ground"] },
    "Fighting": { "resists": ["Bug","Rock","Dark"], "weak": ["Flying","Psychic","Fairy"] }
  }
}
```

---

## How to Use

```bash
git clone https://github.com/twjojo/pokemon-tera-type-guide
cd pokemon-tera-type-guide

# Get best tera type for a specific pokemon
node cli.js --pokemon koraidon

# Show all pokemon that commonly run Tera Water
node cli.js --tera-type water

# Show defensive analysis for a tera type
node cli.js --defense steel
```

---

## Related Tools

- [VGC Tera Type guide with damage examples](https://pokestats.cc/guides/vgc-tera-type-guide) — Full analysis of Tera Type decisions with damage calculations and team synergy
- [Pokemon damage calculator](https://pokestats.cc/pokedex/damage-calculator) — Calculate how Terastallization changes damage output

---

## Data Sources

- Usage data estimated from 2025 Regulation G tournament results (NAIC, Regionals, online ranked)
- Type effectiveness verified against official Gen 9 mechanics

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add pokemon, update usage data, or correct type analysis.

---

## License

MIT License.
