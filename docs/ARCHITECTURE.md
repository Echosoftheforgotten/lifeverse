# Architecture

LifeVerse is currently delivered as one self-contained `index.html` page.

## Application layers

- **HTML** provides the application shell, navigation, game panels, dialogs, and controls.
- **CSS** provides the responsive game interface and visual states.
- **JavaScript** manages character state, simulation systems, UI updates, and persistence.
- **Browser storage** persists game state locally. There is no required application server or database in this repository.

The source contains multiple inline scripts. The regression suite parses each one independently to catch syntax errors before a change is merged.

## Persistence

Save/load behaviour and its versioned local-storage keys are implemented in the application. Changes to state shape must preserve compatibility with earlier saves or include an explicit migration and backup path.
