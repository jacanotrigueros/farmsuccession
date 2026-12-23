# FarmSuccession

A directory of official resources for taking over or starting a farm in Europe: land banks, succession and transfer services, establishment aid, training and advice. Every fact links to a public source and the date it was read. The site is [farmsuccession.eu](https://farmsuccession.eu).

The 2026 edition covers the EU framework and national editions of all 27 EU member states. Coverage differs from one territory to another. It is a directory, not a replacement for the official services. [What the research found](research/findings-2026.md) gives the figures and gaps, [CITATION.md](CITATION.md) how to cite and verify the frozen edition, and [decisions](decisions/README.md) why each rule is the way it is.

## Start here

- [Every country](https://farmsuccession.eu/)
- [Search across Europe](https://farmsuccession.eu/search/)
- [Open data, one JSON file per country](https://farmsuccession.eu/data/)
- [Spain](https://farmsuccession.eu/es/)
- [France](https://farmsuccession.eu/fr/)
- [Italy](https://farmsuccession.eu/it/)
- [Germany](https://farmsuccession.eu/de/)
- [Portugal](https://farmsuccession.eu/pt/)
- [Ireland](https://farmsuccession.eu/ie/)

Each country page is written in the language of the country.

## Develop

Use Node.js 24.

```sh
npm ci
npm ci --prefix frontend
npm run check
npm run validate
npm run check --prefix frontend
npm run dev --prefix frontend
```

Edition files are in `data/editions/`. Their evidence and unresolved leads are in `research/`. Use `npm run prompt -- 2026 es/galicia` to generate a research brief with the current schemas and context. Use `npm run report` to regenerate the research findings after editing the edition.

The Astro build writes into `frontend/dist/`. The site is published by hand from `master`. The public address is contact@farmsuccession.eu, and [PRIVACY.md](PRIVACY.md) says what the site measures.

[`AGENTS.md`](AGENTS.md) is the working contract and [CONTRIBUTING.md](CONTRIBUTING.md) the guide for contributors.

## Licence

[CC BY 4.0](LICENSE) covers the maintainer's own descriptions, documentation, code and selection of the directory. Third-party quotations, documents, databases and dependencies keep their own rights: see [data reuse](data/README.md).

## Commits

The `pre-commit` formats staged files with `lint-staged`. The `pre-push` runs the root `npm run check`. Run `npm run check --prefix frontend` separately.
