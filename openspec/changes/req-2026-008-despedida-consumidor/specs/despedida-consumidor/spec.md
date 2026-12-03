# despedida-consumidor

## ADDED Requirements

### Requirement: Generar una despedida local para un nombre
The system SHALL provide `despedir(nombre)`, which SHALL return the string
`"Hasta pronto, <nombre>"` built locally, without calling any provider.

#### Scenario: Despedida con nombre válido
- **GIVEN** no provider or network call is made
- **WHEN** `despedir("Ana")` is called
- **THEN** it returns `"Hasta pronto, Ana"`
