# despedida-formal-consumidor

## ADDED Requirements

### Requirement: Generar una despedida formal local para un nombre
The system SHALL provide `despedirFormal(nombre)`, which SHALL return the
string `"Adiós, <nombre>"` built locally, without calling any provider.

#### Scenario: Despedida formal con nombre válido
- **GIVEN** no provider or network call is made
- **WHEN** `despedirFormal("Ana")` is called
- **THEN** it returns `"Adiós, Ana"`
