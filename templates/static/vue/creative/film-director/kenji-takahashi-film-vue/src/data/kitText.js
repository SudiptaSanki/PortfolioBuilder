// Builds the plain-text screening kit offered by the Screening kit section.
import { studio, films, festivals, kit } from './content.js'

export function buildKitText() {
  const line = '='.repeat(64)
  const thin = '-'.repeat(64)
  const out = []

  out.push(line)
  out.push('KENJI TAKAHASHI · SCREENING KIT')
  out.push(`${studio.role} · ${studio.place}`)
  out.push(`Booking: ${studio.email}`)
  out.push(`Generated for reference · ${new Date().toISOString().slice(0, 10)}`)
  out.push(line)
  out.push('')

  out.push('FILMS')
  out.push(thin)
  films.forEach((f) => {
    out.push(`${f.n}. ${f.title} (${f.year})`)
    out.push(`    ${f.runtime} · ${f.ratio} · ${f.format} · ${f.sound}`)
    out.push(`    Language: ${f.language}`)
    out.push(`    Synopsis: ${f.synopsis[0]}`)
    out.push(`    Festivals: ${f.festivals.map((x) => `${x.name} (${x.section}${x.award ? `, ${x.award}` : ''})`).join('; ')}`)
    out.push('')
  })

  out.push('SCREENING SPECIFICATIONS')
  out.push(thin)
  kit.forEach((group) => {
    out.push(group.label.toUpperCase())
    group.items.forEach((item) => out.push(`  · ${item}`))
    out.push('')
  })

  out.push('FESTIVAL HISTORY')
  out.push(thin)
  festivals.forEach((f) => {
    out.push(`${f.year}  ${f.name}, ${f.city} · ${f.film} · ${f.section}${f.award ? ` · ${f.award}` : ''}`)
  })
  out.push('')

  out.push('BOOKING NOTE')
  out.push(thin)
  out.push('Send the venue, the screening dates, the number of screenings and the expected audience.')
  out.push(`Email ${studio.email}. Fees are quoted per venue; student film societies and`)
  out.push('non-profit archives screen without a fee.')
  out.push('')
  out.push(`© ${new Date().getFullYear()} ${studio.name}. Sample content for a portfolio template.`)

  return out.join('\n')
}
