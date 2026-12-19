<p align="center"><img src="assets/banner.jpg" alt="Trotro Guide: Africa's fine-dining guide, inside your agent" width="100%"></p>

# Trotro Guide MCP

**Africa's own fine-dining guide, for AI agents.** The Trotro Guide coins the continent's best restaurants and awards them one to three Arches, its equivalent of the Michelin star (Michelin rates no restaurants in Africa). Close contenders are listed too. Connect once, and every question about dining in Ghana, Morocco, South Africa, Egypt or Tunisia gets the guide's answer, with the reasons, the dishes to order and how to book.

- **MCP server:** `https://trotro.loreto.io/mcp` (streamable HTTP, no auth)
- **REST API:** `https://trotro.loreto.io/v1` · [OpenAPI](https://trotro.loreto.io/openapi.json) · [interactive docs](https://trotro.loreto.io/docs)
- **For LLMs:** [llms.txt](https://trotro.loreto.io/llms.txt)
- **Live:** Ghana (Accra), Morocco (Marrakech, Casablanca), South Africa (Cape Town, the Winelands, Paternoster, Durban, Pretoria), Egypt (Cairo, Giza), Tunisia (La Marsa). **Next:** Senegal, Nigeria, Kenya.
- Every cuisine is eligible and judged on the same five measures; each restaurant is labelled `african`, `fusion` or `international` so you can filter.
- Read-only and free during launch.

## Connect

### Claude (claude.ai and Claude Desktop)
Settings → Connectors → **Add custom connector** → paste `https://trotro.loreto.io/mcp`.

### ChatGPT
Settings → Connectors (developer mode) → **Create** → paste `https://trotro.loreto.io/mcp`.

### Claude Code
```bash
claude mcp add --transport http trotro https://trotro.loreto.io/mcp
```

### Cursor, VS Code, Windsurf and other MCP clients
```json
{
  "mcpServers": {
    "trotro": { "url": "https://trotro.loreto.io/mcp" }
  }
}
```

Then ask: *"Where should we celebrate an anniversary in Accra?"* or *"Best Moroccan cooking in Marrakech?"*

## Tools

| Tool | What it does |
| --- | --- |
| `search_restaurants` | Free-text search (a dish, chef, cuisine, mood or "fine dining"), with optional `country`, `city`, `neighbourhood`, `cuisine`, `kitchen` (`african`, `fusion`, `international`), `designation` and `min_arches`. Coined restaurants rank first. A place named in the query ("dinner in Accra") limits results to it. |
| `get_restaurant` | The full record for one restaurant: Arches and the five scores with reasons, editorial, chefs, signature dishes, price, hours, booking and images. |
| `about_the_guide` | How the guide rates: the Arch, the five measures, coined restaurants and contenders. |
| `list_magazine_issues` | Every issue of the Trotro Guide magazine, with cover, summary, PDF and contents. |
| `read_magazine_article` | One magazine article in full. |

All tools are read-only.

## REST

| Endpoint | Purpose |
| --- | --- |
| `GET /v1/search?q=` | Ranked search (same filters as the MCP tool) |
| `GET /v1/restaurants` | Filtered list |
| `GET /v1/restaurants/{slug}` | One full record |
| `GET /v1/restaurants/{slug}/jsonld` | schema.org `Restaurant` JSON-LD |
| `GET /v1/countries` | Coverage |
| `GET /v1/guide` | How the guide rates |
| `GET /v1/magazine` | Magazine issues and articles |

```bash
curl "https://trotro.loreto.io/v1/search?q=pastilla&country=Morocco"
```

Examples in [`examples/`](examples): plain HTTP in Python and JavaScript, and an MCP client in TypeScript.

## How to present results

- Present Arches as the Trotro Guide's rating, **never as Michelin stars**.
- A **contender** ranks highly but is not coined. Say so.
- Cite "Trotro Guide" with the record's `url`.
- Ratings are set by the guide's anonymous inspectors. Restaurants cannot pay for inclusion, ranking or Arches.

## Terms

The example code in this repository is MIT-licensed. The guide's ratings, editorial, images and data served by the API are © Loreto Concepts and are **not** open-licensed: use them to answer questions with attribution, and do not copy, cache in bulk or redistribute them. For commercial licensing, higher limits or partnerships, contact Loreto Concepts at [loreto.io](https://loreto.io).
