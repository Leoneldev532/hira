# Hira — page d'accueil (React)

Page d'accueil de Hira (messages de commande WhatsApp), portée en React + TypeScript avec Vite.
Le rendu est identique, au pixel près, à la version HTML d'origine.

## Lancer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # site statique dans dist/
npm run preview    # voir le build
```

Il faut Node 20 ou plus récent.

## Organisation

```
src/
  components/
    layout/      Header, Footer, Section (jonction + révélation du texte), Junction
    hero/        Hero (titre, main et téléphone, signal)
    how/         HowItWorks et ses trois illustrations SVG
    developers/  Developers : requête d'exemple, code, simulation d'envoi sur téléphone
    tracking/    Tracking : suivi des envois
    usages/      Usages : numéro partagé ou numéro propre, conversations animées
    team/        Team : boîte de réception du portail
    pricing/     Pricing : forfaits, devises, tableau comparatif
    faq/         Faq
    final/       FinalCta
    ui/          Accordion, SectionHead, icônes, logo
  hooks/         useHeroSignal, useTextReveal, useHeaderTint, useOnceVisible
  data/          textes et chiffres : liens, forfaits, requête d'exemple, conversations
  lib/           utilitaires de mouvement
  styles/        feuille de style d'origine, découpée en 25 fichiers dans l'ordre d'origine
```

## Mouvement

Les animations utilisent l'API Web Animations et `IntersectionObserver`, sans bibliothèque.
Avec `prefers-reduced-motion: reduce`, la page s'affiche directement dans son état final.
