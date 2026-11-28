# Data schema

## Data source

The website reads event and venue data from two Google Spreadsheet tabs published as CSV:
- `eventi` — event data
- `sedi` — venue data

The JSON files in `dati/` are backups. The Program page does not read them.

## Entities and fields

### Sede (Venue)

| Field | Type in CSV | Example |
|---|---|---|
| `id` | string | `1` |
| `nome` | string | `Officina Nord — Sede centrale` |
| `indirizzo` | string | `Corso Duca degli Abruzzi 24, Torino` |

`id` identifies a venue and is unique among venues. In the CSV, it is text.

### Evento (Event)

| Field | Type in CSV | Example |
|---|---|---|
| `id` | string | `1` |
| `titolo` | string | `Lettere in movimento` |
| `data` | string | `2026-06-12` |
| `orario` | string | `10:00` |
| `categoria` | string | `Incontro` |
| `descrizione` | string | `Un incontro su tipografia, ritmo e comunicazione visiva.` |
| `immagine` | string | `assets/lettere-in-movimento.svg` |
| `immagine_alt` | string | `Lettere geometriche disposte su una griglia` |
| `sede_id` | string | `1` |

`id` identifies an event and is unique among events. `sede_id` refers to the `id` of a venue. Both values are text in the CSV.

## Relationship

One venue can host multiple events. Each event is associated with a venue through `Evento.sede_id`, which matches `Sede.id`. If the ID does not match a venue, the Program page displays “Sede da definire.”

## Quantity

The spreadsheet contains six events and three venues.

## Updates

Project maintainers update events and venues in the Google Spreadsheet. The published CSV data is read by the website, so routine data changes do not require editing the JSON backup files or making a code commit.

## Page display

The Program page displays each event’s title, description, image, date, time, and category, along with its venue name.```