#!/usr/bin/env node
/**
 * Pokemon Tera Type Guide CLI
 * Usage: node cli.js [--pokemon <name> | --tera-type <type> | --defense <type>]
 */

const teraData = {
  koraidon:      [
    { type: 'Fire',     usage: '35%', purpose: 'STAB Collision Course + covers Steel weakness' },
    { type: 'Grass',    usage: '20%', purpose: 'Rillaboom immunity, surprise coverage' },
    { type: 'Fighting', usage: '18%', purpose: 'Strongest Collision Course STAB (2×)' },
    { type: 'Steel',    usage: '12%', purpose: 'Defensive — resists Fairy/Ice/Dragon' },
    { type: 'Normal',   usage: '8%',  purpose: 'Boosts Hyper Voice/High Horsepower coverage' },
  ],
  'flutter-mane': [
    { type: 'Fairy',    usage: '40%', purpose: 'Strongest Moonblast (2× STAB)' },
    { type: 'Psychic',  usage: '22%', purpose: 'Covers Poison weakness, Psyshock utility' },
    { type: 'Ghost',    usage: '18%', purpose: 'Surprise defensive pivot, Shadow Ball STAB' },
    { type: 'Steel',    usage: '12%', purpose: 'Patches 4 weaknesses at once' },
    { type: 'Normal',   usage: '8%',  purpose: 'Tera Blast coverage with no Fairy/Ghost weakness' },
  ],
  incineroar: [
    { type: 'Water',    usage: '38%', purpose: 'Removes Fire/Ground/Rock weaknesses' },
    { type: 'Fire',     usage: '22%', purpose: 'STAB Flare Blitz (2×), offensive pivot' },
    { type: 'Ghost',    usage: '15%', purpose: 'Blocks Fake Out, surprise defensive' },
    { type: 'Dark',     usage: '14%', purpose: 'Strong Knock Off (2× STAB)' },
    { type: 'Normal',   usage: '8%',  purpose: 'Tera Blast coverage utility' },
  ],
  'urshifu-rs': [
    { type: 'Water',    usage: '45%', purpose: 'Strongest Surging Strikes (2× STAB)' },
    { type: 'Fighting', usage: '25%', purpose: 'Close Combat STAB (2×), anti-Steel' },
    { type: 'Steel',    usage: '15%', purpose: 'Defensive — covers Fairy/Psychic/Flying' },
    { type: 'Ghost',    usage: '10%', purpose: 'Blocks Fake Out, pivots safely' },
  ],
  'calyrex-sr': [
    { type: 'Psychic',  usage: '35%', purpose: 'Astral Barrage (2× STAB)' },
    { type: 'Ghost',    usage: '30%', purpose: 'Both STABs doubled' },
    { type: 'Dark',     usage: '20%', purpose: 'Removes Psychic/Ghost weaknesses, surprise' },
    { type: 'Normal',   usage: '10%', purpose: 'Tera Blast + removes Ghost/Dark weakness' },
  ],
}

const typeResistances = {
  Fire:     { resists: ['Fire','Grass','Ice','Bug','Steel','Fairy'], weak: ['Water','Ground','Rock'] },
  Water:    { resists: ['Fire','Water','Ice','Steel'], weak: ['Electric','Grass'] },
  Fairy:    { resists: ['Fighting','Bug','Dark'], weak: ['Steel','Poison'], immune: ['Dragon'] },
  Ghost:    { resists: ['Poison','Bug'], weak: ['Ghost','Dark'], immune: ['Normal','Fighting'] },
  Steel:    { resists: ['Normal','Grass','Ice','Flying','Psychic','Bug','Rock','Dragon','Steel','Fairy'], weak: ['Fire','Fighting','Ground'] },
  Fighting: { resists: ['Bug','Rock','Dark'], weak: ['Flying','Psychic','Fairy'] },
  Psychic:  { resists: ['Fighting','Psychic'], weak: ['Bug','Ghost','Dark'] },
  Dark:     { resists: ['Ghost','Dark'], weak: ['Fighting','Bug','Fairy'], immune: ['Psychic'] },
  Normal:   { resists: [], weak: ['Fighting'], immune: ['Ghost'] },
  Grass:    { resists: ['Water','Grass','Electric','Ground'], weak: ['Fire','Ice','Poison','Flying','Bug'] },
}

const args = process.argv.slice(2)

if (args.includes('--pokemon')) {
  const idx = args.indexOf('--pokemon')
  const key = (args[idx + 1] || '').toLowerCase().replace(/\s+/g, '-')
  const data = teraData[key]
  if (!data) {
    console.log(`No data for "${key}". Available: ${Object.keys(teraData).join(', ')}`)
    process.exit(1)
  }
  console.log(`\nBest Tera Types for ${key}:`)
  console.log('='.repeat(60))
  data.forEach(d => console.log(`  Tera ${d.type.padEnd(10)} Usage: ${d.usage.padStart(4)} | ${d.purpose}`))
} else if (args.includes('--tera-type')) {
  const idx = args.indexOf('--tera-type')
  const type = args[idx + 1] || ''
  console.log(`\nPokémon commonly running Tera ${type}:`)
  console.log('='.repeat(60))
  Object.entries(teraData).forEach(([pok, types]) => {
    const match = types.find(t => t.type.toLowerCase() === type.toLowerCase())
    if (match) console.log(`  ${pok.padEnd(16)} Usage: ${match.usage.padStart(4)} | ${match.purpose}`)
  })
} else if (args.includes('--defense')) {
  const idx = args.indexOf('--defense')
  const type = args[idx + 1] || ''
  const cap = type.charAt(0).toUpperCase() + type.slice(1)
  const def = typeResistances[cap]
  if (!def) { console.log(`Unknown type: ${type}`); process.exit(1) }
  console.log(`\nTera ${cap} defensive profile:`)
  console.log(`  Resists:  ${(def.resists || []).join(', ') || 'none'}`)
  console.log(`  Weak to:  ${(def.weak || []).join(', ') || 'none'}`)
  console.log(`  Immune:   ${(def.immune || []).join(', ') || 'none'}`)
} else {
  console.log('Usage: node cli.js [--pokemon <name> | --tera-type <type> | --defense <type>]')
  console.log('\nExamples:')
  console.log('  node cli.js --pokemon koraidon')
  console.log('  node cli.js --tera-type water')
  console.log('  node cli.js --defense steel')
}
