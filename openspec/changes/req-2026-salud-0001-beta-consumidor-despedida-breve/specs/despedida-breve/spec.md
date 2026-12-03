# despedida-breve

## ADDED Requirements

### Requirement: Generar una despedida breve local para un nombre
The system SHALL provide `despedidaBreve(nombre)`, which SHALL return the
string `"Chao, <nombre>"` built locally, without calling any provider.

#### Scenario: Despedida breve con nombre válido
- **GIVEN** no provider or network call is made
- **WHEN** `despedidaBreve("Ana")` is called
- **THEN** it returns `"Chao, Ana"`
