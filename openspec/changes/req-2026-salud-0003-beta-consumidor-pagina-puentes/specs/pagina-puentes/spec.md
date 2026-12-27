# pagina-puentes

## ADDED Requirements

### Requirement: Servir la página de puentes con su encabezado
The system SHALL serve a static page `puentes.html` in `beta-consumidor`
that SHALL contain a heading whose exact text is "Cruza los puentes", with
no stylesheets and no code beyond that heading.

#### Scenario: Ver el encabezado de la página de puentes
- **GIVEN** I am on `beta-consumidor`
- **WHEN** I open `puentes.html`
- **THEN** I see a heading with the exact text "Cruza los puentes"
